import { NextResponse, type NextRequest } from "next/server";
import { getCountriesByCodes } from "@/features/countries/api/queries";
import { toSummary } from "@/features/countries/types";

const CODE_PATTERN = /^[A-Z]{3}$/;
const MAX_CODES = 300;

/**
 * GET /api/countries?codes=BRA,CAN
 * Devolve o resumo dos países pedidos a partir da lista em cache no servidor,
 * sem gastar chamadas extras da API nem expor a chave ao navegador.
 */
export async function GET(request: NextRequest) {
  const raw = request.nextUrl.searchParams.get("codes") ?? "";
  const codes = [...new Set(raw.split(",").map((code) => code.trim().toUpperCase()))].filter(
    (code) => CODE_PATTERN.test(code),
  );

  if (codes.length > MAX_CODES) {
    return NextResponse.json(
      { message: `At most ${MAX_CODES} codes per request` },
      { status: 400 },
    );
  }
  if (codes.length === 0) {
    return NextResponse.json({ countries: [] });
  }

  try {
    const countries = await getCountriesByCodes(codes);
    return NextResponse.json({ countries: countries.map(toSummary) });
  } catch (error) {
    console.error("[api/countries]", error);
    return NextResponse.json({ message: "Could not load countries" }, { status: 502 });
  }
}

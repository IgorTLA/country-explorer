import "server-only";

/** Chave pública de demonstração da REST Countries: devolve só um país de exemplo. */
export const DEMO_API_KEY = "rc_live_demo";

let warned = false;

/** Lê a chave da REST Countries. Só existe no servidor e nunca vai para o navegador. */
export function getRestCountriesApiKey(): string {
  const key = process.env.RESTCOUNTRIES_API_KEY?.trim();
  if (key) return key;

  if (!warned) {
    warned = true;
    console.warn(
      "[restcountries] RESTCOUNTRIES_API_KEY não definida: usando a chave demo, que retorna apenas um país de exemplo.",
    );
  }
  return DEMO_API_KEY;
}

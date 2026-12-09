import { z } from "zod";

/**
 * Schemas da resposta da REST Countries v5.
 * São tolerantes de propósito: campos ausentes viram valores padrão,
 * para que uma mudança pequena na API não derrube a página inteira.
 */
const nullableString = z.string().nullish().catch(null);
const stringList = z.array(z.string()).catch([]);

export const apiCountrySchema = z.object({
  names: z.object({
    common: z.string(),
    official: z.string().catch(""),
  }),
  codes: z.object({
    alpha_2: z.string().catch(""),
    alpha_3: z.string().length(3),
  }),
  flag: z
    .object({
      emoji: z.string().catch(""),
      url_png: z.string().catch(""),
      url_svg: z.string().catch(""),
      description: nullableString,
      colors: z
        .object({
          palette: z
            .array(z.object({ hex: z.string().regex(/^#[0-9a-f]{6}$/i), proportion: z.number() }))
            .catch([]),
        })
        .nullish()
        .catch(null),
    })
    .catch({ emoji: "", url_png: "", url_svg: "", description: null, colors: null }),
  capitals: z
    .array(z.object({ name: z.string() }))
    .nullish()
    .catch([]),
  region: z.string().catch(""),
  subregion: nullableString,
  continents: stringList.optional(),
  population: z.number().catch(0),
  area: z.object({ kilometers: z.number().nullish() }).nullish().catch(null),
  languages: z
    .array(z.object({ name: z.string() }))
    .nullish()
    .catch([]),
  currencies: z
    .array(
      z.object({
        code: z.string(),
        name: z.string(),
        symbol: z.string().nullish(),
      }),
    )
    .nullish()
    .catch([]),
  borders: stringList.optional(),
  timezones: stringList.optional(),
  tlds: stringList.optional(),
  calling_codes: stringList.optional(),
  landlocked: z.boolean().catch(false).optional(),
  classification: z
    .object({ un_member: z.boolean().catch(false) })
    .nullish()
    .catch(null),
  cars: z
    .object({ driving_side: z.enum(["left", "right"]).nullish().catch(null) })
    .nullish()
    .catch(null),
  coordinates: z.object({ lat: z.number(), lng: z.number() }).nullish().catch(null),
  links: z
    .object({
      google_maps: nullableString,
      open_street_maps: nullableString,
      wikipedia: nullableString,
      official: nullableString,
    })
    .nullish()
    .catch(null),
  descriptions: z.object({ short: nullableString }).nullish().catch(null),
  government_type: nullableString,
});

export type ApiCountry = z.infer<typeof apiCountrySchema>;

export const listResponseSchema = z.object({
  data: z.object({
    objects: z.array(z.unknown()),
    meta: z
      .object({
        total: z.number().optional(),
        more: z.boolean().optional(),
      })
      .catch({}),
  }),
});

/** Campos pedidos à API: só o que a aplicação usa, para respostas menores. */
export const RESPONSE_FIELDS = [
  "names.common",
  "names.official",
  "codes.alpha_2",
  "codes.alpha_3",
  "flag.emoji",
  "flag.url_png",
  "flag.url_svg",
  "flag.description",
  "flag.colors.palette",
  "capitals",
  "region",
  "subregion",
  "continents",
  "population",
  "area.kilometers",
  "languages",
  "currencies",
  "borders",
  "timezones",
  "tlds",
  "calling_codes",
  "landlocked",
  "classification.un_member",
  "cars.driving_side",
  "coordinates",
  "links",
  "descriptions.short",
  "government_type",
] as const;

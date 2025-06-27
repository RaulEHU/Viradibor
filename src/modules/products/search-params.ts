import { parseAsString, createLoader, parseAsArrayOf, parseAsStringLiteral } from "nuqs/server";

export const sortValues = ["precio_max", "precio_min", "novedades"] as const;

const params = {
  sort: parseAsStringLiteral(sortValues).withDefault("novedades"),
  inPrice: parseAsString
    .withOptions({
      clearOnDefault: true,
    })
    .withDefault(""),
  maxPrice: parseAsString
    .withOptions({
      clearOnDefault: true,
    })
    .withDefault(""),
    tags: parseAsArrayOf(parseAsString)
      .withOptions({
        clearOnDefault: true,
      })
      .withDefault([])
}

export const loadProductFilters = createLoader(params)

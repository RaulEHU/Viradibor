import { useQueryStates, parseAsString, parseAsArrayOf, parseAsStringLiteral } from "nuqs";

const sortValues = ["precio_max", "precio_min", "novedades"] as const

const params = {
  sort: parseAsStringLiteral(sortValues).withDefault("novedades"),
  minPrice: parseAsString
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

export const useProductFilters = () => {
  return useQueryStates(params);
};


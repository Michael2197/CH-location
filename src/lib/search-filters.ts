export type SearchFilters = {
  amenities: number[];
  category: string;
  currentPage: number;
  endDate: string;
  maxPrice: string;
  minPrice: string;
  name: string;
  sortBy: string;
  startDate: string;
};

function getParamValue(
  params: Record<string, string | string[] | undefined> | URLSearchParams,
  key: string,
) {
  if (typeof (params as URLSearchParams).get === "function") {
    return (params as URLSearchParams).get(key) ?? "";
  }

  const value = (params as Record<string, string | string[] | undefined>)[key];
  return Array.isArray(value) ? value[0] ?? "" : value ?? "";
}

export function parseAmenityIds(value: string | null | undefined) {
  if (!value) return [];

  return value
    .replace(/[\[\]\s]/g, "")
    .split(",")
    .map((item) => Number(item))
    .filter((item) => Number.isFinite(item));
}

export function parseSearchFilters(
  params: Record<string, string | string[] | undefined> | URLSearchParams,
): SearchFilters {
  return {
    amenities: parseAmenityIds(getParamValue(params, "amenities")),
    category: getParamValue(params, "category"),
    currentPage: Number(getParamValue(params, "current_page") || "1") || 1,
    endDate: getParamValue(params, "end_date"),
    maxPrice: getParamValue(params, "max_price"),
    minPrice: getParamValue(params, "min_price"),
    name: getParamValue(params, "name"),
    sortBy: getParamValue(params, "sort_by"),
    startDate: getParamValue(params, "start_date"),
  };
}

export function buildSearchResultsCacheKey(filters: SearchFilters) {
  return JSON.stringify({
    amenities: [...filters.amenities].sort((a, b) => a - b),
    category: filters.category,
    currentPage: filters.currentPage,
    endDate: filters.endDate,
    maxPrice: filters.maxPrice,
    minPrice: filters.minPrice,
    name: filters.name.trim(),
    sortBy: filters.sortBy,
    startDate: filters.startDate,
  });
}

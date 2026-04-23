export const CHAIR_LOCATION_API_BASE_URL = "https://api.chairlocation.com/api";

export type ChairLocationPriceInfo = {
  day?: string | null;
  has_offer?: boolean;
  hour?: string | null;
  main_price?: string | null;
  month?: string | null;
};

export type ChairLocationPlace = {
  average_stars?: number | string | null;
  description?: string | null;
  id?: number;
  is_favourite?: boolean;
  is_open?: boolean;
  listing_number?: string | null;
  max_num_of_persons?: number | string | null;
  num_of_persons?: number | string | null;
  open_status?: string | null;
  place_type?: string | null;
  prices?: ChairLocationPriceInfo;
  primary_image?: string | null;
  status?: string | null;
  title?: string | null;
};

export type ChairLocationBlog = {
  author?: {
    email?: string;
    id?: number;
    image?: string;
    name?: string;
  };
  category?: string;
  date?: string;
  description?: string;
  id: number;
  image?: string;
  link?: string;
  slug?: string;
  summary?: string;
  title?: string;
};

export type ChairLocationAmenity = {
  id: number;
  name: string;
};

export type ChairLocationPlacesCount = {
  count: number;
  place_type: string;
};

export type ChairLocationAd = {
  id?: number;
  image?: string;
  link?: string;
  title?: string;
};

type PlacesUrlOptions = {
  amenities?: Array<number | string>;
  category?: string;
  endDate?: string;
  lang?: string;
  limit?: number;
  locationId?: number;
  locationType?: string;
  maxPrice?: number | string;
  minPrice?: number | string;
  name?: string;
  page?: number;
  sortBy?: "highest_price" | "lowest_price" | "top_rated";
  startDate?: string;
  status?: "available" | "not_available";
  type?: string;
};

type BlogsUrlOptions = {
  category?: string | number;
  lang?: string;
  limit?: number;
  page?: number;
};

export function buildPlacesUrl(options: PlacesUrlOptions = {}) {
  const params = new URLSearchParams({
    lang: options.lang ?? "en",
    limit: String(options.limit ?? 4),
    locationid: String(options.locationId ?? 2),
    locationtype: options.locationType ?? "country",
  });

  if (options.type) {
    params.set("type", options.type);
  }

  if (options.page) {
    params.set("page", String(options.page));
  }

  if (options.sortBy) {
    params.set("sort_by", options.sortBy);
  }

  if (options.status) {
    params.set("status", options.status);
  }

  return `${CHAIR_LOCATION_API_BASE_URL}/places?${params.toString()}`;
}

export function buildPlacesSearchUrl(options: PlacesUrlOptions = {}) {
  const params = new URLSearchParams({
    lang: options.lang ?? "en",
  });

  if (options.name) {
    params.set("name", options.name);
  }

  if (options.category) {
    params.set("category", options.category);
  }

  if (options.amenities?.length) {
    params.set("amenities", `[${options.amenities.join(",")}]`);
  }

  if (options.sortBy) {
    params.set("sort_by", options.sortBy);
  }

  if (options.status) {
    params.set("status", options.status);
  }

  if (options.page) {
    params.set("page", String(options.page));
  }

  if (options.limit) {
    params.set("limit", String(options.limit));
  }

  if (options.startDate) {
    params.set("start_date", options.startDate);
  }

  if (options.endDate) {
    params.set("end_date", options.endDate);
  }

  if (options.minPrice !== undefined && options.minPrice !== "") {
    params.set("min_price", String(options.minPrice));
  }

  if (options.maxPrice !== undefined && options.maxPrice !== "") {
    params.set("max_price", String(options.maxPrice));
  }

  return `${CHAIR_LOCATION_API_BASE_URL}/places-search?${params.toString()}`;
}

export function buildBlogsUrl(options: BlogsUrlOptions = {}) {
  const params = new URLSearchParams({
    lang: options.lang ?? "en",
  });

  if (options.category) {
    params.set("category", String(options.category));
  }

  if (options.page) {
    // The upstream API uses `current_page` (Postman collection) but some calls also accept `page`.
    // Setting both makes pagination resilient.
    params.set("page", String(options.page));
    params.set("current_page", String(options.page));
  }

  if (options.limit) {
    params.set("limit", String(options.limit));
  }

  return `${CHAIR_LOCATION_API_BASE_URL}/get-all-blogs?${params.toString()}`;
}

export function buildBlogDetailsUrl(slug: string, lang = "en") {
  const params = new URLSearchParams({
    lang,
    slug,
  });

  return `${CHAIR_LOCATION_API_BASE_URL}/show-blog?${params.toString()}`;
}

export function buildAmenitiesUrl(lang = "en") {
  return `${CHAIR_LOCATION_API_BASE_URL}/amienties?lang=${lang}`;
}

export function buildPlacesCountsUrl(lang = "en") {
  return `${CHAIR_LOCATION_API_BASE_URL}/places/counts/all?lang=${lang}`;
}

export function buildAdsUrl(position: string, lang = "en") {
  const params = new URLSearchParams({
    lang,
    position,
    type: "website",
  });

  return `${CHAIR_LOCATION_API_BASE_URL}/get-all-ads?${params.toString()}`;
}

export function stripHtml(value?: string | null) {
  return (value ?? "").replace(/<[^>]+>/g, " ").replace(/&nbsp;/gi, " ").replace(/\s+/g, " ").trim();
}

export function placeTypeToLabel(value?: string | null) {
  switch (value) {
    case "shared_area":
      return "Shared Area";
    case "private_office":
      return "Private Office";
    case "meeting_room":
      return "Meeting Room";
    case "dedicated_disk":
      return "Dedicated Desk";
    default:
      return "Workspace";
  }
}

export function placeTypeToSlug(value?: string | null) {
  if (!value) return "workspaces";
  return value.replace(/_/g, "-");
}

export function placeTypeToQueryValue(value?: string | null) {
  switch (value) {
    case "shared_area":
      return "Shared Area";
    case "private_office":
      return "Private Office";
    case "meeting_room":
      return "Meeting Room";
    case "dedicated_disk":
      return "Dedicated Disk";
    default:
      return value ?? "";
  }
}

export function productTypeToApiCategory(value?: string | null) {
  switch (value) {
    case "shared_area":
      return "shared_area";
    case "private_office":
      return "private_office";
    case "meeting_room":
      return "meeting_room";
    case "dedicated_disk":
      return "dedicated_disk";
    default:
      return undefined;
  }
}

export function buildPlaceDetailUrl(listingNumber?: string | null, placeType?: string | null) {
  if (!listingNumber) return "#";
  return `https://chairlocation.com/en/${placeTypeToSlug(placeType)}/${listingNumber}`;
}

export function getPlacePrice(prices?: ChairLocationPriceInfo) {
  if (prices?.hour) return { mainPrice: prices.main_price ?? undefined, unit: "Hour" as const, value: prices.hour };
  if (prices?.day) return { mainPrice: prices.main_price ?? undefined, unit: "Day" as const, value: prices.day };
  if (prices?.month) return { mainPrice: prices.main_price ?? undefined, unit: "Month" as const, value: prices.month };

  return { mainPrice: undefined, unit: "Hour" as const, value: "0.00" };
}

export function formatBlogDate(value?: string) {
  if (!value) return "";

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return value;
  }

  return new Intl.DateTimeFormat("en", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(date);
}

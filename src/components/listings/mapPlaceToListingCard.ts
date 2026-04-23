import {
  buildPlaceDetailUrl,
  getPlacePrice,
  placeTypeToLabel,
  stripHtml,
  type ChairLocationPlace,
} from "@/lib/chair-location-api";

import type { ListingCardData } from "./ListingCard";

const DEFAULT_LISTING_IMAGE =
  "https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=1600&q=80";

export function mapPlaceToListingCardData(place: ChairLocationPlace): ListingCardData | null {
  const title = place.title?.trim();
  const description = stripHtml(place.description);

  if (!title || !description || /title in english/i.test(title) || title.includes("*")) return null;

  const peopleCount = Number(place.num_of_persons ?? place.max_num_of_persons ?? 1) || 1;
  const ratingStars = Number(place.average_stars ?? 0) || 0;
  const price = getPlacePrice(place.prices);
  const availability =
    place.status === "not_available" || place.status === "inactive" ? "not_available" : "available";
  const openStatus = place.is_open === false || place.open_status === "closed" ? "closed" : "open";

  return {
    availability,
    categoryLabel: placeTypeToLabel(place.place_type),
    description,
    href: buildPlaceDetailUrl(place.listing_number, place.place_type),
    imageUrl: place.primary_image || DEFAULT_LISTING_IMAGE,
    isFavorite: Boolean(place.is_favourite),
    mainPrice: price.mainPrice,
    openStatus,
    peopleCount,
    priceUnit: price.unit,
    priceValue: price.value,
    ratingStars,
    title,
  };
}

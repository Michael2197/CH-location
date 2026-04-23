import { mapPlaceToListingCardData } from "@/components/listings/mapPlaceToListingCard";

import {
  buildPlacesSearchUrl,
  type ChairLocationPlace,
} from "@/lib/chair-location-api";

import type { ListingCardData } from "@/components/listings/ListingCard";
import type { WorkspacePageConfig } from "@/lib/workspace-pages";

type SearchResultsPayload = {
  places?: ChairLocationPlace[];
};

export async function getWorkspaceListings(config: WorkspacePageConfig) {
  try {
    const response = await fetch(
      buildPlacesSearchUrl({
        category: config.category,
        limit: 4,
      }),
      {
        next: { revalidate: 300 },
      },
    );

    if (!response.ok) {
      throw new Error(`Failed with status ${response.status}`);
    }

    const payload = (await response.json()) as SearchResultsPayload;

    return (
      payload.places
        ?.map(mapPlaceToListingCardData)
        .filter((item): item is ListingCardData => item !== null)
        .slice(0, 4) ?? []
    );
  } catch {
    return [];
  }
}

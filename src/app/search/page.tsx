import { Suspense } from "react";

import { LoadingIndicator } from "@/components/LoadingIndicator";
import type { ListingCardData } from "@/components/listings/ListingCard";
import { Navbar } from "@/components/navbar/Navbar";
import { SearchListingsPage } from "@/components/pages/SearchListingsPage";
import { FooterSection } from "@/components/sections/FooterSection";
import { mapPlaceToListingCardData } from "@/components/listings/mapPlaceToListingCard";
import {
  buildAdsUrl,
  buildAmenitiesUrl,
  buildPlacesCountsUrl,
  buildPlacesSearchUrl,
  type ChairLocationAd,
  type ChairLocationAmenity,
  type ChairLocationPlace,
  type ChairLocationPlacesCount,
} from "@/lib/chair-location-api";
import { parseSearchFilters } from "@/lib/search-filters";

type SearchPageProps = {
  searchParams?: Promise<Record<string, string | string[] | undefined>>;
};

type SearchResultsPayload = {
  meta?: {
    current_page: number;
    last_page: number;
    total: number;
  };
  places?: ChairLocationPlace[];
};

type AdsPayload = {
  data?: ChairLocationAd[];
};

type AmenitiesPayload = {
  data?: ChairLocationAmenity[];
};

async function getInitialSearchData(searchParams: Record<string, string | string[] | undefined>) {
  const filters = parseSearchFilters(searchParams);
  const resultsUrl = buildPlacesSearchUrl({
    amenities: filters.amenities,
    category: filters.category,
    endDate: filters.endDate,
    limit: 12,
    maxPrice: filters.maxPrice,
    minPrice: filters.minPrice,
    name: filters.name,
    page: filters.currentPage,
    sortBy:
      filters.sortBy === "top_rated" || filters.sortBy === "highest_price" || filters.sortBy === "lowest_price"
        ? filters.sortBy
        : undefined,
    startDate: filters.startDate,
  });

  try {
    const [amenitiesResponse, countsResponse, sidebarAdsResponse, bodyAdsResponse, resultsResponse] = await Promise.all([
      fetch(buildAmenitiesUrl(), { next: { revalidate: 1800 } }),
      fetch(buildPlacesCountsUrl(), { next: { revalidate: 1800 } }),
      fetch(buildAdsUrl("website sidebar in products page"), { next: { revalidate: 1800 } }),
      fetch(buildAdsUrl("website body in products page"), { next: { revalidate: 1800 } }),
      fetch(resultsUrl, { next: { revalidate: 300 } }),
    ]);

    const amenitiesPayload = amenitiesResponse.ok
      ? ((await amenitiesResponse.json()) as AmenitiesPayload)
      : { data: [] };
    const countsPayload = countsResponse.ok
      ? ((await countsResponse.json()) as ChairLocationPlacesCount[])
      : [];
    const sidebarAdsPayload = sidebarAdsResponse.ok
      ? ((await sidebarAdsResponse.json()) as AdsPayload)
      : { data: [] };
    const bodyAdsPayload = bodyAdsResponse.ok
      ? ((await bodyAdsResponse.json()) as AdsPayload)
      : { data: [] };
    const resultsPayload = resultsResponse.ok
      ? ((await resultsResponse.json()) as SearchResultsPayload)
      : { meta: { current_page: 1, last_page: 1, total: 0 }, places: [] };

    return {
      initialAmenities: amenitiesPayload.data ?? [],
      initialBodyAds: bodyAdsPayload.data ?? [],
      initialCounts: Array.isArray(countsPayload) ? countsPayload : [],
      initialMeta: {
        currentPage: resultsPayload.meta?.current_page ?? 1,
        lastPage: resultsPayload.meta?.last_page ?? 1,
        total: resultsPayload.meta?.total ?? 0,
      },
      initialResults:
        resultsPayload.places
          ?.map(mapPlaceToListingCardData)
          .filter((item): item is ListingCardData => item !== null) ?? [],
      initialSidebarAds: sidebarAdsPayload.data ?? [],
    };
  } catch {
    return {
      initialAmenities: [],
      initialBodyAds: [],
      initialCounts: [],
      initialMeta: {
        currentPage: 1,
        lastPage: 1,
        total: 0,
      },
      initialResults: [],
      initialSidebarAds: [],
    };
  }
}

export default async function SearchPage({ searchParams }: SearchPageProps) {
  const resolvedSearchParams = searchParams ? await searchParams : {};
  const initialData = await getInitialSearchData(resolvedSearchParams);

  return (
    <div className="min-h-dvh bg-white">
      <Navbar />
      <main>
        <Suspense
          fallback={
            <div className="flex min-h-[60vh] items-center justify-center">
              <LoadingIndicator />
            </div>
          }
        >
          <SearchListingsPage {...initialData} />
        </Suspense>
        <FooterSection />
      </main>
    </div>
  );
}

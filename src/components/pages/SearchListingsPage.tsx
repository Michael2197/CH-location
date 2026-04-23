"use client";

import Image from "next/image";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";

import { LoadingIndicator } from "@/components/LoadingIndicator";
import { ListingCard, type ListingCardData } from "@/components/listings/ListingCard";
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
import { fetchJsonWithSessionCache } from "@/lib/client-fetch-cache";
import {
  buildSearchResultsCacheKey,
  parseSearchFilters,
  type SearchFilters,
} from "@/lib/search-filters";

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

function arraysEqual(a: number[], b: number[]) {
  return a.length === b.length && a.every((value, index) => value === b[index]);
}

function areFiltersEqual(a: SearchFilters, b: SearchFilters) {
  return (
    a.category === b.category &&
    a.currentPage === b.currentPage &&
    a.endDate === b.endDate &&
    a.maxPrice === b.maxPrice &&
    a.minPrice === b.minPrice &&
    a.name === b.name &&
    a.sortBy === b.sortBy &&
    a.startDate === b.startDate &&
    arraysEqual(a.amenities, b.amenities)
  );
}

function categoryLabel(category: string) {
  switch (category) {
    case "private_office":
      return "Private Office";
    case "meeting_room":
      return "Meeting Room";
    case "shared_area":
      return "Shared Area";
    case "dedicated_disk":
      return "Dedicated Desk";
    default:
      return "All";
  }
}

type SearchListingsPageProps = {
  initialAmenities?: ChairLocationAmenity[];
  initialBodyAds?: ChairLocationAd[];
  initialCounts?: ChairLocationPlacesCount[];
  initialMeta?: {
    currentPage: number;
    lastPage: number;
    total: number;
  };
  initialResults?: ListingCardData[];
  initialSidebarAds?: ChairLocationAd[];
};

export function SearchListingsPage({
  initialAmenities = [],
  initialBodyAds = [],
  initialCounts = [],
  initialMeta,
  initialResults = [],
  initialSidebarAds = [],
}: SearchListingsPageProps) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const scrollRef = useRef<HTMLDivElement | null>(null);

  const urlFilters = useMemo(() => parseSearchFilters(searchParams), [searchParams]);
  const hasInitialStaticData = initialAmenities.length > 0 || initialCounts.length > 0 || initialSidebarAds.length > 0 || initialBodyAds.length > 0;
  const hasInitialResults = Boolean(initialMeta);
  const skipInitialResultsFetch = useRef(hasInitialResults);
  const [filters, setFilters] = useState<SearchFilters>(urlFilters);
  const [isFilterPanelOpen, setIsFilterPanelOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(!hasInitialResults);
  const [error, setError] = useState<string | null>(null);
  const [counts, setCounts] = useState<ChairLocationPlacesCount[]>(initialCounts);
  const [amenities, setAmenities] = useState<ChairLocationAmenity[]>(initialAmenities);
  const [sidebarAds, setSidebarAds] = useState<ChairLocationAd[]>(initialSidebarAds);
  const [bodyAds, setBodyAds] = useState<ChairLocationAd[]>(initialBodyAds);
  const [results, setResults] = useState<ListingCardData[]>(initialResults);
  const [meta, setMeta] = useState(
    initialMeta ?? { currentPage: 1, lastPage: 1, total: 0 },
  );

  useEffect(() => {
    if (!areFiltersEqual(filters, urlFilters)) {
      setFilters(urlFilters);
    }
  }, [filters, urlFilters]);

  useEffect(() => {
    const params = new URLSearchParams();

    if (filters.category) params.set("category", filters.category);
    if (filters.name) params.set("name", filters.name);
    if (filters.amenities.length) params.set("amenities", `[${filters.amenities.join(",")}]`);
    if (filters.sortBy) params.set("sort_by", filters.sortBy);
    if (filters.startDate) params.set("start_date", filters.startDate);
    if (filters.endDate) params.set("end_date", filters.endDate);
    if (filters.minPrice) params.set("min_price", filters.minPrice);
    if (filters.maxPrice) params.set("max_price", filters.maxPrice);
    if (filters.currentPage > 1) params.set("current_page", String(filters.currentPage));

    const nextUrl = params.toString() ? `${pathname}?${params.toString()}` : pathname;
    router.replace(nextUrl, { scroll: false });
  }, [filters, pathname, router]);

  useEffect(() => {
    if (hasInitialStaticData) {
      return;
    }

    const controller = new AbortController();

    async function loadStaticFilters() {
      try {
        const [amenitiesPayload, countsPayload, sidebarAdsPayload, bodyAdsPayload] = await Promise.all([
          fetchJsonWithSessionCache<AmenitiesPayload>(buildAmenitiesUrl(), {
            cacheKey: "search:amenities:en",
            ttlMs: 30 * 60 * 1000,
          }),
          fetchJsonWithSessionCache<ChairLocationPlacesCount[]>(buildPlacesCountsUrl(), {
            cacheKey: "search:counts:en",
            ttlMs: 30 * 60 * 1000,
          }),
          fetchJsonWithSessionCache<AdsPayload>(buildAdsUrl("website sidebar in products page"), {
            cacheKey: "search:ads:sidebar:en",
            ttlMs: 30 * 60 * 1000,
          }),
          fetchJsonWithSessionCache<AdsPayload>(buildAdsUrl("website body in products page"), {
            cacheKey: "search:ads:body:en",
            ttlMs: 30 * 60 * 1000,
          }),
        ]);

        if (!controller.signal.aborted) {
          setAmenities(amenitiesPayload.data ?? []);
          setCounts(Array.isArray(countsPayload) ? countsPayload : []);
          setSidebarAds(sidebarAdsPayload.data ?? []);
          setBodyAds(bodyAdsPayload.data ?? []);
        }
      } catch {}
    }

    void loadStaticFilters();

    return () => controller.abort();
  }, [hasInitialStaticData]);

  useEffect(() => {
    if (skipInitialResultsFetch.current) {
      skipInitialResultsFetch.current = false;
      return;
    }

    const controller = new AbortController();
    const timeout = window.setTimeout(async () => {
      setIsLoading(true);
      setError(null);

      try {
        const searchUrl = buildPlacesSearchUrl({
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

        const payload = await fetchJsonWithSessionCache<SearchResultsPayload>(
          searchUrl,
          {
            cacheKey: `search:results:${buildSearchResultsCacheKey(filters)}`,
            ttlMs: 5 * 60 * 1000,
          },
        );
        const places = payload.places ?? [];
        const mappedResults = places
          .map(mapPlaceToListingCardData)
          .filter((item): item is ListingCardData => item !== null);

        if (!controller.signal.aborted) {
          setResults(mappedResults);
          setMeta({
            currentPage: payload.meta?.current_page ?? 1,
            lastPage: payload.meta?.last_page ?? 1,
            total: payload.meta?.total ?? mappedResults.length,
          });
          setIsLoading(false);
        }
      } catch (fetchError) {
        if (!controller.signal.aborted) {
          setError(fetchError instanceof Error ? fetchError.message : "Something went wrong");
          setResults([]);
          setMeta({ currentPage: 1, lastPage: 1, total: 0 });
          setIsLoading(false);
        }
      }
    }, 250);

    return () => {
      controller.abort();
      window.clearTimeout(timeout);
    };
  }, [filters]);

  const topResults = results.slice(0, 3);
  const bottomResults = results.slice(3);
  const totalCount = counts.reduce((sum, item) => sum + item.count, 0);

  const categories = [
    { title: "All", type: "", number: totalCount },
    { title: "Private Office", type: "private_office", number: counts.find((item) => item.place_type === "private_office")?.count ?? 0 },
    { title: "Meeting Room", type: "meeting_room", number: counts.find((item) => item.place_type === "meeting_room")?.count ?? 0 },
    { title: "Shared Area", type: "shared_area", number: counts.find((item) => item.place_type === "shared_area")?.count ?? 0 },
    { title: "Dedicated Desk", type: "dedicated_disk", number: counts.find((item) => item.place_type === "dedicated_disk")?.count ?? 0 },
  ];

  const sortOptions = [
    { title: "Top Rated", type: "top_rated" },
    { title: "Highest Price", type: "highest_price" },
    { title: "Lowest Price", type: "lowest_price" },
  ];

  function updateFilter<K extends keyof SearchFilters>(key: K, value: SearchFilters[K]) {
    setFilters((current) => ({
      ...current,
      [key]: value,
      currentPage: key === "currentPage" ? (value as number) : 1,
    }));
  }

  function toggleAmenity(id: number, checked: boolean) {
    setFilters((current) => ({
      ...current,
      amenities: checked ? [...current.amenities, id] : current.amenities.filter((value) => value !== id),
      currentPage: 1,
    }));
  }

  return (
    <>
      <div className="mx-auto mt-10 flex max-w-[1300px] flex-col items-start justify-between px-5 lg:flex-row">
        <button
          className="fixed left-4 top-[5.5rem] z-[29] rounded bg-[#7c9a82] px-2 py-1 text-white lg:hidden"
          onClick={() => setIsFilterPanelOpen((value) => !value)}
          type="button"
        >
          {isFilterPanelOpen ? <i className="bx bx-x text-xl" /> : <i className="bx bx-filter-alt text-xl" />}
        </button>

        <section
          className={`fixed left-0 top-0 z-[28] mb-3 h-full w-[70%] !bg-transparent transition-transform duration-300 sm:w-[50%] md:w-[40%] lg:static lg:w-[24%] ${
            isFilterPanelOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
          }`}
          style={{ marginTop: "50px" }}
        >
          <div className="mb-5 rounded-2xl bg-[#FCF7F3] shadow-lg">
            <div className="rounded-xl p-5">
              <h1 className="relative pb-1.5 text-2xl font-bold text-[#365327] after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-[58px] after:bg-[#365327]">
                Filters
              </h1>

              <div className="mt-5 py-3 text-gray-500">
                <h2 className="mb-3 border-b pb-1 text-sm font-semibold md:text-base">Category</h2>
                {categories.map((category, index) => (
                  <div key={category.type || "all"} className="my-2 flex items-center gap-2 text-sm lg:text-sm">
                    <input
                      type="radio"
                      id={`filter-${index}`}
                      name="category"
                      checked={filters.category === category.type}
                      onChange={() => updateFilter("category", category.type)}
                    />
                    <label htmlFor={`filter-${index}`} className="flex-1 cursor-pointer">
                      {category.title}
                    </label>
                    <p className="text-gray-600">{category.number}</p>
                  </div>
                ))}
              </div>

              <div className="py-3 text-gray-500">
                <h2 className="mb-3 border-b pb-1 text-sm font-semibold md:text-base">Price Range</h2>
                <div className="flex gap-4">
                  <div className="w-[46%] flex-1 text-xs lg:text-sm">
                    <label htmlFor="price-from" className="mb-1 block text-gray-600">
                      From
                    </label>
                    <div className="max-w-full rounded-xl border px-2 py-2">
                      <input
                        type="text"
                        id="price-from"
                        placeholder="0"
                        className="PriceRange w-1/2 flex-grow bg-transparent outline-none"
                        value={filters.minPrice}
                        onChange={(event) => updateFilter("minPrice", event.target.value.replace(/[^0-9]/g, ""))}
                      />
                      <span className="ml-1 text-xs text-gray-500">SAR</span>
                    </div>
                  </div>

                  <div className="w-[46%] flex-1 text-xs lg:text-sm">
                    <label htmlFor="price-to" className="mb-1 block text-gray-600">
                      To
                    </label>
                    <div className="flex items-center rounded-xl border px-2 py-2">
                      <input
                        type="text"
                        id="price-to"
                        placeholder="0"
                        className="PriceRange w-1/2 flex-grow bg-transparent outline-none"
                        value={filters.maxPrice}
                        onChange={(event) => updateFilter("maxPrice", event.target.value.replace(/[^0-9]/g, ""))}
                      />
                      <span className="ml-1 text-xs text-gray-500">SAR</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="py-3 text-gray-500">
                <h2 className="mb-3 border-b pb-1 text-sm font-semibold md:text-base">Range Date</h2>
                <div className="flex gap-4">
                  <div className="w-[49%] flex-1 text-xs lg:text-sm">
                    <label htmlFor="start-date" className="mb-1 block text-gray-600">
                      Start Date
                    </label>
                    <div className="cursor-pointer rounded-xl border px-0.5 py-2">
                      <input
                        type="date"
                        id="start-date"
                        className="PriceRange w-full cursor-pointer bg-transparent outline-none"
                        value={filters.startDate}
                        onChange={(event) => updateFilter("startDate", event.target.value)}
                      />
                    </div>
                  </div>

                  <div className="w-[49%] flex-1 text-xs lg:text-sm">
                    <label htmlFor="end-date" className="mb-1 block text-gray-600">
                      End Date
                    </label>
                    <div className="cursor-pointer rounded-xl border px-0.5 py-2">
                      <input
                        type="date"
                        id="end-date"
                        className="PriceRange w-full cursor-pointer bg-transparent outline-none"
                        value={filters.endDate}
                        onChange={(event) => updateFilter("endDate", event.target.value)}
                      />
                    </div>
                  </div>
                </div>
              </div>

              <h2 className="mb-3 mt-3 border-b pb-1 text-sm font-semibold text-gray-500 md:text-base">Amenities</h2>
              <div className="grid grid-cols-2 gap-x-2 pb-3 text-xs lg:text-sm">
                {amenities.map((amenity, index) => {
                  const isSelected = filters.amenities.includes(amenity.id);

                  return (
                    <div
                      key={amenity.id}
                      className={`relative my-2 flex cursor-pointer items-center gap-2 rounded-md border p-1.5 text-white transition ${
                        isSelected ? "bg-[#365327]/50" : "bg-[#907D78]/50"
                      }`}
                    >
                      {isSelected ? <i className="bx bx-check block text-sm" /> : null}
                      <label htmlFor={`amenities-${index}`} className="w-full flex-1 cursor-pointer overflow-hidden whitespace-nowrap font-medium">
                        <div>
                          <input
                            type="checkbox"
                            id={`amenities-${index}`}
                            className="absolute w-4 h-4 opacity-0"
                            checked={isSelected}
                            onChange={(event) => toggleAmenity(amenity.id, event.target.checked)}
                          />
                          {amenity.name}
                        </div>
                      </label>
                    </div>
                  );
                })}
              </div>

              <div className="py-3 text-xs text-gray-500 lg:text-sm">
                <h2 className="mb-3 border-b pb-1 text-sm font-semibold md:text-base">Rating Price</h2>
                {sortOptions.map((option, index) => (
                  <div key={option.type} className="my-2 flex items-center gap-5">
                    <label htmlFor={`sort_by-${index}`} className="flex flex-1 cursor-pointer items-end">
                      {option.title}
                    </label>
                    <input
                      type="radio"
                      className="h-4 w-4"
                      id={`sort_by-${index}`}
                      value={option.type}
                      checked={filters.sortBy === option.type}
                      onChange={(event) => updateFilter("sortBy", event.target.value)}
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>

          {sidebarAds.map((ad, index) => (
            <div key={`${ad.image}-${index}`} className="relative mb-[63px] mt-3 overflow-hidden rounded-2xl md:mb-0">
              <Image
                width={300}
                height={500}
                src={ad.image || "/explore/phone-app.png"}
                alt={ad.title || "Ad"}
                className="h-auto w-full"
                sizes="(max-width: 1024px) 50vw, 24vw"
              />
              <div className="absolute left-0 top-0 h-full w-full bg-black/20" />
            </div>
          ))}
        </section>

        <section className="w-full lg:w-[74%]" style={{ marginTop: "50px" }} ref={scrollRef}>
          <div className="mb-5 flex items-center justify-between lg:mt-0">
            <div className="flex w-full items-center justify-start rounded-xl bg-[#FCF7F3] px-3 py-1 md:w-full">
              <i className="bx bx-search text-xl text-gray-400" />
              <input
                type="text"
                value={filters.name}
                className="mx-2 w-full bg-transparent p-2 text-start text-xs outline-none md:text-sm"
                placeholder="What are you looking for..."
                onChange={(event) => updateFilter("name", event.target.value)}
              />
            </div>
          </div>

          {error ? <h1 className="w-full text-center text-red-500">{error}</h1> : null}

          {isLoading ? (
            <div className="flex items-center justify-center">
              <LoadingIndicator />
            </div>
          ) : (
            <>
              <div className="mb-4 flex items-center justify-between gap-3 text-sm text-[#365327]/80">
                <div>
                  {categoryLabel(filters.category)}
                  {meta.total ? `: ${meta.total} Records` : ""}
                </div>
              </div>

              <div className="my-3 grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-3">
                {topResults.map((item) => (
                  <ListingCard key={`${item.title}-${item.href}`} data={item} />
                ))}
              </div>

              {bodyAds.map((ad, index) => (
                <div key={`${ad.image}-${index}`} className="mb-4 w-full">
                  <div className="h-full overflow-hidden rounded-2xl border-2 border-gray-200 border-opacity-60">
                    <div className="relative w-full cursor-pointer">
                      <Image
                        className="w-full"
                        src={ad.image || "/explore/phone-app.png"}
                        width={1500}
                        height={300}
                        alt={ad.title || "Ad"}
                        sizes="100vw"
                      />
                      <div className="absolute left-0 top-0 h-full w-full bg-black/25" />
                    </div>
                  </div>
                </div>
              ))}

              <div className="my-3 grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-3">
                {bottomResults.map((item) => (
                  <ListingCard key={`${item.title}-${item.href}`} data={item} />
                ))}
              </div>

              {!results.length ? <p className="text-center text-gray-500">No data found</p> : null}

              {results.length ? (
                <div className="w-full bg-white">
                  <div className="container mx-auto flex flex-col items-center space-y-6 px-1 py-5 sm:flex-row sm:justify-between sm:space-y-0">
                    <div className="mx-2 flex">
                      <button
                        type="button"
                        className={`mx-1 flex items-center justify-center px-4 py-2 text-gray-500 transition ${
                          filters.currentPage === 1 ? "cursor-not-allowed" : "hover:bg-[#365327]/50 hover:text-white"
                        }`}
                        onClick={() => {
                          if (filters.currentPage > 1) {
                            updateFilter("currentPage", filters.currentPage - 1);
                            scrollRef.current?.scrollIntoView({ behavior: "smooth" });
                          }
                        }}
                      >
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                          <path
                            fillRule="evenodd"
                            d="M12.707 5.293a1 1 0 010 1.414L9.414 10l3.293 3.293a1 1 0 01-1.414 1.414l-4-4a1 1 0 010-1.414l4-4a1 1 0 011.414 0z"
                            clipRule="evenodd"
                          />
                        </svg>
                      </button>

                      {Array.from({ length: meta.lastPage }, (_, index) => index + 1).map((page) => {
                        const isVisible =
                          page === 1 ||
                          page === meta.lastPage ||
                          (page >= filters.currentPage - 1 && page <= filters.currentPage + 1);

                        if (!isVisible) {
                          if (page === 2 || page === meta.lastPage - 1) {
                            return (
                              <span key={page} className="mx-1 px-4 py-1 text-gray-700">
                                ...
                              </span>
                            );
                          }

                          return null;
                        }

                        return (
                          <button
                            key={page}
                            type="button"
                            className={`mx-1 inline-flex items-center justify-center rounded-lg px-4 py-1 transition ${
                              page === filters.currentPage ? "bg-[#365327]/50 text-white" : "text-gray-700 hover:bg-gray-100"
                            }`}
                            onClick={() => {
                              updateFilter("currentPage", page);
                              scrollRef.current?.scrollIntoView({ behavior: "smooth" });
                            }}
                          >
                            {page}
                          </button>
                        );
                      })}

                      <button
                        type="button"
                        className={`mx-1 flex items-center justify-center px-4 py-2 text-gray-500 transition ${
                          filters.currentPage >= meta.lastPage ? "cursor-not-allowed" : "hover:bg-[#365327]/50 hover:text-white"
                        }`}
                        onClick={() => {
                          if (filters.currentPage < meta.lastPage) {
                            updateFilter("currentPage", filters.currentPage + 1);
                            scrollRef.current?.scrollIntoView({ behavior: "smooth" });
                          }
                        }}
                      >
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                          <path
                            fillRule="evenodd"
                            d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z"
                            clipRule="evenodd"
                          />
                        </svg>
                      </button>
                    </div>

                    <div className="text-[#365327]/80">
                      <span className="font-medium text-gray-700">
                        {meta.currentPage} - {meta.lastPage}
                      </span>{" "}
                      of {meta.total} Records
                    </div>
                  </div>
                </div>
              ) : null}
            </>
          )}
        </section>
      </div>
    </>
  );
}

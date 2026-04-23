"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

import { fetchJsonWithSessionCache } from "@/lib/client-fetch-cache";
import { buildPlacesUrl, type ChairLocationPlace } from "@/lib/chair-location-api";

import { ListingCard, type ListingCardData } from "./ListingCard";
import { mapPlaceToListingCardData } from "./mapPlaceToListingCard";

type ApiListingSectionProps = {
  backgroundClassName: string;
  fallbackData: ListingCardData[];
  initialData?: ListingCardData[];
  queryType?: string;
  showMoreHref: string;
  title: string;
};

type PlacesPayload = {
  data?: ChairLocationPlace[];
};

export function ApiListingSection({
  backgroundClassName,
  fallbackData,
  initialData,
  queryType,
  showMoreHref,
  title,
}: ApiListingSectionProps) {
  const [items, setItems] = useState<ListingCardData[]>(initialData?.length ? initialData : fallbackData);

  useEffect(() => {
    if (initialData?.length) {
      return;
    }

    const controller = new AbortController();

    async function loadPlaces() {
      try {
        const payload = await fetchJsonWithSessionCache<PlacesPayload>(buildPlacesUrl({ limit: 4, type: queryType }), {
          cacheKey: `places:${queryType ?? "latest"}:4`,
          ttlMs: 10 * 60 * 1000,
        });
        const normalized =
          payload.data
            ?.map(mapPlaceToListingCardData)
            .filter((item): item is ListingCardData => item !== null) ?? [];

        if (!controller.signal.aborted && normalized.length > 0) {
          setItems(normalized.slice(0, 4));
        }
      } catch {
        if (!controller.signal.aborted) {
          setItems(fallbackData);
        }
      }
    }

    void loadPlaces();

    return () => controller.abort();
  }, [fallbackData, initialData, queryType]);

  return (
    <section className={backgroundClassName}>
      <div className="mx-auto max-w-[1300px]">
        <div className="mx-auto w-full">
          <div className="mb-6 flex w-full flex-col gap-3 md:mb-10 md:flex-row md:items-start md:justify-between">
            <div>
              <h2 className="text-[26px] font-semibold leading-tight md:text-3xl">{title}</h2>
              <p className="text-xs text-gray-500 md:text-sm">Check our latest listings</p>
            </div>

            <Link href={showMoreHref} className="flex w-fit cursor-pointer items-center self-start">
              <span className="text-sm hover:underline md:text-base">Show More</span>
              <i className="bx bx-chevron-right mr-1 text-2xl text-[#597e46] animat-left" />
            </Link>
          </div>

          <div className="my-3 grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-5 lg:grid-cols-3 xl:grid-cols-4">
            {items.map((item) => (
              <ListingCard key={`${item.title}-${item.href}`} data={item} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

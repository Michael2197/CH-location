"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

import { fetchJsonWithSessionCache } from "@/lib/client-fetch-cache";
type FeaturedType = "Shared Area" | "Private Office" | "Meeting Room" | "Dedicated Disk";

type ApiAmenity = {
  id?: number;
  name: string;
};

type ApiPrices = {
  day?: string | null;
  has_offer?: boolean;
  hour?: string | null;
  main_price?: string | null;
  month?: string | null;
};

type ApiListing = {
  amenities?: ApiAmenity[];
  description?: string;
  listing_number?: string;
  place_type?: string;
  prices?: ApiPrices;
  primary_image?: string;
  title?: string;
};

type FeaturedListing = {
  amenities: string[];
  description: string;
  detailUrl: string;
  imageUrl: string;
  placeTypeLabel: string;
  priceMain: string | null;
  priceUnit: "Hour" | "Day" | "Month";
  priceValue: string;
  title: string;
};

const tabs: Array<{ icon: string; label: string; type: FeaturedType }> = [
  { label: "Shared Area", type: "Shared Area", icon: "/icons/shared-space.svg" },
  { label: "Private Offices", type: "Private Office", icon: "/icons/private-offices.svg" },
  { label: "Meeting Rooms", type: "Meeting Room", icon: "/icons/meeting-rooms.svg" },
  { label: "Dedicated Desk", type: "Dedicated Disk", icon: "/icons/dedicated-desk.svg" },
];

const fallbackListings: Record<FeaturedType, FeaturedListing> = {
  "Shared Area": {
    title: "Shared Coworking Spaces",
    placeTypeLabel: "Shared Area",
    description:
      "Stop going to Coffee shops to accomplish your work, they are always crowded and noisy, Work environment and vibes are the key success facto...",
    amenities: ["Commercial license", "High Speed Internet", "Major Street", "Business Hub", "Transportation"],
    priceValue: "17.25",
    priceMain: null,
    priceUnit: "Hour",
    imageUrl: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1800&q=80",
    detailUrl: "#",
  },
  "Private Office": {
    title: "Lawyer Private Office",
    placeTypeLabel: "Private Office",
    description:
      "Being every client is very critical job, your clients need quiet private office to confess and express details...",
    amenities: ["Commercial license", "High Speed Internet", "Business Hub", "Transportation"],
    priceValue: "2,799.00",
    priceMain: null,
    priceUnit: "Month",
    imageUrl: "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=1800&q=80",
    detailUrl: "#",
  },
  "Meeting Room": {
    title: "Small Meeting Room",
    placeTypeLabel: "Meeting Room",
    description:
      "A cozy, quiet space designed for focused study or small meetings. This room comfortably seats a small group...",
    amenities: ["High Speed Internet", "Major Street", "Business Hub", "Transportation"],
    priceValue: "50.00",
    priceMain: null,
    priceUnit: "Hour",
    imageUrl: "https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=1800&q=80",
    detailUrl: "#",
  },
  "Dedicated Disk": {
    title: "01 Dedicated desk",
    placeTypeLabel: "Dedicated Desk",
    description:
      "Our dedicated desk offers professional, private, permanent workspace within our shared-area which provides comfort...",
    amenities: ["High Speed Internet", "Major Street", "Business Hub", "Transportation"],
    priceValue: "75.00",
    priceMain: null,
    priceUnit: "Day",
    imageUrl: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1800&q=80",
    detailUrl: "#",
  },
};

function stripHtml(value: string) {
  return value.replace(/<[^>]*>/g, " ").replace(/&nbsp;/gi, " ").replace(/\s+/g, " ").trim();
}

function truncateText(value: string, limit: number) {
  if (value.length <= limit) return value;
  return `${value.slice(0, limit).trim()}...`;
}

function getUnitAndPrice(prices?: ApiPrices) {
  if (prices?.hour) return { unit: "Hour" as const, value: prices.hour };
  if (prices?.day) return { unit: "Day" as const, value: prices.day };
  if (prices?.month) return { unit: "Month" as const, value: prices.month };

  return { unit: "Hour" as const, value: "0.00" };
}

function getPlaceTypeLabel(placeType?: string) {
  switch (placeType) {
    case "shared_area":
      return "Shared Area";
    case "private_office":
      return "Private Office";
    case "meeting_room":
      return "Meeting Room";
    case "dedicated_disk":
      return "Dedicated Desk";
    default:
      return "Shared Area";
  }
}

function getDetailUrl(item?: ApiListing) {
  if (!item?.place_type || !item?.listing_number) return "#";
  return `https://chairlocation.com/en/${item.place_type.replace(/_/g, "-")}/${item.listing_number}`;
}

function normalizeListing(item: ApiListing): FeaturedListing | null {
  const title = item.title?.trim() ?? "";
  const description = stripHtml(item.description ?? "");
  const amenities = (item.amenities ?? []).map((amenity) => amenity.name).filter(Boolean);
  const { unit, value } = getUnitAndPrice(item.prices);

  if (!title || /title in english/i.test(title) || title.includes("*")) {
    return null;
  }

  return {
    title,
    placeTypeLabel: getPlaceTypeLabel(item.place_type),
    description: truncateText(description, 150),
    amenities,
    priceValue: value,
    priceMain: item.prices?.has_offer ? item.prices.main_price ?? null : null,
    priceUnit: unit,
    imageUrl: item.primary_image || fallbackListings["Shared Area"].imageUrl,
    detailUrl: getDetailUrl(item),
  };
}

export function FeaturedListingSection() {
  const [selectedType, setSelectedType] = useState<FeaturedType>("Shared Area");
  const [cachedListings, setCachedListings] = useState<Partial<Record<FeaturedType, FeaturedListing>>>({});
  const [loadingTypes, setLoadingTypes] = useState<Partial<Record<FeaturedType, boolean>>>({});
  const selectedListing = cachedListings[selectedType];
  const isSelectedTypeLoading = Boolean(loadingTypes[selectedType]);

  useEffect(() => {
    if (selectedListing || isSelectedTypeLoading) return;

    const controller = new AbortController();

    async function loadFeaturedListing() {
      setLoadingTypes((current) => ({ ...current, [selectedType]: true }));

      try {
        const payload = await fetchJsonWithSessionCache<{ data?: ApiListing[] }>(
          `https://api.chairlocation.com/api/places?type=${encodeURIComponent(selectedType)}&limit=1&locationid=2&lang=en`,
          {
            cacheKey: `featured:${selectedType}`,
            ttlMs: 10 * 60 * 1000,
          },
        );
        const normalized = payload.data?.[0] ? normalizeListing(payload.data[0]) : null;

        setCachedListings((current) => ({
          ...current,
          [selectedType]: normalized ?? fallbackListings[selectedType],
        }));
      } catch {
        if (!controller.signal.aborted) {
          setCachedListings((current) => ({
            ...current,
            [selectedType]: fallbackListings[selectedType],
          }));
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoadingTypes((current) => ({ ...current, [selectedType]: false }));
        }
      }
    }

    void loadFeaturedListing();

    return () => controller.abort();
  }, [isSelectedTypeLoading, selectedListing, selectedType]);

  const currentListing = selectedListing ?? fallbackListings[selectedType];
  const isLoading = Boolean(isSelectedTypeLoading && !selectedListing);

  return (
    <section className="py-14 md:py-16">
      <div className="container-page">
        <div className="relative mx-auto w-full max-w-[1300px] rounded-[24px] bg-[#FDF8F2] p-2 md:rounded-[30px] md:p-6 xl:p-8">
          <div className="absolute left-1/2 top-0 w-[calc(100%-24px)] max-w-[1000px] -translate-x-1/2 -translate-y-1/2 px-2 md:w-auto md:px-0">
            <div className="hide-scrollbar flex items-center gap-x-1 overflow-x-auto rounded-[28px] bg-[#365327] px-1 py-2 md:gap-x-2 md:px-4 md:py-3 xl:gap-x-3 xl:px-5">
              {tabs.map((tab) => {
              const isActive = selectedType === tab.type;

              return (
                <button
                  key={tab.type}
                  type="button"
                  onClick={() => setSelectedType(tab.type)}
                  className={`flex min-w-max shrink-0 items-center justify-center rounded-2xl px-3 py-2 text-[11px] md:px-3 md:text-[13px] xl:px-4 xl:text-sm lg:flex-row lg:py-2 ${
                    isActive ? "bg-white/70 text-black" : "bg-[#7C9A82]/20 text-white"
                  }`}
                >
                  <span className="mr-1 shrink-0">
                    <Image
                      src={tab.icon}
                      alt=""
                      width={20}
                      height={20}
                      className={isActive ? "h-5 w-5" : "h-5 w-5 brightness-0 invert"}
                    />
                  </span>
                  <span className="whitespace-nowrap">{tab.label}</span>
                </button>
              );
              })}
            </div>
          </div>

          <h2 className="mt-16 text-lg font-light uppercase md:mt-5 md:text-xl">Latest Listings</h2>
          <p className="mt-2.5 text-xs capitalize xl:text-sm">Check our latest listings</p>

          {isLoading ? (
            <div className="flex h-[450px] items-center justify-center">
              <div className="h-10 w-10 animate-spin rounded-full border-4 border-[#d8cec4] border-t-[#365327]" />
            </div>
          ) : (
            <div className="flex flex-wrap items-center justify-between xl:min-h-[400px]">
              <div className="mt-5 w-full xl:w-[44%]">
                <div>
                  <h3 className="text-[28px] font-semibold leading-tight md:text-3xl">{currentListing.title}</h3>
                  <p className="my-3 text-lg font-medium capitalize md:text-xl">{`((${currentListing.placeTypeLabel}))`}</p>
                  <p className="text-xs font-semibold leading-5">{currentListing.description}</p>
                </div>

                <ul className="mb-5 mt-4 list-none space-y-5 md:space-y-0">
                  <h4 className="mb-2 text-sm font-semibold capitalize text-[#B49D97]">Amenities :</h4>
                  {currentListing.amenities.map((amenity) => (
                    <li key={amenity} className="mb-1 flex items-center text-sm">
                      <span className="mx-2 h-2.5 w-2.5 rounded-full bg-[#B49D97]" />
                      {amenity}
                    </li>
                  ))}
                </ul>

                <hr className="my-1 mb-2 h-[1px] w-[150px] bg-gray-300" />

                <div className="flex items-center text-sm">
                  <Image
                    src="/featured-discount.svg"
                    alt=""
                    width={20}
                    height={20}
                    className="mr-1 h-5 w-5"
                  />
                  <p>
                    Price Starting From
                    {currentListing.priceMain ? (
                      <span className="mx-1 text-gray-400 line-through">{currentListing.priceMain} SAR</span>
                    ) : null}
                    <b>{` ${currentListing.priceValue} SAR`}</b>/{currentListing.priceUnit}
                  </p>
                </div>

                <div className="mt-8 flex flex-wrap items-center gap-2">
                  <a
                    href={currentListing.detailUrl}
                    className="mx-1 inline-flex min-w-[120px] justify-center rounded-[10px] bg-[#365327] px-5 py-2.5 text-xs text-white transition-colors hover:bg-[#2c4520] md:px-10 md:text-sm"
                  >
                    Book Now
                  </a>
                  <a
                    href={currentListing.detailUrl}
                    className="mx-1 inline-flex min-w-[120px] justify-center rounded-[10px] border border-[#365327] px-5 py-2.5 text-xs text-[#365327] transition-colors hover:bg-[#365327] hover:text-white md:px-10 md:text-sm"
                  >
                    Learn More
                  </a>
                </div>
              </div>

              <div className="mt-5 w-full xl:w-[44%]">
                <Image
                  className="h-auto w-full rounded-[24px] object-cover md:max-h-[360px] md:rounded-3xl xl:max-h-[400px]"
                  alt={currentListing.title}
                  src={currentListing.imageUrl}
                  width={600}
                  height={400}
                  loading="lazy"
                  quality={100}
                />
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

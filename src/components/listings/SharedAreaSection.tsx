import { ApiListingSection } from "./ApiListingSection";
import type { ListingCardData } from "./ListingCard";
import { getHomeListingCards } from "@/lib/home-data";

const fallbackData: ListingCardData[] = [
  {
    availability: "available",
    categoryLabel: "Shared Area",
    title: "Shared Coworking Spaces",
    ratingStars: 0,
    description: "Stop going to coffee shops to accomplish your work; they are always crowded and noisy.",
    peopleCount: 22,
    openStatus: "open",
    priceValue: "7.25",
    priceUnit: "Hour",
    imageUrl:
      "https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=1600&q=80",
    href: "#",
  },
];

export async function SharedAreaSection() {
  const initialData = await getHomeListingCards("Shared Area", 4);

  return (
    <ApiListingSection
      title="Shared Area In Jeddah"
      queryType="Shared Area"
      showMoreHref="/workspaces/shared-area-in-jeddah"
      initialData={initialData}
      fallbackData={fallbackData}
      backgroundClassName="-mr-[9px] -ml-[9px] w-[calc(100%+20px)] bg-neutral-50 px-5 py-16 md:-mr-[18px] md:-ml-[22px] md:w-[calc(100%+40px)] md:px-[45px] lg:-mr-[95px] lg:-ml-[95px] lg:w-[calc(100%+190px)] lg:px-[95px]"
    />
  );
}

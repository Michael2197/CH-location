import { ApiListingSection } from "./ApiListingSection";
import type { ListingCardData } from "./ListingCard";
import { getHomeListingCards } from "@/lib/home-data";

const fallbackData: ListingCardData[] = [
  {
    availability: "available",
    categoryLabel: "Dedicated Desk",
    title: "01 Dedicated desk",
    ratingStars: 0,
    description:
      "Our dedicated desk offers professional, private, permanent workspace within our shared-area which provides comfort.",
    peopleCount: 1,
    openStatus: "open",
    priceValue: "75.00",
    priceUnit: "Day",
    imageUrl:
      "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1600&q=80",
    href: "#",
  },
  {
    availability: "available",
    categoryLabel: "Dedicated Desk",
    title: "02 Dedicated desk",
    ratingStars: 0,
    description:
      "Our dedicated desk offers professional, private, permanent workspace within our shared-area which provides comfort.",
    peopleCount: 1,
    openStatus: "open",
    priceValue: "75.00",
    priceUnit: "Day",
    imageUrl:
      "https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=1600&q=80",
    href: "#",
  },
  {
    availability: "available",
    categoryLabel: "Dedicated Desk",
    title: "03 Dedicated desk",
    ratingStars: 0,
    description:
      "Our dedicated desk offers professional, private, permanent workspace within our shared-area which provides comfort.",
    peopleCount: 1,
    openStatus: "open",
    priceValue: "75.00",
    priceUnit: "Day",
    imageUrl:
      "https://images.unsplash.com/photo-1556761175-4b46a572b786?auto=format&fit=crop&w=1600&q=80",
    href: "#",
  },
  {
    availability: "not_available",
    categoryLabel: "Dedicated Desk",
    title: "04 Dedicated desk",
    ratingStars: 0,
    description:
      "Our dedicated desk offers professional, private, permanent workspace within our shared-area which provides comfort.",
    peopleCount: 1,
    openStatus: "open",
    priceValue: "75.00",
    priceUnit: "Day",
    imageUrl:
      "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=1600&q=80",
    href: "#",
  },
];

export async function DedicatedDeskSection() {
  const initialData = await getHomeListingCards("Dedicated Disk", 4);

  return (
    <ApiListingSection
      title="Dedicated Desk In Jeddah"
      queryType="Dedicated Disk"
      showMoreHref="/workspaces/dedicated-desk-in-jeddah"
      initialData={initialData}
      fallbackData={fallbackData}
      backgroundClassName="-mr-[9px] -ml-[9px] w-[calc(100%+20px)] bg-neutral-50 px-5 py-16 md:-mr-[18px] md:-ml-[22px] md:w-[calc(100%+40px)] md:px-[45px] lg:-mr-[95px] lg:-ml-[95px] lg:w-[calc(100%+190px)] lg:px-[95px]"
    />
  );
}

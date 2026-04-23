import { ApiListingSection } from "./ApiListingSection";
import type { ListingCardData } from "./ListingCard";
import { getHomeListingCards } from "@/lib/home-data";

const fallbackListings: ListingCardData[] = [
  {
    availability: "available",
    categoryLabel: "Meeting Room",
    title: "Small Meeting Room",
    ratingStars: 0,
    description:
      "A cozy, quiet space designed for focused study or small meetings. This room comfortably seats a small group.",
    peopleCount: 4,
    openStatus: "open",
    priceValue: "50.00",
    priceUnit: "Hour",
    imageUrl:
      "https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=1600&q=80",
    href: "#",
  },
  {
    availability: "not_available",
    categoryLabel: "Private Office",
    title: "Lawyer Private Office",
    ratingStars: 0,
    description:
      "Being every client is very critical job, your clients need quiet private office to confess and express details.",
    peopleCount: 1,
    openStatus: "open",
    priceValue: "2,799.00",
    priceUnit: "Month",
    imageUrl:
      "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=1600&q=80",
    href: "#",
  },
  {
    availability: "not_available",
    categoryLabel: "Private Office",
    title: "Triple or quadruple private office",
    ratingStars: 0,
    description:
      "Elevate your team's productivity in a modern, inspiring space for 3-4 person office. Perfectly designed.",
    peopleCount: 3,
    openStatus: "open",
    priceValue: "6,499.00",
    priceUnit: "Month",
    imageUrl:
      "https://images.unsplash.com/photo-1556761175-4b46a572b786?auto=format&fit=crop&w=1600&q=80",
    href: "#",
  },
  {
    availability: "available",
    categoryLabel: "Dedicated Desk",
    title: "01 Dedicated desk",
    ratingStars: 0,
    description: "Our dedicated desk offers professional, inspiring and permanent workspace within a shared-area.",
    peopleCount: 1,
    openStatus: "open",
    priceValue: "75.00",
    priceUnit: "Day",
    imageUrl:
      "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1600&q=80",
    href: "#",
  },
];

export async function LatestListingsSection() {
  const initialData = await getHomeListingCards(undefined, 4);

  return (
    <ApiListingSection
      title="Latest Listings In Jeddah"
      showMoreHref="/products"
      initialData={initialData}
      fallbackData={fallbackListings}
      backgroundClassName="-mr-[9px] -ml-[9px] w-[calc(100%+20px)] bg-transparent px-5 py-5 md:-mr-[18px] md:-ml-[22px] md:w-[calc(100%+40px)] md:px-[45px] md:py-5 lg:-mr-[95px] lg:-ml-[95px] lg:w-[calc(100%+190px)] lg:px-[95px] lg:py-[45px]"
    />
  );
}

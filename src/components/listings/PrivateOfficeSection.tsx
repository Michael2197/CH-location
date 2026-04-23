import { ApiListingSection } from "./ApiListingSection";
import type { ListingCardData } from "./ListingCard";
import { getHomeListingCards } from "@/lib/home-data";

const fallbackData: ListingCardData[] = [
  {
    availability: "not_available",
    categoryLabel: "Private Office",
    title: "Lawyer Private Office",
    ratingStars: 0,
    description:
      "Being every client is very critical job, your clients need quiet private office to confess and to express.",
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
      "Elevate your team's productivity in a modern, inspiring space designed for 3-4 people to work comfortably.",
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
    categoryLabel: "Private Office",
    title: "Executive Private Office",
    ratingStars: 0,
    description:
      "A premium, quiet office setup for focused work and private calls, ideal for consultants and executives.",
    peopleCount: 1,
    openStatus: "open",
    priceValue: "3,250.00",
    priceUnit: "Month",
    imageUrl:
      "https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=1600&q=80",
    href: "#",
  },
  {
    availability: "available",
    categoryLabel: "Private Office",
    title: "Team Private Office",
    ratingStars: 0,
    description:
      "A comfortable team office with a collaborative layout, book short term or monthly depending on your needs.",
    peopleCount: 4,
    openStatus: "open",
    priceValue: "7,250.00",
    priceUnit: "Month",
    imageUrl:
      "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1600&q=80",
    href: "#",
  },
];

export async function PrivateOfficeSection() {
  const initialData = await getHomeListingCards("Private Office", 4);

  return (
    <ApiListingSection
      title="Private Office In Jeddah"
      queryType="Private Office"
      showMoreHref="/workspaces/offices-in-jeddah"
      initialData={initialData}
      fallbackData={fallbackData}
      backgroundClassName="-mr-[9px] -ml-[9px] w-[calc(100%+20px)] bg-white px-5 py-16 md:-mr-[18px] md:-ml-[22px] md:w-[calc(100%+40px)] md:px-[45px] lg:-mr-[95px] lg:-ml-[95px] lg:w-[calc(100%+190px)] lg:px-[95px]"
    />
  );
}

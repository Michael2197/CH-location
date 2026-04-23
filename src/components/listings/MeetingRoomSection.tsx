import { ApiListingSection } from "./ApiListingSection";
import type { ListingCardData } from "./ListingCard";
import { getHomeListingCards } from "@/lib/home-data";

const fallbackData: ListingCardData[] = [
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
    availability: "available",
    categoryLabel: "Meeting Room",
    title: "Lecture Room",
    ratingStars: 0,
    description:
      "Interactive sessions are the perfect way of delivering a lecture. Enjoy our lecture room with a flexible setup.",
    peopleCount: 30,
    openStatus: "open",
    priceValue: "290.00",
    priceUnit: "Hour",
    imageUrl:
      "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=1600&q=80",
    href: "#",
  },
  {
    availability: "available",
    categoryLabel: "Meeting Room",
    title: "Master Meeting Room",
    ratingStars: 5,
    description:
      "If you fail to plan, you are planning to fail. It is all about good planning. Enjoy your ultimate space.",
    peopleCount: 12,
    openStatus: "open",
    priceValue: "183.00",
    priceUnit: "Hour",
    imageUrl:
      "https://images.unsplash.com/photo-1556761175-4b46a572b786?auto=format&fit=crop&w=1600&q=80",
    href: "#",
  },
  {
    availability: "available",
    categoryLabel: "Meeting Room",
    title: "Luxury Meeting Room",
    ratingStars: 0,
    description:
      "Creativity and brainstorming meeting room with 8 person capacity. Enjoy your ultimate premium space.",
    peopleCount: 8,
    openStatus: "open",
    priceValue: "172.50",
    priceUnit: "Hour",
    imageUrl:
      "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1600&q=80",
    href: "#",
  },
];

export async function MeetingRoomSection() {
  const initialData = await getHomeListingCards("Meeting Room", 4);

  return (
    <ApiListingSection
      title="Meeting Room In Jeddah"
      queryType="Meeting Room"
      showMoreHref="/workspaces/meeting-rooms-in-jeddah"
      initialData={initialData}
      fallbackData={fallbackData}
      backgroundClassName="-mr-[9px] -ml-[9px] w-[calc(100%+20px)] bg-white px-5 py-16 md:-mr-[18px] md:-ml-[22px] md:w-[calc(100%+40px)] md:px-[45px] lg:-mr-[95px] lg:-ml-[95px] lg:w-[calc(100%+190px)] lg:px-[95px]"
    />
  );
}

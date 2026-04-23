import { unstable_cache } from "next/cache";

import { mapPlaceToListingCardData } from "@/components/listings/mapPlaceToListingCard";

import {
  buildPlacesUrl,
  type ChairLocationPlace,
} from "@/lib/chair-location-api";
import type { ListingCardData } from "@/components/listings/ListingCard";

type PlacesPayload = {
  data?: ChairLocationPlace[];
};

type HowItWorksItem = {
  description: string;
  image: string;
  title: string;
};

type HowItWorksPayload = {
  sections?: HowItWorksItem[];
  title?: Array<{
    description?: string;
    title?: string;
  }>;
};

type DownloadLinksPayload = {
  data?: {
    "app-store"?: string;
    "play-store"?: string;
  };
};

type DownloadPromoPayload = {
  data?: Array<{
    description?: string;
    image?: string;
    title?: string;
  }>;
};

function stripHtml(value?: string) {
  return (value ?? "").replace(/<[^>]+>/g, " ").replace(/&nbsp;/gi, " ").replace(/\s+/g, " ").trim();
}

export const fallbackHowItWorksContent = {
  description:
    "Chair Location helps you search, compare, and reserve flexible workspaces in Jeddah through a simple booking journey.",
  steps: [
    {
      title: "Search and Compare",
      image:
        "https://chairlocation.s3.eu-central-1.amazonaws.com/assets/images/aboutus/1741527076_gAcnqD0o.jpg",
      description:
        "Browse the available spaces, compare the options that fit your needs, and choose the right setup.",
    },
    {
      title: "Choose the Right Office",
      image:
        "https://chairlocation.s3.eu-central-1.amazonaws.com/assets/images/aboutus/1741527076_YYI7SAuM.jpg",
      description:
        "Pick from coworking areas, meeting rooms, private offices, and dedicated desks in one place.",
    },
    {
      title: "Book Your Workspace",
      image:
        "https://chairlocation.s3.eu-central-1.amazonaws.com/assets/images/aboutus/1741527076_cLHHn12u.jpg",
      description:
        "Reserve the workspace quickly and move into a more comfortable, productive environment.",
    },
  ],
  title: "How It Works",
};

export const fallbackPromoContent = {
  appStoreLink: "#",
  description:
    "Hybrid working offers you the freedom to work closer to clients, colleagues or home.",
  image: "/explore/phone-app.png",
  playStoreLink: "#",
  title: "Explore Chair Location App",
};

export async function getHomeListingCards(
  queryType?: string,
  limit = 4,
): Promise<ListingCardData[]> {
  const cacheTag = queryType ?? "latest";

  const loader = unstable_cache(
    async () => {
      const response = await fetch(buildPlacesUrl({ limit, type: queryType }), {
        next: { revalidate: 600 },
      });

      if (!response.ok) {
        throw new Error(`Failed with status ${response.status}`);
      }

      const payload = (await response.json()) as PlacesPayload;

      return (
        payload.data
          ?.map(mapPlaceToListingCardData)
          .filter((item): item is ListingCardData => item !== null)
          .slice(0, limit) ?? []
      );
    },
    ["home-listings", cacheTag, String(limit)],
    { revalidate: 600 },
  );

  try {
    return await loader();
  } catch {
    return [];
  }
}

export async function getHowItWorksContent() {
  const loader = unstable_cache(
    async () => {
      const response = await fetch("https://api.chairlocation.com/api/how-it-works?lang=en", {
        next: { revalidate: 1800 },
      });

      if (!response.ok) {
        throw new Error(`Failed with status ${response.status}`);
      }

      const payload = (await response.json()) as HowItWorksPayload;
      const header = payload.title?.[0];
      const steps =
        payload.sections
          ?.slice(0, 3)
          .map((item) => ({
            title: item.title?.trim() || "",
            image: item.image || "",
            description: stripHtml(item.description),
          }))
          .filter((item) => item.title && item.image) ?? [];

      if (!steps.length) {
        return fallbackHowItWorksContent;
      }

      return {
        title: header?.title?.trim() || fallbackHowItWorksContent.title,
        description: stripHtml(header?.description) || fallbackHowItWorksContent.description,
        steps,
      };
    },
    ["how-it-works-content"],
    { revalidate: 1800 },
  );

  try {
    return await loader();
  } catch {
    return fallbackHowItWorksContent;
  }
}

export async function getAppPromoContent() {
  const loader = unstable_cache(
    async () => {
      const [linksResponse, promoResponse] = await Promise.all([
        fetch("https://api.chairlocation.com/api/get-link", {
          next: { revalidate: 1800 },
        }),
        fetch("https://api.chairlocation.com/api/download-app?lang=en", {
          next: { revalidate: 1800 },
        }),
      ]);

      if (!linksResponse.ok || !promoResponse.ok) {
        throw new Error("Failed to load promo content");
      }

      const links = (await linksResponse.json()) as DownloadLinksPayload;
      const promoPayload = (await promoResponse.json()) as DownloadPromoPayload;
      const section = promoPayload.data?.[0];

      return {
        appStoreLink: links.data?.["app-store"] || fallbackPromoContent.appStoreLink,
        playStoreLink: links.data?.["play-store"] || fallbackPromoContent.playStoreLink,
        image: section?.image || fallbackPromoContent.image,
        title: section?.title?.trim() || fallbackPromoContent.title,
        description: stripHtml(section?.description) || fallbackPromoContent.description,
      };
    },
    ["app-promo-content"],
    { revalidate: 1800 },
  );

  try {
    return await loader();
  } catch {
    return fallbackPromoContent;
  }
}

"use client";

import Image from "next/image";
import { useEffect, useMemo, useRef, useState } from "react";

import { fetchJsonWithSessionCache } from "@/lib/client-fetch-cache";

type BillingType = "monthly" | "yearly";
type PlaceType = "shared_area" | "private_office" | "meeting_room" | "dedicated_disk";

type ApiPackage = {
  dedicated_disk_days?: number;
  description?: string;
  id: number;
  image?: string;
  meeting_room_hours?: number;
  most_populat?: boolean;
  num_of_invitations?: number;
  num_of_visit_per_friend?: number;
  price?: string;
  private_office_duration?: number;
  shared_area_hours?: number;
  title?: string;
};

type PackagesPayload = {
  data?: ApiPackage[];
};

type PlanCard = {
  description: string;
  id: number;
  image: string;
  isPopular: boolean;
  metrics: Array<{ label: string; value: string | number }>;
  price: string;
  title: string;
};

const workspaceOptions: Array<{ icon: string; label: string; type: PlaceType }> = [
  { label: "Shared Space", type: "shared_area", icon: "/icons/shared-space.svg" },
  { label: "Private Offices", type: "private_office", icon: "/icons/private-offices.svg" },
  { label: "Meeting Rooms", type: "meeting_room", icon: "/icons/meeting-rooms.svg" },
  { label: "Dedicated Desk", type: "dedicated_disk", icon: "/icons/dedicated-desk.svg" },
];

const fallbackPlans: Record<PlaceType, PlanCard[]> = {
  shared_area: [
    {
      id: 17,
      title: "Entrepreneurs' Membership",
      description: "Enjoy 50 hours shared area access and 3 hours meeting room",
      price: "699.00",
      image: "https://chairlocation.s3.eu-central-1.amazonaws.com/assets/images/packages/1743064503_dwt6YQ96.jpeg",
      isPopular: false,
      metrics: [
        { label: "Shared Area Hours", value: 50 },
        { label: "Meeting Rooms Hours", value: 3 },
        { label: "Number of Friends", value: 0 },
        { label: "Number of Invitations", value: 0 },
        { label: "Dedicated Desk Days", value: 0 },
      ],
    },
    {
      id: 20,
      title: "Chair Location Premium Bundle",
      description: "Enjoy 130 hours in shared area and 20 hours meeting room",
      price: "2,899.00",
      image: "https://chairlocation.s3.eu-central-1.amazonaws.com/assets/images/packages/1743063131_qJxRLYGY.jpeg",
      isPopular: true,
      metrics: [
        { label: "Shared Area Hours", value: 130 },
        { label: "Meeting Rooms Hours", value: 20 },
        { label: "Number of Friends", value: 2 },
        { label: "Number of Invitations", value: 5 },
        { label: "Dedicated Desk Days", value: 0 },
      ],
    },
    {
      id: 19,
      title: "Chair Location Professional Bundle",
      description: "Enjoy 130 hours shared area access and 10 hours meeting room",
      price: "2,199.00",
      image: "https://chairlocation.s3.eu-central-1.amazonaws.com/assets/images/packages/1743063680_st4TVlIf.jpeg",
      isPopular: false,
      metrics: [
        { label: "Shared Area Hours", value: 130 },
        { label: "Meeting Rooms Hours", value: 10 },
        { label: "Number of Friends", value: 1 },
        { label: "Number of Invitations", value: 5 },
        { label: "Dedicated Desk Days", value: 0 },
      ],
    },
  ],
  private_office: [
    {
      id: 1,
      title: "Private Office Bundle",
      description: "Flexible private office access in a premium business environment",
      price: "4,499.00",
      image: "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=1200&q=80",
      isPopular: true,
      metrics: [
        { label: "Private Office Duration", value: 1 },
        { label: "Meeting Rooms Hours", value: 10 },
        { label: "Number of Friends", value: 1 },
        { label: "Number of Invitations", value: 4 },
        { label: "Dedicated Desk Days", value: 0 },
      ],
    },
  ],
  meeting_room: [
    {
      id: 2,
      title: "Meeting Room Access",
      description: "A flexible meeting package for teams, workshops, and client sessions",
      price: "1,299.00",
      image: "https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=1200&q=80",
      isPopular: true,
      metrics: [
        { label: "Meeting Rooms Hours", value: 20 },
        { label: "Shared Area Hours", value: 20 },
        { label: "Number of Friends", value: 0 },
        { label: "Number of Invitations", value: 2 },
        { label: "Dedicated Desk Days", value: 0 },
      ],
    },
  ],
  dedicated_disk: [
    {
      id: 3,
      title: "Dedicated Desk Membership",
      description: "Permanent desk access with the flexibility of a coworking environment",
      price: "1,599.00",
      image: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1200&q=80",
      isPopular: true,
      metrics: [
        { label: "Dedicated Desk Days", value: 30 },
        { label: "Meeting Rooms Hours", value: 5 },
        { label: "Number of Friends", value: 1 },
        { label: "Number of Invitations", value: 2 },
        { label: "Shared Area Hours", value: 0 },
      ],
    },
  ],
};

function stripHtml(value?: string) {
  return (value ?? "").replace(/<[^>]+>/g, " ").replace(/&nbsp;/gi, " ").replace(/\s+/g, " ").trim();
}

function getPlanMetrics(item: ApiPackage) {
  const metrics = [
    { label: "Shared Area Hours", value: item.shared_area_hours ?? 0 },
    { label: "Meeting Rooms Hours", value: item.meeting_room_hours ?? 0 },
  ];

  if ((item.private_office_duration ?? 0) > 0) {
    metrics.push({ label: "Private Office Duration", value: item.private_office_duration ?? 0 });
  }

  metrics.push(
    { label: "Number of Friends", value: item.num_of_visit_per_friend ?? 0 },
    { label: "Number of Invitations", value: item.num_of_invitations ?? 0 },
    { label: "Dedicated Desk Days", value: item.dedicated_disk_days ?? 0 },
  );

  return metrics;
}

function normalizePlans(items: ApiPackage[] | undefined, selectedType: PlaceType) {
  if (!items?.length) return fallbackPlans[selectedType];

  const normalized = items
    .filter((item) => item.title?.trim())
    .map((item, index) => ({
      id: item.id,
      title: item.title?.trim() || "Membership Plan",
      description: stripHtml(item.description).slice(0, 100),
      price: item.price || "0.00",
      image: item.image || fallbackPlans[selectedType][0]?.image || "",
      isPopular: Boolean(item.most_populat) || index === 1,
      metrics: getPlanMetrics(item),
    }));

  return normalized.length ? normalized : fallbackPlans[selectedType];
}

function MetricIcon({ label, inverted = false }: { label: string; inverted?: boolean }) {
  if (label.includes("Shared Area")) {
    return <Image src="/icons/shared-space.svg" alt="" width={16} height={16} className={inverted ? "brightness-0 invert" : ""} />;
  }

  if (label.includes("Meeting")) {
    return <Image src="/icons/meeting-rooms.svg" alt="" width={16} height={16} className={inverted ? "brightness-0 invert" : ""} />;
  }

  if (label.includes("Private Office")) {
    return <Image src="/icons/private-offices.svg" alt="" width={16} height={16} className={inverted ? "brightness-0 invert" : ""} />;
  }

  if (label.includes("Dedicated")) {
    return <Image src="/icons/dedicated-desk.svg" alt="" width={16} height={16} className={inverted ? "brightness-0 invert" : ""} />;
  }

  return <i className={`bx bx-check text-base ${inverted ? "text-white" : "text-[#365327]"}`} />;
}

export function PricingPlansSection() {
  const [selectedType, setSelectedType] = useState<PlaceType>("shared_area");
  const [billingType, setBillingType] = useState<BillingType>("monthly");
  const [plans, setPlans] = useState<Record<PlaceType, PlanCard[]>>({
    shared_area: fallbackPlans.shared_area,
    private_office: fallbackPlans.private_office,
    meeting_room: fallbackPlans.meeting_room,
    dedicated_disk: fallbackPlans.dedicated_disk,
  });
  const [loading, setLoading] = useState(false);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const shouldLoadSelectedPlans = plans[selectedType] === fallbackPlans[selectedType];

  useEffect(() => {
    const controller = new AbortController();

    async function loadPlans() {
      if (!shouldLoadSelectedPlans) {
        return;
      }

      setLoading(true);

      try {
        const payload = await fetchJsonWithSessionCache<PackagesPayload>(
          `https://api.chairlocation.com/api/get-all-packeges?place_type=${selectedType}&type=${billingType}&lang=en`,
          {
            cacheKey: `packages:${selectedType}:${billingType}:en`,
            ttlMs: 15 * 60 * 1000,
          },
        );
        const normalized = normalizePlans(payload.data, selectedType);

        if (!controller.signal.aborted) {
          setPlans((current) => ({ ...current, [selectedType]: normalized }));
        }
      } catch {
        if (!controller.signal.aborted) {
          setPlans((current) => ({ ...current, [selectedType]: fallbackPlans[selectedType] }));
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    void loadPlans();

    return () => controller.abort();
  }, [billingType, selectedType, shouldLoadSelectedPlans]);

  const activePlans = useMemo(() => plans[selectedType] ?? fallbackPlans[selectedType], [plans, selectedType]);

  function scrollCards(direction: "left" | "right") {
    if (!trackRef.current) return;

    trackRef.current.scrollBy({
      left: direction === "left" ? -344 : 344,
      behavior: "smooth",
    });
  }

  return (
    <section className="w-full py-8">
      <div className="mx-auto max-w-[1300px] px-5">
        <div className="mx-auto mt-8 max-w-4xl text-center">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-green-200 bg-gradient-to-r from-green-100 to-emerald-100 px-4 py-2 backdrop-blur-sm">
            <span className="flex h-4 w-4 items-center justify-center rounded-full bg-green-600 text-[10px] font-semibold text-white">
              $
            </span>
            <span className="text-sm font-medium text-green-700">pricing</span>
          </div>

          <h2 className="mb-6 bg-gradient-to-r from-gray-900 via-[#365327] to-[#a6c1b3] bg-clip-text text-4xl font-bold leading-tight text-transparent md:text-5xl lg:text-6xl">
            Choose Your Perfect Plan with Transparent Pricing
          </h2>

          <p className="mx-auto mb-8 max-w-3xl text-lg leading-relaxed text-gray-600">
            Enjoy flexible plans tailored to your needs, whether you require shared workspace,
            meeting rooms, private offices, or dedicated desks. Pick the plan that suits you and
            start your journey today.
          </p>

          <div className="inline-flex items-center justify-center gap-6 rounded-2xl border border-gray-100 bg-white p-4 shadow-lg backdrop-blur-sm">
            <span className={`font-semibold transition-colors duration-300 ${billingType === "monthly" ? "text-green-600" : "text-gray-500"}`}>
              Monthly
            </span>

            <button
              type="button"
              onClick={() => setBillingType((current) => (current === "monthly" ? "yearly" : "monthly"))}
              className={`relative h-10 w-20 rounded-full shadow-inner transition-all duration-300 ${billingType === "yearly" ? "bg-gradient-to-r from-green-500 to-green-600" : "bg-gray-300"}`}
            >
              <span
                className={`absolute top-1 flex h-8 w-8 items-center justify-center rounded-full bg-white shadow-lg transition-all duration-300 ${
                  billingType === "yearly" ? "translate-x-10" : "translate-x-[0.3rem]"
                }`}
              >
                <i className={`bx ${billingType === "yearly" ? "bx-check" : "bx-calendar"} text-base ${billingType === "yearly" ? "text-green-600" : "text-gray-600"}`} />
              </span>
            </button>

            <span className={`font-semibold transition-colors duration-300 ${billingType === "yearly" ? "text-green-600" : "text-gray-500"}`}>
              Annually
            </span>
          </div>
        </div>

        <div className="mx-auto mt-16 flex max-w-7xl flex-col gap-8 xl:flex-row">
          <div className="w-full flex-shrink-0 xl:w-80">
            <div className="rounded-3xl border border-gray-100 bg-white p-6 shadow-xl backdrop-blur-sm xl:sticky xl:top-8">
              <div className="mb-6 flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-green-500 to-green-600 animate-pulse">
                  <i className="bx bx-layer text-xl text-white" />
                </div>
                <h3 className="hidden text-base font-bold text-gray-900 lg:block">
                  Select From The Upcoming Options
                </h3>
              </div>

              <div className="grid grid-cols-2 gap-3 lg:grid-cols-1">
                {workspaceOptions.map((option) => {
                  const isActive = selectedType === option.type;

                  return (
                    <button
                      key={option.type}
                      type="button"
                      onClick={() => setSelectedType(option.type)}
                      className={`group relative overflow-hidden rounded-2xl p-4 text-left transition-all duration-300 ${
                        isActive
                          ? "bg-gradient-to-r from-[#98af8d] to-[#365327] text-white shadow-lg"
                          : "border border-gray-200 bg-gray-50 text-gray-700 hover:border-gray-300 hover:bg-gray-100 hover:shadow-md"
                      }`}
                    >
                      {isActive ? (
                        <div className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent transition-transform duration-1000 group-hover:translate-x-full" />
                      ) : null}

                      <div className="relative z-10 flex items-center justify-center gap-3 lg:justify-start">
                        <Image
                          src={option.icon}
                          alt=""
                          width={20}
                          height={20}
                          className={isActive ? "brightness-0 invert" : ""}
                        />
                        <span className="text-sm font-medium lg:text-base">{option.label}</span>
                      </div>

                      {isActive ? (
                        <div className="absolute right-2 top-2 flex h-6 w-6 items-center justify-center rounded-full bg-white/20 backdrop-blur-sm">
                          <i className="bx bx-check text-base text-white" />
                        </div>
                      ) : null}
                    </button>
                  );
                })}
              </div>

              <div className="relative mt-6 overflow-hidden rounded-2xl border border-blue-100 bg-gradient-to-br from-blue-50 to-indigo-50 p-4">
                <div className="absolute right-0 top-0 h-20 w-20 translate-x-10 -translate-y-10 rounded-full bg-blue-100/50" />
                <div className="relative z-10">
                  <div className="mb-2 flex items-center gap-2">
                    <i className="bx bx-bulb text-base text-blue-600 animate-pulse" />
                    <span className="text-sm font-semibold text-blue-900">Pro Tip</span>
                  </div>
                  <p className="text-xs text-blue-700">
                    Annual plans offer better value with up to 20% savings compared to monthly
                    billing.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="min-w-0 flex-1">
            {loading ? (
              <div className="flex h-96 flex-col items-center justify-center rounded-3xl border border-gray-100 bg-white shadow-lg backdrop-blur-sm">
                <div className="relative">
                  <div className="h-16 w-16 animate-spin rounded-full border-4 border-green-200 border-t-green-600" />
                  <div className="absolute inset-0 h-16 w-16 animate-spin rounded-full border-4 border-transparent border-t-green-400 [animation-direction:reverse]" />
                </div>
                <h3 className="mb-2 mt-6 text-xl font-semibold text-gray-900">Loading Packages</h3>
                <p className="animate-pulse text-center text-gray-600">
                  Finding the perfect plans for you
                </p>
              </div>
            ) : (
              <div className="relative">
                <button
                  type="button"
                  onClick={() => scrollCards("left")}
                  aria-label="Scroll left"
                  className="absolute -left-3 top-1/2 z-20 hidden h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-gray-100 bg-[#365327]/50 shadow-xl backdrop-blur-sm transition-all duration-300 hover:scale-110 hover:bg-white md:flex"
                >
                  <i className="bx bx-left-arrow-alt text-2xl text-gray-700 hover:text-green-600" />
                </button>

                <button
                  type="button"
                  onClick={() => scrollCards("right")}
                  aria-label="Scroll right"
                  className="absolute -right-3 top-1/2 z-20 hidden h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-gray-100 bg-[#365327]/50 shadow-xl backdrop-blur-sm transition-all duration-300 hover:scale-110 hover:bg-white md:flex"
                >
                  <i className="bx bx-right-arrow-alt text-2xl text-gray-700 hover:text-green-600" />
                </button>

                <div ref={trackRef} className="hide-scrollbar flex snap-x snap-mandatory gap-6 overflow-x-auto pb-6 scroll-smooth">
                  {activePlans.map((plan, index) => {
                    const isFeatured = plan.isPopular || index === 1;

                    return (
                      <article
                        key={plan.id}
                        className={`card-hover-effect relative w-[300px] flex-shrink-0 snap-center overflow-hidden rounded-3xl transition-all duration-500 md:w-[320px] ${
                          isFeatured
                            ? "popular-glow bg-gradient-to-br from-[#365327] via-[#365327] to-[#2d4a1f]"
                            : "border border-gray-200 bg-white hover:border-green-200"
                        }`}
                      >
                        {isFeatured ? (
                          <div className="absolute left-1/2 top-2 z-30 -translate-x-1/2 whitespace-nowrap">
                            <div className="flex items-center gap-2 rounded-lg border-2 border-white bg-gradient-to-r from-yellow-400 via-orange-400 to-red-400 px-4 py-2 text-xs font-bold text-white shadow-lg">
                              <i className="bx bxs-star text-[13px]" />
                              <span>Popular Plan (Best Sales)</span>
                            </div>
                          </div>
                        ) : null}

                        <div className={`relative z-10 p-5 md:p-6 ${isFeatured ? "mt-7 pt-16" : ""}`}>
                          <div className="mb-6 flex flex-col items-center gap-6">
                            <div
                              className={`flex h-16 w-16 items-center justify-center rounded-2xl border-2 shadow-lg ${
                                isFeatured
                                  ? "border-white/30 bg-white/20 backdrop-blur-sm"
                                  : "border-green-200 bg-gradient-to-br from-green-100 to-green-200"
                              }`}
                            >
                              <Image
                                src="/icons/shared-space.svg"
                                alt=""
                                width={32}
                                height={32}
                                className={isFeatured ? "brightness-0 invert" : ""}
                              />
                            </div>

                            <div className="text-center">
                              <p className={`mb-2 text-sm ${isFeatured ? "text-green-100" : "text-gray-500"}`}>
                                For mid companies
                              </p>
                              <h3 className={`h-14 text-xl font-bold ${isFeatured ? "text-white" : "text-gray-900"}`}>
                                {plan.title}
                              </h3>
                            </div>
                          </div>

                          <div className="mb-6">
                            <p
                              className={`h-10 overflow-hidden text-center text-sm leading-relaxed ${isFeatured ? "text-green-100" : "text-gray-600"}`}
                            >
                              {plan.description}
                            </p>
                          </div>

                          <div className="mb-6 text-center">
                            <div className={isFeatured ? "text-white" : "text-gray-900"}>
                              <span className="text-3xl font-bold lg:text-4xl">{plan.price}</span>
                              <span className="ml-2 text-sm opacity-75">
                                SAR / {billingType === "yearly" ? "Annually" : "Monthly"}
                              </span>
                            </div>
                          </div>

                          <div className="mb-8">
                            <h4 className={`mb-4 text-sm font-semibold ${isFeatured ? "text-white" : "text-gray-900"}`}>
                              What&apos;s included
                            </h4>
                            <div className="space-y-3">
                              {plan.metrics.map((metric) => (
                                <div key={`${plan.id}-${metric.label}`} className="flex items-center gap-3">
                                  <div
                                    className={`flex h-6 w-6 items-center justify-center rounded-full ${
                                      isFeatured
                                        ? "bg-white/20 text-white backdrop-blur-sm"
                                        : "bg-green-100 text-green-600"
                                    }`}
                                  >
                                    <MetricIcon label={metric.label} inverted={isFeatured} />
                                  </div>
                                  <span className={`text-sm ${isFeatured ? "text-green-100" : "text-gray-600"}`}>
                                    {metric.label} / {metric.value}
                                  </span>
                                </div>
                              ))}
                            </div>
                          </div>

                          <button
                            type="button"
                            className={`h-12 w-full rounded-2xl text-sm font-semibold transition-all duration-300 ${
                              isFeatured
                                ? "bg-white text-[#365327] shadow-lg hover:bg-green-50 hover:shadow-xl"
                                : "border-2 border-transparent bg-[#365327] text-white shadow-md hover:border-[#365327] hover:bg-transparent hover:text-[#365327] hover:shadow-lg"
                            }`}
                          >
                            Buy Membership
                          </button>
                        </div>
                      </article>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="mt-20 text-center">
          <div className="flex flex-wrap items-center justify-center gap-8 opacity-60">
            <div className="group flex items-center gap-2">
              <i className="bx bx-shield-quarter text-xl text-green-600 group-hover:animate-pulse" />
              <span className="text-sm font-medium text-gray-700 transition-colors group-hover:text-gray-900">
                Secure Payments
              </span>
            </div>
            <div className="group flex items-center gap-2">
              <i className="bx bx-bolt-circle text-xl text-blue-600 group-hover:animate-pulse" />
              <span className="text-sm font-medium text-gray-700 transition-colors group-hover:text-gray-900">
                Instant Activation
              </span>
            </div>
            <div className="group flex items-center gap-2">
              <i className="bx bx-refresh text-xl text-purple-600 group-hover:animate-spin" />
              <span className="text-sm font-medium text-gray-700 transition-colors group-hover:text-gray-900">
                Flexible Cancellation
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

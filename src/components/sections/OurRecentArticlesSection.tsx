"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";

import { buildBlogsUrl, type ChairLocationBlog } from "@/lib/chair-location-api";
import { fetchJsonWithSessionCache } from "@/lib/client-fetch-cache";

type Article = ChairLocationBlog;
const RECENT_BLOGS_LIMIT = 6;

const fallbackArticles: Article[] = [
  {
    id: 1,
    slug: "#",
    title: "Best Coworking Spaces In Jeddah For Startups & Freelancers",
    date: "2026-04-02 1:02 PM",
    summary:
      "Discover the best coworking spaces in Jeddah with Chair Location. Rent flexible offices, meeting rooms, and shared spaces for your team.",
    image:
      "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: 2,
    slug: "#",
    title: "Top Work Spaces In Jeddah For Productivity In 2026",
    date: "2026-04-03 1:05 PM",
    summary:
      "Discover Chair Location's top work spaces in Jeddah for productivity, collaboration, and flexibility.",
    image:
      "https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: 3,
    slug: "#",
    title: "Rent Offices Per Hour In Jeddah: Flexible Work Solutions",
    date: "2026-04-05 1:01 PM",
    summary:
      "Rent premium offices per hour in Jeddah with Chair Location and find a workspace that fits your business needs.",
    image:
      "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1200&q=80",
  },
];

function stripHtml(value?: string) {
  return (value ?? "").replace(/<[^>]+>/g, " ").replace(/&nbsp;/gi, " ").replace(/\s+/g, " ").trim();
}

export function OurRecentArticlesSection() {
  const [articles, setArticles] = useState<Article[]>(fallbackArticles);
  const [pageIndex, setPageIndex] = useState(0);
  const [visibleCount, setVisibleCount] = useState(3);

  useEffect(() => {
    const controller = new AbortController();

    async function loadArticles() {
      try {
        const payload = await fetchJsonWithSessionCache<{ data?: Article[] }>(
          buildBlogsUrl({
            limit: RECENT_BLOGS_LIMIT,
            page: 1,
          }),
          {
            cacheKey: `blogs:api-page:1:limit:${RECENT_BLOGS_LIMIT}`,
            ttlMs: 15 * 60 * 1000,
          },
        );

        const nextArticles =
          (payload.data ?? [])
            .filter((item) => item.title?.trim() && item.image)
            .map((item) => ({
              ...item,
              summary: stripHtml(item.summary),
            })) ?? [];

        if (!controller.signal.aborted && nextArticles.length) {
          setArticles(nextArticles);
        }
      } catch {
        if (!controller.signal.aborted) {
          setArticles(fallbackArticles);
        }
      }
    }

    function syncVisibleCount() {
      setVisibleCount(window.innerWidth < 768 ? 1 : 3);
    }

    syncVisibleCount();
    window.addEventListener("resize", syncVisibleCount);
    void loadArticles();

    return () => {
      controller.abort();
      window.removeEventListener("resize", syncVisibleCount);
    };
  }, []);

  const maxPageIndex = Math.max(0, articles.length - visibleCount);
  const canPrev = pageIndex > 0;
  const canNext = pageIndex < maxPageIndex;
  const cardWidth = 320;
  const gap = 32;
  const step = cardWidth + gap;
  const viewportWidth =
    visibleCount === 1 ? cardWidth : visibleCount * cardWidth + (visibleCount - 1) * gap;

  const displayedArticles = useMemo(() => articles, [articles]);

  useEffect(() => {
    setPageIndex(0);
  }, [visibleCount]);

  return (
    <section className="py-16 text-gray-600 body-font">
      <div className="mx-auto w-full max-w-[1300px] px-5">
        <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
          <div className="mb-5">
            <h2 className="text-[28px] leading-tight text-black md:text-3xl">Our Recent Articles</h2>
            <p className="text-[11px] text-gray-500 md:text-sm">
              Stay Informed with Our Latest Insights
            </p>
          </div>

          <div className="flex items-center self-start md:self-auto">
            <button
              type="button"
              onClick={() => setPageIndex((value) => Math.max(0, value - 1))}
              disabled={!canPrev}
              aria-label="Previous articles"
              className="mr-3 rounded-md border-2 border-[#365327] bg-[#365327] px-0.5 text-2xl text-white transition hover:bg-transparent hover:text-[#365327] disabled:cursor-not-allowed disabled:opacity-50"
            >
              <i className="bx bx-left-arrow-alt" />
            </button>
            <button
              type="button"
              onClick={() => setPageIndex((value) => Math.min(maxPageIndex, value + 1))}
              disabled={!canNext}
              aria-label="Next articles"
              className="ml-3 rounded-md border-2 border-[#365327] bg-[#365327] px-0.5 text-2xl text-white transition hover:bg-transparent hover:text-[#365327] disabled:cursor-not-allowed disabled:opacity-50"
            >
              <i className="bx bx-right-arrow-alt" />
            </button>
          </div>
        </div>

        <div className="overflow-hidden">
          <div className="mx-auto overflow-hidden" style={{ width: `${viewportWidth}px`, maxWidth: "100%" }}>
            <div
              className="flex transition-transform duration-500"
              style={{
                gap: `${gap}px`,
                transform: `translateX(-${pageIndex * step}px)`,
              }}
            >
              {displayedArticles.map((article) => (
                <article
                  key={article.id}
                  className="p-4"
                  style={{ width: `${cardWidth}px`, flex: `0 0 ${cardWidth}px`, maxWidth: "100%" }}
                >
                  <div className="h-full overflow-hidden rounded-xl">
                    <Link href={article.slug === "#" ? "#" : `/blogs/${article.slug}`}>
                      <Image
                        src={article.image || "/explore/phone-app.png"}
                        alt={article.title || "Article"}
                        width={300}
                        height={200}
                        className="h-48 w-full object-cover object-center md:h-36 lg:h-48"
                      />
                    </Link>

                    <div className="mt-3 p-3">
                      <div>
                        <h3 className="mb-3 text-base font-bold capitalize text-gray-900 lg:text-xl">
                          <Link href={article.slug === "#" ? "#" : `/blogs/${article.slug}`}>
                            {article.title}
                          </Link>
                        </h3>
                        <p className="mb-3 text-xs text-gray-400">{article.date}</p>
                      </div>

                      <p className="line-clamp-3 text-xs leading-relaxed text-gray-600 xl:text-sm">
                        {article.summary}
                      </p>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-8 flex justify-center">
          <Link
            href="/blogs"
            className="w-fit rounded-md bg-[#365327] px-5 py-2 text-xs capitalize text-white transition hover:bg-[#2c4520] md:px-10 md:py-3 md:text-base"
          >
            View all news
          </Link>
        </div>
      </div>
    </section>
  );
}

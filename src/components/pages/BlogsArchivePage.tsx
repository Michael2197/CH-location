"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";

import { LoadingIndicator } from "@/components/LoadingIndicator";
import { stripHtml, type ChairLocationBlog } from "@/lib/chair-location-api";
import { fetchJsonWithSessionCache } from "@/lib/client-fetch-cache";

type BlogsArchivePageProps = {
  initialArticles?: ChairLocationBlog[];
  initialTotalPages?: number;
};

type BlogsApiResponse = {
  data?: ChairLocationBlog[];
  hasNextPage?: boolean;
  limit?: number;
  page?: number;
  totalPages?: number | null;
};

const BLOGS_PER_PAGE = 12;

export function BlogsArchivePage({ initialArticles = [], initialTotalPages = 1 }: BlogsArchivePageProps) {
  const [articlesByPage, setArticlesByPage] = useState<Record<number, ChairLocationBlog[]>>(
    initialArticles.length ? { 1: initialArticles } : {},
  );
  const [currentPage, setCurrentPage] = useState(1);
  const [isLoading, setIsLoading] = useState(initialArticles.length === 0);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [hasNextPage, setHasNextPage] = useState(initialTotalPages > 1);
  const [totalPages, setTotalPages] = useState<number | null>(initialTotalPages);

  const articles = articlesByPage[currentPage] ?? [];
  const visiblePages = useMemo(() => [currentPage], [currentPage]);

  async function fetchPagePayload(targetPage: number, forceRefresh = false) {
    const url = `/api/blogs?page=${targetPage}&limit=${BLOGS_PER_PAGE}`;

    if (forceRefresh) {
      const response = await fetch(url, {
        cache: "no-store",
        headers: {
          Accept: "application/json",
        },
      });

      if (!response.ok) {
        throw new Error(`Failed with status ${response.status}`);
      }

      return (await response.json()) as BlogsApiResponse;
    }

    return fetchJsonWithSessionCache<BlogsApiResponse>(url, {
      cacheKey: `blogs:page:${targetPage}:limit:${BLOGS_PER_PAGE}`,
      ttlMs: 15 * 60 * 1000,
    });
  }

  async function loadPage(targetPage: number, forceRefresh = false) {
    if (targetPage < 1) {
      return false;
    }

    if (articlesByPage[targetPage] && !forceRefresh) {
      setCurrentPage(targetPage);
      setErrorMessage(null);
      return true;
    }

    setIsLoading(true);
    setErrorMessage(null);

    try {
      const payload = await fetchPagePayload(targetPage, forceRefresh);
      const nextArticles = payload.data ?? [];

      if (nextArticles.length === 0) {
        if (targetPage > 1) {
          setHasNextPage(false);
          setTotalPages((current) => current ?? targetPage - 1);
          return false;
        }

        setArticlesByPage({ 1: [] });
        setCurrentPage(1);
        setHasNextPage(false);
        setTotalPages(1);
        return true;
      }

      setArticlesByPage((current) => ({ ...current, [targetPage]: nextArticles }));
      setCurrentPage(targetPage);
      setHasNextPage(Boolean(payload.hasNextPage));

      if (payload.totalPages) {
        setTotalPages(payload.totalPages);
      } else if (nextArticles.length < BLOGS_PER_PAGE) {
        setTotalPages(targetPage);
      }

      return true;
    } catch {
      setErrorMessage("Unable to load this page right now.");
      return false;
    } finally {
      setIsLoading(false);
    }
  }

  async function goToPage(targetPage: number) {
    const didChangePage = await loadPage(targetPage);

    if (didChangePage) {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }

  const showNextButton = hasNextPage;
  const showPreviousButton = currentPage > 1;

  useEffect(() => {
    void loadPage(1, true);
    // loadPage is intentionally omitted here so page metadata is refreshed only once on mount.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [initialArticles.length]);

  return (
    <section>
      <div className="mx-auto w-full max-w-[1300px] px-5">
        <h1 className="relative mt-5 w-fit pb-2 text-2xl font-semibold text-[#365327] after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-[72px] after:bg-[#365327]">
          ALL NEWS
        </h1>

        {isLoading && articles.length === 0 ? (
          <div className="flex h-[400px] w-full items-center justify-center">
            <LoadingIndicator />
          </div>
        ) : articles.length ? (
          <div className="mt-7 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3 lg:gap-12">
            {articles.map((article) => (
              <div key={article.id}>
                <div className="h-full overflow-hidden rounded-xl border shadow-md">
                  <Link href={article.slug ? `/blogs/${article.slug}` : "/blogs"} className="group relative block">
                    <Image
                      width={300}
                      height={200}
                      className="h-56 w-full object-cover object-center transition-all duration-500 md:h-36 lg:h-48"
                      src={article.image || "/explore/phone-app.png"}
                      alt={article.title || "blogs"}
                      loading="lazy"
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    />
                    <span className="absolute left-0 top-0 flex h-full w-full items-center justify-center bg-[#365327] opacity-0 transition group-hover:opacity-75">
                      <i className="bx bx-show-alt text-4xl text-white" />
                    </span>
                  </Link>

                  <div className="mt-3 p-3">
                    <div>
                      <h2 className="mb-3 text-base font-bold capitalize text-gray-900 lg:text-xl">
                        <Link href={article.slug ? `/blogs/${article.slug}` : "/blogs"}>{article.title}</Link>
                      </h2>
                      <p className="mb-3 text-xs text-gray-400">{article.date}</p>
                    </div>

                    <p className="mb-3 line-clamp-3 text-xs leading-relaxed text-gray-600 xl:text-sm">
                      {stripHtml(article.summary || article.description).slice(0, 100)}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="mt-10 rounded-2xl border border-dashed border-[#d7cec0] bg-[#fdf8f2] px-6 py-10 text-center text-sm text-[#5f6b60]">
            No articles are available right now.
          </div>
        )}

        {!isLoading && (visiblePages.length > 0 || showNextButton || showPreviousButton) ? (
          <div className="mt-10 flex flex-col items-center gap-2">
            <div className="flex items-center justify-center gap-2">
              <button
                type="button"
                className={`flex h-[36px] w-[44px] items-center justify-center rounded-[6px] border text-base shadow-[0_1px_2px_rgba(16,24,40,0.04)] transition ${
                  showPreviousButton
                    ? "border-[#e7dfd4] bg-white text-[#ddd5ca] hover:border-[#ddd5ca] hover:text-[#365327]"
                    : "cursor-not-allowed border-[#ece7df] bg-white text-[#ddd6cc]"
                }`}
                onClick={() => void goToPage(currentPage - 1)}
                disabled={!showPreviousButton || isLoading}
                aria-label="Previous page"
              >
                <i className="bx bx-chevron-left text-[22px]" />
              </button>

              {visiblePages.map((pageNumber) => {
                const isActive = currentPage === pageNumber;

                return (
                  <button
                    key={pageNumber}
                    type="button"
                    onClick={() => void goToPage(pageNumber)}
                    disabled={isLoading && currentPage !== pageNumber}
                    className={`flex h-[36px] min-w-[38px] items-center justify-center rounded-[6px] border px-3 text-[14px] font-semibold shadow-[0_1px_2px_rgba(16,24,40,0.04)] transition ${
                      isActive
                        ? "border-[#365327] bg-[#365327] text-white"
                        : "border-[#e7dfd4] bg-white text-[#72716c] hover:border-[#d8d1c7] hover:text-[#365327]"
                    }`}
                    aria-current={isActive ? "page" : undefined}
                  >
                    {pageNumber}
                  </button>
                );
              })}

              <button
                type="button"
                className={`flex h-[36px] w-[44px] items-center justify-center rounded-[6px] border text-base shadow-[0_1px_2px_rgba(16,24,40,0.04)] transition ${
                  showNextButton
                    ? "border-[#e7dfd4] bg-white text-[#365327] hover:border-[#ddd5ca] hover:text-[#2e4921]"
                    : "cursor-not-allowed border-[#ece7df] bg-white text-[#ddd6cc]"
                }`}
                onClick={() => void goToPage(currentPage + 1)}
                disabled={!showNextButton || isLoading}
                aria-label="Next page"
              >
                <i className="bx bx-chevron-right text-[22px]" />
              </button>
            </div>

            <p className="text-[14px] font-medium text-[#6b7280]">
              Page <span className="font-semibold text-[#5f6b60]">{currentPage}</span>
            </p>

            {errorMessage ? <p className="text-sm text-red-600">{errorMessage}</p> : null}
          </div>
        ) : null}
      </div>
    </section>
  );
}

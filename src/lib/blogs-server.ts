import { buildBlogsUrl, type ChairLocationBlog } from "@/lib/chair-location-api";

type BlogsPayload = {
  data?: ChairLocationBlog[];
};

const BLOGS_REVALIDATE_SECONDS = 900;
const BLOGS_CACHE_TTL_MS = 15 * 60 * 1000;
const BLOGS_SNAPSHOT_LIMIT = 240;

let blogsSnapshotCache:
  | {
      articles: ChairLocationBlog[];
      expiresAt: number;
    }
  | null = null;

async function fetchBlogsPage({ limit, page }: { limit: number; page: number }) {
  const requestOptions =
    limit >= BLOGS_SNAPSHOT_LIMIT
      ? { cache: "no-store" as const }
      : { next: { revalidate: BLOGS_REVALIDATE_SECONDS } };

  const response = await fetch(
    buildBlogsUrl({
      lang: "en",
      limit,
      page,
    }),
    requestOptions,
  );

  if (!response.ok) {
    throw new Error(`Failed with status ${response.status}`);
  }

  const payload = (await response.json()) as BlogsPayload;
  return payload.data ?? [];
}

async function getBlogsSnapshot() {
  if (blogsSnapshotCache && blogsSnapshotCache.expiresAt > Date.now()) {
    return blogsSnapshotCache.articles;
  }

  const articles = await fetchBlogsPage({
    limit: BLOGS_SNAPSHOT_LIMIT,
    page: 1,
  });

  blogsSnapshotCache = {
    articles,
    expiresAt: Date.now() + BLOGS_CACHE_TTL_MS,
  };

  return articles;
}

export async function getBlogsTotalPages(limit: number) {
  const snapshot = await getBlogsSnapshot();

  return Math.max(1, Math.ceil(snapshot.length / limit));
}

export async function getBlogsArchivePayload({ limit, page }: { limit: number; page: number }) {
  const snapshot = await getBlogsSnapshot();
  const totalPages = Math.max(1, Math.ceil(snapshot.length / limit));
  const startIndex = (page - 1) * limit;
  const data = snapshot.slice(startIndex, startIndex + limit);

  return {
    data,
    hasNextPage: page < totalPages,
    totalPages,
  };
}

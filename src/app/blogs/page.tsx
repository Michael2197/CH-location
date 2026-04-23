import { Navbar } from "@/components/navbar/Navbar";
import { BlogsArchivePage } from "@/components/pages/BlogsArchivePage";
import { FooterSection } from "@/components/sections/FooterSection";
import { getBlogsArchivePayload } from "@/lib/blogs-server";

const BLOGS_PER_PAGE = 12;

async function getInitialBlogsPage() {
  try {
    return await getBlogsArchivePayload({
      limit: BLOGS_PER_PAGE,
      page: 1,
    });
  } catch {
    return {
      data: [],
      hasNextPage: false,
      totalPages: 1,
    };
  }
}

export default async function BlogsPage() {
  const initialPayload = await getInitialBlogsPage();

  return (
    <div className="min-h-dvh bg-white">
      <Navbar />
      <main>
        <BlogsArchivePage
          initialArticles={initialPayload.data}
          initialTotalPages={initialPayload.totalPages}
        />
        <FooterSection />
      </main>
    </div>
  );
}

import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

import { LazyRenderSection } from "@/components/LazyRenderSection";
import { Navbar } from "@/components/navbar/Navbar";
import { OurRecentArticlesSection } from "@/components/sections/OurRecentArticlesSection";
import { FooterSection } from "@/components/sections/FooterSection";
import {
  buildBlogDetailsUrl,
  formatBlogDate,
  type ChairLocationBlog,
} from "@/lib/chair-location-api";

type BlogDetailsPageProps = {
  params: Promise<{
    slug: string;
  }>;
};

type BlogPayload = {
  data?: ChairLocationBlog;
};

export default async function BlogDetailsPage({ params }: BlogDetailsPageProps) {
  const { slug } = await params;

  let article: ChairLocationBlog | undefined;

  try {
    const response = await fetch(buildBlogDetailsUrl(slug), {
      next: { revalidate: 300 },
    });

    if (response.ok) {
      const payload = (await response.json()) as BlogPayload;
      article = payload.data;
    }
  } catch {}

  if (!article?.title) {
    notFound();
  }

  return (
    <div className="min-h-dvh bg-white">
      <Navbar />

      <main>
        <article className="bg-[#FDF8F2] pb-14 pt-14">
          <div className="mx-auto w-full max-w-[1100px] px-5">
            <Link href="/blogs" className="inline-flex items-center gap-2 text-sm font-medium text-[#365327]">
              <i className="bx bx-left-arrow-alt text-xl rtl:rotate-180" />
              Back to blogs
            </Link>

            <div className="mt-8 max-w-4xl">
              <p className="text-sm font-medium uppercase tracking-[0.3em] text-[#365327]">
                {article.category || "Chair Location"}
              </p>
              <h1 className="mt-4 text-4xl font-semibold leading-tight text-neutral-900 md:text-5xl">
                {article.title}
              </h1>
              <div className="mt-5 flex flex-wrap items-center gap-4 text-sm text-neutral-500">
                <span>{formatBlogDate(article.date)}</span>
                {article.author?.name ? <span>By {article.author.name}</span> : null}
              </div>
            </div>

            <div className="relative mt-10 h-[300px] overflow-hidden rounded-[32px] md:h-[520px]">
              <Image
                src={article.image || "/explore/phone-app.png"}
                alt={article.title}
                fill
                className="object-cover"
              />
            </div>
          </div>
        </article>

        <section className="py-14">
          <div className="mx-auto w-full max-w-[900px] px-5">
            <div className="rounded-[28px] border border-[#ece6de] bg-white p-7 md:p-10">
              <div
                className="[&_a]:text-[#365327] [&_a]:underline [&_h1]:mb-5 [&_h1]:text-3xl [&_h1]:font-semibold [&_h2]:mb-5 [&_h2]:text-2xl [&_h2]:font-semibold [&_li]:mb-2 [&_ol]:mb-6 [&_ol]:pl-6 [&_p]:mb-6 [&_p]:text-base [&_p]:leading-8 [&_p]:text-neutral-600 [&_strong]:text-neutral-900 [&_ul]:mb-6 [&_ul]:list-disc [&_ul]:pl-6"
                dangerouslySetInnerHTML={{ __html: article.description || "<p>No article content available.</p>" }}
              />
            </div>
          </div>
        </section>

        <LazyRenderSection minHeight={420}>
          <OurRecentArticlesSection />
        </LazyRenderSection>
        <FooterSection />
      </main>
    </div>
  );
}

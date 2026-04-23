import Link from "next/link";

import { workspacePageConfigs } from "@/lib/workspace-pages";

export function ProductsHubPage() {
  return (
    <section className="bg-white">
      <div className="bg-[#fdf8f2]">
        <div className="mx-auto w-full max-w-[1300px] px-5 py-14 md:py-20">
          <p className="text-sm font-semibold uppercase tracking-[0.28em] text-[#365327]">Chair Location Products</p>
          <h1 className="mt-4 max-w-[760px] text-3xl font-semibold leading-tight text-neutral-900 md:text-5xl">
            Browse the same workspace categories shown on the original Chair Location website
          </h1>
          <p className="mt-5 max-w-[760px] text-sm leading-7 text-neutral-600 md:text-base">
            Each category opens as its own landing page, so the experience matches the original site better than the
            generic filter-first products flow.
          </p>
        </div>
      </div>

      <div className="mx-auto grid w-full max-w-[1300px] gap-5 px-5 py-12 md:grid-cols-2 xl:grid-cols-3">
        {workspacePageConfigs.map((item) => (
          <Link
            key={item.slug}
            href={`/${item.slug}`}
            className="rounded-[24px] border border-[#ece4d7] bg-white p-7 shadow-[0_16px_40px_rgba(30,41,59,0.04)] transition hover:-translate-y-1 hover:shadow-[0_22px_50px_rgba(30,41,59,0.08)]"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#365327]">Workspace Category</p>
            <h2 className="mt-4 text-2xl font-semibold text-neutral-900">{item.heading}</h2>
            <p className="mt-4 text-sm leading-7 text-neutral-600">
              {item.description ?? "Open this workspace page to browse the matching category from Chair Location."}
            </p>
            <span className="mt-6 inline-flex items-center text-sm font-semibold text-[#365327]">
              Open Page
              <i className="bx bx-chevron-right text-2xl" aria-hidden="true" />
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}

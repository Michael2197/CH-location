import { ListingCard, type ListingCardData } from "@/components/listings/ListingCard";
import type { WorkspacePageConfig } from "@/lib/workspace-pages";

type WorkspaceContentPageProps = {
  config: WorkspacePageConfig;
  items: ListingCardData[];
};

export function WorkspaceContentPage({ config, items }: WorkspaceContentPageProps) {
  return (
    <section>
      <div className="mx-auto w-full max-w-[1490px] px-5 lg:px-[95px]">
        <h1 className="title-before-hover mt-5 w-fit text-2xl font-semibold capitalize text-[#365327]">
          {config.heading}
        </h1>
      </div>

      {items.length ? (
        <div className="mx-auto mt-14 w-full max-w-[1490px] px-5 pb-16 lg:px-[95px]">
          <div className="mt-7 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {items.map((item) => (
              <ListingCard key={`${config.slug}-${item.href}-${item.title}`} data={item} />
            ))}
          </div>
        </div>
      ) : null}

      <div className="mx-auto w-full max-w-[1490px] px-5 pb-16 lg:px-[95px]">
        <h2 className="w-fit text-2xl font-semibold text-[#365327]">More search results</h2>

        <div className="mt-6 max-w-[1100px] px-1">
          <div
            id="terms"
            className="text-[15px] leading-8 text-[#4b5563] [&_p]:mb-4"
            dangerouslySetInnerHTML={{ __html: config.html }}
          />
        </div>
      </div>
    </section>
  );
}

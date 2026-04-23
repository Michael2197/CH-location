import Image from "next/image";
import Link from "next/link";

export type ListingCardData = {
  title: string;
  categoryLabel: string;
  description: string;
  peopleCount: number;
  openStatus: "open" | "closed";
  availability: "available" | "not_available";
  priceValue: string;
  priceUnit: "Hour" | "Day" | "Month";
  mainPrice?: string;
  imageUrl: string;
  ratingStars: number;
  href?: string;
  isFavorite?: boolean;
};

export function ListingCard({ data }: { data: ListingCardData }) {
  const title = data.title.length > 50 ? `${data.title.slice(0, 50)}...` : data.title;
  const description =
    data.description.length > 100 ? `${data.description.slice(0, 100)}...` : data.description;
  const href = data.href ?? "#";

  return (
    <div className="w-full">
      <article className="h-full overflow-hidden rounded-[14px] border-2 border-gray-200 border-opacity-60 px-1 pb-0 pt-1.5">
        <div className="group relative h-[220px] w-full cursor-pointer rounded-[12px] md:h-[200px]">
          <Image
            src={data.imageUrl}
            alt={data.title}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className="rounded-lg object-cover"
          />

          <div className="absolute right-2 top-2 z-20 flex items-center gap-2 text-lg">
            <button
              type="button"
              className="flex items-center justify-center rounded-full bg-white p-2 text-gray-300 shadow-sm transition-colors duration-200 hover:bg-[#A7BC9D] hover:text-white hover:shadow"
              aria-label="Share"
            >
              <i className="bx bx-share bx-flip-horizontal" />
            </button>

            <button
              type="button"
              aria-label="Like"
              className={`flex items-center justify-center rounded-full p-2 shadow-sm transition-colors duration-200 hover:bg-red-600 hover:shadow ${
                data.isFavorite ? "bg-red-600 text-white" : "bg-white text-gray-300"
              }`}
            >
              <i className="bx bxs-heart" />
            </button>
          </div>

          <Link
            href={href}
            className="absolute left-0 top-0 z-10 h-full w-full rounded-lg bg-gradient-to-t from-[#365327]/60 via-[#365327]/30 to-transparent transition hover:bg-[#365327]/50"
          >
            <div
              className={`absolute left-[-88px] top-[24px] z-20 w-[255px] rotate-[318deg] px-[10px] py-[2px] text-center text-[12px] font-semibold capitalize md:left-[-90px] md:top-[26px] md:w-[265px] md:text-[13px] ${
                data.availability === "available" ? "bg-[#A7BC9D] text-black" : "bg-[#AE5B5B] text-white"
              }`}
            >
              {data.availability === "available" ? "Available" : "Not Available"}
            </div>
            <i className="bx bx-show-alt absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-4xl text-white opacity-0 transition group-hover:opacity-100" />
          </Link>
        </div>

        <div className="px-0.5 pt-1">
          <div className="mt-1 flex items-center justify-between">
            <h2 className="mb-1 rounded-md bg-[#F4F1ED] p-1.5 text-[11px] font-medium capitalize text-[#365327] md:text-xs">
              {data.categoryLabel}
            </h2>
            <p className="text-[11px] md:text-xs">
              <i className="bx bxs-star text-yellow-400" /> {data.ratingStars} (Review)
            </p>
          </div>

          <Link href={href}>
            <h3 className="mb-2 mt-1.5 line-clamp-2 min-h-[40px] w-[99%] overflow-hidden text-[14px] font-semibold leading-5 text-gray-900 md:min-h-0 md:whitespace-nowrap md:text-base">
              {title}
            </h3>
          </Link>

          <div className="mb-2 h-16 overflow-hidden text-[12px] leading-5 text-gray-500 md:text-sm">{description}</div>

          <div className="mb-2 mt-5 flex w-full items-center justify-between px-1 md:mt-8">
            <p className="mb-2 flex items-center text-[12px] text-gray-600 xl:text-sm">
              <Image
                src="/images/latest-listings/user.svg"
                width={15}
                height={15}
                alt=""
                className="mr-1 w-5 xl:w-6"
              />
              {data.peopleCount} Person
            </p>
            <p
              className={`mb-2.5 flex items-center text-[12px] font-bold ${
                data.openStatus === "open" ? "text-[#365327]" : "text-red-600"
              }`}
            >
              <i className="bx bx-dock-top mr-1 text-base" />
              {data.openStatus === "open" ? "Open" : "Closed"}
            </p>
          </div>

          <div className="flex cursor-pointer items-center justify-between border-t-2 py-1.5">
            <p className="text-[12px] leading-5">
              Starts From:
              {data.mainPrice ? <span className="mx-1 text-gray-400 line-through">{data.mainPrice} SAR</span> : null}
              <b className="mx-1">
                {data.priceValue} SAR
              </b>
              /{data.priceUnit}
            </p>
            <Link href={href} className="inline-flex items-center text-[#597e46] animat-left">
              <i className="bx bx-chevron-right text-3xl rtl:rotate-180" />
            </Link>
          </div>
        </div>
      </article>
    </div>
  );
}

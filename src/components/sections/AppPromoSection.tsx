import Image from "next/image";

import { getAppPromoContent } from "@/lib/home-data";

export async function AppPromoSection() {
  const promo = await getAppPromoContent();

  return (
    <section className="py-14">
      <div className="mx-auto w-full max-w-[1300px] px-5">
        <div className="relative mx-auto flex flex-col items-center justify-center overflow-hidden rounded-3xl bg-[#FDF8F2] px-5 pt-8 md:px-8 xl:flex-row">
          <Image
            src="/explore/decor-right.png"
            alt=""
            width={110}
            height={110}
            className="animate-[promoFloat_5s_ease-in-out_infinite] absolute -right-5 top-1 hidden w-20 md:top-5 md:block md:w-28"
          />
          <Image
            src="/explore/decor-left.png"
            alt=""
            width={110}
            height={110}
            className="animate-[promoFloat_5s_ease-in-out_infinite_0.5s] absolute left-0 top-5 hidden w-16 md:block md:w-28"
          />

          <div className="relative px-5">
            <Image
              src={promo.image}
              alt={promo.title}
              width={1300}
              height={1400}
              className="h-full w-auto rounded object-cover object-center md:w-[340px] lg:w-[400px]"
            />
          </div>

          <div className="mx-4 my-5 flex w-full flex-col text-center md:mx-7 xl:mt-20 xl:w-[45%] xl:text-start">
            <h3 className="title mb-4 text-lg font-medium text-gray-900 md:text-3xl xl:whitespace-nowrap">
              {promo.title}
            </h3>
            <p className="mb-8 text-center text-xs leading-relaxed text-gray-600 md:max-w-[90%] xl:text-start">
              {promo.description}
            </p>

            <div className="flex flex-col items-stretch justify-start gap-3 md:flex-row md:items-center md:gap-0 md:space-x-5">
              <a
                href={promo.playStoreLink}
                className="mx-1 my-1 inline-flex items-center whitespace-nowrap rounded-lg border border-[#365327] bg-gray-100 px-2 py-2 text-xs text-[#717A76] transition hover:bg-gray-200 hover:text-[#365327] md:mx-2 md:w-1/2 md:text-base xl:w-[180px]"
              >
                <Image
                  src="/explore/google-play.svg"
                  alt=""
                  width={20}
                  height={20}
                  className="mx-1 h-5 w-5 md:h-6 md:w-6"
                />
                <span className="ml-0.5 flex flex-col items-start leading-none">
                  <span className="mb-1">Download on</span>
                  <span className="title-font font-medium">Google Play</span>
                </span>
              </a>

              <a
                href={promo.appStoreLink}
                className="mx-1 my-1 inline-flex items-center whitespace-nowrap rounded-lg border border-[#365327] bg-gray-100 px-2 py-2 text-xs text-[#717A76] transition hover:bg-gray-200 hover:text-[#365327] md:mx-2 md:w-1/2 md:text-base xl:w-[180px]"
              >
                <i className="bx bxl-apple mx-1 text-xl text-black xl:text-3xl" />
                <span className="ml-0.5 flex flex-col items-start leading-none">
                  <span className="mb-1">Download on</span>
                  <span className="title-font font-medium">App Store</span>
                </span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

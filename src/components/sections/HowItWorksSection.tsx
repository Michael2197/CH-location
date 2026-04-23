import Image from "next/image";
import Link from "next/link";

import { getHowItWorksContent } from "@/lib/home-data";

const scaleClasses = ["md:scale-[0.9]", "md:scale-105", "md:scale-[0.9]"];

export async function HowItWorksSection() {
  const content = await getHowItWorksContent();

  return (
    <section className="py-14">
      <div className="mx-auto w-full max-w-[1300px] px-5 text-gray-600">
        <div className="w-full pb-6 text-center">
          <h2 className="mb-2 text-3xl font-medium text-gray-900">{content.title}</h2>
          <p className="mx-auto max-w-full text-sm md:max-w-[80%] lg:max-w-[50%]">
            {content.description}
          </p>
        </div>

        <div className="flex flex-wrap items-end justify-around sm:-mx-4 sm:-mb-10">
          {content.steps.map((step, index) => (
            <Link
              key={`${step.title}-${index}`}
              href="/about"
              className={`mb-6 w-full cursor-pointer p-4 transition hover:scale-105 sm:mb-0 md:w-1/2 xl:w-[26%] ${scaleClasses[index] ?? ""}`}
            >
              <div className="mb-5">
                <p className="flex items-center justify-start text-sm font-medium text-gray-900">
                  <span className="mx-2 flex h-7 w-7 items-center justify-center rounded-full bg-[#E7CAAA] text-[13px]">
                    {index + 1}
                  </span>
                  {step.title}
                </p>
              </div>

              <div className="overflow-hidden rounded-lg">
                <Image
                  src={step.image}
                  alt={step.title}
                  width={300}
                  height={250}
                  className="h-[220px] w-full rounded-xl object-cover object-center"
                />
              </div>

              <p className="mt-1.5 line-clamp-3 p-2 text-center text-xs leading-relaxed text-gray-600">
                {step.description}
              </p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

import Image from "next/image";

export function NewsletterSection() {
  return (
    <section className="pb-12">
      <div className="relative mx-auto flex w-full max-w-[1300px] flex-col items-center justify-center px-5">
        <span className="animate-[subscribeSpinLeft_7s_linear_infinite] absolute -top-10 left-3 flex h-[30px] w-[30px] items-center justify-center rounded-lg bg-[#E7CAAA] md:left-11 md:top-5 md:h-[45px] md:w-[45px] lg:top-14">
          <Image src="/subscribe-left.svg" alt="" width={30} height={30} />
        </span>
        <span className="animate-[subscribeSpinRight_7s_linear_infinite] absolute -top-10 right-3 flex h-[30px] w-[30px] items-center justify-center rounded-lg bg-[#E7CAAA] md:right-11 md:top-5 md:h-[45px] md:w-[45px] lg:top-14">
          <Image src="/subscribe-right.svg" alt="" width={30} height={30} />
        </span>

        <div>
          <h3 className="text-center text-2xl font-semibold text-gray-900">
            Subscribe To Our Newsletter
          </h3>
          <p className="mx-auto max-w-[485px] text-center text-[#717A76]">
            Every couple of weeks we send out an update and a few things that inspired us.
          </p>
        </div>

        <form className="mt-5 flex items-center gap-2">
          <input
            type="email"
            placeholder="Write Your Mail Here"
            className="w-[70%] rounded-lg border border-[#E7CAAA] bg-[#F9F8F6] p-2 px-4 text-sm caret-[#365327] focus:outline-none md:w-[450px] md:text-base"
          />
          <button
            type="submit"
            className="group flex items-center gap-2 rounded-md border border-[#365327] bg-[#365327] px-5 py-2 text-xs text-white transition hover:bg-transparent hover:text-[#365327] md:text-sm lg:text-base"
          >
            Subscribe
            <i className="bx bx-send text-base transition group-hover:text-[#365327]" />
          </button>
        </form>
      </div>
    </section>
  );
}

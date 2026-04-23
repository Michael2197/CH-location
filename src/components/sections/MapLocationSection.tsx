export function MapLocationSection() {
  return (
    <section className="pb-14 pt-0">
      <div className="mx-auto w-full max-w-[1300px] px-5">
        <div className="mb-6 flex items-end justify-between">
          <div>
            <h2 className="text-3xl font-bold text-[#b08d7c]">Location</h2>
            <span className="mt-2 block h-[3px] w-[60px] rounded bg-[#c7bbb2]" />
          </div>

          <a
            href="https://www.google.com/maps?cid=12544010083656424383"
            target="_blank"
            rel="noreferrer"
            className="rounded-md bg-[#8b7f79] px-12 py-[10px] text-sm font-semibold text-white transition hover:bg-[#7a6f69] md:px-24"
          >
            Find us on google maps
          </a>
        </div>

        <div className="rounded-3xl border border-neutral-200 bg-white p-2 shadow-sm">
          <div className="overflow-hidden rounded-2xl border border-neutral-200">
            <div className="h-[400px] w-full lg:h-[500px]">
              <iframe
                title="Chair Location Map"
                src="https://www.google.com/maps?hl=en&gl=EG&q=cid:12544010083656424383&output=embed"
                className="h-full w-full"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

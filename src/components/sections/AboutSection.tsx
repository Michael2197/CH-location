import Image from "next/image";

const bullets = [
  "We Offer All Amenities In Our All Location",
  "All Kinds Of Support 24/7",
  "Choose from 40 Offices",
];

type AboutUsPayload = {
  data?: Array<{
    images?: Array<{
      image?: string;
    }>;
  }>;
};

async function getAboutImages(): Promise<string[]> {
  try {
    const response = await fetch("https://api.chairlocation.com/api/get-all-aboutus?lang=en", {
      next: { revalidate: 1800 },
    });

    if (!response.ok) {
      return [];
    }

    const payload = (await response.json()) as AboutUsPayload;
    const urls: string[] = [];

    for (const item of payload.data ?? []) {
      for (const img of item.images ?? []) {
        const url = img.image?.trim();
        if (url && url.startsWith("http")) {
          urls.push(url);
        }
      }
    }

    return urls;
  } catch {
    return [];
  }
}

export async function AboutSection() {
  const apiImages = await getAboutImages();
  const images = [
    apiImages[0] ?? "https://images.unsplash.com/photo-1556761175-4b46a572b786?auto=format&fit=crop&w=1600&q=80",
    apiImages[1] ?? "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1600&q=80",
    apiImages[2] ?? "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=1600&q=80",
  ];

  return (
    <section className="bg-white pb-16 pt-8">
      <div className="container-page px-0">
        <div className="mx-auto w-full xl:ml-[-4%] xl:w-[108%]">
          <div className="grid gap-10 lg:gap-12 xl:grid-cols-[1.1fr_0.9fr] xl:items-start">
            <div className="flex flex-col justify-start">
              <h2 className="text-[1.875rem] font-semibold leading-tight text-neutral-900">About Chair Location</h2>

              <p className="mt-3 max-w-[720px] text-[0.875rem] leading-[1.5rem] text-neutral-600">
                Chair location is a website/mobile app where you can search, find and reserve co-working space,
                including co-working offices, private offices, meeting rooms, and virtual offices in Jeddah near you.
              </p>

              <div className="mt-6 space-y-6">
                <div>
                  <h3 className="text-[1.25rem] font-semibold text-neutral-900">How Chair Location Works</h3>
                  <p className="mt-2 text-[0.875rem] leading-[1.5rem] text-neutral-600">
                    Chair Location is a platform designed to connect individuals and businesses looking for flexible
                    workspaces with providers of these spaces. Think of it as a digital &quot;marketplace&quot; where
                    you can browse, compare, and book the space that perfectly suits your needs.
                  </p>
                </div>

                <div>
                  <h3 className="text-[1.25rem] font-semibold text-neutral-900">The Search and Booking Process</h3>
                  <div className="mt-2 space-y-2 text-[0.875rem] leading-[1.5rem] text-neutral-600">
                    <p>
                      <span className="font-semibold text-neutral-800">Search:</span> Your experience begins by
                      searching for &quot;coworking spaces in Jeddah&quot; or any other city the platform supports.
                    </p>
                    <p>
                      <span className="font-semibold text-neutral-800">Browse and Compare:</span> A list of available
                      spaces matching your search will appear.
                    </p>
                    <p>
                      <span className="font-semibold text-neutral-800">Book:</span> Once you&apos;ve chosen the right
                      space, the platform offers a simple and direct booking process.
                    </p>
                  </div>
                </div>

                <div>
                  <h3 className="text-[1.25rem] font-semibold text-neutral-900">Who is Chair Location For?</h3>
                  <div className="mt-2 space-y-2 text-[0.875rem] leading-[1.5rem] text-neutral-600">
                    <p>
                      <span className="font-semibold text-neutral-800">Freelancers and Entrepreneurs:</span> Who need a
                      professional work environment away from home.
                    </p>
                    <p>
                      <span className="font-semibold text-neutral-800">Startup:</span> looking for flexibility and lower
                      operational costs compared to traditional offices.
                    </p>
                    <p>
                      <span className="font-semibold text-neutral-800">Small and Medium-size Businesses:</span> Who need
                      a place to meet or work on specific projects.
                    </p>
                    <p>
                      <span className="font-semibold text-neutral-800">Business Travelers:</span> Who require a place to
                      work while in Jeddah.
                    </p>
                  </div>

                  <h3 className="mt-6 text-[1.25rem] font-semibold text-neutral-900">Why Chair Location</h3>
                  <div className="mt-4 space-y-3">
                    {bullets.map((bullet) => (
                      <p key={bullet} className="flex items-center gap-3 text-[0.875rem] font-medium text-[#365327]">
                        <span className="flex size-[24px] shrink-0 items-center justify-center rounded-full bg-[#f0e5d6]">
                          <i className="bx bx-check text-[1.25rem] text-[#365327]" />
                        </span>
                        {bullet}
                      </p>
                    ))}
                  </div>

                  <div className="mt-6 flex flex-col items-stretch gap-3 md:flex-row md:items-center md:gap-4">
                    <button className="group relative h-[44px] w-[200px] overflow-hidden rounded-[8px] border border-[#365327] bg-transparent text-[1rem] font-medium transition-all duration-500">
                      <span className="absolute left-[-50%] top-[100%] h-[250px] w-[200%] origin-center rounded-[40%] bg-[#365327] transition-all duration-[1200ms] ease-in-out group-hover:top-[-80%] group-hover:animate-[spin_6s_linear_infinite]" />
                      <span className="relative z-10 flex h-full w-full items-center justify-center text-[#365327] transition-colors duration-500 group-hover:text-white">
                        Contact Us
                      </span>
                    </button>
                    <button className="group relative h-[44px] w-[200px] overflow-hidden rounded-[8px] border border-[#365327] bg-[#365327] text-[1rem] font-medium transition-all duration-500">
                      <span className="absolute left-[-50%] top-[100%] h-[250px] w-[200%] origin-center rounded-[40%] bg-white transition-all duration-[1200ms] ease-in-out group-hover:top-[-80%] group-hover:animate-[spin_6s_linear_infinite]" />
                      <span className="relative z-10 flex h-full w-full items-center justify-center text-white transition-colors duration-500 group-hover:text-[#365327]">
                        Book Now
                      </span>
                    </button>
                  </div>
                </div>
              </div>
            </div>

            <div className="w-full">
              <div className="space-y-4">
                <div className="relative h-[170px] w-full overflow-hidden rounded-[16px] shadow-sm transition-transform duration-500 hover:scale-[1.02] md:h-[180px] xl:h-[140px]">
                  <Image
                    src={images[0]}
                    alt=""
                    fill
                    sizes="(min-width: 1280px) 480px, 100vw"
                    className="object-cover"
                  />
                </div>
                <div className="relative h-[220px] w-full overflow-hidden rounded-[16px] shadow-sm transition-transform duration-500 hover:scale-[1.02] md:h-[240px] xl:h-[180px]">
                  <Image
                    src={images[1]}
                    alt=""
                    fill
                    sizes="(min-width: 1280px) 480px, 100vw"
                    className="object-cover"
                  />
                </div>
                <div className="relative h-[260px] w-full overflow-hidden rounded-[16px] shadow-sm transition-transform duration-500 hover:scale-[1.02] md:h-[280px] xl:h-[220px]">
                  <Image
                    src={images[2]}
                    alt=""
                    fill
                    sizes="(min-width: 1280px) 480px, 100vw"
                    className="object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

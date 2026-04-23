'use client';
import { useEffect, useState } from 'react';
import Image from 'next/image';

const tabs = [
  {
    label: 'Shared Space',
    iconSrc: '/icons/shared-space.svg',
  },
  {
    label: 'Private Offices',
    iconSrc: '/icons/private-offices.svg',
  },
  {
    label: 'Meeting Rooms',
    iconSrc: '/icons/meeting-rooms.svg',
  },
  {
    label: 'Dedicated Desk',
    iconSrc: '/icons/dedicated-desk.svg',
  },
];

const heroSlides = [
  {
    src: '/hero/slide-1.png',
    title: 'Office That Fit You',
    subtitleLines: ['Coworking & Flexible Office Marketplace | Search &', 'Book Today'],
  },
  {
    src: '/hero/slide-2.png',
    title: 'Co Working Spaces Fits You',
    subtitleLines: ['Coworking & Flexible Office Marketplace | Search &', 'Book Today'],
  },
];

export function Hero() {
  const [activeTab, setActiveTab] = useState(tabs[0].label);
  const [heroSlideIndex, setHeroSlideIndex] = useState(0);
  const [heroTransitionEnabled, setHeroTransitionEnabled] = useState(true);
  const activeHeroSlide = heroSlides[heroSlideIndex % heroSlides.length];

  useEffect(() => {
    const id = window.setInterval(() => {
      setHeroTransitionEnabled(true);
      setHeroSlideIndex((i) => i + 1);
    }, 4000);

    return () => window.clearInterval(id);
  }, []);

  useEffect(() => {
    if (heroSlideIndex !== heroSlides.length) return;

    const id = window.setTimeout(() => {
      setHeroTransitionEnabled(false);
      setHeroSlideIndex(0);
    }, 2600);

    return () => window.clearTimeout(id);
  }, [heroSlideIndex]);

  return (
    <section className="overflow-hidden pb-8 pt-0">
      <div className="container-page px-0 md:px-5">
        <div className="mx-auto w-full xl:ml-[-4%] xl:w-[108%]">
          {/* Outer wrapper for image + floating card */}
          <div className="relative">
            {/* Hero Image / Slider Container */}
            <div className="overflow-hidden rounded-[18px]">
              <div className="relative h-[305px] w-full md:h-[420px] xl:h-[517px]">
                <div
                  className="absolute inset-0 flex"
                  style={{
                    transform: `translateX(-${heroSlideIndex * 100}%)`,
                    transition: heroTransitionEnabled ? 'transform 0.8s ease-in-out' : 'none',
                  }}
                >
                  {[...heroSlides, heroSlides[0]].map((slide, idx) => (
                    <div key={`${slide.src}-${idx}`} className="relative h-full w-full shrink-0">
                      <Image
                        src={slide.src}
                        alt={slide.title}
                        fill
                        sizes="(min-width: 1040px) 1040px, 100vw"
                        className="object-cover"
                        priority={idx === 0}
                      />
                    </div>
                  ))}
                </div>
                {/* Dark overlay */}
                <div className="absolute inset-0 bg-black/35" />

                {/* Centered text */}
                <div className="absolute inset-0 flex flex-col items-center justify-start px-4 pt-10 text-center md:px-6 md:pt-12 xl:pt-14">
                  <h1
                    className="text-[34px] font-bold leading-tight md:text-[42px] xl:text-[54px]"
                    style={{
                      color: '#F6F1E9',
                      lineHeight: '1.15',
                      textShadow: '0 2px 10px rgba(0,0,0,0.35)',
                    }}
                  >
                    {activeHeroSlide.title}
                  </h1>
                  <div className="mt-3">
                    <p
                      className="mx-auto inline-block max-w-[700px] rounded-[6px] px-3 py-1 text-[13px] font-semibold md:text-[15px] xl:text-[18px]"
                      style={{
                        color: '#F6F1E9',
                        backgroundColor: 'rgba(0,0,0,0.28)',
                        textShadow: '0 2px 10px rgba(0,0,0,0.25)',
                        backdropFilter: 'blur(2px)',
                      }}
                    >
                      {activeHeroSlide.subtitleLines[0]}
                      <br />
                      {activeHeroSlide.subtitleLines[1]}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Floating tabs + search card */}
            <div
              className="relative z-10 mx-auto -mt-[70px] w-[92%] overflow-hidden rounded-[22px] bg-[#FFFAF5] md:-mt-[92px] md:w-[94%] md:rounded-[25px] xl:-mt-[110px]"
            >
              {/* TOP ROW: Pure White Background */}
              <div className="bg-white px-2 py-4 md:py-6">
                <div className="grid grid-cols-2 items-center gap-2 md:grid-cols-4">
                  {tabs.map((t) => {
                    const isActive = activeTab === t.label;
                    return (
                      <button
                        key={t.label}
                        onClick={() => setActiveTab(t.label)}
                        className={`group flex h-[38px] w-full items-center justify-center gap-2 rounded-[6px] text-[12px] font-bold transition-all duration-300 md:h-[40px] md:text-[14px] xl:h-[35px] xl:text-[16px] ${isActive
                            ? "bg-[#B1C2B4] text-white"
                            : "bg-[#F0F0F0] text-[#717A76] hover:bg-[#B1C2B4] hover:text-white"
                          }`}
                      >
                        <div className="relative h-[18px] w-[18px] md:h-[20px] md:w-[20px] xl:h-[23px] xl:w-[23px]">
                          <Image
                            src={t.iconSrc}
                            alt={t.label}
                            fill
                            className="object-contain transition-all duration-500"
                            style={{ filter: 'invert(51%) sepia(5%) saturate(285%) hue-rotate(113deg) brightness(93%) contrast(85%)' }}
                          />
                        </div>
                        {t.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* BOTTOM ROW: Warm Off-White Background (#FFFAF5) */}
              <div className="flex flex-col items-center gap-3 px-4 py-4 md:flex-row md:gap-3 md:px-6 md:py-5 xl:gap-4 xl:px-9 xl:py-6">
                {/* Search input container - Height reduced to 45px */}
                <div className="flex h-[45px] w-full flex-1 items-center gap-3 rounded-[12px] bg-white px-4 shadow-sm md:px-5">
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#94A3B8"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <circle cx="11" cy="11" r="8" />
                    <line x1="21" y1="21" x2="16.65" y2="16.65" />
                  </svg>
                  <input
                    className="w-full bg-transparent text-[13px] font-medium text-neutral-800 placeholder:text-[#94A3B8] focus:outline-none md:text-[14px]"
                    placeholder="Search Here..."
                  />
                </div>

                {/* Search button - Height 44px, Width 131px */}
                <button
                  className="h-[44px] w-full rounded-[8px] border-2 border-[#365327] bg-[#365327] text-[15px] font-bold text-white transition-all duration-300 hover:bg-white hover:text-[#365327] md:w-[156px] md:text-[15px] xl:w-[131px] xl:text-[16px]"
                >
                  Search
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

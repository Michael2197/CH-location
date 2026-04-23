"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const navItems = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Products", href: "/search", hasChevron: true },
  { label: "How It Works", href: "/how-it-works" },
  { label: "Membership", href: "/membership" },
  { label: "Blogs", href: "/blogs" },
  { label: "Contact Us", href: "/contact-us" },
];

const productsMenuItems = [
  { label: "Coworking spaces in Jeddah", href: "/workspaces/coworking-spaces-in-jeddah" },
  { label: "Meeting room in Jeddah", href: "/workspaces/meeting-rooms-in-jeddah" },
  { label: "Offices for rent in Jeddah", href: "/workspaces/offices-in-jeddah" },
  { label: "Shared area in Jeddah", href: "/workspaces/shared-area-in-jeddah" },
  { label: "Dedicated Desk in Jeddah", href: "/workspaces/dedicated-desk-in-jeddah" },
  { label: "Conference Rooms in Jeddah", href: "/workspaces/conference-rooms-in-jeddah" },
];

const productRouteSet = new Set([
  "/search",
  "/products",
  ...productsMenuItems.map((item) => item.href),
]);

function navItemWidthClass(label: string) {
  if (label === "How It Works") return "min-w-[112px]";
  if (label === "Contact Us") return "min-w-[94px]";
  return "";
}

function isItemActive(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

function LanguageButton({ mobile = false }: { mobile?: boolean }) {
  return (
    <button
      className={`inline-flex items-center justify-center gap-[6px] border border-[#365327] bg-white font-bold text-[#365327] transition hover:bg-[#365327] hover:text-white ${
        mobile
          ? "h-[44px] rounded-[14px] text-[14px]"
          : "h-[35px] w-[122px] rounded-lg text-[13px]"
      }`}
    >
      <svg
        width="15"
        height="15"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <circle cx="12" cy="12" r="10" />
        <path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10A15.3 15.3 0 0 1 12 2z" />
      </svg>
      العربية
    </button>
  );
}

export function Navbar() {
  const pathname = usePathname();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isMobileProductsOpen, setIsMobileProductsOpen] = useState(false);

  useEffect(() => {
    setIsMobileMenuOpen(false);
    setIsMobileProductsOpen(false);
  }, [pathname]);

  return (
    <header className="sticky top-0 z-50 bg-white">
      <div className="container-page">
        <div className="xl:ml-[-4%] xl:w-[108%]">
          <div className="flex h-[64px] items-center gap-3 lg:h-[72px] lg:gap-5 xl:gap-7">
            <Link href="/" className="flex shrink-0 items-center">
              <Image
                src="/logo.png"
                alt="Chair Location"
                width={140}
                height={50}
                className="h-[36px] w-auto object-contain lg:h-[44px] xl:h-[48px]"
                priority
              />
            </Link>

            <nav className="hidden items-center gap-5 xl:flex xl:gap-[27px]">
              {navItems.map((item) => {
                const isActive =
                  item.label === "Products"
                    ? productRouteSet.has(pathname)
                    : isItemActive(pathname, item.href);

                if (item.label === "Products") {
                  return (
                    <div key={item.label} className="group relative pb-1">
                      <Link
                        href={item.href}
                        className={`group inline-flex items-center gap-[5px] text-[15px] font-bold transition-colors duration-200 hover:text-[#365327] ${
                          isActive ? "text-[#365327]" : "text-black"
                        } ${navItemWidthClass(item.label)}`}
                      >
                        <span className="inline-flex items-center gap-[5px]">
                          {item.label}
                          <svg width="11" height="11" viewBox="0 0 12 12" fill="none" aria-hidden="true">
                            <path
                              d="M3 4.5L6 7.5L9 4.5"
                              stroke="currentColor"
                              strokeWidth="1.8"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                          </svg>
                        </span>
                      </Link>

                      <span
                        className={`absolute bottom-[-4px] left-0 h-[2.5px] w-full rounded-full bg-[#365327] transition-transform duration-300 ${
                          isActive ? "scale-x-100" : "origin-center scale-x-0 group-hover:scale-x-100"
                        }`}
                      />

                      <div className="invisible absolute left-0 top-full z-50 mt-3 w-[260px] translate-y-2 rounded-md border border-neutral-200 bg-white opacity-0 shadow-lg transition-all duration-200 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100">
                        <div className="py-2">
                          {productsMenuItems.map((menuItem) => (
                            <Link
                              key={menuItem.label}
                              href={menuItem.href}
                              className="block px-4 py-2 text-[13px] font-semibold text-[#365327] transition-colors hover:bg-[#365327]/60 hover:text-white"
                            >
                              {menuItem.label}
                            </Link>
                          ))}
                        </div>
                      </div>
                    </div>
                  );
                }

                return (
                  <Link
                    key={item.label}
                    href={item.href}
                    className={`group relative inline-flex pb-1 text-[15px] font-bold transition-colors duration-200 hover:text-[#365327] ${
                      isActive ? "text-[#365327]" : "text-black"
                    } ${navItemWidthClass(item.label)}`}
                  >
                    <span className="inline-flex items-center gap-[5px]">
                      {item.label}
                      {item.hasChevron ? (
                        <svg width="11" height="11" viewBox="0 0 12 12" fill="none" aria-hidden="true">
                          <path
                            d="M3 4.5L6 7.5L9 4.5"
                            stroke="currentColor"
                            strokeWidth="1.8"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      ) : null}
                    </span>

                    <span
                      className={`absolute bottom-[-4px] left-0 h-[2.5px] w-full rounded-full bg-[#365327] transition-transform duration-300 ${
                        isActive ? "scale-x-100" : "origin-center scale-x-0 group-hover:scale-x-100"
                      }`}
                    />
                  </Link>
                );
              })}
            </nav>

            <div className="ml-auto hidden items-center gap-[10px] xl:flex">
              <LanguageButton />

              <Link
                href="/auth/create-account"
                className="group relative inline-flex h-[35px] w-[155px] overflow-hidden rounded-lg border border-[#365327] bg-[#365327] text-[13px] font-bold transition-all duration-500"
              >
                <span className="absolute left-[-50%] top-[100%] h-[250px] w-[200%] origin-center rounded-[40%] bg-white transition-all duration-[1200ms] ease-in-out group-hover:top-[-80%] group-hover:animate-[spin_6s_linear_infinite]" />

                <span className="relative z-10 flex h-full w-full items-center justify-center text-white transition-colors duration-500 group-hover:text-[#365327]">
                  Create Account
                </span>
              </Link>

              <Link
                href="/auth/login"
                className="group relative inline-flex h-[35px] w-[131px] overflow-hidden rounded-lg border border-[#365327] bg-transparent text-[13px] font-bold transition-all duration-500"
              >
                <span className="absolute left-[-50%] top-[100%] h-[250px] w-[200%] origin-center rounded-[40%] bg-[#365327] transition-all duration-[1200ms] ease-in-out group-hover:top-[-80%] group-hover:animate-[spin_6s_linear_infinite]" />

                <span className="relative z-10 flex h-full w-full items-center justify-center text-[#365327] transition-colors duration-500 group-hover:text-white">
                  Login
                </span>
              </Link>
            </div>

            <button
              type="button"
              aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
              onClick={() => setIsMobileMenuOpen((value) => !value)}
              className="ml-auto inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#365327]/20 text-[#365327] transition hover:bg-[#f4f7f1] xl:hidden"
            >
              <i className={`bx ${isMobileMenuOpen ? "bx-x" : "bx-menu"} text-[28px]`} aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>

      {isMobileMenuOpen ? (
        <div className="border-t border-[#e8e3db] bg-white shadow-lg xl:hidden">
          <div className="container-page py-4">
            <nav className="flex flex-col gap-2">
              {navItems.map((item) => {
                const isActive =
                  item.label === "Products"
                    ? productRouteSet.has(pathname)
                    : isItemActive(pathname, item.href);

                if (item.label === "Products") {
                  return (
                    <div key={item.label} className="overflow-hidden rounded-[18px] border border-[#ece4d7] bg-[#fdf8f2]">
                      <button
                        type="button"
                        onClick={() => setIsMobileProductsOpen((value) => !value)}
                        className={`flex w-full items-center justify-between px-4 py-[14px] text-left text-[14px] font-semibold ${
                          isActive ? "text-[#365327]" : "text-neutral-900"
                        }`}
                      >
                        <span>{item.label}</span>
                        <i className={`bx ${isMobileProductsOpen ? "bx-chevron-up" : "bx-chevron-down"} text-xl`} />
                      </button>

                      {isMobileProductsOpen ? (
                        <div className="border-t border-[#ece4d7] px-2 py-2">
                          <Link
                            href="/search"
                            className="block rounded-xl px-3 py-2.5 text-[13px] font-semibold text-[#365327] transition hover:bg-white"
                          >
                            All Products
                          </Link>
                          {productsMenuItems.map((menuItem) => (
                            <Link
                              key={menuItem.label}
                              href={menuItem.href}
                              className="block rounded-xl px-3 py-2.5 text-[13px] font-medium leading-5 text-neutral-700 transition hover:bg-white hover:text-[#365327]"
                            >
                              {menuItem.label}
                            </Link>
                          ))}
                        </div>
                      ) : null}
                    </div>
                  );
                }

                return (
                  <Link
                    key={item.label}
                    href={item.href}
                    className={`rounded-[18px] px-4 py-[14px] text-[14px] font-semibold transition ${
                      isActive ? "bg-[#f1f6ee] text-[#365327]" : "text-neutral-900 hover:bg-[#f8faf6]"
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </nav>

            <div className="mt-4 flex flex-col gap-3">
              <LanguageButton mobile />

              <Link
                href="/auth/create-account"
                className="inline-flex h-[46px] items-center justify-center rounded-[14px] bg-[#365327] text-sm font-semibold text-white transition hover:bg-[#2c4520]"
              >
                Create Account
              </Link>
              <Link
                href="/auth/login"
                className="inline-flex h-[46px] items-center justify-center rounded-[14px] border border-[#365327] bg-white text-sm font-semibold text-[#365327] transition hover:bg-[#f8faf6]"
              >
                Login
              </Link>
            </div>
          </div>
        </div>
      ) : null}
    </header>
  );
}

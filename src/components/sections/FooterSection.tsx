import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";

const footerColumns = [
  {
    title: "Main Pages",
    links: [
      { label: "Home", href: "/" },
      { label: "About", href: "/about" },
      { label: "Products", href: "/search" },
      { label: "How It Works", href: "/how-it-works" },
      { label: "Membership", href: "/membership" },
      { label: "Blogs", href: "/blogs" },
      { label: "Contact Us", href: "/contact-us" },
    ],
  },
];

const productLinks = [
  { label: "Shared Area", icon: "/footer/shared-area.svg", href: "/workspaces/shared-area-in-jeddah" },
  { label: "Private Office", icon: "/footer/private-office.svg", href: "/workspaces/offices-in-jeddah" },
  { label: "Meeting Room", icon: "/footer/meeting-room.svg", href: "/workspaces/meeting-rooms-in-jeddah" },
  { label: "Dedicated Desk", icon: "/footer/dedicated-desk.svg", href: "/workspaces/dedicated-desk-in-jeddah" },
  { label: "Sitemap", icon: null, href: "#" },
];

const legalLinks = [
  { label: "Privacy & Policy", href: "#" },
  { label: "Terms & Conditions", href: "#" },
  { label: "Coworking Spaces", href: "#" },
  { label: "Offices for rent", href: "#" },
  { label: "Shared Area", href: "#" },
  { label: "Dedicated Desk", href: "#" },
  { label: "Contact Us", href: "/contact-us" },
];

export function FooterSection() {
  return (
    <footer className="bg-[#f3f5f6]">
      <div className="mx-auto max-w-[1490px]">
        <div className="flex flex-col items-start gap-8 border-y border-[#c7bbb2]/30 px-[20px] py-8 lg:flex-row lg:flex-wrap lg:justify-between lg:gap-6 lg:px-[100px]">
          <div className="my-0 flex w-full flex-col items-center lg:w-[15%] lg:items-start">
            <Image
              src="/logo-footer.png"
              alt="Chair Location"
              width={100}
              height={100}
              className="mb-5 h-auto w-[100px] object-contain"
            />

            <div className="flex w-full items-center justify-center gap-4 text-[#6b7280] lg:justify-start">
              <SocialLink label="Facebook" href="#" iconClassName="bx bxl-facebook-circle" />
              <SocialLink label="LinkedIn" href="#" iconClassName="bx bxl-linkedin-square" />
              <SocialLink label="Instagram" href="#" iconClassName="bx bxl-instagram-alt" />
            </div>
          </div>

          {footerColumns.map((column) => (
            <div key={column.title} className="my-0 w-full lg:w-auto">
              <p className="mb-[10px] text-[18px] font-semibold text-[#365327] xl:text-[20px]">{column.title}</p>
              <div className="w-full space-y-3 lg:w-[80%]">
                {column.links.map((link) => (
                  <Link
                    key={link.label}
                    href={link.href}
                    className="group flex h-8 w-fit flex-col justify-start truncate text-sm text-[#6b7280] opacity-80 transition hover:opacity-100 lg:text-base"
                  >
                    <span>{link.label}</span>
                    <span className="mt-1 w-0 border-b border-[#365327] transition-all duration-300 group-hover:w-full" />
                  </Link>
                ))}
              </div>
            </div>
          ))}

          <div className="my-0 w-full lg:w-[15%]">
            <p className="mb-[10px] text-[18px] font-semibold text-[#365327] xl:text-[20px]">Products</p>
            <div className="space-y-4">
              {productLinks.map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  className="group flex h-8 w-fit flex-col justify-start truncate text-sm text-[#6b7280] opacity-80 transition hover:opacity-100 lg:text-base"
                >
                  <span className="flex flex-wrap items-center">
                    <span className="mx-1">
                      {item.icon ? (
                        <Image src={item.icon} alt="" width={20} height={20} className="h-5 w-5" />
                      ) : (
                        <svg
                          viewBox="0 0 24 24"
                          className="h-5 w-5 text-[#365327]"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.8"
                          aria-hidden="true"
                        >
                          <path d="M4 7h7M13 7h7M4 12h7M13 12h7M4 17h7M13 17h7" />
                        </svg>
                      )}
                    </span>
                    {item.label}
                  </span>
                  <span className="mt-1 w-0 border-b border-[#365327] transition-all duration-300 group-hover:w-full" />
                </Link>
              ))}
            </div>
          </div>

          <div className="my-0 w-full text-base lg:w-auto lg:text-xl">
            <div className="flex items-center space-x-1 lg:text-start">
              <p className="text-lg font-semibold text-[#365327] md:text-[18px] xl:text-[20px]">
                Download Chair Location App
              </p>
            </div>
            <div className="flex flex-col items-start justify-between text-[#717A76]">
              <StoreButton
                href="#"
                iconImage="/explore/google-play.svg"
                iconClassName="mx-1 h-5 w-5 md:h-6 md:w-6"
                eyebrow="Download on"
                label="Google Play"
              />
              <StoreButton
                href="#"
                iconNode={<i className="bx bxl-apple mx-1 text-xl text-black xl:text-3xl" aria-hidden="true" />}
                iconClassName=""
                eyebrow="Download on"
                label="App Store"
              />
            </div>
          </div>
        </div>

        <div className="flex flex-col items-start gap-4 px-[20px] py-[15px] text-[#717A76] lg:flex-row lg:items-center lg:justify-between lg:px-[100px]">
          <ul className="grid grid-cols-2 gap-x-5 gap-y-3 whitespace-nowrap text-left text-xs capitalize md:grid-cols-3 md:text-xs lg:grid-cols-6 lg:gap-[5px]">
            {legalLinks.map((link, index) => (
              <li key={link.label}>
                <Link href={link.href} className={index < 2 ? "font-bold hover:underline" : "hover:underline"}>
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>

          <div className="flex flex-col gap-1 text-xs lg:flex-row lg:whitespace-nowrap">
            <p>&copy; 2026 All Copyrights Chair Location |</p>
            <p>
              Developed by{" "}
              <Link href="https://e-ramo.net/" className="text-[14px] hover:underline">
                <b>e-RAMO For Digital Solutions</b>
              </Link>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}

function SocialLink({
  href,
  iconClassName,
  label,
}: {
  href: string;
  iconClassName: string;
  label: string;
}) {
  return (
    <Link href={href} aria-label={label} className="text-[18px] transition hover:text-[#365327]">
      <i className={iconClassName} aria-hidden="true" />
    </Link>
  );
}

function StoreButton({
  eyebrow,
  href,
  icon,
  iconNode,
  iconImage,
  iconClassName,
  label,
}: {
  eyebrow: string;
  href: string;
  icon?: string;
  iconNode?: ReactNode;
  iconImage?: string;
  iconClassName: string;
  label: string;
}) {
  return (
    <Link
      href={href}
      className="mx-0 my-1 inline-flex w-full items-center whitespace-nowrap rounded-lg border border-[#365327] bg-gray-100 px-4 py-2 text-xs text-[#717A76] transition hover:bg-gray-200 hover:text-[#365327] focus:outline-none lg:mx-2 lg:w-[200px] lg:px-2 lg:text-base"
    >
      {iconImage ? (
        <Image src={iconImage} alt="" width={24} height={24} className={iconClassName} />
      ) : iconNode ? (
        iconNode
      ) : (
        <span className={iconClassName}>{icon}</span>
      )}
      <span className="leading-tight">
        <span className="mb-1 block">{eyebrow}</span>
        <span className="block font-medium text-[#4b5563]">{label}</span>
      </span>
    </Link>
  );
}

"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { FooterSection } from "@/components/sections/FooterSection";

const navItems = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Products", href: "/products", hasChevron: true },
  { label: "How It Works", href: "/how-it-works" },
  { label: "Membership", href: "/membership" },
  { label: "Blogs", href: "/blogs" },
  { label: "Contact Us", href: "/contact-us" },
];

const galleryImages = [
  "/hero/slide-1.png",
  "/hero/slide-2.png",
];

function navItemWidthClass(label: string) {
  if (label === "How It Works") return "min-w-[104px]";
  if (label === "Contact Us") return "min-w-[88px]";
  return "";
}

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);

    const trimmedEmail = email.trim();
    const trimmedPassword = password.trim();
    const isValidEmail = /\S+@\S+\.\S+/.test(trimmedEmail);

    if (!trimmedEmail || !trimmedPassword) {
      setError("Please enter your email and password.");
      return;
    }

    if (!isValidEmail) {
      setError("Please enter a valid email address.");
      return;
    }

    setIsSubmitting(true);

    try {
      void rememberMe;
      await new Promise((resolve) => setTimeout(resolve, 450));
      router.push("/");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div className="min-h-screen bg-[#ebeee9] text-neutral-900">
      <LoginNavbar />

      <main className="bg-[#ebeee9] pb-0 pt-[96px] md:pt-[110px]">
        <section className="mx-auto w-full max-w-[1490px] px-4 py-8 text-left sm:px-6 md:px-8 lg:px-[95px]">
          <div className="flex w-full justify-between overflow-hidden">
            <div className="hidden bg-cover lg:block lg:w-[45%]">
              {galleryImages.map((src, index) => (
                <div
                  key={src}
                  className={`relative overflow-hidden rounded-xl ${
                    index === 0 ? "mb-3 h-[400px] w-[450px]" : "h-[200px] w-[450px]"
                  }`}
                >
                  <Image
                    src={src}
                    alt={`Workspace preview ${index + 1}`}
                    fill
                    sizes="450px"
                    className="object-cover"
                  />
                </div>
              ))}
            </div>

            <form
              className="flex w-full flex-col items-center justify-center rounded-xl bg-[#f9f8f6] px-6 py-8 md:px-8 lg:w-[55%]"
              onSubmit={onSubmit}
            >
              <div className="w-full">
                <div className="flex flex-col items-center text-center">
                  <Image
                    src="/logo.png"
                    alt="Chair Location"
                    width={56}
                    height={56}
                    priority
                    className="h-14 w-14 object-contain"
                  />

                  <div className="mt-8 flex w-full items-center justify-between">
                    <span className="w-[20%] border-b border-gray-400 md:w-[30%]" />
                    <h1 className="whitespace-nowrap px-3 text-sm font-semibold uppercase text-gray-500 md:text-base lg:text-2xl">
                      Login
                    </h1>
                    <span className="w-[20%] border-b border-gray-400 md:w-[30%]" />
                  </div>

                  <p className="mb-6 mt-2 text-center text-xs text-gray-500 xl:text-sm xl:font-semibold">
                    Login to access your travelwise account
                  </p>
                </div>

                <div className="relative mb-5">
                  <input
                    type="email"
                    id="email"
                    placeholder=" "
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="peer block w-full appearance-none rounded-lg bg-[#365327]/10 px-4 py-3 text-sm text-gray-900 focus:outline-none focus:ring-0"
                  />
                  <label
                    htmlFor="email"
                    className="absolute left-4 top-1 z-10 -translate-y-4 text-sm text-gray-500 duration-300"
                  >
                    Email
                  </label>
                </div>

                <div className="relative mb-5">
                  <input
                    type="password"
                    id="password"
                    placeholder=" "
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="peer block w-full appearance-none rounded-lg bg-[#365327]/10 px-4 py-3 text-sm text-gray-900 focus:outline-none focus:ring-0"
                  />
                  <label
                    htmlFor="password"
                    className="absolute left-4 top-1 z-10 -translate-y-4 text-sm text-gray-500 duration-300"
                  >
                    Password
                  </label>
                </div>

                {error ? (
                  <div className="mb-5 rounded-lg bg-red-50 px-3 py-2 text-sm text-red-600">
                    {error}
                  </div>
                ) : null}

                <div className="my-4 mt-8 flex items-center justify-between text-xs xl:text-sm xl:font-semibold">
                  <label htmlFor="remember" className="flex cursor-pointer items-center">
                    <input
                      type="checkbox"
                      id="remember"
                      checked={rememberMe}
                      onChange={(e) => setRememberMe(e.target.checked)}
                      className="mx-1 h-4 w-4"
                    />
                    Remember me
                  </label>

                  <Link href="#" className="text-red-500">
                    Forgot Password?
                  </Link>
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full rounded-lg bg-[#365327] px-6 py-3 text-sm font-semibold capitalize tracking-wide text-white transition-colors duration-300 hover:bg-[#365327]/70 focus:outline-none focus:ring focus:ring-gray-300 focus:ring-opacity-50 disabled:cursor-not-allowed disabled:opacity-70 md:text-base"
                >
                  {isSubmitting ? "Logging in..." : "Login"}
                </button>

                <div className="mt-4 flex items-center justify-center">
                  <p className="text-xs uppercase text-gray-500 hover:underline xl:text-sm xl:font-semibold">
                    Don&apos;t have an account?{" "}
                    <Link href="/auth/create-account" className="text-red-500">
                      Sign Up
                    </Link>
                  </p>
                </div>
              </div>
            </form>
          </div>
        </section>
      </main>

      <FooterSection />
    </div>
  );
}

function LoginNavbar() {
  return (
    <header className="fixed left-1/2 top-0 z-50 w-full max-w-[1490px] -translate-x-1/2 px-[10px] sm:px-[20px] lg:px-[95px]">
      <div className="relative z-10 flex items-center justify-between gap-[30px] rounded-b-[14px] bg-white px-[7px] py-[20px]">
        <Link href="/" className="relative w-[60px] shrink-0">
          <Image
            src="/logo.png"
            alt="Chair Location"
            width={50}
            height={50}
            priority
            className="mt-[-29px] h-auto w-[50px]"
          />
        </Link>

        <nav className="hidden flex-grow lg:block">
          <div className="flex gap-x-4 whitespace-nowrap">
          {navItems.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className={`group relative inline-flex pb-1 text-[13px] font-bold text-black transition-colors duration-200 hover:text-[#365327] xl:text-[14px] ${navItemWidthClass(item.label)}`}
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
              <span className="absolute bottom-[-4px] left-0 h-[2.5px] w-full origin-center scale-x-0 rounded-full bg-[#365327] transition-transform duration-300 group-hover:scale-x-100" />
            </Link>
          ))}
          </div>
        </nav>

        <div className="hidden items-center gap-[10px] lg:flex">
          <button
            type="button"
            className="flex h-[35px] items-center justify-center gap-3 rounded-lg border border-[#365327] bg-white px-10 text-[13px] font-bold text-[#365327] transition-all duration-300 ease-in-out hover:bg-[#365327] hover:text-white"
          >
            <i className="bx bx-globe text-xl" aria-hidden="true" />
            العربية
          </button>

          <Link
            href="/auth/create-account"
            className="group relative h-[35px] overflow-hidden rounded-lg border border-[#365327] bg-[#365327] px-7 text-[13px] font-bold transition-all duration-500"
          >
            <span className="absolute left-[-50%] top-[100%] h-[250px] w-[200%] origin-center rounded-[40%] bg-white transition-all duration-[1200ms] ease-in-out group-hover:top-[-80%] group-hover:animate-[spin_6s_linear_infinite]" />
            <span className="relative z-10 flex h-full w-full items-center justify-center text-white transition-colors duration-500 group-hover:text-[#365327]">
              Create Account
            </span>
          </Link>

          <Link
            href="/auth/login"
            className="group relative inline-flex h-[35px] overflow-hidden rounded-lg border border-[#365327] bg-transparent px-10 text-[13px] font-bold transition-all duration-500"
          >
            <span className="absolute left-[-50%] top-[100%] h-[250px] w-[200%] origin-center rounded-[40%] bg-[#365327] transition-all duration-[1200ms] ease-in-out group-hover:top-[-80%] group-hover:animate-[spin_6s_linear_infinite]" />
            <span className="relative z-10 flex h-full w-full items-center justify-center text-[#365327] transition-colors duration-500 group-hover:text-white">
              Login
            </span>
          </Link>
        </div>
      </div>
    </header>
  );
}

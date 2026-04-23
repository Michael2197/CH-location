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

export default function CreateAccountPage() {
  const router = useRouter();
  const [accountType, setAccountType] = useState<"individual" | "company">("individual");
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);
  const [isConfirmPasswordVisible, setIsConfirmPasswordVisible] = useState(false);
  const [formData, setFormData] = useState({
    fullName: "",
    companyName: "",
    email: "",
    mobileNumber: "",
    password: "",
    confirmPassword: "",
    gender: "",
    birthDate: "",
    imageFile: null as File | null,
    companyPhotoFile: null as File | null,
    invitationCode: "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (accountType === "individual") {
      if (!formData.fullName.trim()) {
        newErrors.fullName = "Full name is required";
      }
    }

    if (accountType === "company") {
      if (!formData.companyName.trim()) {
        newErrors.companyName = "Company name is required";
      }
    }

    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Email is invalid";
    }

    if (!formData.mobileNumber.trim()) {
      newErrors.mobileNumber = "Mobile number is required";
    }

    if (!formData.password) {
      newErrors.password = "Password is required";
    } else if (formData.password.length < 8) {
      newErrors.password = "Password must be at least 8 characters";
    }

    if (!formData.confirmPassword) {
      newErrors.confirmPassword = "Please confirm your password";
    } else if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = "Passwords do not match";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setErrors({});

    if (!validateForm()) return;

    setIsSubmitting(true);

    try {
      await new Promise((resolve) => setTimeout(resolve, 450));
      router.push("/auth/login");
    } finally {
      setIsSubmitting(false);
    }
  }

  const handleTextInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));

    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] ?? null;
    setFormData((prev) => ({ ...prev, imageFile: file }));
  };

  const handleCompanyFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] ?? null;
    setFormData((prev) => ({ ...prev, companyPhotoFile: file }));
  };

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
                <div className="rounded-[18px] bg-[#f7f6f2] px-4 pb-6 pt-5 sm:px-6">
                  <div className="rounded-[14px] bg-[#d9dccf] p-2">
                    <div className="grid grid-cols-2 gap-2">
                      <button
                        type="button"
                        onClick={() => setAccountType("individual")}
                        className={
                          accountType === "individual"
                            ? "flex h-[44px] items-center justify-center gap-2 rounded-[10px] bg-[#365327] text-sm font-semibold text-white"
                            : "flex h-[44px] items-center justify-center gap-2 rounded-[10px] border border-[#365327]/40 bg-transparent text-sm font-semibold text-[#365327]"
                        }
                      >
                        Individual
                        <i className="bx bx-user" aria-hidden="true" />
                      </button>

                      <button
                        type="button"
                        onClick={() => setAccountType("company")}
                        className={
                          accountType === "company"
                            ? "flex h-[44px] items-center justify-center gap-2 rounded-[10px] bg-[#365327] text-sm font-semibold text-white"
                            : "flex h-[44px] items-center justify-center gap-2 rounded-[10px] border border-[#365327]/40 bg-transparent text-sm font-semibold text-[#365327]"
                        }
                      >
                        Company
                        <i className="bx bx-buildings" aria-hidden="true" />
                      </button>
                    </div>
                  </div>

                  <div className="mt-5 flex flex-col items-center text-center">
                    <Image
                      src="/logo.png"
                      alt="Chair Location"
                      width={34}
                      height={34}
                      priority
                      className="h-[34px] w-[34px] object-contain"
                    />

                    <div className="mt-4 flex w-full items-center justify-between">
                      <span className="h-px w-[30%] bg-neutral-300" />
                      <h1 className="px-3 text-[16px] font-bold uppercase tracking-wide text-[#6b7280]">
                        Register Your Account
                      </h1>
                      <span className="h-px w-[30%] bg-neutral-300" />
                    </div>
                  </div>

                  <div className="mt-5 space-y-3">
                    {accountType === "individual" ? (
                      <div>
                        <input
                          type="text"
                          name="fullName"
                          value={formData.fullName}
                          onChange={handleTextInputChange}
                          placeholder="Full Name"
                          className={`h-[46px] w-full rounded-[10px] bg-[#e2e3dd] px-4 text-[14px] text-neutral-900 placeholder:text-neutral-500 focus:outline-none ${
                            errors.fullName ? "ring-1 ring-red-500" : ""
                          }`}
                        />
                        {errors.fullName ? (
                          <p className="mt-1 text-sm text-red-600">{errors.fullName}</p>
                        ) : null}
                      </div>
                    ) : (
                      <div>
                        <input
                          type="text"
                          name="companyName"
                          value={formData.companyName}
                          onChange={handleTextInputChange}
                          placeholder="Company Name"
                          className={`h-[46px] w-full rounded-[10px] bg-[#e2e3dd] px-4 text-[14px] text-neutral-900 placeholder:text-neutral-500 focus:outline-none ${
                            errors.companyName ? "ring-1 ring-red-500" : ""
                          }`}
                        />
                        {errors.companyName ? (
                          <p className="mt-1 text-sm text-red-600">{errors.companyName}</p>
                        ) : null}
                      </div>
                    )}

                    <div>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleTextInputChange}
                        placeholder="Your E-Mail"
                        className={`h-[46px] w-full rounded-[10px] bg-[#e2e3dd] px-4 text-[14px] text-neutral-900 placeholder:text-neutral-500 focus:outline-none ${
                          errors.email ? "ring-1 ring-red-500" : ""
                        }`}
                      />
                      {errors.email ? (
                        <p className="mt-1 text-sm text-red-600">{errors.email}</p>
                      ) : null}
                    </div>

                    <div>
                      <input
                        type="tel"
                        name="mobileNumber"
                        value={formData.mobileNumber}
                        onChange={handleTextInputChange}
                        placeholder="Mobile Number"
                        className={`h-[46px] w-full rounded-[10px] bg-[#e2e3dd] px-4 text-[14px] text-neutral-900 placeholder:text-neutral-500 focus:outline-none ${
                          errors.mobileNumber ? "ring-1 ring-red-500" : ""
                        }`}
                      />
                      {errors.mobileNumber ? (
                        <p className="mt-1 text-sm text-red-600">{errors.mobileNumber}</p>
                      ) : null}
                    </div>

                    <div>
                      <div className="relative">
                        <input
                          type={isPasswordVisible ? "text" : "password"}
                          name="password"
                          value={formData.password}
                          onChange={handleTextInputChange}
                          placeholder="Password"
                          className={`h-[46px] w-full rounded-[10px] bg-[#e2e3dd] px-4 pr-12 text-[14px] text-neutral-900 placeholder:text-neutral-500 focus:outline-none ${
                            errors.password ? "ring-1 ring-red-500" : ""
                          }`}
                        />
                        <button
                          type="button"
                          onClick={() => setIsPasswordVisible((v) => !v)}
                          className="absolute right-3 top-1/2 -translate-y-1/2 text-neutral-500"
                          aria-label="Toggle password visibility"
                        >
                          <i className={isPasswordVisible ? "bx bx-hide" : "bx bx-show"} />
                        </button>
                      </div>
                      {errors.password ? (
                        <p className="mt-1 text-sm text-red-600">{errors.password}</p>
                      ) : null}
                    </div>

                    <div>
                      <div className="relative">
                        <input
                          type={isConfirmPasswordVisible ? "text" : "password"}
                          name="confirmPassword"
                          value={formData.confirmPassword}
                          onChange={handleTextInputChange}
                          placeholder="Confirm Password"
                          className={`h-[46px] w-full rounded-[10px] bg-[#e2e3dd] px-4 pr-12 text-[14px] text-neutral-900 placeholder:text-neutral-500 focus:outline-none ${
                            errors.confirmPassword ? "ring-1 ring-red-500" : ""
                          }`}
                        />
                        <button
                          type="button"
                          onClick={() => setIsConfirmPasswordVisible((v) => !v)}
                          className="absolute right-3 top-1/2 -translate-y-1/2 text-neutral-500"
                          aria-label="Toggle confirm password visibility"
                        >
                          <i className={isConfirmPasswordVisible ? "bx bx-hide" : "bx bx-show"} />
                        </button>
                      </div>
                      {errors.confirmPassword ? (
                        <p className="mt-1 text-sm text-red-600">{errors.confirmPassword}</p>
                      ) : null}
                    </div>

                    <div>
                      {accountType === "individual" ? (
                        <>
                          <label className="mb-1 block text-[13px] font-semibold text-neutral-600">Gender</label>
                          <select
                            name="gender"
                            value={formData.gender}
                            onChange={handleTextInputChange}
                            className="h-[46px] w-full rounded-[10px] bg-[#e2e3dd] px-4 text-[14px] text-neutral-900 focus:outline-none"
                          >
                            <option value="">Select Gender</option>
                            <option value="male">Male</option>
                            <option value="female">Female</option>
                          </select>
                        </>
                      ) : null}
                    </div>

                    {accountType === "individual" ? (
                      <div>
                        <label className="mb-1 block text-[13px] font-semibold text-neutral-600">Birth Date</label>
                        <div className="relative">
                          <input
                            type="date"
                            name="birthDate"
                            value={formData.birthDate}
                            onChange={handleTextInputChange}
                            className="h-[46px] w-full rounded-[10px] bg-[#e2e3dd] px-4 pr-12 text-[14px] text-neutral-900 focus:outline-none"
                          />
                          <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-neutral-500">
                            <i className="bx bx-calendar" aria-hidden="true" />
                          </span>
                        </div>
                      </div>
                    ) : null}

                    {accountType === "individual" ? (
                      <div>
                        <label className="mb-2 block text-[13px] font-semibold text-neutral-600">Upload your image</label>
                        <input
                          type="file"
                          accept="image/*"
                          onChange={handleFileChange}
                          className="w-full rounded-[10px] bg-[#dfe2e7] px-4 py-3 text-[13px] text-neutral-700"
                        />
                      </div>
                    ) : (
                      <div>
                        <label className="mb-2 block text-[13px] font-semibold text-neutral-600">
                          Upload your own photo company
                        </label>
                        <input
                          type="file"
                          accept="image/*"
                          onChange={handleCompanyFileChange}
                          className="w-full rounded-[10px] bg-[#dfe2e7] px-4 py-3 text-[13px] text-neutral-700"
                        />
                      </div>
                    )}

                    <div>
                      <input
                        type="text"
                        name="invitationCode"
                        value={formData.invitationCode}
                        onChange={handleTextInputChange}
                        placeholder="Invitation Code ( Optional )"
                        className="h-[46px] w-full rounded-[10px] bg-[#e2e3dd] px-4 text-[14px] text-neutral-900 placeholder:text-neutral-500 focus:outline-none"
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="mt-5 h-[46px] w-full rounded-[10px] bg-[#365327] text-[15px] font-semibold text-white transition-colors hover:bg-[#365327]/80 disabled:cursor-not-allowed disabled:opacity-70"
                  >
                    {isSubmitting ? "Creating Account..." : "Create Account"}
                  </button>

                  <div className="mt-5 flex items-center justify-between">
                    <span className="h-px w-[30%] bg-neutral-300" />
                    <p className="text-[12px] font-semibold uppercase text-neutral-500">
                      Already have account?{" "}
                      <Link href="/auth/login" className="text-red-500">
                        Login
                      </Link>
                    </p>
                    <span className="h-px w-[30%] bg-neutral-300" />
                  </div>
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

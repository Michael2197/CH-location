const socialLinks = [
  { href: "https://www.facebook.com/chairlocationcom", label: "Facebook", icon: "bxl-facebook" },
  { href: "https://www.linkedin.com/company/chair-location", label: "LinkedIn", icon: "bxl-linkedin-square" },
  { href: "https://www.instagram.com/chairlocation.sa/", label: "Instagram", icon: "bxl-instagram" },
  { href: "https://www.tiktok.com/@chairlocation", label: "TikTok", icon: "bxl-tiktok" },
];

export function ContactUsSection() {
  return (
    <section className="relative mb-0 pb-0 pt-6 text-gray-600 body-font">
      <div className="mx-auto max-w-[1300px] px-5" id="contactUs">
        <div className="flex flex-wrap items-start justify-center lg:flex-nowrap">
          <div className="mt-4 flex w-[90%] items-center justify-between p-2 md:p-8 lg:w-[50%]">
            <div>
              <div className="mb-5">
                <h2 className="text-3xl font-bold text-black">Contact Us</h2>
                <p className="text-gray-500">We Are Here For Your Help</p>
              </div>

              <div className="mt-6 space-y-8 md:mt-8">
                <p className="-mx-2 flex items-start">
                  <svg xmlns="http://www.w3.org/2000/svg" className="mx-2 h-7 w-7 rounded text-[#365327]/60" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657 13.414 20.9a1.998 1.998 0 0 1-2.827 0L6.343 16.657a8 8 0 1 1 11.314 0Z" />
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
                  </svg>
                  <span className="mx-2 whitespace-normal text-gray-700">
                    Saad Al-Junaidel Street, Jarir Building, Sari Branch, Jeddah
                  </span>
                </p>

                <p className="-mx-2 flex items-start">
                  <svg xmlns="http://www.w3.org/2000/svg" className="mx-2 h-7 w-7 rounded text-[#365327]/60" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 0 1 2-2h3.28a1 1 0 0 1 .948.684l1.498 4.493a1 1 0 0 1-.502 1.21l-2.257 1.13a11.042 11.042 0 0 0 5.516 5.516l1.13-2.257a1 1 0 0 1 1.21-.502l4.493 1.498A1 1 0 0 1 21 16.72V19a2 2 0 0 1-2 2h-1C9.716 21 3 14.284 3 6V5Z" />
                  </svg>
                  <span className="mx-2 w-72 truncate text-gray-700">+9660540581086</span>
                </p>

                <p className="-mx-2 flex items-start">
                  <svg xmlns="http://www.w3.org/2000/svg" className="mx-2 h-7 w-7 rounded text-[#365327]/60" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 0 0 2.22 0L21 8m-16 11h14a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2Z" />
                  </svg>
                  <span className="mx-2 w-72 truncate text-gray-700">info@chairlocation.com</span>
                </p>

                <a href="https://www.chairlocation.com/" className="-mx-2 flex items-start hover:underline">
                  <svg xmlns="http://www.w3.org/2000/svg" className="mx-2 h-7 w-7 rounded text-[#365327]/60" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M21 12a9 9 0 0 1-9 9m9-9a9 9 0 0 0-9-9m9 9H3m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 0 1 9-9" />
                  </svg>
                  <span className="mx-2 w-72 truncate text-gray-700">www.chairlocation.com</span>
                </a>
              </div>

              <div className="mt-6 w-80 md:mt-8">
                <h3 className="font-semibold text-gray-600">Follow us</h3>
                <div className="mt-4 flex -mx-1.5">
                  {socialLinks.map((link) => (
                    <a
                      key={link.label}
                      target="_blank"
                      rel="noreferrer"
                      href={link.href}
                      className="mx-1.5 text-gray-400 transition-colors duration-300 hover:text-[#365327]"
                      aria-label={link.label}
                    >
                      <i className={`bx ${link.icon} text-[30px]`} />
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="flex w-full flex-col bg-white p-5 md:py-8 lg:ml-auto lg:w-[50%]">
            <form className="mt-0 capitalize md:mt-5">
              <div className="relative mb-5">
                <input
                  type="text"
                  id="title"
                  required
                  className="peer block w-full appearance-none rounded-lg border-b-2 border-gray-300 bg-[#365327]/10 px-4 py-3 text-sm text-gray-900 focus:border-[#365327] focus:outline-none focus:ring-0"
                  placeholder=" "
                />
                <label htmlFor="title" className="absolute left-4 top-2 origin-[0] -translate-y-4 scale-75 text-sm text-gray-500 duration-300 peer-placeholder-shown:translate-y-0 peer-placeholder-shown:scale-100 peer-focus:-translate-y-4 peer-focus:scale-90 xl:text-base">
                  Name
                </label>
              </div>

              <div className="relative mb-5">
                <input
                  type="email"
                  id="email"
                  required
                  className="peer block w-full appearance-none rounded-lg border-b-2 border-gray-300 bg-[#365327]/10 px-4 py-3 text-sm text-gray-900 focus:border-[#365327] focus:outline-none focus:ring-0"
                  placeholder=" "
                />
                <label htmlFor="email" className="absolute left-4 top-2 origin-[0] -translate-y-4 scale-75 text-sm text-gray-500 duration-300 peer-placeholder-shown:translate-y-0 peer-placeholder-shown:scale-100 peer-focus:-translate-y-4 peer-focus:scale-90 xl:text-base">
                  Email Address
                </label>
              </div>

              <div className="relative mb-5">
                <input
                  type="text"
                  id="phone"
                  required
                  className="peer block w-full appearance-none rounded-lg border-b-2 border-gray-300 bg-[#365327]/10 px-4 py-3 text-sm text-gray-900 focus:border-[#365327] focus:outline-none focus:ring-0"
                  placeholder=" "
                />
                <label htmlFor="phone" className="absolute left-4 top-2 origin-[0] -translate-y-4 scale-75 text-sm text-gray-500 duration-300 peer-placeholder-shown:translate-y-0 peer-placeholder-shown:scale-100 peer-focus:-translate-y-4 peer-focus:scale-90 xl:text-base">
                  Phone Number
                </label>
              </div>

              <div className="relative mb-6">
                <textarea
                  id="message"
                  required
                  className="peer block h-36 w-full resize-none appearance-none rounded-lg border-b-2 border-gray-300 bg-[#365327]/10 px-4 py-3 text-sm text-gray-900 focus:border-[#365327] focus:outline-none focus:ring-0"
                  placeholder=" "
                />
                <label htmlFor="message" className="absolute left-4 top-2 origin-[0] -translate-y-4 scale-75 text-sm text-gray-500 duration-300 peer-placeholder-shown:translate-y-0 peer-placeholder-shown:scale-100 peer-focus:-translate-y-4 peer-focus:scale-90 xl:text-base">
                  Your Message
                </label>
              </div>

              <div className="mb-6 rounded-xl border border-gray-300 bg-[#f7f7f5] px-4 py-4 text-sm text-gray-500">
                Robot verification
              </div>

              <div className="w-full text-center">
                <button
                  type="submit"
                  className="rounded-md border border-[#365327] bg-[#365327] px-24 py-[10px] text-white transition hover:bg-white hover:text-[#365327]"
                >
                  Send
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
      <div className="mx-auto w-full max-w-[1300px] px-5">
        <hr className="my-12 border-neutral-200" />
      </div>
    </section>
  );
}

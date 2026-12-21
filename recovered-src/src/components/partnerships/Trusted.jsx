const LOGOS = Array.from({ length: 10 }, (_, i) => ({
  src: `/partnerships/pt${i + 1}.png`,
  alt: `Partner ${i + 1}`,
}));

export default function TrustedPartners() {
  return (
    <div
      className="w-full bg-[#08090A] font-fira-sans"
      style={{
        borderBottom: "1px solid rgba(255, 255, 255, 0.20)",
      }}
    >
      <div
        className="w-[90%] md:w-auto mx-auto md:mx-[153px]"
        style={{
          borderLeft: "1px solid rgba(255, 255, 255, 0.20)",
          borderRight: "1px solid rgba(255, 255, 255, 0.20)",
        }}
      >
        <div className="px-4 py-12 md:px-0 md:py-16 md:pl-[60px] md:pr-[60px]">
          <h2 className="text-2xl font-medium text-white md:text-3xl lg:text-4xl">
            Trusted Partners
          </h2>
          <p className="mt-3 max-w-3xl text-sm font-normal leading-relaxed text-white/50 md:text-base">
            Outskill collaborates with the world&apos;s most innovative companies
            and tools.
          </p>

          {/* Mobile: 3-column grid, compact logos. Desktop: one row, overflow clip + fade */}
          <div className="relative mt-8 md:overflow-hidden md:-mr-[60px]">
            <div className="grid grid-cols-3 gap-x-2 gap-y-5 place-items-center md:flex md:w-max md:flex-nowrap md:items-center md:gap-10 md:place-items-stretch lg:gap-12">
              {LOGOS.map((logo, index) => (
                <img
                  key={logo.src}
                  src={logo.src}
                  alt={logo.alt}
                  width={120}
                  height={40}
                  loading="lazy"
                  decoding="async"
                  className={`h-4 w-auto max-h-4 max-w-full object-contain opacity-90 sm:h-5 sm:max-h-5 md:mx-0 md:h-9 md:max-h-10 md:max-w-none md:flex-shrink-0 ${
                    index === LOGOS.length - 1
                      ? "col-span-3 justify-self-center md:col-span-1"
                      : "mx-auto"
                  }`}
                />
              ))}
            </div>
            <div
              className="pointer-events-none absolute top-0 right-0 hidden h-full w-20 md:block md:w-32"
              style={{
                background:
                  "linear-gradient(to right, transparent, rgb(8 9 10))",
              }}
              aria-hidden
            />
          </div>
        </div>
      </div>
    </div>
  );
}

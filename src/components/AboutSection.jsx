export default function AboutSection() {
  return (
    <section
      id="about"
      className="relative w-full overflow-hidden bg-white py-14 sm:py-16 lg:py-20"
      aria-labelledby="about-heading"
    >
      {/* Light-Opacity Industrial Refinery Background */}
      <img
        src="/images/bg-industrial-blueprint.jpg"
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover object-right-bottom opacity-[0.16]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-white/85 via-white/60 to-white/35"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center gap-8 lg:flex-row lg:gap-12">
          {/* Left Column: Storage Tank Photograph (~45% width on desktop) */}
          <div className="w-full lg:w-[45%] lg:shrink-0">
            <div className="overflow-hidden rounded-xl shadow-[0_6px_24px_rgba(9,43,80,0.09)]">
              <img
                src="/images/about-tanks.jpg"
                alt="Large white industrial oil storage tanks with yellow staircase at Saudi Arabian petrochemical facility"
                loading="lazy"
                className="aspect-[5/4] w-full object-cover transition-transform duration-700 hover:scale-[1.02]"
              />
            </div>
          </div>

          {/* Right Column: Company Overview (~55% width on desktop) */}
          <div className="w-full lg:w-[55%]">
            {/* Inline Red Accent Line + Section Eyebrow */}
            <div className="mb-2.5 flex items-center gap-2.5">
              <span className="inline-block h-[2.5px] w-6 rounded-full bg-accent" />
              <span className="text-xs font-medium tracking-wide text-navy sm:text-[13px]">
                About Us
              </span>
            </div>

            <h2
              id="about-heading"
              className="mb-4 text-[22px] font-bold leading-[1.25] text-navy sm:text-[26px] lg:text-[28px]"
            >
              A Trusted Partner for the Oil, Gas and Petrochemical Sector
            </h2>

            <div className="space-y-4 text-justify text-[13.5px] leading-[1.7] text-slate-600 sm:text-[14px]">
              <p>
                Saudi Oil Solutions is a trading &amp; servicing company headquartered in Eastern
                Province of Kingdom of Saudi Arabia catering to global chemical products and
                solutions.
              </p>
              <p>
                SOS was formed in 2009 with a vision to be a leader in trading of chemicals and
                diversifying into service and manufacturing adding in Country Value and establishing
                ourselves as a leading supplier of chemicals locally and also to the international
                market segment.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

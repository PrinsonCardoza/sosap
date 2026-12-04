export default function SolutionsHero() {
  return (
    <section
      className="relative overflow-hidden bg-[#EDF5FC]"
      aria-labelledby="solutions-hero-heading"
    >
      {/* Soft Light-Blue Gradient Backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 10% 45%, rgba(255, 236, 238, 0.45) 0%, rgba(237, 245, 252, 0.94) 45%, rgba(217, 234, 252, 0.78) 100%)',
        }}
      />

      {/* Right-Side Blended Industrial Refinery & Storage Tanks Photograph */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-0 h-full w-full lg:w-[64%]"
      >
        <img
          src="/images/contact-hero-refinery.jpg"
          alt=""
          className="h-full w-full object-cover object-right-top opacity-85"
        />
        {/* Smooth Left & Bottom Gradient Blend into #EDF5FC */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(90deg, #EDF5FC 0%, rgba(237,245,252,0.9) 26%, rgba(237,245,252,0.22) 62%, rgba(237,245,252,0) 100%)',
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(0deg, #EDF5FC 0%, rgba(237,245,252,0.78) 20%, rgba(237,245,252,0) 55%)',
          }}
        />
      </div>

      {/* Left Content */}
      <div className="relative z-10 mx-auto max-w-7xl px-4 pb-12 pt-10 sm:px-6 sm:pb-14 sm:pt-12 lg:px-8">
        <div className="max-w-[470px]">
          <div className="mb-2.5 flex items-center gap-2.5">
            <span className="inline-block h-[2px] w-7 rounded-full bg-[#E51E32]" />
            <span className="text-[11px] font-bold uppercase tracking-[0.08em] text-[#E51E32]">
              OUR SOLUTIONS
            </span>
          </div>

          <h1
            id="solutions-hero-heading"
            className="mb-3 text-[32px] font-bold leading-[1.15] tracking-tight text-[#092B50] sm:text-[38px] lg:text-[42px]"
          >
            Explore Our
            <br />
            Chemical Solutions
          </h1>

          <p className="text-[13.5px] leading-[1.6] text-[#152D50] sm:text-[14.5px]">
            Select a category to explore our full range of chemical products and solutions for the
            Oil, Gas and Petrochemical sector.
          </p>
        </div>
      </div>
    </section>
  );
}

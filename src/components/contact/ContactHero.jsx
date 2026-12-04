export default function ContactHero() {
  return (
    <section
      className="relative overflow-hidden bg-[#EDF5FF]"
      aria-labelledby="contact-hero-heading"
    >
      {/* Subtle Light-Blue / Soft Glow Backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 8% 45%, rgba(255, 232, 235, 0.55) 0%, rgba(237, 245, 255, 0.92) 45%, rgba(219, 234, 254, 0.75) 100%)',
        }}
      />

      {/* Upper-Right Blended Refinery & Storage Tanks Photograph */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-0 h-full w-full lg:w-[64%]"
      >
        <img
          src="/images/contact-hero-refinery.jpg"
          alt=""
          className="h-full w-full object-cover object-right-top opacity-85"
        />
        {/* Seamless Left & Bottom Blend into #EDF5FF */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(90deg, #EDF5FF 0%, rgba(237,245,255,0.88) 24%, rgba(237,245,255,0.22) 60%, rgba(237,245,255,0) 100%)',
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(0deg, #EDF5FF 0%, rgba(237,245,255,0.75) 22%, rgba(237,245,255,0) 58%)',
          }}
        />
      </div>

      {/* Left-Aligned Hero Content */}
      <div className="relative z-10 mx-auto max-w-7xl px-4 pb-16 pt-10 sm:px-6 sm:pb-20 sm:pt-12 lg:px-8">
        <div className="max-w-[440px]">
          <div className="mb-2 flex items-center gap-2.5">
            <span className="inline-block h-[2px] w-7 rounded-full bg-[#E51E32]" />
            <span className="text-[11px] font-bold uppercase tracking-[0.08em] text-[#E51E32]">
              CONTACT US
            </span>
          </div>

          <h1
            id="contact-hero-heading"
            className="mb-3 text-[34px] font-bold leading-[1.12] tracking-tight text-[#092B50] sm:text-[40px] lg:text-[44px]"
          >
            Get in Touch
          </h1>

          <p className="text-[13.5px] leading-[1.6] text-[#263449] sm:text-[14.5px]">
            We&apos;re here to help. Reach out to us for inquiries, product information or business
            opportunities.
          </p>
        </div>
      </div>
    </section>
  );
}

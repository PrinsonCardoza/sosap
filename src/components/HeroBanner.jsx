import { ArrowRight } from 'lucide-react';
import HeroVideoBackdrop from './HeroVideoBackdrop';

export default function HeroBanner() {
  return (
    <section
      id="top"
      className="relative flex min-h-[390px] w-full items-center overflow-hidden bg-navy sm:min-h-[410px] lg:h-[420px]"
      aria-label="Welcome to Saudi Oil Solutions"
    >
      {/* Animated Refinery Background Video */}
      <HeroVideoBackdrop />

      {/* Dark Navy Gradient Overlay on Left Side */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(90deg, rgba(9, 43, 80, 0.92) 0%, rgba(9, 43, 80, 0.72) 42%, rgba(9, 43, 80, 0.22) 72%, rgba(9, 43, 80, 0.1) 100%)',
        }}
      />

      {/* Content Container */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="max-w-xl">
          {/* Small Red Horizontal Accent Line */}
          <div className="mb-3 h-[3px] w-8 rounded-full bg-accent animate-fade-in-up" />

          <p className="text-[17px] font-semibold leading-snug text-white sm:text-[19px] animate-fade-in-up">
            Welcome to
          </p>

          <h1 className="mt-1 mb-3 whitespace-nowrap text-[28px] font-bold leading-[1.15] tracking-tight text-white sm:text-[34px] lg:text-[42px] animate-fade-in-up-delay-1">
            Saudi Oil Solutions
          </h1>

          <p className="mb-6 max-w-[360px] text-justify text-[12.5px] leading-[1.6] text-white/90 sm:max-w-[400px] sm:text-[13px] animate-fade-in-up-delay-2">
            SOS was established in 2009 to serve the Oil, Gas and Petrochemical sector. We are
            dedicated to providing reliable and innovative solutions for the industry.
          </p>

          <a
            href="#products"
            className="inline-flex items-center gap-2 rounded-md bg-accent px-5 py-2.5 text-[12.5px] font-medium text-white shadow-md transition-all duration-200 hover:bg-[#d41e2e] hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-white/60 sm:text-[13px] animate-fade-in-up-delay-3"
          >
            <span>Explore Our Solutions</span>
            <ArrowRight className="h-4 w-4" />
          </a>
        </div>
      </div>
    </section>
  );
}

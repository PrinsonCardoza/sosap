export default function Footer({ activePage = 'home', onNavigate }) {
  const handleNavClick = (event, target) => {
    if (onNavigate) {
      event.preventDefault();
      onNavigate(target);
    }
  };

  const footerBgClass =
    activePage === 'solutions'
      ? 'bg-gradient-to-r from-[#092B50] to-[#083D72]'
      : 'bg-navy';

  return (
    <footer id="contact" className={`w-full text-white ${footerBgClass}`}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Top Row: Brand, Navigation, LinkedIn */}
        <div className="flex flex-col items-center justify-between gap-6 py-8 md:flex-row">
          {/* Left: White SOS Logo + Saudi Oil Solutions */}
          <a
            href="/"
            onClick={(e) => handleNavClick(e, 'home')}
            className="flex translate-y-[1px] items-center gap-2.5 focus:outline-none"
            aria-label="Saudi Oil Solutions Back to Home"
          >
            <img
              src="/images/sos-logo-mark.png"
              alt="SOS White Logo"
              className="h-7 w-auto object-contain brightness-0 invert sm:h-8"
            />
            <span className="translate-y-[2px] text-base font-bold leading-none tracking-tight text-white sm:text-[17px]">
              Saudi Oil Solutions
            </span>
          </a>

          <span className="hidden h-7 w-px bg-white/25 md:block" aria-hidden="true" />

          {/* Center: Navigation Links */}
          <nav
            className="flex flex-wrap items-center justify-center gap-6 text-[13.5px] font-medium text-white/90 sm:gap-10"
            aria-label="Footer Navigation"
          >
            <a
              href="/"
              onClick={(e) => handleNavClick(e, 'home')}
              className="transition-colors hover:text-white"
            >
              Home
            </a>
            <a
              href="/solutions"
              onClick={(e) => handleNavClick(e, 'solutions')}
              className="transition-colors hover:text-white"
            >
              Solutions
            </a>
            <a
              href="/contact"
              onClick={(e) => handleNavClick(e, 'contact')}
              className="transition-colors hover:text-white"
            >
              Contact
            </a>
          </nav>

          <span className="hidden h-7 w-px bg-white/25 md:block" aria-hidden="true" />

          {/* Right: LinkedIn Social Icon */}
          <div className="flex items-center">
            <a
              href="https://www.linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Saudi Oil Solutions on LinkedIn"
              className="inline-flex h-8 w-8 items-center justify-center rounded bg-white text-navy transition-transform duration-200 hover:scale-105 hover:bg-light-bg focus:outline-none focus:ring-2 focus:ring-white/60"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="currentColor"
                className="h-4 w-4"
                aria-hidden="true"
              >
                <path d="M6.94 8.5H3.56V19.5H6.94V8.5ZM5.25 3.5C4.14 3.5 3.25 4.39 3.25 5.5C3.25 6.6 4.14 7.5 5.25 7.5C6.35 7.5 7.25 6.6 7.25 5.5C7.25 4.39 6.35 3.5 5.25 3.5ZM20.44 13.02C20.44 9.88 18.76 8.22 16.16 8.22C14.37 8.22 13.48 9.2 13.02 9.93V8.5H9.65C9.7 9.48 9.65 19.5 9.65 19.5H13.02V13.36C13.02 13.02 13.05 12.69 13.15 12.45C13.42 11.78 14.03 11.09 15.07 11.09C16.41 11.09 17.06 12.11 17.06 13.6V19.5H20.44V13.02Z" />
              </svg>
            </a>
          </div>
        </div>

        {/* Divider Line */}
        <div className="border-t border-white/20" />

        {/* Bottom Copyright Row */}
        <div className="flex flex-col items-center justify-between gap-2 py-5 text-center text-[12px] text-white/80 sm:flex-row sm:text-left">
          <p>
            &copy; 2026 {activePage === 'home' ? 'Saudi Oil Solutions' : 'Saudi Oil Solution'}.
            All rights reserved.
          </p>
          <p>
            Developed by <span className="font-semibold text-white">TechHarmonix</span>
          </p>
        </div>
      </div>
    </footer>
  );
}

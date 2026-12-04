import { useState } from 'react';
import { Menu, X } from 'lucide-react';

const NAV_LINKS = [
  { id: 'home', label: 'Home', href: '/' },
  { id: 'solutions', label: 'Solutions', href: '/solutions' },
  { id: 'contact', label: 'Contact', href: '/contact' },
];

export default function Header({ activePage = 'home', onNavigate }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavClick = (event, itemId) => {
    if (onNavigate) {
      event.preventDefault();
      onNavigate(itemId);
    }
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-white shadow-[0_2px_12px_rgba(9,43,80,0.08)]">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Left: Supplied SOS Logo Mark + Brand Name */}
        <a
          href="/"
          onClick={(e) => handleNavClick(e, 'home')}
          className="flex translate-y-[2px] items-center gap-2.5 focus:outline-none"
          aria-label="Saudi Oil Solutions Home"
        >
          <img
            src="/images/sos-logo-mark.png"
            alt="SOS Logo"
            className="h-7 w-auto object-contain sm:h-8"
          />
          <span className="translate-y-[2px] text-[15px] font-bold leading-none tracking-tight text-navy sm:text-[17px]">
            Saudi Oil Solutions
          </span>
        </a>

        {/* Right: Desktop Navigation */}
        <nav className="hidden items-center gap-8 md:flex" aria-label="Main Navigation">
          {NAV_LINKS.map((link) => {
            const isActive = activePage === link.id;

            const underlineColor =
              activePage === 'home' ? 'bg-corporate' : 'bg-[#E51E32]';

            return (
              <a
                key={link.id}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`relative py-1 text-[13.5px] transition-colors duration-200 ${
                  isActive
                    ? 'font-semibold text-corporate'
                    : 'font-medium text-navy hover:text-corporate'
                }`}
              >
                {link.label}
                {isActive && (
                  <span
                    className={`absolute bottom-0 left-0 right-0 h-[2px] rounded-full ${underlineColor}`}
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Mobile Hamburger Button */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          className="inline-flex items-center justify-center rounded-md p-2 text-navy transition-colors hover:bg-light-bg focus:outline-none focus:ring-2 focus:ring-corporate md:hidden"
          aria-expanded={mobileMenuOpen}
          aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
        >
          {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile Dropdown Navigation */}
      {mobileMenuOpen && (
        <div className="border-t border-slate-100 bg-white px-4 pb-4 pt-2 shadow-md md:hidden">
          <nav className="flex flex-col space-y-1" aria-label="Mobile Navigation">
            {NAV_LINKS.map((link) => {
              const isActive = activePage === link.id;

              const mobileActiveClass =
                activePage === 'home'
                  ? 'bg-light-bg font-semibold text-corporate'
                  : 'border-l-2 border-[#E51E32] bg-light-bg font-semibold text-corporate';

              return (
                <a
                  key={link.id}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.id)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`rounded-lg px-3 py-2.5 text-sm transition-colors ${
                    isActive
                      ? mobileActiveClass
                      : 'font-medium text-navy hover:bg-slate-50 hover:text-corporate'
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
          </nav>
        </div>
      )}
    </header>
  );
}

import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { EcoVoltLogoMark } from './Illustrations';

const NAV_LINKS = [
  { href: '#tips', label: 'Tips Hemat' },
  { href: '#kalkulator', label: 'Kalkulator' },
  { href: '#energi-hijau', label: 'Energi Hijau' },
  { href: '#produk', label: 'Produk' },
  { href: '#faq', label: 'FAQ' },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNavClick = () => {
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-[#F4F7F5]/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:gap-8 lg:px-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="#beranda"
          className="flex min-w-0 shrink items-center gap-2.5 whitespace-nowrap text-sm font-extrabold tracking-tight text-slate-900 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#065F46] sm:text-base lg:shrink-0 lg:text-lg"
        >
          <EcoVoltLogoMark className="h-8 w-8 shrink-0" />
          <span className="truncate">Hemat Energy dan Green Tech Alil</span>
        </a>

        {/* Zone 2: 5 concise single-line text links */}
        <nav aria-label="Navigasi utama" className="hidden items-center gap-7 md:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="shrink-0 whitespace-nowrap text-sm font-medium text-slate-600 underline-offset-4 transition-colors duration-200 hover:text-[#065F46] hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#065F46]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single Primary Action + Mobile Menu Trigger */}
        <div className="flex shrink-0 items-center gap-3">
          <a
            href="#kalkulator"
            className="hidden shrink-0 whitespace-nowrap rounded-lg bg-[#065F46] px-4 py-2 text-sm font-semibold text-white transition-colors duration-200 hover:bg-[#047857] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#065F46] sm:inline-flex"
          >
            Hitung Penghematan
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-800 transition-colors hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#065F46] md:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Smooth Mobile Navigation Drawer */}
      {mobileOpen && (
        <nav
          id="mobile-nav-drawer"
          aria-label="Navigasi mobile"
          className="border-t border-slate-200 bg-white px-4 pb-5 pt-3 shadow-sm md:hidden"
        >
          <div className="flex flex-col space-y-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={handleNavClick}
                className="flex min-h-[44px] items-center rounded-lg px-3 text-base font-medium text-slate-700 transition-colors hover:bg-[#F4F7F5] hover:text-[#065F46]"
              >
                {link.label}
              </a>
            ))}
            <div className="pt-2">
              <a
                href="#kalkulator"
                onClick={handleNavClick}
                className="flex min-h-[44px] w-full items-center justify-center rounded-lg bg-[#065F46] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#047857]"
              >
                Hitung Penghematanmu
              </a>
            </div>
          </div>
        </nav>
      )}
    </header>
  );
}

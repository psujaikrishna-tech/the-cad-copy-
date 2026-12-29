import { Menu, Phone, X } from 'lucide-react';
import { useState } from 'react';
import { STUDIO } from '../data/studioData';

const NAV_LINKS = [
  { label: 'Services', href: '#services' },
  { label: 'Client Works', href: '#client-works' },
  { label: 'Reviews', href: '#reviews' },
  { label: 'Studio Location', href: '#location' },
];

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-[#1E293B] bg-[#0B0E14]/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-[1280px] items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Clean single-element brand wordmark */}
        <a
          href="#top"
          className="font-display text-lg font-bold tracking-[-0.02em] text-[#F8FAFC] whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-[#38BDF8] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#38BDF8]"
        >
          {STUDIO.name}
        </a>

        {/* Zone 2: Single-line navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#94A3B8]"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="whitespace-nowrap shrink-0 py-1 border-b border-transparent transition-colors duration-150 hover:text-[#F8FAFC] hover:border-[#38BDF8] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#38BDF8]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Hours + primary call CTA */}
        <div className="hidden md:flex items-center gap-5 shrink-0">
          <span className="font-mono text-xs text-[#94A3B8] tabular-nums whitespace-nowrap shrink-0">
            {STUDIO.hours}
          </span>
          <span className="h-4 w-px bg-[#1E293B]" aria-hidden="true" />
          <a
            href={STUDIO.phoneHref}
            className="inline-flex items-center gap-2 bg-[#38BDF8] px-4 py-2 text-xs font-semibold text-[#0B0E14] whitespace-nowrap shrink-0 rounded-[2px] transition-colors duration-150 hover:bg-[#7DD3FC] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B0E14]"
          >
            <Phone className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="font-mono tabular-nums">Call {STUDIO.phoneDisplay}</span>
          </a>
        </div>

        {/* Mobile menu control */}
        <div className="flex md:hidden items-center gap-3 shrink-0">
          <a
            href={STUDIO.phoneHref}
            aria-label={`Call ${STUDIO.phoneDisplay}`}
            className="inline-flex h-10 w-10 items-center justify-center bg-[#38BDF8] text-[#0B0E14] rounded-[2px] transition-colors duration-150 hover:bg-[#7DD3FC]"
          >
            <Phone className="h-4 w-4" aria-hidden="true" />
          </a>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-10 w-10 items-center justify-center border border-[#1E293B] text-[#F8FAFC] rounded-[2px] transition-colors duration-150 hover:border-[#38BDF8]"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Compact mobile navigation drawer */}
      {mobileOpen && (
        <div className="md:hidden border-t border-[#1E293B] bg-[#0B0E14]">
          <div className="mx-auto max-w-[1280px] px-4 py-4 flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="py-3 px-2 text-sm font-medium text-[#CBD5E1] border-b border-[#1E293B]/60 transition-colors duration-150 hover:text-[#38BDF8]"
              >
                {link.label}
              </a>
            ))}
            <div className="pt-3 flex items-center justify-between gap-4">
              <span className="font-mono text-xs text-[#94A3B8] tabular-nums">
                {STUDIO.hours}
              </span>
              <a
                href={STUDIO.phoneHref}
                onClick={() => setMobileOpen(false)}
                className="inline-flex items-center gap-2 bg-[#38BDF8] px-4 py-2.5 text-xs font-semibold text-[#0B0E14] rounded-[2px] whitespace-nowrap"
              >
                <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                <span className="font-mono tabular-nums">{STUDIO.phoneDisplay}</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}

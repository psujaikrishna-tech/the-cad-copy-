import { Check, Copy, ExternalLink, MapPin, Phone } from 'lucide-react';
import { useState } from 'react';
import { STUDIO } from '../data/studioData';

export function Footer() {
  const [copiedField, setCopiedField] = useState<'address' | 'phone' | null>(null);

  async function handleCopy(text: string, field: 'address' | 'phone') {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedField(field);
      window.setTimeout(() => setCopiedField(null), 2000);
    } catch {
      setCopiedField(null);
    }
  }

  return (
    <footer
      id="location"
      className="border-t border-[#1E293B] bg-[#0B0E14] cad-grid-bg"
    >
      <div className="mx-auto max-w-[1280px] px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 border border-[#2C3B52] bg-[#10151F] p-6 sm:p-10 rounded-[2px]">
          {/* Business Identity & Exact Address */}
          <div className="lg:col-span-7 flex flex-col justify-between gap-6">
            <div>
              <p className="font-mono text-xs text-[#38BDF8] tracking-wide">
                Studio Contact &amp; Location
              </p>
              <h2 className="mt-2 font-display text-2xl sm:text-3xl font-semibold tracking-[-0.02em] text-[#F8FAFC]">
                {STUDIO.name}
              </h2>
              <p className="mt-1 text-sm text-[#94A3B8]">{STUDIO.descriptor}</p>
            </div>

            <div className="space-y-4 border-t border-[#1E293B] pt-5">
              <div className="flex items-start justify-between gap-4">
                <div className="min-w-0">
                  <p className="text-xs font-medium text-[#94A3B8]">Studio Address</p>
                  <address className="mt-1 not-italic text-sm sm:text-[15px] leading-relaxed text-[#F8FAFC]">
                    {STUDIO.addressFull}
                  </address>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy(STUDIO.addressFull, 'address')}
                  className="inline-flex h-9 items-center gap-1.5 border border-[#2C3B52] bg-[#0B0E14] px-3 text-xs text-[#CBD5E1] rounded-[2px] whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-[#38BDF8] hover:text-[#38BDF8]"
                >
                  {copiedField === 'address' ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#38BDF8]" aria-hidden="true" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      Copy Address
                    </>
                  )}
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 border-t border-[#1E293B] pt-4">
                <div>
                  <p className="text-xs font-medium text-[#94A3B8]">Phone Line</p>
                  <div className="mt-1 flex items-center gap-3">
                    <a
                      href={STUDIO.phoneHref}
                      className="font-mono text-base font-medium text-[#38BDF8] tabular-nums hover:text-[#7DD3FC]"
                    >
                      {STUDIO.phoneDisplay}
                    </a>
                    <button
                      type="button"
                      onClick={() => handleCopy(STUDIO.phoneDisplay, 'phone')}
                      aria-label="Copy phone number"
                      className="text-xs text-[#94A3B8] hover:text-[#F8FAFC] transition-colors duration-150"
                    >
                      {copiedField === 'phone' ? 'Copied' : 'Copy'}
                    </button>
                  </div>
                </div>

                <div>
                  <p className="text-xs font-medium text-[#94A3B8]">Studio Hours</p>
                  <p className="mt-1 font-mono text-sm font-medium text-[#F8FAFC] tabular-nums">
                    {STUDIO.hours}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Direct Action Panel */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-6 border-t lg:border-t-0 lg:border-l border-[#1E293B] pt-6 lg:pt-0 lg:pl-8">
            <div className="space-y-2">
              <div className="inline-flex items-center gap-2 text-xs font-medium text-[#CBD5E1]">
                <MapPin className="h-4 w-4 text-[#38BDF8]" aria-hidden="true" />
                <span>Subbarayan Nagar, Teynampet · Chennai 600018</span>
              </div>
              <p className="text-sm leading-relaxed text-[#94A3B8]">
                Visit our counter on Elango Salai for architectural CAD plotting, civil blueprint
                prints, and interior project inquiries. Call ahead for urgent multi-set orders.
              </p>
            </div>

            <div className="flex flex-col gap-3">
              <a
                href={STUDIO.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 items-center justify-center gap-2 bg-[#38BDF8] px-5 text-sm font-semibold text-[#0B0E14] rounded-[2px] whitespace-nowrap transition-colors duration-150 hover:bg-[#7DD3FC]"
              >
                <MapPin className="h-4 w-4" aria-hidden="true" />
                Open in Google Maps
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
              <a
                href={STUDIO.phoneHref}
                className="inline-flex h-11 items-center justify-center gap-2 border border-[#2C3B52] bg-[#0B0E14] px-5 text-sm font-medium text-[#F8FAFC] rounded-[2px] whitespace-nowrap transition-colors duration-150 hover:border-[#38BDF8] hover:text-[#38BDF8]"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                <span className="font-mono tabular-nums">Call {STUDIO.phoneDisplay}</span>
              </a>
            </div>
          </div>
        </div>

        {/* Quiet Copyright & Navigation Mirror */}
        <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between border-t border-[#1E293B] pt-6 text-xs text-[#94A3B8]">
          <p>
            &copy; 2026 {STUDIO.name}, Teynampet, Chennai. {STUDIO.descriptor}.
          </p>
          <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-5">
            <a href="#services" className="hover:text-[#F8FAFC] transition-colors duration-150">
              Services
            </a>
            <a href="#client-works" className="hover:text-[#F8FAFC] transition-colors duration-150">
              Client Works
            </a>
            <a href="#reviews" className="hover:text-[#F8FAFC] transition-colors duration-150">
              Reviews
            </a>
            <a href="#inquiry" className="hover:text-[#F8FAFC] transition-colors duration-150">
              Inquiry Sheet
            </a>
          </nav>
        </div>
      </div>
    </footer>
  );
}

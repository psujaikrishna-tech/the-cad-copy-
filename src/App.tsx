import { MapPin, Phone, Star } from 'lucide-react';
import { useState } from 'react';
import { ClientWorksSection } from './components/ClientWorksSection';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { InquiryCard } from './components/InquiryCard';
import { ReviewsSection } from './components/ReviewsSection';
import { ServicesSection } from './components/ServicesSection';
import { InquiryRequirement, STUDIO } from './data/studioData';

export default function App() {
  const [selectedRequirement, setSelectedRequirement] = useState<InquiryRequirement>(
    'Civil Construction Drawing Prints (A0/A1/A2)'
  );

  function handleSelectService(requirement: InquiryRequirement) {
    setSelectedRequirement(requirement);
    const el = document.getElementById('inquiry');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  }

  return (
    <div id="top" className="min-h-screen bg-[#0B0E14] text-[#F8FAFC]">
      <Header />

      <main>
        {/* Hero Section: High-Authority Split Layout over static 1px CAD coordinate grid */}
        <section
          aria-labelledby="hero-heading"
          className="relative cad-grid-bg border-b border-[#1E293B]"
        >
          <div className="mx-auto max-w-[1280px] px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
              {/* Left Column: Proposition & Direct Actions */}
              <div className="lg:col-span-7 flex flex-col justify-between gap-10">
                <div>
                  {/* Clean unboxed eyebrow line */}
                  <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 font-mono text-xs text-[#CBD5E1]">
                    <span className="inline-flex items-center gap-1.5 text-[#EAB308] font-medium tabular-nums">
                      <span>{STUDIO.rating.toFixed(1)}</span>
                      <Star className="h-3.5 w-3.5 fill-[#EAB308] text-[#EAB308]" aria-hidden="true" />
                    </span>
                    <span className="text-[#94A3B8]">
                      Rated on Google ({STUDIO.reviewCount} reviews)
                    </span>
                    <span className="text-[#475569]" aria-hidden="true">
                      ·
                    </span>
                    <span className="text-[#94A3B8]">Teynampet, Chennai</span>
                  </div>

                  <h1
                    id="hero-heading"
                    className="mt-5 font-display text-[clamp(2.2rem,4.1vw,3.6rem)] font-bold leading-[1.06] tracking-[-0.025em] text-[#F8FAFC] [text-wrap:balance]"
                  >
                    Precision Civil Drawings, CAD Plotting &amp; Interior Design.
                  </h1>

                  <p className="mt-5 max-w-[60ch] text-base sm:text-[17px] leading-relaxed text-[#94A3B8]">
                    Fast turnaround and competitive printing rates for architects, civil engineers,
                    and interior projects at{' '}
                    <span className="font-medium text-[#F8FAFC]">
                      Subbarayan Nagar, Teynampet
                    </span>
                    .
                  </p>

                  {/* Primary + Secondary CTAs */}
                  <div className="mt-8 flex flex-col sm:flex-row sm:items-center gap-3.5">
                    <a
                      href={STUDIO.phoneHref}
                      className="inline-flex h-12 items-center justify-center gap-2.5 bg-[#38BDF8] px-6 text-sm font-semibold text-[#0B0E14] rounded-[2px] whitespace-nowrap transition-colors duration-150 hover:bg-[#7DD3FC] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B0E14]"
                    >
                      <Phone className="h-4 w-4" aria-hidden="true" />
                      <span>
                        Call Studio:{' '}
                        <span className="font-mono tabular-nums">{STUDIO.phoneDisplay}</span>
                      </span>
                    </a>

                    <a
                      href={STUDIO.mapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex h-12 items-center justify-center gap-2 border border-[#2C3B52] bg-[#10151F]/90 px-6 text-sm font-medium text-[#F8FAFC] rounded-[2px] whitespace-nowrap transition-colors duration-150 hover:border-[#38BDF8] hover:text-[#38BDF8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B0E14]"
                    >
                      <MapPin className="h-4 w-4 text-[#38BDF8]" aria-hidden="true" />
                      <span>Get Directions</span>
                    </a>
                  </div>
                </div>

                {/* Grounded Studio Spec Bar */}
                <dl className="grid grid-cols-1 sm:grid-cols-3 border-t border-b border-[#1E293B] bg-[#0B0E14]/85 divide-y sm:divide-y-0 sm:divide-x divide-[#1E293B]">
                  <div className="py-4 sm:pr-5">
                    <dt className="text-[11px] font-medium text-[#64748B]">Studio Location</dt>
                    <dd className="mt-1 text-xs font-medium text-[#F8FAFC] leading-snug">
                      New No. 43, Elango Salai
                    </dd>
                  </div>
                  <div className="py-4 sm:px-5">
                    <dt className="text-[11px] font-medium text-[#64748B]">Operating Hours</dt>
                    <dd className="mt-1 font-mono text-xs font-medium text-[#F8FAFC] tabular-nums">
                      {STUDIO.hours}
                    </dd>
                  </div>
                  <div className="py-4 sm:pl-5">
                    <dt className="text-[11px] font-medium text-[#64748B]">Plotting Formats</dt>
                    <dd className="mt-1 font-mono text-xs font-medium text-[#38BDF8] tabular-nums">
                      A0 · A1 · A2 · A3
                    </dd>
                  </div>
                </dl>
              </div>

              {/* Right Column: Interactive Print & Project Inquiry Card */}
              <div className="lg:col-span-5">
                <InquiryCard
                  selectedRequirement={selectedRequirement}
                  onRequirementChange={setSelectedRequirement}
                />
              </div>
            </div>
          </div>
        </section>

        <ServicesSection onSelectService={handleSelectService} />
        <ClientWorksSection />
        <ReviewsSection />
      </main>

      <Footer />
    </div>
  );
}

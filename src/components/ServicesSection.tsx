import { ArrowUpRight } from 'lucide-react';
import { InquiryRequirement, ISO_SHEET_SPECS, SERVICES } from '../data/studioData';

interface ServicesSectionProps {
  onSelectService: (requirement: InquiryRequirement) => void;
}

export function ServicesSection({ onSelectService }: ServicesSectionProps) {
  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="border-t border-[#1E293B] bg-[#0B0E14]"
    >
      <div className="mx-auto max-w-[1280px] px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between border-b border-[#1E293B] pb-8">
          <div className="max-w-2xl">
            <p className="font-mono text-xs text-[#38BDF8] tracking-wide">
              Core Capabilities
            </p>
            <h2
              id="services-heading"
              className="mt-2 font-display text-2xl sm:text-3xl lg:text-4xl font-semibold tracking-[-0.02em] text-[#F8FAFC] [text-wrap:balance]"
            >
              Built for civil engineers, architects, and interior teams.
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-[#94A3B8]">
            Accurate scale plotting, clean line weights, and reliable turnarounds from our studio in
            Subbarayan Nagar.
          </p>
        </div>

        {/* Clean 3-column architectural hairline grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 border-b border-x border-[#1E293B] divide-y md:divide-y-0 md:divide-x divide-[#1E293B]">
          {SERVICES.map((service) => (
            <article
              key={service.index}
              className="flex flex-col justify-between bg-[#0B0E14] p-6 sm:p-8 transition-colors duration-150 hover:bg-[#10151F]"
            >
              <div>
                <div className="flex items-baseline justify-between gap-4">
                  <span className="font-mono text-sm font-medium text-[#38BDF8] tabular-nums">
                    {service.index}.
                  </span>
                  <span className="font-mono text-[11px] text-[#94A3B8] text-right">
                    {service.meta}
                  </span>
                </div>
                <h3 className="mt-6 font-display text-xl font-semibold tracking-[-0.015em] text-[#F8FAFC] [text-wrap:balance]">
                  {service.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#94A3B8]">
                  {service.description}
                </p>
              </div>

              <div className="mt-8 border-t border-[#1E293B] pt-4">
                <button
                  type="button"
                  onClick={() => onSelectService(service.mapsToRequirement)}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#F8FAFC] transition-colors duration-150 hover:text-[#38BDF8] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#38BDF8]"
                >
                  <span>{service.ctaLabel}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            </article>
          ))}
        </div>

        {/* Standard ISO Architectural Sheet Reference Strip */}
        <div className="mt-10 border border-[#1E293B] bg-[#10151F]">
          <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between border-b border-[#1E293B] px-5 py-3">
            <h3 className="text-xs font-semibold text-[#F8FAFC]">
              Standard Architectural Sheet Formats (ISO 216)
            </h3>
            <span className="font-mono text-[11px] text-[#94A3B8]">
              True-to-scale plotting · Dimensions in mm
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-[#1E293B]">
            {ISO_SHEET_SPECS.map((sheet) => (
              <div
                key={sheet.code}
                className="flex items-center gap-4 px-5 py-4"
              >
                {/* Exact proportional sheet outline */}
                <div className="flex h-12 w-10 shrink-0 items-center justify-center">
                  <div
                    className="border border-[#38BDF8]/70 bg-[#38BDF8]/10 flex items-center justify-center"
                    style={{
                      width: `${Math.round((sheet.ratioW / 84) * 32)}px`,
                      height: `${Math.round((sheet.ratioH / 119) * 44)}px`,
                    }}
                    aria-hidden="true"
                  >
                    <span className="font-mono text-[9px] text-[#38BDF8] leading-none">
                      {sheet.code}
                    </span>
                  </div>
                </div>
                <div className="min-w-0">
                  <div className="flex items-baseline gap-2">
                    <span className="font-mono text-sm font-medium text-[#F8FAFC]">
                      {sheet.code}
                    </span>
                    <span className="font-mono text-[11px] text-[#94A3B8] tabular-nums">
                      {sheet.dimensionsMm}
                    </span>
                  </div>
                  <p className="mt-1 text-xs leading-snug text-[#94A3B8]">
                    {sheet.typicalUse}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

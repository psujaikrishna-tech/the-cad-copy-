import { ArrowUpRight, Star } from 'lucide-react';
import { RATING_ONLY_REVIEWS, STUDIO, WRITTEN_REVIEWS } from '../data/studioData';

function PartialRatingStars({ rating }: { rating: number }) {
  return (
    <div
      className="inline-flex items-center gap-1"
      role="img"
      aria-label={`${rating} out of 5 stars`}
    >
      {[1, 2, 3, 4, 5].map((index) => {
        const fillPercent = Math.max(0, Math.min(100, (rating - (index - 1)) * 100));
        const clipId = `star-fill-${index}`;
        return (
          <svg
            key={index}
            viewBox="0 0 20 20"
            className="h-5 w-5"
            aria-hidden="true"
          >
            <defs>
              <clipPath id={clipId}>
                <rect x="0" y="0" width={`${(fillPercent / 100) * 20}`} height="20" />
              </clipPath>
            </defs>
            <path
              d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.957a1 1 0 00.95.69h4.162c.969 0 1.371 1.24.588 1.81l-3.368 2.448a1 1 0 00-.364 1.118l1.287 3.957c.3.921-.755 1.688-1.54 1.118l-3.368-2.448a1 1 0 00-1.176 0l-3.368 2.448c-.784.57-1.838-.197-1.539-1.118l1.287-3.957a1 1 0 00-.364-1.118L2.063 9.384c-.783-.57-.38-1.81.588-1.81h4.162a1 1 0 00.95-.69l1.286-3.957z"
              fill="#1E293B"
            />
            <path
              d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.957a1 1 0 00.95.69h4.162c.969 0 1.371 1.24.588 1.81l-3.368 2.448a1 1 0 00-.364 1.118l1.287 3.957c.3.921-.755 1.688-1.54 1.118l-3.368-2.448a1 1 0 00-1.176 0l-3.368 2.448c-.784.57-1.838-.197-1.539-1.118l1.287-3.957a1 1 0 00-.364-1.118L2.063 9.384c-.783-.57-.38-1.81.588-1.81h4.162a1 1 0 00.95-.69l1.286-3.957z"
              fill="#EAB308"
              clipPath={`url(#${clipId})`}
            />
          </svg>
        );
      })}
    </div>
  );
}

function SolidStars({ count }: { count: number }) {
  return (
    <div className="inline-flex items-center gap-0.5" aria-label={`${count} out of 5 stars`}>
      {Array.from({ length: count }).map((_, i) => (
        <Star
          key={i}
          className="h-3.5 w-3.5 fill-[#EAB308] text-[#EAB308]"
          aria-hidden="true"
        />
      ))}
    </div>
  );
}

export function ReviewsSection() {
  return (
    <section
      id="reviews"
      aria-labelledby="reviews-heading"
      className="border-t border-[#1E293B] bg-[#10151F]/60"
    >
      <div className="mx-auto max-w-[1280px] px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        {/* Summary Rating Header */}
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between border-b border-[#1E293B] pb-8">
          <div>
            <p className="font-mono text-xs text-[#EAB308] tracking-wide">
              Verified Google Profile
            </p>
            <h2
              id="reviews-heading"
              className="mt-2 font-display text-2xl sm:text-3xl lg:text-4xl font-semibold tracking-[-0.02em] text-[#F8FAFC]"
            >
              Trusted by Chennai clients.
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-5">
            <div className="flex items-center gap-3.5">
              <span className="font-mono text-4xl font-medium tracking-tight text-[#F8FAFC] tabular-nums">
                {STUDIO.rating.toFixed(1)}
              </span>
              <div className="flex flex-col gap-1">
                <PartialRatingStars rating={STUDIO.rating} />
                <span className="text-xs text-[#94A3B8] tabular-nums">
                  {STUDIO.reviewCount} Google reviews
                </span>
              </div>
            </div>

            <span className="hidden sm:block h-9 w-px bg-[#1E293B]" aria-hidden="true" />

            <a
              href={STUDIO.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 border border-[#2C3B52] bg-[#0B0E14] px-4 py-2 text-xs font-medium text-[#F8FAFC] rounded-[2px] whitespace-nowrap transition-colors duration-150 hover:border-[#38BDF8] hover:text-[#38BDF8]"
            >
              View on Google
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Written Verified Reviews — crisp hairline grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 border-b border-x border-[#1E293B] divide-y md:divide-y-0 md:divide-x divide-[#1E293B] bg-[#0B0E14]">
          {WRITTEN_REVIEWS.map((review) => (
            <article
              key={review.id}
              className="flex flex-col justify-between p-6 sm:p-8"
            >
              <div>
                <div className="flex items-center justify-between gap-3">
                  <SolidStars count={review.rating} />
                  <span className="font-mono text-[11px] text-[#64748B] tabular-nums">
                    {review.timeAgo}
                  </span>
                </div>
                <blockquote className="mt-5 text-sm sm:text-[15px] leading-relaxed text-[#F8FAFC]">
                  &ldquo;{review.quote}&rdquo;
                </blockquote>
              </div>

              <footer className="mt-6 border-t border-[#1E293B] pt-4 flex items-center justify-between gap-3">
                <div>
                  <p className="text-sm font-semibold text-[#F8FAFC]">{review.author}</p>
                  <p className="text-xs text-[#94A3B8]">
                    {review.badge ? `${review.badge} · Google Review` : 'Google Review'}
                  </p>
                </div>
                <span className="font-mono text-xs text-[#EAB308] tabular-nums">
                  {review.rating} ★
                </span>
              </footer>
            </article>
          ))}
        </div>

        {/* 5★ Rating-Only Local Guide Reviews */}
        <div className="grid grid-cols-1 sm:grid-cols-2 border-b border-x border-[#1E293B] divide-y sm:divide-y-0 sm:divide-x divide-[#1E293B] bg-[#10151F]/50">
          {RATING_ONLY_REVIEWS.map((review) => (
            <article
              key={review.id}
              className="flex items-center justify-between gap-4 px-6 py-5 sm:px-8"
            >
              <div className="min-w-0">
                <p className="text-sm font-semibold text-[#F8FAFC] truncate">{review.author}</p>
                <p className="mt-0.5 text-xs text-[#94A3B8]">
                  {review.badge ? `${review.badge} · ${review.timeAgo}` : review.timeAgo}
                </p>
              </div>
              <div className="flex flex-col items-end gap-1 shrink-0">
                <SolidStars count={review.rating} />
                <span className="text-[11px] text-[#94A3B8]">Rated 5 ★ on Google</span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

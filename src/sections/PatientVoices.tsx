import { useState } from 'react';
import { ChevronLeft, ChevronRight, ExternalLink, Star } from 'lucide-react';
import { SITE, type ReviewItem } from '../data/site';
import { Section } from '../components/Section';

type CategoryFilter = 'All' | ReviewItem['category'];

const FILTERS: CategoryFilter[] = [
  'All',
  'Dental Experience',
  'Skin Care',
  'Braces and Laser',
  'Scaling and Polishing',
  'Kids and Family',
];

export function PatientVoices() {
  const [filter, setFilter] = useState<CategoryFilter>('All');
  const [index, setIndex] = useState(0);

  const filteredReviews =
    filter === 'All'
      ? SITE.reviews
      : SITE.reviews.filter((r) => r.category === filter);

  const safeIndex = index >= filteredReviews.length ? 0 : index;
  const activeReview = filteredReviews[safeIndex] ?? SITE.reviews[0];

  const handleSelectFilter = (next: CategoryFilter) => {
    setFilter(next);
    setIndex(0);
  };

  const handlePrev = () => {
    setIndex((prev) =>
      prev <= 0 ? filteredReviews.length - 1 : prev - 1
    );
  };

  const handleNext = () => {
    setIndex((prev) =>
      prev >= filteredReviews.length - 1 ? 0 : prev + 1
    );
  };

  return (
    <Section id="voices" tone="petal" number="08" eyebrow="Patient Voices">
      <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <div className="max-w-2xl space-y-4">
          <h2 className="font-display text-[clamp(2.1rem,3.8vw,3.35rem)] leading-[1.08] font-normal tracking-[-0.02em] text-[#2A1A2D]">
            Words from patients{' '}
            <span className="italic text-[#8C5A7A]">who visited us.</span>
          </h2>
          <p className="text-base text-[#7C6F72] tabular-nums">
            {SITE.clinic.googleRating} Google Rating · {SITE.clinic.reviewCount}{' '}
            Reviews
          </p>
        </div>

        <a
          href={SITE.clinic.googleReviewsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-[44px] items-center gap-2 text-sm font-medium text-[#8C5A7A] underline decoration-[#C9A66B] underline-offset-4 hover:text-[#754764] whitespace-nowrap shrink-0"
        >
          <span>Read all reviews on Google</span>
          <ExternalLink className="h-4 w-4" aria-hidden="true" />
        </a>
      </div>

      {/* Category Filter Buttons */}
      <div
        role="tablist"
        aria-label="Filter patient reviews by category"
        className="no-scrollbar mt-8 flex items-center gap-2 overflow-x-auto pb-1"
      >
        {FILTERS.map((cat) => {
          const active = filter === cat;
          return (
            <button
              key={cat}
              role="tab"
              aria-selected={active}
              type="button"
              onClick={() => handleSelectFilter(cat)}
              className={`min-h-[40px] rounded-full border px-4 py-1.5 text-sm font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                active
                  ? 'border-[#2A1A2D] bg-[#2A1A2D] text-[#FBF8F5]'
                  : 'border-[#C9A66B]/35 bg-[#FBF8F5]/80 text-[#2A1A2D] hover:bg-[#FBF8F5]'
              }`}
            >
              {cat}
            </button>
          );
        })}
      </div>

      {/* Editorial Quote Carousel */}
      <div className="mt-6 rounded-[32px] border border-[#C9A66B]/35 bg-[#FBF8F5] p-7 sm:p-11">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3 text-xs font-medium text-[#7C6F72]">
            <span>{activeReview.sourceLabel}</span>
            <span aria-hidden="true">·</span>
            <span>{activeReview.category}</span>
          </div>

          <div
            className="flex items-center gap-1 text-[#C9A66B]"
            aria-label={`${activeReview.rating} out of 5 stars`}
          >
            {Array.from({ length: activeReview.rating }).map((_, i) => (
              <Star
                key={i}
                className="h-4 w-4 fill-[#C9A66B]"
                aria-hidden="true"
              />
            ))}
          </div>
        </div>

        <blockquote className="mt-7 font-display text-2xl sm:text-3xl md:text-[2.15rem] leading-[1.32] font-normal text-[#2A1A2D]">
          “{activeReview.text}”
        </blockquote>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[#C9A66B]/25 pt-5">
          <div>
            <p className="text-base font-medium text-[#2A1A2D]">
              {activeReview.reviewerName}
            </p>
            {activeReview.reviewerNameTodo && (
              <p className="text-xs text-[#7C6F72]">
                Reviewer name TODO — confirm permission before publishing
              </p>
            )}
          </div>

          <div className="flex items-center gap-2">
            <span className="mr-2 text-xs text-[#7C6F72] tabular-nums">
              {safeIndex + 1} / {filteredReviews.length}
            </span>
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous review"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#C9A66B]/40 bg-[#FBF8F5] text-[#2A1A2D] hover:bg-[#F6E7E4] cursor-pointer"
            >
              <ChevronLeft className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next review"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#C9A66B]/40 bg-[#FBF8F5] text-[#2A1A2D] hover:bg-[#F6E7E4] cursor-pointer"
            >
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </Section>
  );
}

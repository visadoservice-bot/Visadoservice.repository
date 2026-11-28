import React, { useMemo, useState } from 'react';
import { Star, CheckCircle2, MessageSquareQuote, ExternalLink, ShieldCheck } from 'lucide-react';
import { siteConfig } from '../data/config';
import {
  googleRating,
  googleReviewCount,
  reviewsLastUpdated,
  googleReviews
} from '../data/reviews';
import { translations } from '../data/translations';
import { Reveal } from './ScrollReveal';
import { GoogleReview, Language } from '../types';
import { Ltr } from './Ltr';

interface TestimonialsProps {
  currentLang: Language;
  onOpenConsultation?: () => void;
}

const REVIEWS_PAGE_SIZE = 6;

const parseLocalDate = (raw: string): Date | null => {
  const trimmed = raw.trim();
  const match = /^(\d{4})-(\d{2})(?:-(\d{2}))?$/.exec(trimmed);
  if (match) {
    const year = Number(match[1]);
    const month = Number(match[2]);
    const day = match[3] ? Number(match[3]) : 1;
    if (month < 1 || month > 12 || day < 1 || day > 31) return null;
    const d = new Date(year, month - 1, day);
    if (d.getFullYear() !== year || d.getMonth() !== month - 1 || d.getDate() !== day) {
      return null;
    }
    return d;
  }
  const parsed = Date.parse(trimmed);
  return Number.isNaN(parsed) ? null : new Date(parsed);
};

const isValidReview = (review: GoogleReview): boolean => {
  if (!review || typeof review !== 'object') return false;
  if (!review.author || review.author.trim().length === 0) return false;
  if (!review.text || review.text.trim().length === 0) return false;
  if (!Number.isInteger(review.rating) || review.rating < 1 || review.rating > 5) {
    return false;
  }
  return parseLocalDate(review.date) !== null;
};

const getInitials = (author: string): string => {
  const parts = author.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return '?';
  return parts
    .map((part) => Array.from(part)[0] || '')
    .join('')
    .slice(0, 2)
    .toUpperCase();
};

export const Testimonials: React.FC<TestimonialsProps> = ({ currentLang, onOpenConsultation }) => {
  const t = translations[currentLang];
  const testData = t.testimonials;
  const [visibleCount, setVisibleCount] = useState(REVIEWS_PAGE_SIZE);

  const locale =
    currentLang === 'ar' ? 'ar-DZ-u-nu-latn' : currentLang === 'en' ? 'en-US' : 'fr-FR';

  const validReviews = useMemo(() => {
    return googleReviews
      .filter(isValidReview)
      .sort((a, b) => {
        const dateB = parseLocalDate(b.date)?.getTime() ?? 0;
        const dateA = parseLocalDate(a.date)?.getTime() ?? 0;
        return dateB - dateA;
      });
  }, []);

  const formattedLastUpdated = useMemo(() => {
    if (!reviewsLastUpdated) return null;
    const parsed = parseLocalDate(reviewsLastUpdated);
    if (!parsed) return null;
    return new Intl.DateTimeFormat(locale, {
      month: 'long',
      year: 'numeric'
    }).format(parsed);
  }, [locale]);

  const dateFormatter = useMemo(
    () =>
      new Intl.DateTimeFormat(locale, {
        day: 'numeric',
        month: 'short',
        year: 'numeric'
      }),
    [locale]
  );

  const formattedRating = googleRating.toFixed(1);
  const displayedReviews = validReviews.slice(0, visibleCount);
  const hasMoreReviews = validReviews.length > visibleCount;

  return (
    <section id="testimonials" className="py-14 sm:py-24 bg-white border-t border-slate-200/70 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Top Header */}
        <Reveal direction="up" delay={0}>
          <div className="max-w-2xl mb-10 sm:mb-14">
            <span className="text-xs uppercase font-bold tracking-wider text-slate-700 bg-slate-100 border border-slate-200/80 px-3.5 py-1 rounded-full inline-flex items-center gap-1.5 mb-3 shadow-2xs">
              <MessageSquareQuote className="w-3.5 h-3.5 text-slate-600" />
              <span>{testData.overline}</span>
            </span>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 tracking-tight leading-tight">
              {testData.heading}
            </h2>
            <p className="mt-2.5 text-sm sm:text-base text-slate-600 leading-relaxed">
              {testData.subheading}
            </p>
          </div>
        </Reveal>

        {/* Central Google Maps Verified Hub */}
        <Reveal direction="up" delay={50}>
          <div className="relative overflow-hidden bg-white rounded-3xl p-6 sm:p-8 lg:p-10 border border-slate-200/90 shadow-sm hover:border-slate-300 transition-all duration-300">
            <div className="relative z-10 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6 lg:gap-10">
              
              {/* Content: Score Badge & Business Title */}
              <div className="flex flex-col sm:flex-row items-center sm:items-start text-center sm:text-start gap-4 sm:gap-6 flex-1 min-w-0">
                <div className="w-24 min-h-24 rounded-2xl bg-slate-50 border border-slate-200/90 shadow-sm flex flex-col items-center justify-center p-3 shrink-0">
                  <span className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight leading-none">
                    <Ltr>{formattedRating}</Ltr>
                  </span>
                  <div className="flex items-center text-amber-400 mt-2">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-current" />
                    ))}
                  </div>
                  {googleReviewCount !== null && (
                    <span className="text-[11px] font-semibold text-slate-600 mt-1.5 whitespace-nowrap">
                      · {googleReviewCount} {testData.reviewCountSuffix}
                    </span>
                  )}
                </div>

                <div className="flex-1 min-w-0 max-w-2xl">
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-100 text-slate-700 text-xs font-semibold mb-2.5 border border-slate-200">
                    <CheckCircle2 className="w-3.5 h-3.5 shrink-0 text-emerald-600" />
                    <span>{testData.badgeVerified}</span>
                  </div>
                  <h3 className="text-lg sm:text-xl font-bold text-slate-900 leading-snug">
                    {currentLang === 'ar'
                      ? 'Visado Service بوهران — تقييمات حقيقية وموثقة'
                      : currentLang === 'en'
                        ? 'Visado Service Oran — Authentic & Verified Client Reviews'
                        : 'Visado Service Oran — Avis clients authentiques et vérifiés'}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 mt-2 leading-relaxed">
                    {testData.transparencyNotice}
                  </p>
                </div>
              </div>

              {/* Action Button: View all reviews on Google Maps */}
              <div className="flex justify-center lg:justify-end shrink-0">
                <a
                  href={siteConfig.googleMapsShareUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-2xl bg-slate-900 hover:bg-[#002A79] active:bg-slate-950 text-white text-xs sm:text-sm font-bold shadow-sm hover:shadow-md transition-all active:scale-[0.98] cursor-pointer whitespace-nowrap w-full sm:w-auto"
                >
                  <svg className="w-4 h-4 shrink-0 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                    <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                  </svg>
                  <span>{testData.viewOnMaps}</span>
                  <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                </a>
              </div>

            </div>
          </div>
        </Reveal>

        {/* Manual Google Maps Review Excerpts (rendered ONLY if valid reviews exist) */}
        {validReviews.length > 0 && (
          <div className="mt-10">
            <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 mb-6">
              <h3 className="text-lg sm:text-xl font-bold text-slate-900">
                {testData.excerptsTitle}
              </h3>
              {formattedLastUpdated && (
                <p className="text-xs text-slate-600 font-medium">
                  {testData.lastUpdatedPrefix} {formattedLastUpdated}
                </p>
              )}
            </div>

            {/* Mobile horizontal snap carousel + Desktop grid */}
            <div className="flex md:grid md:grid-cols-2 lg:grid-cols-3 gap-6 overflow-x-auto md:overflow-visible snap-x snap-mandatory pb-4 md:pb-0 scrollbar-hide -mx-4 px-4 md:mx-0 md:px-0">
              {displayedReviews.map((review) => {
                const parsedDate = parseLocalDate(review.date);
                const formattedDate = parsedDate ? dateFormatter.format(parsedDate) : review.date;

                return (
                  <article
                    key={review.id}
                    className="bg-white rounded-3xl border border-slate-200/90 hover:border-slate-300 shadow-sm hover:shadow-md transition-all duration-[250ms] p-5 sm:p-6 flex flex-col justify-between min-w-[270px] sm:min-w-[320px] md:min-w-0 snap-start"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-3 mb-4">
                        <div className="flex items-center gap-3 min-w-0">
                          <div className="w-11 h-11 rounded-2xl bg-[#002A79] text-white font-bold text-sm flex items-center justify-center shrink-0">
                            {getInitials(review.author)}
                          </div>
                          <div className="min-w-0">
                            <h4 className="text-sm sm:text-base font-bold text-slate-900 truncate">
                              {review.author}
                            </h4>
                            <p className="text-xs text-slate-600">{formattedDate}</p>
                          </div>
                        </div>

                        <div
                          className="flex items-center gap-0.5 text-amber-500 shrink-0"
                          aria-label={`${review.rating}/5`}
                        >
                          {[...Array(5)].map((_, i) => (
                            <Star
                              key={i}
                              className={`w-3.5 h-3.5 ${
                                i < review.rating ? 'fill-current text-amber-500' : 'text-slate-200'
                              }`}
                            />
                          ))}
                        </div>
                      </div>

                      <p
                        dir="auto"
                        className="text-sm text-slate-700 leading-relaxed line-clamp-4"
                      >
                        {review.text}
                      </p>
                    </div>
                  </article>
                );
              })}
            </div>

            {hasMoreReviews && (
              <div className="mt-6 flex justify-center">
                <button
                  type="button"
                  onClick={() => setVisibleCount((prev) => prev + REVIEWS_PAGE_SIZE)}
                  className="px-5 py-2.5 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-xs sm:text-sm font-bold text-slate-800 transition-all cursor-pointer active:scale-[0.98]"
                >
                  {testData.loadMoreReviews}
                </button>
              </div>
            )}
          </div>
        )}

        {/* Bottom Consultation / Appointment Banner */}
        <Reveal direction="up" delay={100}>
          <div className="mt-10 bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/90 shadow-sm flex flex-col md:flex-row items-center justify-between gap-6 hover:border-slate-300 hover:shadow-md transition-all duration-[250ms]">
            <div className="flex items-center gap-4 text-start">
              <div className="w-[54px] h-[54px] rounded-2xl bg-slate-100 text-[#002A79] flex items-center justify-center shrink-0 border border-slate-200 shadow-2xs">
                <ShieldCheck className="w-7 h-7" />
              </div>
              <div>
                <h3 className="text-base sm:text-lg font-bold text-slate-900">
                  {currentLang === 'ar'
                    ? 'هل استفدتم من خدمات وتوجيهات Visado Service بوهران؟'
                    : currentLang === 'en'
                      ? 'Have you traveled or used Visado Service in Oran?'
                      : 'Vous avez voyagé ou fait appel à nos services chez Visado Service ?'}
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 mt-0.5">
                  {currentLang === 'ar'
                    ? 'شاركونا تجربتكم وتقييمكم على خرائط Google لمساعدة المسافرين الآخرين.'
                    : currentLang === 'en'
                      ? 'Share your experience on our Google Maps profile to help other travelers.'
                      : 'Partagez votre avis sur notre fiche Google Maps pour aider d\'autres voyageurs.'}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0 w-full md:w-auto">
              <a
                href={siteConfig.googleReviewsUrl || "https://g.page/r/Caqj50RuzG7GEAE/review"}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 md:flex-none inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl border border-slate-200 hover:bg-slate-50 text-xs font-semibold text-slate-800 transition-all active:scale-[0.98]"
              >
                <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-500 shrink-0" />
                <span>{testData.leaveReview}</span>
                <ExternalLink className="w-3 h-3 text-slate-600 shrink-0" />
              </a>

              {onOpenConsultation && (
                <button
                  type="button"
                  onClick={onOpenConsultation}
                  className="flex-1 md:flex-none inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-slate-900 hover:bg-[#002A79] active:bg-slate-950 text-white text-xs font-semibold transition-all shadow-xs cursor-pointer active:scale-[0.98]"
                >
                  <span>
                    {currentLang === 'ar'
                      ? 'تحدث مع مستشار'
                      : currentLang === 'en'
                        ? 'Speak with an advisor'
                        : 'Parler à un conseiller'}
                  </span>
                </button>
              )}
            </div>
          </div>
        </Reveal>

      </div>
    </section>
  );
};

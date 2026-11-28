import React from 'react';
import { translations } from '../data/translations';
import { Language } from '../types';

interface AnnouncementBarProps {
  currentLang: Language;
  onNavigateToServices: () => void;
}

export const AnnouncementBar: React.FC<AnnouncementBarProps> = ({
  currentLang,
  onNavigateToServices,
}) => {
  const t = translations[currentLang];
  const announcement = t.announcement;

  if (!announcement) return null;

  return (
    <div
      className="visado-announcement-bar relative w-full overflow-hidden bg-gradient-to-r from-[#002458] via-[#003E92] to-[#002458] border-b border-[#009EE2]/35 text-white select-none"
      role="region"
      aria-label={announcement.ariaLabel}
    >
      {/* Subtle brand accent top hairline */}
      <div
        className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#009EE2]/45 to-transparent pointer-events-none"
        aria-hidden="true"
      />

      {/* Soft edge fade masks for seamless entry and exit */}
      <div
        className="pointer-events-none absolute inset-y-0 left-0 w-8 sm:w-16 z-10 bg-gradient-to-r from-[#002458] to-transparent"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-y-0 right-0 w-8 sm:w-16 z-10 bg-gradient-to-l from-[#002458] to-transparent"
        aria-hidden="true"
      />

      <button
        type="button"
        onClick={onNavigateToServices}
        aria-label={announcement.ariaLabel}
        className="group w-full min-h-[40px] sm:min-h-[42px] py-2 sm:py-2.5 flex items-center overflow-hidden cursor-pointer transition-colors duration-200 hover:bg-white/[0.04] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#009EE2]"
      >
        <div className="visado-marquee-track">
          {/* Primary announcement copy */}
          <span className="visado-marquee-text inline-flex items-center whitespace-nowrap text-xs sm:text-[13.5px] font-medium tracking-[0.01em] text-white/95 group-hover:text-white px-6 sm:px-10">
            {announcement.text}
          </span>

          {/* Seamless duplicate copy for continuous marquee loop */}
          <span
            aria-hidden="true"
            className="visado-marquee-text visado-marquee-duplicate inline-flex items-center whitespace-nowrap text-xs sm:text-[13.5px] font-medium tracking-[0.01em] text-white/95 group-hover:text-white px-6 sm:px-10"
          >
            {announcement.text}
          </span>
        </div>
      </button>
    </div>
  );
};

import React from 'react';
import { STUDIO } from '../data/studioData';
import { GoogleLogo, InstagramIcon, WhatsAppIcon } from './BrandMark';

interface FloatingDockProps {
  onGoToReviews: () => void;
  onOpenConsultation: () => void;
}

export const FloatingDock: React.FC<FloatingDockProps> = ({
  onGoToReviews,
  onOpenConsultation,
}) => {
  return (
    <div className="fixed right-4 sm:right-5 bottom-5 z-30 hidden sm:flex flex-col items-center gap-3">
      <button
        type="button"
        onClick={onGoToReviews}
        aria-label={`Read Google reviews for ${STUDIO.fullName}, rated ${STUDIO.rating} out of 5`}
        className="w-[52px] h-[52px] rounded-full bg-[#111112]/95 border border-[rgb(242_238_232/22%)] hover:border-[#f2eee8] flex flex-col items-center justify-center gap-0.5 transition-colors cursor-pointer"
      >
        <GoogleLogo className="w-5 h-5" />
        <strong className="text-[11px] leading-none font-bold text-[#f2eee8] tabular-nums">
          {STUDIO.rating}
        </strong>
      </button>

      <a
        href={STUDIO.instagramUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`${STUDIO.fullName} on Instagram`}
        className="w-[52px] h-[52px] rounded-full bg-[#111112]/95 border border-[rgb(242_238_232/22%)] hover:border-[#f2eee8] flex items-center justify-center transition-colors"
      >
        <InstagramIcon className="w-5 h-5" />
      </a>

      <button
        type="button"
        onClick={onOpenConsultation}
        aria-label={`Inquire about tattoos at ${STUDIO.fullName}`}
        className="whatsapp-glow w-[52px] h-[52px] rounded-full bg-[#1f9d55] hover:bg-[#25d366] text-white flex items-center justify-center transition-colors cursor-pointer"
      >
        <WhatsAppIcon className="w-6 h-6" />
      </button>
    </div>
  );
};

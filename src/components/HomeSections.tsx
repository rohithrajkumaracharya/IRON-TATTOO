import React, { useState } from 'react';
import { Plus } from 'lucide-react';
import {
  CLIENT_REVIEWS,
  FAQ_ITEMS,
  STUDIO,
  STUDIO_FEATURE_IMAGE,
} from '../data/studioData';
import { BrandMark } from './BrandMark';
import type { LegalDocKey } from './LegalModal';

export const StudioSection: React.FC = () => {
  return (
    <section id="studio" aria-labelledby="studio-heading" className="bg-black py-[clamp(64px,8vw,112px)]">
      <div className="studio-shell">
        <div className="reveal-block grid grid-cols-1 md:grid-cols-[minmax(0,1fr)_minmax(0,0.78fr)] gap-[clamp(28px,6vw,90px)] items-center border-y border-[rgb(242_238_232/14%)] py-[clamp(36px,5vw,76px)]">
          <div>
            <p className="eyebrow">The studio</p>
            <h2
              id="studio-heading"
              className="display-heading mt-4 text-[clamp(56px,9vw,130px)] leading-[0.88]"
            >
              Make it{' '}
              <br />
              <em>yours.</em>
            </h2>
            <p className="mt-7 text-[clamp(17px,1.55vw,20px)] font-light leading-[1.6] text-[#cfcac2] max-w-lg">
              {STUDIO.fullName} is in {STUDIO.neighborhoodCity}. If you have a design in mind, bring
              a reference and think about where you’d like it to sit. An idea and a rough size are
              enough to start your consultation request.
            </p>
            <a href="#location" className="editorial-link mt-5 text-[15px] font-medium">
              <span>Find the studio</span>
              <span aria-hidden="true">↗</span>
            </a>
          </div>

          <figure className="relative overflow-hidden bg-[#111112] border border-[rgb(242_238_232/14%)] border-t-2 border-t-[#8e0b1e] aspect-[3/4] max-h-[680px] w-full">
            <img
              src={STUDIO_FEATURE_IMAGE.src}
              alt={STUDIO_FEATURE_IMAGE.alt}
              loading="lazy"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover object-center"
            />
          </figure>
        </div>
      </div>
    </section>
  );
};

export const ReviewsSection: React.FC = () => {
  return (
    <section
      id="reviews"
      aria-labelledby="reviews-heading"
      className="bg-black py-[clamp(76px,9vw,130px)]"
    >
      <div className="studio-shell">
        <div className="reveal-block text-center mb-12 sm:mb-16">
          <p className="eyebrow">Client stories</p>
          <h2
            id="reviews-heading"
            className="display-heading mt-3 text-[clamp(52px,9vw,130px)] leading-[0.88]"
          >
            In their <em>words.</em>
          </h2>
        </div>

        <div
          className="reveal-block grid grid-cols-1 md:grid-cols-3 border-y border-[rgb(242_238_232/14%)]"
          aria-label="Review excerpts"
        >
          {CLIENT_REVIEWS.map((review, index) => (
            <figure
              key={review.id}
              className={`flex flex-col justify-between p-7 sm:p-10 min-h-[300px] ${
                index > 0
                  ? 'border-t md:border-t-0 md:border-l border-[rgb(242_238_232/14%)]'
                  : ''
              }`}
            >
              <div>
                <span
                  aria-hidden="true"
                  className="block font-serif text-5xl leading-none text-[#c8102e] mb-5 select-none"
                >
                  “
                </span>
                <blockquote className="text-[16px] sm:text-[17px] font-light leading-[1.65] text-[#d9d4cc]">
                  <p>{review.quote}</p>
                </blockquote>
              </div>

              <figcaption className="mt-10 pt-5 border-t border-[rgb(242_238_232/12%)]">
                <span className="block text-[15px] font-bold text-[#f2eee8]">{review.author}</span>
                <span className="mt-1 block font-mono text-[10px] tracking-[0.18em] uppercase text-[#9c978f]">
                  Review excerpt
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
};

interface ConsultationLocationSectionProps {
  onOpenConsultation: () => void;
}

export const ConsultationLocationSection: React.FC<ConsultationLocationSectionProps> = ({
  onOpenConsultation,
}) => {
  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    STUDIO.mapsQuery
  )}`;

  return (
    <div className="bg-black">
      <div className="studio-shell">
        <div className="reveal-block grid grid-cols-1 lg:grid-cols-2 border-y border-[rgb(242_238_232/14%)]">
          <section
            id="consultation"
            aria-labelledby="consult-heading"
            className="py-14 sm:py-20 lg:pr-14 flex flex-col items-start justify-between gap-7"
          >
            <div>
              <p className="eyebrow">Consultation</p>
              <h2
                id="consult-heading"
                className="display-heading mt-4 text-[clamp(48px,6.2vw,88px)] leading-[0.9]"
              >
                Your next{' '}
                <br />
                <em>tattoo.</em>
              </h2>
              <p className="mt-6 text-[clamp(17px,1.5vw,20px)] font-light leading-[1.6] text-[#cfcac2] max-w-md">
                Share your tattoo idea and preferred time with the studio, or reach out on WhatsApp
                if you’re ready to book.
              </p>
            </div>

            <button type="button" onClick={onOpenConsultation} className="btn-solid">
              <span>Prepare your enquiry</span>
              <span aria-hidden="true">↗</span>
            </button>
          </section>

          <section
            id="location"
            aria-labelledby="location-heading"
            className="py-14 sm:py-20 lg:pl-14 border-t lg:border-t-0 lg:border-l border-[rgb(242_238_232/14%)] flex flex-col items-start justify-between gap-7"
          >
            <div>
              <p className="eyebrow">Find the studio</p>
              <h2
                id="location-heading"
                className="display-heading mt-4 text-[clamp(48px,6.2vw,88px)] leading-[0.9]"
              >
                {STUDIO.neighborhood.split(' ')[0]}{' '}
                <br />
                <em>{STUDIO.neighborhood.split(' ').slice(1).join(' ')}.</em>
              </h2>
              <address className="not-italic mt-6 text-[clamp(17px,1.5vw,20px)] font-light leading-[1.6] text-[#cfcac2] max-w-md">
                {STUDIO.address}
              </address>
            </div>

            <a
              href={mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline"
            >
              <span>Find on Maps</span>
              <span aria-hidden="true">↗</span>
            </a>
          </section>
        </div>
      </div>
    </div>
  );
};

interface FaqSectionProps {
  onOpenConsultation: () => void;
}

export const FaqSection: React.FC<FaqSectionProps> = ({ onOpenConsultation }) => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section
      id="before-you-get-inked"
      aria-labelledby="inked-heading"
      className="bg-black py-[clamp(76px,10vw,136px)]"
    >
      <div className="studio-shell">
        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,0.78fr)_minmax(0,1fr)] gap-12 lg:gap-16 items-start">
          <div className="reveal-block lg:sticky lg:top-28">
            <h2
              id="inked-heading"
              className="display-heading text-[clamp(48px,7vw,104px)] leading-[0.88]"
            >
              Before You{' '}
              <br />
              Get <em>Inked.</em>
            </h2>
            <p className="mt-6 text-[16px] sm:text-[17px] font-light leading-relaxed text-[#cfcac2] max-w-xs">
              Everything you need to know before your next tattoo.
            </p>
          </div>

          <div className="reveal-block sm:pr-14 lg:pr-16">
            <div className="border-t border-[rgb(242_238_232/14%)]">
              {FAQ_ITEMS.map((item, index) => {
                const isOpen = openIndex === index;
                const panelId = `faq-panel-${item.number}`;
                return (
                  <div key={item.number} className="border-b border-[rgb(242_238_232/14%)]">
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => setOpenIndex(isOpen ? null : index)}
                      className="w-full py-6 sm:py-7 grid grid-cols-[48px_1fr_28px] sm:grid-cols-[64px_1fr_32px] items-center gap-3 text-left group cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c8102e]"
                    >
                      <span
                        aria-hidden="true"
                        className="font-mono text-[20px] sm:text-[24px] text-[#9c978f] group-hover:text-[#c8102e] transition-colors tabular-nums"
                      >
                        {item.number}
                      </span>
                      <span className="text-[19px] sm:text-[24px] font-bold tracking-[-0.02em] text-[#f2eee8] group-hover:text-[#f2eee8]">
                        {item.question}
                      </span>
                      <Plus
                        aria-hidden="true"
                        className={`w-5 h-5 text-[#cfcac2] justify-self-end transition-transform duration-300 ${
                          isOpen ? 'rotate-45 text-[#c8102e]' : ''
                        }`}
                      />
                    </button>

                    <div
                      id={panelId}
                      className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${
                        isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                      }`}
                    >
                      <div className="overflow-hidden">
                        <p className="pl-[60px] sm:pl-[76px] pr-8 pb-7 text-[15px] sm:text-[16px] font-light leading-[1.7] text-[#cfcac2]">
                          {item.answer}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="mt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
              <p className="text-[18px] sm:text-[20px] font-semibold text-[#f2eee8]">
                Still have questions? Let’s talk.
              </p>
              <button type="button" onClick={onOpenConsultation} className="btn-outline">
                Inquire on WhatsApp
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

interface FooterProps {
  onNavigateHome: (sectionId?: string) => void;
  onOpenConsultation: () => void;
  onOpenLegal: (doc: LegalDocKey) => void;
}

export const Footer: React.FC<FooterProps> = ({
  onNavigateHome,
  onOpenConsultation,
  onOpenLegal,
}) => {
  return (
    <footer className="bg-black border-t border-[rgb(242_238_232/14%)] pt-16 sm:pt-20 pb-10">
      <div className="studio-shell">
        <div className="sm:pr-14 lg:pr-16">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-10 pb-16 sm:pb-20">
          <div className="flex flex-col gap-3">
            <p className="eyebrow">{STUDIO.shortName}</p>
            <a
              href="#studio"
              onClick={(e) => {
                e.preventDefault();
                onNavigateHome('studio');
              }}
              className="text-[15px] text-[#f2eee8] hover:text-[#c8102e] transition-colors w-fit"
            >
              The studio
            </a>
            <a
              href="#work"
              onClick={(e) => {
                e.preventDefault();
                onNavigateHome('work');
              }}
              className="text-[15px] text-[#f2eee8] hover:text-[#c8102e] transition-colors w-fit"
            >
              Portfolio
            </a>
          </div>

          <div className="flex flex-col gap-3">
            <p className="eyebrow">From our clients</p>
            <a
              href="#reviews"
              onClick={(e) => {
                e.preventDefault();
                onNavigateHome('reviews');
              }}
              className="text-[15px] text-[#f2eee8] hover:text-[#c8102e] transition-colors w-fit"
            >
              Client stories
            </a>
          </div>

          <div className="flex flex-col gap-3">
            <p className="eyebrow">Plan your tattoo</p>
            <button
              type="button"
              onClick={onOpenConsultation}
              className="text-left text-[15px] text-[#f2eee8] hover:text-[#c8102e] transition-colors w-fit cursor-pointer"
            >
              Consultation
            </button>
          </div>

          <div className="flex flex-col gap-3">
            <p className="eyebrow">{STUDIO.city}</p>
            <a
              href="#location"
              onClick={(e) => {
                e.preventDefault();
                onNavigateHome('location');
              }}
              className="text-[15px] text-[#f2eee8] hover:text-[#c8102e] transition-colors w-fit"
            >
              Studio location
            </a>
          </div>
        </div>

        <div className="py-12 border-y border-[rgb(242_238_232/14%)] flex flex-col sm:flex-row sm:items-center justify-between gap-8">
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              onNavigateHome('top');
            }}
            aria-label={`${STUDIO.fullName} home`}
            className="flex items-center gap-5 sm:gap-7 group w-fit"
          >
            <BrandMark className="w-16 h-16 sm:w-20 sm:h-20 shrink-0 transition-transform duration-200 group-hover:scale-105" />
            <span className="flex flex-col">
              <strong className="text-[clamp(30px,5vw,60px)] font-extrabold tracking-[-0.045em] leading-[0.88] uppercase text-[#f2eee8]">
                {STUDIO.uppercaseName}
              </strong>
              <span className="mt-2.5 flex items-center gap-2.5 font-mono text-[11px] tracking-[0.18em] uppercase text-[#9c978f]">
                <span className="inline-block w-3.5 h-px bg-[#c8102e]" aria-hidden="true" />
                <span>{STUDIO.neighborhoodCity}</span>
              </span>
            </span>
          </a>

          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              onNavigateHome('top');
            }}
            className="editorial-link text-sm w-fit"
          >
            <span>Back to top</span>
            <span aria-hidden="true">↑</span>
          </a>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-[#9c978f]">
          <p>© 2026 {STUDIO.fullName}. All rights reserved.</p>
          <nav aria-label="Legal" className="flex items-center gap-6">
            <button
              type="button"
              onClick={() => onOpenLegal('privacy')}
              className="underline underline-offset-4 decoration-[rgb(242_238_232/28%)] text-[#cfcac2] hover:text-[#c8102e] transition-colors cursor-pointer"
            >
              Privacy Policy
            </button>
            <button
              type="button"
              onClick={() => onOpenLegal('terms')}
              className="underline underline-offset-4 decoration-[rgb(242_238_232/28%)] text-[#cfcac2] hover:text-[#c8102e] transition-colors cursor-pointer"
            >
              Terms &amp; Conditions
            </button>
          </nav>
        </div>
        </div>
      </div>
    </footer>
  );
};

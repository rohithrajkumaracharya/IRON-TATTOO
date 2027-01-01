import React, { useEffect } from 'react';
import { X } from 'lucide-react';
import { LEGAL_CONTENT } from '../data/studioData';

export type LegalDocKey = keyof typeof LEGAL_CONTENT;

interface LegalModalProps {
  docKey: LegalDocKey | null;
  onClose: () => void;
}

export const LegalModal: React.FC<LegalModalProps> = ({ docKey, onClose }) => {
  useEffect(() => {
    if (!docKey) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [docKey, onClose]);

  if (!docKey) return null;
  const doc = LEGAL_CONTENT[docKey];

  return (
    <div
      role="presentation"
      className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm fade-in grid place-items-center p-4 sm:p-6"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="legal-modal-title"
        className="w-full max-w-xl bg-[#0b0b0c] border border-[rgb(242_238_232/18%)] p-6 sm:p-8 max-h-[85vh] overflow-y-auto"
      >
        <div className="flex items-start justify-between gap-4 pb-5 border-b border-[rgb(242_238_232/14%)]">
          <div>
            <p className="eyebrow">{doc.updated}</p>
            <h2
              id="legal-modal-title"
              className="mt-2 text-2xl sm:text-3xl font-extrabold tracking-tight text-[#f2eee8]"
            >
              {doc.title}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={`Close ${doc.title}`}
            className="inline-flex items-center justify-center w-10 h-10 border border-[rgb(242_238_232/20%)] text-[#f2eee8] hover:border-[#c8102e] hover:text-[#c8102e] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="mt-6 space-y-4 text-[15px] leading-relaxed font-light text-[#d9d4cc]">
          {doc.paragraphs.map((para, idx) => (
            <p key={idx}>{para}</p>
          ))}
        </div>
      </div>
    </div>
  );
};

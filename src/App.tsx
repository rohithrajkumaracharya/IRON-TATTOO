import React, { useCallback, useEffect, useState } from 'react';
import { PORTFOLIO_ARTWORKS, STUDIO } from './data/studioData';
import {
  getNextLightboxIndex,
  type SavedEnquiry,
  type TattooArtwork,
} from './utils/booking';
import { StudioIntro, shouldSkipIntroOnLoad } from './components/StudioIntro';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { PortfolioSection } from './components/PortfolioSection';
import {
  ConsultationLocationSection,
  FaqSection,
  Footer,
  ReviewsSection,
  StudioSection,
} from './components/HomeSections';
import { GalleryPage } from './components/GalleryPage';
import { ConsultationDrawer } from './components/ConsultationDrawer';
import { LightboxModal } from './components/LightboxModal';
import { LegalModal, type LegalDocKey } from './components/LegalModal';
import { FloatingDock } from './components/FloatingDock';

function loadSavedEnquiries(): SavedEnquiry[] {
  try {
    const raw = window.localStorage.getItem(STUDIO.localStorageEnquiriesKey);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function App() {
  const [introActive, setIntroActive] = useState<boolean>(() => !shouldSkipIntroOnLoad());
  const [activeView, setActiveView] = useState<'home' | 'gallery'>('home');
  const [consultationOpen, setConsultationOpen] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return new URLSearchParams(window.location.search).get('consultation') === '1';
  });
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [legalDoc, setLegalDoc] = useState<LegalDocKey | null>(null);
  const [enquiries, setEnquiries] = useState<SavedEnquiry[]>(() => loadSavedEnquiries());

  // Scroll-reveal observer for home view sections
  useEffect(() => {
    if (activeView !== 'home') return;
    const nodes = Array.from(document.querySelectorAll<HTMLElement>('.reveal-block'));
    if (nodes.length === 0) return;

    if (
      typeof IntersectionObserver === 'undefined' ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      nodes.forEach((n) => n.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -40px 0px' }
    );

    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, [activeView]);

  const handleNavigateHome = useCallback(
    (sectionId?: string) => {
      if (activeView !== 'home') {
        setActiveView('home');
        window.setTimeout(() => {
          if (!sectionId || sectionId === 'top') {
            window.scrollTo({ top: 0, behavior: 'smooth' });
          } else {
            document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
          }
        }, 60);
        return;
      }

      if (!sectionId || sectionId === 'top') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else {
        document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
      }
    },
    [activeView]
  );

  const handleNavigateGallery = useCallback(() => {
    setActiveView('gallery');
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, []);

  const handleSelectArtwork = useCallback((artwork: TattooArtwork) => {
    const idx = PORTFOLIO_ARTWORKS.findIndex((item) => item.id === artwork.id);
    setLightboxIndex(idx >= 0 ? idx : 0);
  }, []);

  const handleStepLightbox = useCallback((delta: number) => {
    setLightboxIndex((prev) =>
      prev === null ? null : getNextLightboxIndex(prev, delta, PORTFOLIO_ARTWORKS.length)
    );
  }, []);

  const handleSaveEnquiry = useCallback((record: SavedEnquiry) => {
    setEnquiries((prev) => {
      const next = [record, ...prev];
      try {
        window.localStorage.setItem(STUDIO.localStorageEnquiriesKey, JSON.stringify(next));
      } catch {
        // Ignore storage errors
      }
      return next;
    });
  }, []);

  return (
    <div className="min-h-screen bg-black text-[#f2eee8]">
      {introActive && <StudioIntro onFinish={() => setIntroActive(false)} />}

      <Header
        activeView={activeView}
        onNavigateHome={handleNavigateHome}
        onNavigateGallery={handleNavigateGallery}
        onOpenConsultation={() => setConsultationOpen(true)}
      />

      <main id="main">
        {activeView === 'home' ? (
          <>
            <HeroSection
              introActive={introActive}
              onOpenConsultation={() => setConsultationOpen(true)}
            />
            <StudioSection />
            <PortfolioSection
              onSelectArtwork={handleSelectArtwork}
              onOpenGallery={handleNavigateGallery}
            />
            <ReviewsSection />
            <ConsultationLocationSection onOpenConsultation={() => setConsultationOpen(true)} />
            <FaqSection onOpenConsultation={() => setConsultationOpen(true)} />
          </>
        ) : (
          <GalleryPage
            onBackHome={() => handleNavigateHome('top')}
            onSelectArtwork={handleSelectArtwork}
            onOpenConsultation={() => setConsultationOpen(true)}
          />
        )}
      </main>

      <Footer
        onNavigateHome={handleNavigateHome}
        onOpenConsultation={() => setConsultationOpen(true)}
        onOpenLegal={setLegalDoc}
      />

      <FloatingDock
        onGoToReviews={() => handleNavigateHome('reviews')}
        onOpenConsultation={() => setConsultationOpen(true)}
      />

      <ConsultationDrawer
        open={consultationOpen}
        onClose={() => setConsultationOpen(false)}
        onSaved={handleSaveEnquiry}
        savedCount={enquiries.length}
      />

      <LightboxModal
        artworks={PORTFOLIO_ARTWORKS}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onStep={handleStepLightbox}
      />

      <LegalModal docKey={legalDoc} onClose={() => setLegalDoc(null)} />
    </div>
  );
}

export default App;

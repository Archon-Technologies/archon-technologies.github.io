import React, { useState, useEffect, useCallback, useRef } from 'react';
import HeroSection from './hero';
import Header from './Header';
import Staffers from './staffers';
import InfoGrid from './InfoGrid';
import FastTrack from './FastTrack';
import FourSteps from './FourSteps';

export default function Page() {
  const [fadeOut, setFadeOut] = useState(false);
  const [showHero, setShowHero] = useState(true);
  const [fadeInContent, setFadeInContent] = useState(false);
  const scrollTimeout = useRef<number | null>(null);
  const initialScrollRef = useRef(false);

  // Debounced scroll handler for better performance
  const handleScroll = useCallback(() => {
    if (scrollTimeout.current) {
      window.cancelAnimationFrame(scrollTimeout.current);
    }

    scrollTimeout.current = window.requestAnimationFrame(() => {
      // Only trigger fade out on first scroll attempt
      if (!initialScrollRef.current && !fadeOut) {
        initialScrollRef.current = true;
        setFadeOut(true);
      }
    });
  }, [fadeOut]);

  // Handle hero transition end
  const handleHeroTransitionEnd = useCallback((e: React.TransitionEvent) => {
    // Only handle opacity transitions
    if (e.propertyName === 'opacity' && fadeOut) {
      setShowHero(false);
      setFadeInContent(true);
    }
  }, [fadeOut]);

  // Set up scroll listener with cleanup
  useEffect(() => {
    window.addEventListener('scroll', handleScroll, { passive: true });
    
    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (scrollTimeout.current) {
        window.cancelAnimationFrame(scrollTimeout.current);
      }
    };
  }, [handleScroll]);

  return (
    <main className="relative min-h-screen">
      {/* Hero Section with fade-out transition */}
      {showHero && (
        <div
          className={`fixed inset-0 z-50 transition-all duration-500 ease-in-out ${
            fadeOut ? 'opacity-0 pointer-events-none' : 'opacity-100'
          }`}
          onTransitionEnd={handleHeroTransitionEnd}
          aria-hidden={fadeOut}
        >
          <HeroSection />
        </div>
      )}

      {/* Main content with fade-in transition */}
      <div
        className={`relative transition-opacity duration-500 ease-in-out ${
          fadeInContent ? 'opacity-100' : 'opacity-0 pointer-events-none'
        }`}
        aria-hidden={!fadeInContent}
      >
        <Header />
        <Staffers />
        <InfoGrid />
        <FastTrack />
        <FourSteps />
      </div>
    </main>
  );
} 
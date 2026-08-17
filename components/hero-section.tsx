'use client';

import { useEffect, useRef, useState } from 'react';

export default function HeroSection() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const wheelDeltaRef = useRef(0);
  const videoReadyFallbackRef = useRef<number | null>(null);

  const [hideText, setHideText] = useState(false);
  const [isScrollHijacked, setIsScrollHijacked] = useState(false);
  const [shouldUseVideo, setShouldUseVideo] = useState(false);
  const [isVideoReady, setIsVideoReady] = useState(false);

  const scrollToServices = () => {
    const section = document.getElementById('layanan-kami');
    if (!section) return;

    section.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const markVideoReady = () => {
    setIsVideoReady(true);
    if (videoReadyFallbackRef.current) {
      window.clearTimeout(videoReadyFallbackRef.current);
      videoReadyFallbackRef.current = null;
    }
  };

  useEffect(() => {
    const mediaQuery = window.matchMedia('(min-width: 1024px)');
    const updateVideoMode = () => {
      setShouldUseVideo(mediaQuery.matches);
      setIsScrollHijacked(mediaQuery.matches);

      if (!mediaQuery.matches) {
        setHideText(false);
        videoRef.current?.pause();
      }
    };

    updateVideoMode();
    mediaQuery.addEventListener('change', updateVideoMode);

    return () => mediaQuery.removeEventListener('change', updateVideoMode);
  }, []);

  useEffect(() => {
    if (!shouldUseVideo) {
      setIsVideoReady(true);
      if (videoReadyFallbackRef.current) {
        window.clearTimeout(videoReadyFallbackRef.current);
        videoReadyFallbackRef.current = null;
      }
      return;
    }

    setIsVideoReady(false);
    if (videoReadyFallbackRef.current) {
      window.clearTimeout(videoReadyFallbackRef.current);
    }

    videoReadyFallbackRef.current = window.setTimeout(() => {
      setIsVideoReady(true);
      videoReadyFallbackRef.current = null;
    }, 10000);

    return () => {
      if (videoReadyFallbackRef.current) {
        window.clearTimeout(videoReadyFallbackRef.current);
        videoReadyFallbackRef.current = null;
      }
    };
  }, [shouldUseVideo]);

  useEffect(() => {
    if (!shouldUseVideo) return;

    const handleWheel = (e: WheelEvent) => {
      if (isScrollHijacked && !hideText) {
        e.preventDefault();
        wheelDeltaRef.current = Math.max(0, wheelDeltaRef.current + e.deltaY);

        if (wheelDeltaRef.current > 30) {
          setHideText(true);
          setIsScrollHijacked(false);
          videoRef.current?.play().catch(() => {});
          wheelDeltaRef.current = 0;
        }
      }
    };

    window.addEventListener('wheel', handleWheel, { passive: false });
    return () => window.removeEventListener('wheel', handleWheel);
  }, [shouldUseVideo, isScrollHijacked, hideText]);

  useEffect(() => {
    if (!shouldUseVideo) {
      document.body.style.overflow = 'auto';
      return;
    }

    document.body.style.overflow = isScrollHijacked && !hideText ? 'hidden' : 'auto';
    return () => {
      document.body.style.overflow = 'auto';
    };
  }, [shouldUseVideo, isScrollHijacked, hideText]);

  useEffect(() => {
    if (!shouldUseVideo) return;

    const handleScroll = () => {
      if (window.scrollY === 0 && hideText && !isScrollHijacked) {
        setHideText(false);
        setIsScrollHijacked(true);
        wheelDeltaRef.current = 0;
        videoRef.current?.pause();
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [shouldUseVideo, hideText, isScrollHijacked]);

  useEffect(() => {
    if (!shouldUseVideo) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) {
          videoRef.current?.pause();
        } else if (videoRef.current && hideText) {
          videoRef.current.play().catch(() => {});
        }
      },
      { threshold: 0.3 }
    );

    const section = sectionRef.current;
    if (section) observer.observe(section);

    return () => {
      if (section) observer.unobserve(section);
    };
  }, [shouldUseVideo, hideText]);

  return (
    <section
      ref={sectionRef}
      className="relative h-svh min-h-[560px] w-full overflow-hidden md:h-svh md:min-h-[640px] lg:h-[118vh]"
    >
      {!isVideoReady && shouldUseVideo && (
        <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-white px-6">
          <div className="w-full max-w-sm text-center text-slate-900">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-slate-200 bg-slate-50">
              <div className="h-7 w-7 animate-spin rounded-full border-2 border-slate-200 border-t-slate-900" />
            </div>

            <p className="mt-5 text-sm text-slate-600">
              Please wait while loading the content
            </p>
          </div>
        </div>
      )}

      <div
        aria-hidden="true"
        className="absolute inset-0 bg-slate-900 lg:hidden"
      />

      {shouldUseVideo && (
        <video
          preload="metadata"
          ref={videoRef}
          className="absolute inset-0 hidden h-full w-full object-cover lg:block"
          loop
          muted
          playsInline
          onLoadedData={markVideoReady}
          onCanPlay={markVideoReady}
          onError={markVideoReady}
        >
          <source src="/video/dolpan_vid.mp4" type="video/mp4" />
        </video>
      )}

      <div
        className={`absolute inset-0 transition-all duration-700 ${
          shouldUseVideo && hideText ? 'bg-black/20' : 'bg-black/45'
        }`}
      />

      <div
        className={`relative flex h-full flex-col items-center justify-center px-5 pt-16 text-center transition-all duration-500 md:px-8 md:pt-0 ${
          shouldUseVideo && hideText
            ? 'opacity-0 scale-95 pointer-events-none'
            : 'opacity-100 scale-100'
        }`}
      >
        <h1 className="page-hero-title mb-5 max-w-5xl text-white md:mb-6">
          PT DOLPAN METAL PACKING INDONESIA
        </h1>

        <p className="page-hero-copy mb-8 max-w-xl text-balance md:mb-10 lg:mb-12">
          Penyedia solusi untuk kemasan berbahan logam
        </p>

        <button
          onClick={scrollToServices}
          className="rounded-full bg-yellow-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-yellow-700 md:px-8 md:py-4"
        >
          Mulai dari sini
        </button>
      </div>
    </section>
  );
}

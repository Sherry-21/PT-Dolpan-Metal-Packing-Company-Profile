'use client';

import { useEffect, useRef, useState } from 'react';

export default function HeroSection() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const wheelDeltaRef = useRef(0);

  const [hideText, setHideText] = useState(false);
  const [isScrollHijacked, setIsScrollHijacked] = useState(false);
  const [shouldUseVideo, setShouldUseVideo] = useState(false);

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
      <div
        aria-hidden="true"
        className="absolute inset-0 overflow-hidden bg-[radial-gradient(circle_at_18%_20%,rgba(234,179,8,0.34),transparent_28%),linear-gradient(135deg,#111827_0%,#020617_52%,#1f2937_100%)] lg:hidden"
      >
        <div className="absolute inset-x-[-18%] bottom-[-18%] h-3/5 rotate-[-8deg] bg-[linear-gradient(90deg,rgba(234,179,8,0.94),rgba(202,138,4,0.62),rgba(255,255,255,0.08))] opacity-90" />
        <div className="absolute bottom-[9%] left-[8%] h-32 w-[76%] rounded-t-3xl border border-white/15 bg-white/10 shadow-2xl backdrop-blur-sm sm:h-40 md:h-48" />
        <div className="absolute bottom-[18%] left-[14%] grid w-[64%] grid-cols-5 gap-2 sm:gap-3">
          {Array.from({ length: 10 }).map((_, index) => (
            <span
              key={index}
              className="h-8 rounded-sm bg-slate-950/70 ring-1 ring-white/10 sm:h-10 md:h-12"
            />
          ))}
        </div>
        <div className="absolute right-[10%] top-[18%] h-24 w-24 rounded-full border border-yellow-300/30 bg-yellow-400/10 blur-[1px] md:h-32 md:w-32" />
        <div className="absolute left-[9%] top-[28%] h-px w-[82%] bg-white/20" />
        <div className="absolute left-[9%] top-[34%] h-px w-[64%] bg-yellow-300/30" />
      </div>

      {shouldUseVideo && (
        <video
          preload="metadata"
          ref={videoRef}
          className="absolute inset-0 hidden h-full w-full object-cover lg:block"
          loop
          muted
          playsInline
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
        <h1 className="mb-5 max-w-5xl text-3xl font-bold leading-tight text-white text-balance sm:text-4xl md:mb-6 md:text-5xl lg:text-6xl">
          PT DOLPAN METAL PACKING INDONESIA
        </h1>

        <p className="mb-8 max-w-xl text-base leading-relaxed text-gray-100 text-balance sm:text-lg md:mb-10 md:text-xl lg:mb-12 lg:text-2xl">
          Penyedia solusi untuk kemasan berbahan logam
        </p>

        <button className="rounded-full bg-yellow-600 px-6 py-3 text-base font-semibold text-white transition hover:bg-yellow-700 md:px-8 md:py-4 md:text-lg">
          Mulai dari sini
        </button>
      </div>
    </section>
  );
}

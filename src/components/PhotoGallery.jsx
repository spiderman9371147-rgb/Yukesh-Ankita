import { useCallback, useEffect, useRef, useState } from 'react';
import { THEME_IMAGES, WEDDING_DATA } from '../data/weddingData';
import './PhotoGallery.css';

const DEFAULT_ASPECT = 2 / 3;

export default function PhotoGallery({ onOpenLightbox }) {
  const images = WEDDING_DATA.galleryImages;
  const count = images.length;

  const [activeIndex, setActiveIndex] = useState(0);
  const [isInView, setIsInView] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [ratios, setRatios] = useState({});

  const wrapperRef = useRef(null);
  const touchStartRef = useRef(null);
  const pauseTimerRef = useRef(null);

  const handleImageLoad = useCallback((idx, imgEl) => {
    if (!imgEl.naturalWidth || !imgEl.naturalHeight) return;
    const ratio = imgEl.naturalWidth / imgEl.naturalHeight;
    setRatios((prev) => (prev[idx] ? prev : { ...prev, [idx]: ratio }));
  }, []);

  const goNext = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % count);
  }, [count]);

  const goPrev = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + count) % count);
  }, [count]);

  const pauseTemporarily = useCallback(() => {
    setIsPaused(true);
    if (pauseTimerRef.current) clearTimeout(pauseTimerRef.current);
    pauseTimerRef.current = setTimeout(() => setIsPaused(false), 6000);
  }, []);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mq.matches);
    const onChange = (e) => setReducedMotion(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    const el = wrapperRef.current;
    if (!el) return undefined;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]) setIsInView(entries[0].isIntersecting);
      },
      { threshold: 0, rootMargin: '300px 0px' }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (count <= 1 || reducedMotion || !isInView || isPaused) return undefined;
    const interval = setInterval(goNext, 1400);
    return () => clearInterval(interval);
  }, [count, reducedMotion, isInView, isPaused, goNext]);

  useEffect(() => {
    return () => {
      if (pauseTimerRef.current) clearTimeout(pauseTimerRef.current);
    };
  }, []);

  const handleTouchStart = useCallback((e) => {
    touchStartRef.current = {
      x: e.touches[0].clientX,
      y: e.touches[0].clientY,
    };
  }, []);

  const handleTouchEnd = useCallback(
    (e) => {
      if (!touchStartRef.current) return;
      const dx = e.changedTouches[0].clientX - touchStartRef.current.x;
      const dy = Math.abs(e.changedTouches[0].clientY - touchStartRef.current.y);
      touchStartRef.current = null;
      if (Math.abs(dx) > 50 && Math.abs(dx) > dy) {
        if (dx < 0) goNext();
        else goPrev();
        pauseTemporarily();
      }
    },
    [goNext, goPrev, pauseTemporarily]
  );

  const getRelativeOffset = useCallback(
    (idx) => {
      const diff = idx - activeIndex;
      if (diff > count / 2) return diff - count;
      if (diff < -count / 2) return diff + count;
      return diff;
    },
    [activeIndex, count]
  );

  return (
    <section className="gallery-section">
      <div className="gallery-inner">
        <h2 className="jasmine-section-heading">
          <span dir="auto">Photo Gallery</span>
        </h2>

        <div
          ref={wrapperRef}
          className="gallery-carousel-wrapper"
          onMouseEnter={() => {
            if (pauseTimerRef.current) clearTimeout(pauseTimerRef.current);
            setIsPaused(true);
          }}
          onMouseLeave={() => setIsPaused(false)}
        >
          <div
            className="gallery-stage"
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
          >
            {count > 1 && (
              <button
                type="button"
                aria-label="Previous photo"
                className="gallery-nav-btn gallery-nav-btn--prev"
                onClick={() => {
                  pauseTemporarily();
                  goPrev();
                }}
              >
                <svg
                  className="gallery-nav-icon"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={2.5}
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M15.75 19.5L8.25 12l7.5-7.5"
                  />
                </svg>
              </button>
            )}

            {count > 1 && (
              <button
                type="button"
                aria-label="Next photo"
                className="gallery-nav-btn gallery-nav-btn--next"
                onClick={() => {
                  pauseTemporarily();
                  goNext();
                }}
              >
                <svg
                  className="gallery-nav-icon"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={2.5}
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M8.25 4.5l7.5 7.5-7.5 7.5"
                  />
                </svg>
              </button>
            )}

            <div className="gallery-track">
              {images.map((img, idx) => {
                const offset = getRelativeOffset(idx);
                const absOffset = Math.abs(offset);
                const isActive = offset === 0;
                const scale = Math.max(0.7, 1 - 0.15 * absOffset);
                const opacity = Math.max(0.3, 1 - 0.25 * absOffset);
                const aspect = Math.min(1.2, Math.max(0.5, ratios[idx] ?? DEFAULT_ASPECT));

                return (
                  <div
                    key={img.src}
                    className={`gallery-slide ${isActive ? 'gallery-slide--active' : ''}`}
                    style={{
                      aspectRatio: aspect,
                      transform: `translateX(${60 * offset}%) translateZ(${-(150 * absOffset)}px) rotateY(${45 * offset}deg) scale(${scale})`,
                      opacity,
                      zIndex: 100 - absOffset,
                    }}
                    onClick={() => {
                      if (isActive) {
                        onOpenLightbox?.(idx);
                      } else {
                        setActiveIndex(idx);
                        pauseTemporarily();
                      }
                    }}
                  >
                    <img
                      src={img.src}
                      alt={img.alt}
                      className="gallery-slide-img"
                      onLoad={(e) => handleImageLoad(idx, e.currentTarget)}
                    />
                  </div>
                );
              })}
            </div>
          </div>

          {count > 1 && (
            <div className="gallery-dots">
              {images.map((img, idx) => (
                <button
                  key={img.src}
                  type="button"
                  aria-label={`Go to photo ${idx + 1}`}
                  className={`gallery-dot ${
                    idx === activeIndex ? 'gallery-dot--active' : 'gallery-dot--inactive'
                  }`}
                  onClick={() => {
                    setActiveIndex(idx);
                    pauseTemporarily();
                  }}
                />
              ))}
            </div>
          )}
        </div>
      </div>

      <span aria-hidden="true" className="jasmine-goldline2 gallery-goldline-divider">
        <img src={THEME_IMAGES.goldline2} alt="" aria-hidden="true" loading="lazy" />
      </span>
    </section>
  );
}

import { useEffect, useRef, useState } from 'react';

/**
 * Computes a responsive font size (baseSizeMobile below 768px, baseSizeTablet at >= 768px)
 * and scales down proportionally if the text exceeds its container width.
 */
export function useAutoFitFontSize(
  firstName,
  secondName,
  { baseSizeMobile = 40, baseSizeTablet = 46, minSize = 22 }
) {
  const firstRef = useRef(null);
  const secondRef = useRef(null);
  const [fontSize, setFontSize] = useState(baseSizeMobile);

  useEffect(() => {
    const computeSize = () => {
      const isTablet = window.innerWidth >= 768;
      const base = isTablet ? baseSizeTablet : baseSizeMobile;
      let next = base;

      [firstRef.current, secondRef.current].forEach((container) => {
        if (!container) return;
        const span = container.firstElementChild;
        if (!span) return;
        const available = container.clientWidth;
        if (available <= 0) return;
        // Temporarily measure at base size
        const prevSize = span.style.fontSize;
        span.style.fontSize = `${base}px`;
        const needed = span.scrollWidth;
        span.style.fontSize = prevSize;
        if (needed > available) {
          const fitted = Math.max(minSize, Math.floor((base * available) / needed));
          next = Math.min(next, fitted);
        }
      });

      setFontSize(next);
    };

    computeSize();

    const ro = new ResizeObserver(computeSize);
    if (firstRef.current) ro.observe(firstRef.current);
    if (secondRef.current) ro.observe(secondRef.current);
    window.addEventListener('resize', computeSize);

    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(computeSize);
    }

    return () => {
      ro.disconnect();
      window.removeEventListener('resize', computeSize);
    };
  }, [firstName, secondName, baseSizeMobile, baseSizeTablet, minSize]);

  return { firstRef, secondRef, fontSize };
}

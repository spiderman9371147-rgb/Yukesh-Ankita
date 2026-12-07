import { useEffect } from 'react';
import { WEDDING_DATA } from '../data/weddingData';
import './LightboxModal.css';

export default function LightboxModal({ index, onClose, onSelect }) {
  const images = WEDDING_DATA.galleryImages;
  const count = images.length;
  const isOpen = index !== null && index >= 0 && index < count;

  useEffect(() => {
    if (!isOpen) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
      else if (e.key === 'ArrowLeft') onSelect((index - 1 + count) % count);
      else if (e.key === 'ArrowRight') onSelect((index + 1) % count);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, index, count, onClose, onSelect]);

  if (!isOpen) return null;

  const current = images[index];

  return (
    <div
      className="lightbox-overlay"
      role="dialog"
      aria-modal="true"
      aria-label="Photo lightbox"
      onClick={onClose}
    >
      <div className="lightbox-shell">
        <button
          type="button"
          className="lightbox-close-btn"
          aria-label="Close lightbox"
          onClick={(e) => {
            e.stopPropagation();
            onClose();
          }}
        >
          ✕
        </button>

        <div className="lightbox-counter">
          {index + 1} / {count}
        </div>

        <div className="lightbox-stage">
          <button
            type="button"
            className="lightbox-arrow lightbox-arrow--prev"
            aria-label="Previous image"
            onClick={(e) => {
              e.stopPropagation();
              onSelect((index - 1 + count) % count);
            }}
          >
            ‹
          </button>

          <img
            src={current.src}
            alt={current.lightboxAlt}
            className="lightbox-main-img"
            draggable={false}
            onClick={(e) => e.stopPropagation()}
          />

          <button
            type="button"
            className="lightbox-arrow lightbox-arrow--next"
            aria-label="Next image"
            onClick={(e) => {
              e.stopPropagation();
              onSelect((index + 1) % count);
            }}
          >
            ›
          </button>
        </div>

        <div className="lightbox-thumbs" onClick={(e) => e.stopPropagation()}>
          {images.map((img, idx) => (
            <button
              key={img.src}
              type="button"
              aria-label={`View image ${idx + 1}`}
              aria-current={idx === index ? 'true' : undefined}
              className={`lightbox-thumb-btn ${
                idx === index ? 'lightbox-thumb-btn--active' : 'lightbox-thumb-btn--inactive'
              }`}
              onClick={() => onSelect(idx)}
            >
              <img
                src={img.src}
                alt={`Thumbnail ${idx + 1}`}
                className="lightbox-thumb-img"
                draggable={false}
              />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

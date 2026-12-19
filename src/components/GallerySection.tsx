import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import { GALLERY_PHOTOS } from '../data/weddingData';
import { DecoCorners, SectionHeader } from './ArtDecoOrnaments';

export function GallerySection() {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  useEffect(() => {
    if (selectedIndex === null) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedIndex(null);
      if (e.key === 'ArrowRight') setSelectedIndex((prev) => (prev === null ? 0 : (prev + 1) % GALLERY_PHOTOS.length));
      if (e.key === 'ArrowLeft')
        setSelectedIndex((prev) => (prev === null ? 0 : (prev - 1 + GALLERY_PHOTOS.length) % GALLERY_PHOTOS.length));
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [selectedIndex]);

  const activePhoto = selectedIndex !== null ? GALLERY_PHOTOS[selectedIndex] : null;

  return (
    <section id="gallery" className="section-shell perspective-stage">
      <SectionHeader
        eyebrow="Portraits & Vignettes"
        title="The Gilded Gallery"
        subtitle="Captured moments in black marble, velvet shadow, and champagne candlelight."
      />

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))',
          gap: '1.75rem',
        }}
      >
        {GALLERY_PHOTOS.map((photo, index) => (
          <figure
            key={photo.id}
            className="marble-panel deco-frame light-sweep-card perspective-item"
            data-gsap-perspective
            style={{
              margin: 0,
              padding: '0.85rem',
              cursor: 'pointer',
              display: 'flex',
              flexDirection: 'column',
            }}
            onClick={() => setSelectedIndex(index)}
          >
            <DecoCorners />
            <div
              className="cinematic-reveal-frame"
              data-gsap-image-reveal
              style={{
                height: '330px',
                position: 'relative',
              }}
            >
              <img
                src={photo.src}
                alt={photo.alt}
                loading="lazy"
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              />
              <div
                style={{
                  position: 'absolute',
                  top: '0.85rem',
                  right: '0.85rem',
                  background: 'rgba(10,10,12,0.75)',
                  border: '1px solid rgba(214,180,107,0.45)',
                  padding: '0.4rem',
                  color: 'var(--champagne)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <Expand size={15} />
              </div>
            </div>
            <figcaption style={{ padding: '1.15rem 0.5rem 0.4rem', textAlign: 'center' }}>
              <span
                style={{
                  fontFamily: 'var(--font-sans)',
                  fontSize: '0.58rem',
                  letterSpacing: '0.28em',
                  textTransform: 'uppercase',
                  color: 'var(--bronze)',
                }}
              >
                {photo.chapter}
              </span>
              <h3
                style={{
                  fontFamily: 'var(--font-serif-title)',
                  fontSize: '1.15rem',
                  fontWeight: 500,
                  color: 'var(--champagne)',
                  margin: '0.35rem 0 0.25rem',
                }}
              >
                {photo.title}
              </h3>
              <p
                style={{
                  fontFamily: 'var(--font-editorial)',
                  fontStyle: 'italic',
                  fontSize: '1rem',
                  color: 'var(--ivory-muted)',
                  margin: 0,
                }}
              >
                {photo.caption}
              </p>
            </figcaption>
          </figure>
        ))}
      </div>

      {/* Interactive Art Deco Lightbox Modal */}
      {activePhoto && selectedIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.title}
          onClick={() => setSelectedIndex(null)}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 80,
            background: 'rgba(5, 5, 7, 0.93)',
            backdropFilter: 'blur(10px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '1.5rem',
          }}
        >
          <div
            className="marble-panel deco-frame"
            onClick={(e) => e.stopPropagation()}
            style={{
              maxWidth: '940px',
              width: '100%',
              padding: '1.5rem',
              position: 'relative',
            }}
          >
            <DecoCorners />

            <button
              type="button"
              aria-label="Close gallery view"
              onClick={() => setSelectedIndex(null)}
              style={{
                position: 'absolute',
                top: '1rem',
                right: '1rem',
                zIndex: 5,
                background: 'rgba(16,16,18,0.85)',
                border: '1px solid var(--champagne)',
                color: 'var(--champagne)',
                width: '38px',
                height: '38px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
              }}
            >
              <X size={18} />
            </button>

            <div style={{ position: 'relative', maxHeight: '70vh', overflow: 'hidden' }}>
              <img
                src={activePhoto.src}
                alt={activePhoto.alt}
                style={{
                  width: '100%',
                  maxHeight: '66vh',
                  objectFit: 'contain',
                  display: 'block',
                  margin: '0 auto',
                }}
              />
            </div>

            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '1rem',
                marginTop: '1.25rem',
              }}
            >
              <button
                type="button"
                aria-label="Previous portrait"
                onClick={() => setSelectedIndex((selectedIndex - 1 + GALLERY_PHOTOS.length) % GALLERY_PHOTOS.length)}
                className="btn-deco-outline"
                style={{ padding: '0.6rem 0.9rem' }}
              >
                <ChevronLeft size={16} />
              </button>

              <div style={{ textAlign: 'center' }}>
                <h4
                  className="gold-foil-text"
                  style={{ fontFamily: 'var(--font-display)', fontSize: '1.3rem', margin: '0 0 0.25rem' }}
                >
                  {activePhoto.title}
                </h4>
                <p style={{ fontFamily: 'var(--font-editorial)', fontStyle: 'italic', margin: 0, color: 'var(--ivory-muted)' }}>
                  {activePhoto.caption} ({selectedIndex + 1} / {GALLERY_PHOTOS.length})
                </p>
              </div>

              <button
                type="button"
                aria-label="Next portrait"
                onClick={() => setSelectedIndex((selectedIndex + 1) % GALLERY_PHOTOS.length)}
                className="btn-deco-outline"
                style={{ padding: '0.6rem 0.9rem' }}
              >
                <ChevronRight size={16} />
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

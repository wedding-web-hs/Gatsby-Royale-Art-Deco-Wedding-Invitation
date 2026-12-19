import { STORY_CHAPTERS } from '../data/weddingData';
import { DecoCorners, SectionHeader } from './ArtDecoOrnaments';

export function StorySection() {
  return (
    <section id="story" className="section-shell perspective-stage">
      <SectionHeader
        eyebrow="Chapters in Gold"
        title="Our Love Story"
        subtitle="Four illuminated passages from a rainy autumn conservatory to the grand Astor ballroom."
      />

      <div style={{ display: 'flex', flexDirection: 'column', gap: '3.25rem' }}>
        {STORY_CHAPTERS.map((chapter, index) => {
          const isReversed = index % 2 === 1;
          return (
            <article
              key={chapter.id}
              className="marble-panel deco-frame perspective-item"
              data-gsap-perspective
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))',
                gap: '0',
                overflow: 'hidden',
              }}
            >
              <DecoCorners />

              {/* Cinematic Image Reveal Column */}
              <div
                className="cinematic-reveal-frame light-sweep-card"
                data-gsap-image-reveal
                style={{
                  order: isReversed ? 2 : 1,
                  minHeight: '340px',
                  maxHeight: '460px',
                  borderRight: !isReversed ? '1px solid rgba(214,180,107,0.28)' : 'none',
                  borderLeft: isReversed ? '1px solid rgba(214,180,107,0.28)' : 'none',
                }}
              >
                <img
                  src={chapter.image}
                  alt={chapter.imageAlt}
                  loading="lazy"
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
                <div
                  aria-hidden="true"
                  style={{
                    position: 'absolute',
                    inset: 0,
                    background:
                      'linear-gradient(180deg, rgba(16,16,18,0.12) 0%, rgba(16,16,18,0.05) 60%, rgba(16,16,18,0.72) 100%)',
                    pointerEvents: 'none',
                  }}
                />
                <div
                  style={{
                    position: 'absolute',
                    bottom: '1.15rem',
                    left: '1.35rem',
                    right: '1.35rem',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    zIndex: 2,
                  }}
                >
                  <span
                    style={{
                      fontFamily: 'var(--font-sans)',
                      fontSize: '0.62rem',
                      letterSpacing: '0.28em',
                      textTransform: 'uppercase',
                      color: 'var(--champagne)',
                      background: 'rgba(10,10,12,0.78)',
                      padding: '0.35rem 0.75rem',
                      border: '1px solid rgba(214,180,107,0.38)',
                    }}
                  >
                    Chapter {chapter.roman}
                  </span>
                  <span
                    style={{
                      fontFamily: 'var(--font-serif-title)',
                      fontSize: '0.82rem',
                      letterSpacing: '0.16em',
                      color: 'var(--ivory)',
                    }}
                  >
                    {chapter.year}
                  </span>
                </div>
              </div>

              {/* Editorial Narrative Column */}
              <div
                style={{
                  order: isReversed ? 1 : 2,
                  padding: 'clamp(2rem, 4vw, 3.25rem)',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'center',
                }}
              >
                <p
                  style={{
                    fontFamily: 'var(--font-sans)',
                    fontSize: '0.66rem',
                    letterSpacing: '0.28em',
                    textTransform: 'uppercase',
                    color: 'var(--bronze)',
                    margin: '0 0 0.55rem',
                  }}
                >
                  {chapter.location}
                </p>

                <h3
                  className="gold-foil-text"
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: 'clamp(1.5rem, 2.8vw, 2.15rem)',
                    fontWeight: 400,
                    margin: '0 0 0.35rem',
                  }}
                >
                  {chapter.title}
                </h3>

                <p
                  style={{
                    fontFamily: 'var(--font-editorial)',
                    fontStyle: 'italic',
                    fontSize: '1.15rem',
                    color: 'var(--champagne)',
                    margin: '0 0 1.2rem',
                  }}
                >
                  {chapter.subtitle}
                </p>

                <p
                  style={{
                    fontFamily: 'var(--font-editorial)',
                    fontSize: '1.14rem',
                    lineHeight: 1.78,
                    color: 'var(--ivory-muted)',
                    margin: '0 0 1.45rem',
                  }}
                >
                  {chapter.narrative}
                </p>

                <blockquote
                  style={{
                    margin: 0,
                    paddingLeft: '1.15rem',
                    borderLeft: '2px solid var(--champagne)',
                    fontFamily: 'var(--font-editorial)',
                    fontStyle: 'italic',
                    fontSize: '1.1rem',
                    color: 'var(--ivory)',
                  }}
                >
                  {chapter.quote}
                </blockquote>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}

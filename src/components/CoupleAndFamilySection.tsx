import { COUPLE, FAMILY_MESSAGE } from '../data/weddingData';
import { ArtDecoDivider, DecoCorners, SectionHeader } from './ArtDecoOrnaments';

export function CoupleAndFamilySection() {
  return (
    <section id="couple" className="section-shell perspective-stage">
      <SectionHeader
        eyebrow="The Honored Pair & Their Houses"
        title="Genevieve & Julian"
        subtitle="Two devoted souls united beneath the champagne chandeliers of New York."
      />

      {/* Couple Portraits & Introductions */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: '2rem',
          alignItems: 'stretch',
          marginBottom: '3.5rem',
        }}
      >
        {/* Bride Card */}
        <article
          className="marble-panel deco-frame light-sweep-card perspective-item"
          data-gsap-perspective
          style={{ padding: '2.4rem 2rem', textAlign: 'center' }}
        >
          <DecoCorners />
          <p className="section-eyebrow" style={{ fontSize: '0.64rem', margin: '0 0 0.6rem' }}>
            The Bride
          </p>
          <h3
            className="gold-foil-text"
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(1.55rem, 2.8vw, 2.1rem)',
              fontWeight: 400,
              margin: '0 0 0.5rem',
            }}
          >
            {COUPLE.bride.full}
          </h3>
          <p
            style={{
              fontFamily: 'var(--font-sans)',
              fontSize: '0.68rem',
              letterSpacing: '0.16em',
              textTransform: 'uppercase',
              color: 'var(--bronze)',
              margin: '0 0 1.25rem',
            }}
          >
            Daughter of {COUPLE.bride.parents}
          </p>
          <div
            style={{
              width: '72px',
              height: '1px',
              background: 'var(--champagne)',
              margin: '0 auto 1.25rem',
              opacity: 0.6,
            }}
          />
          <p
            style={{
              fontFamily: 'var(--font-editorial)',
              fontSize: '1.14rem',
              lineHeight: 1.72,
              color: 'var(--ivory-muted)',
              margin: 0,
            }}
          >
            {COUPLE.bride.bio}
          </p>
        </article>

        {/* Groom Card */}
        <article
          className="marble-panel deco-frame light-sweep-card perspective-item"
          data-gsap-perspective
          style={{ padding: '2.4rem 2rem', textAlign: 'center' }}
        >
          <DecoCorners />
          <p className="section-eyebrow" style={{ fontSize: '0.64rem', margin: '0 0 0.6rem' }}>
            The Groom
          </p>
          <h3
            className="gold-foil-text"
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(1.55rem, 2.8vw, 2.1rem)',
              fontWeight: 400,
              margin: '0 0 0.5rem',
            }}
          >
            {COUPLE.groom.full}
          </h3>
          <p
            style={{
              fontFamily: 'var(--font-sans)',
              fontSize: '0.68rem',
              letterSpacing: '0.16em',
              textTransform: 'uppercase',
              color: 'var(--bronze)',
              margin: '0 0 1.25rem',
            }}
          >
            Son of {COUPLE.groom.parents}
          </p>
          <div
            style={{
              width: '72px',
              height: '1px',
              background: 'var(--champagne)',
              margin: '0 auto 1.25rem',
              opacity: 0.6,
            }}
          />
          <p
            style={{
              fontFamily: 'var(--font-editorial)',
              fontSize: '1.14rem',
              lineHeight: 1.72,
              color: 'var(--ivory-muted)',
              margin: 0,
            }}
          >
            {COUPLE.groom.bio}
          </p>
        </article>
      </div>

      {/* Formal Family Blessing & Invitation Note */}
      <div
        id="family"
        className="marble-panel deco-frame perspective-item"
        data-gsap-perspective
        style={{
          maxWidth: '940px',
          margin: '0 auto',
          padding: 'clamp(2.25rem, 5vw, 4rem) clamp(1.5rem, 5vw, 4.25rem)',
          textAlign: 'center',
          background:
            'radial-gradient(circle at 50% 0%, rgba(18, 58, 50, 0.36), transparent 60%), linear-gradient(155deg, rgba(20, 20, 24, 0.96), rgba(10, 10, 12, 0.98))',
        }}
      >
        <DecoCorners />
        <p className="section-eyebrow" style={{ marginBottom: '0.65rem' }}>
          A Note From Our Families
        </p>
        <h3
          style={{
            fontFamily: 'var(--font-serif-title)',
            fontSize: 'clamp(1.35rem, 2.5vw, 1.85rem)',
            fontWeight: 500,
            letterSpacing: '0.08em',
            color: 'var(--ivory)',
            margin: '0 0 1.25rem',
          }}
        >
          {FAMILY_MESSAGE.salutation}
        </h3>

        <div style={{ maxWidth: '720px', margin: '0 auto' }}>
          {FAMILY_MESSAGE.paragraphs.map((para, idx) => (
            <p
              key={idx}
              style={{
                fontFamily: 'var(--font-editorial)',
                fontSize: 'clamp(1.1rem, 1.7vw, 1.26rem)',
                lineHeight: 1.82,
                color: 'var(--ivory-muted)',
                margin: '0 0 1.15rem',
              }}
            >
              {para}
            </p>
          ))}
        </div>

        <ArtDecoDivider label="G · J" />

        <p
          style={{
            fontFamily: 'var(--font-editorial)',
            fontStyle: 'italic',
            fontSize: '1.15rem',
            color: 'var(--champagne)',
            margin: '0 0 0.35rem',
          }}
        >
          {FAMILY_MESSAGE.signOff}
        </p>
        <p
          style={{
            fontFamily: 'var(--font-serif-title)',
            fontSize: '0.96rem',
            letterSpacing: '0.2em',
            textTransform: 'uppercase',
            color: 'var(--ivory)',
            margin: 0,
          }}
        >
          {FAMILY_MESSAGE.families}
        </p>
      </div>
    </section>
  );
}

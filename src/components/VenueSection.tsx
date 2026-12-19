import { Car, Compass, ExternalLink, Hotel, ShieldCheck } from 'lucide-react';
import { COUPLE, HOTEL_RECOMMENDATIONS } from '../data/weddingData';
import { DecoCorners, SectionHeader } from './ArtDecoOrnaments';

export function VenueSection() {
  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    `${COUPLE.venueName}, ${COUPLE.venueAddress}`
  )}`;

  return (
    <section id="venue" className="section-shell perspective-stage">
      <SectionHeader
        eyebrow="The Grand Estate & Arrival"
        title="Venue & Directions"
        subtitle="The Astor Conservatory rises in black obsidian marble and gilded brass at the heart of Fifth Avenue."
      />

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(310px, 1fr))',
          gap: '2rem',
          alignItems: 'stretch',
        }}
      >
        {/* Left: Venue Showcase + Stylized Art Deco Architectural Map */}
        <div
          className="marble-panel deco-frame perspective-item"
          data-gsap-perspective
          style={{ padding: '2rem', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}
        >
          <DecoCorners />

          <div>
            <div
              className="cinematic-reveal-frame"
              data-gsap-image-reveal
              style={{ height: '240px', marginBottom: '1.5rem', border: '1px solid rgba(214,180,107,0.3)' }}
            >
              <img
                src="/images/grand-ballroom.jpg"
                alt="The Grand Obsidian Ballroom at The Astor Conservatory"
                loading="lazy"
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              />
            </div>

            <p className="section-eyebrow" style={{ fontSize: '0.62rem', margin: '0 0 0.4rem' }}>
              Ceremony &amp; Reception Landmark
            </p>
            <h3
              className="gold-foil-text"
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: '1.65rem',
                fontWeight: 400,
                margin: '0 0 0.4rem',
              }}
            >
              {COUPLE.venueName}
            </h3>
            <p style={{ fontSize: '1.08rem', color: 'var(--ivory)', margin: '0 0 1.4rem' }}>{COUPLE.venueAddress}</p>

            {/* Stylized 1920s Art Deco Fifth Avenue Precinct Map */}
            <div
              style={{
                background: 'rgba(10, 10, 12, 0.85)',
                border: '1px solid rgba(214, 180, 107, 0.35)',
                padding: '1rem',
                marginBottom: '1.5rem',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.6rem' }}>
                <span style={{ fontFamily: 'var(--font-sans)', fontSize: '0.6rem', letterSpacing: '0.24em', color: 'var(--champagne)' }}>
                  MIDTOWN PRECINCT GUIDE
                </span>
                <Compass size={15} color="#D6B46B" />
              </div>

              <svg viewBox="0 0 420 175" style={{ width: '100%', height: 'auto', display: 'block' }} aria-label="Midtown Fifth Avenue Arrival Diagram">
                <rect x="0" y="0" width="420" height="175" fill="#0B0C0E" />
                {/* Grid Streets */}
                <line x1="20" y1="45" x2="400" y2="45" stroke="#927044" strokeOpacity="0.35" strokeWidth="1" />
                <line x1="20" y1="90" x2="400" y2="90" stroke="#D6B46B" strokeOpacity="0.55" strokeWidth="1.5" />
                <line x1="20" y1="135" x2="400" y2="135" stroke="#927044" strokeOpacity="0.35" strokeWidth="1" />
                {/* Avenues */}
                <line x1="110" y1="15" x2="110" y2="165" stroke="#927044" strokeOpacity="0.35" strokeWidth="1" />
                <line x1="210" y1="15" x2="210" y2="165" stroke="#D6B46B" strokeOpacity="0.7" strokeWidth="2.2" />
                <line x1="315" y1="15" x2="315" y2="165" stroke="#927044" strokeOpacity="0.35" strokeWidth="1" />

                {/* Bryant Park / Emerald Terrace */}
                <rect x="115" y="95" width="90" height="36" fill="#123A32" fillOpacity="0.65" stroke="#D6B46B" strokeOpacity="0.4" />
                <text x="160" y="117" textAnchor="middle" fill="#F5EFE3" fontSize="8" fontFamily="Montserrat, sans-serif" letterSpacing="1.5">
                  BRYANT GARDENS
                </text>

                {/* Venue Diamond Pin */}
                <polygon points="210,74 222,90 210,106 198,90" fill="#D6B46B" stroke="#F5EFE3" strokeWidth="1.2" />
                <circle cx="210" cy="90" r="18" fill="none" stroke="#D6B46B" strokeOpacity="0.45" strokeDasharray="3 3" />

                {/* Labels */}
                <text x="210" y="28" textAnchor="middle" fill="#D6B46B" fontSize="8.5" fontFamily="Cinzel, serif" letterSpacing="2">
                  FIFTH AVENUE
                </text>
                <text x="232" y="84" fill="#F5EFE3" fontSize="8.5" fontFamily="Cinzel, serif">
                  THE ASTOR CONSERVATORY
                </text>
                <text x="232" y="97" fill="#D6B46B" fontSize="7.2" fontFamily="Montserrat, sans-serif">
                  VALET PORTE-COCHÈRE
                </text>
                <text x="322" y="40" fill="#927044" fontSize="7" fontFamily="Montserrat, sans-serif">
                  MADISON AVE
                </text>
                <text x="32" y="40" fill="#927044" fontSize="7" fontFamily="Montserrat, sans-serif">
                  6TH AVE
                </text>
              </svg>
            </div>
          </div>

          <a
            href={mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-deco-gold light-sweep-card"
            style={{ width: '100%' }}
          >
            Open Interactive Map Directions
            <ExternalLink size={15} />
          </a>
        </div>

        {/* Right: Concierge Arrival Logistics & Partner Hotels */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          <article
            className="marble-panel deco-frame perspective-item"
            data-gsap-perspective
            style={{ padding: '2rem' }}
          >
            <DecoCorners />
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.9rem' }}>
              <Car size={18} color="#D6B46B" />
              <h3 style={{ fontFamily: 'var(--font-serif-title)', fontSize: '1.18rem', margin: 0, color: 'var(--champagne)' }}>
                Chauffeur, Valet &amp; Arrival
              </h3>
            </div>
            <p style={{ fontSize: '1.05rem', lineHeight: 1.72, color: 'var(--ivory-muted)', margin: '0 0 1rem' }}>
              White-glove complimentary valet awaits guests at the <strong style={{ color: 'var(--ivory)' }}>Fifth Avenue Porte-Cochère</strong> beginning at 5:15 PM. Dedicated gala motor coaches will also shuttle between The St. Regis and The Astor Conservatory every fifteen minutes.
            </p>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', color: 'var(--champagne)', fontSize: '0.96rem' }}>
              <ShieldCheck size={16} />
              <span>{COUPLE.dressCode}</span>
            </div>
          </article>

          <article
            className="marble-panel deco-frame perspective-item"
            data-gsap-perspective
            style={{ padding: '2rem', flex: 1 }}
          >
            <DecoCorners />
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.1rem' }}>
              <Hotel size={18} color="#D6B46B" />
              <h3 style={{ fontFamily: 'var(--font-serif-title)', fontSize: '1.18rem', margin: 0, color: 'var(--champagne)' }}>
                Partner Residences &amp; Room Blocks
              </h3>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {HOTEL_RECOMMENDATIONS.map((hotel) => (
                <div
                  key={hotel.name}
                  style={{
                    padding: '1rem 1.15rem',
                    border: '1px solid rgba(214, 180, 107, 0.25)',
                    background: 'rgba(18, 58, 50, 0.18)',
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.4rem' }}>
                    <strong style={{ fontFamily: 'var(--font-serif-title)', color: 'var(--ivory)', fontSize: '1rem' }}>
                      {hotel.name}
                    </strong>
                    <span
                      style={{
                        fontFamily: 'var(--font-sans)',
                        fontSize: '0.6rem',
                        letterSpacing: '0.16em',
                        color: 'var(--champagne)',
                      }}
                    >
                      {hotel.rateCode}
                    </span>
                  </div>
                  <p style={{ fontSize: '0.92rem', color: 'var(--champagne)', margin: '0.3rem 0 0.25rem' }}>
                    {hotel.distance}
                  </p>
                  <p style={{ fontSize: '0.95rem', color: 'var(--ivory-muted)', margin: 0 }}>{hotel.note}</p>
                </div>
              ))}
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}

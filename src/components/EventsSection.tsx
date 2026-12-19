import { CalendarPlus, Clock, MapPin, Music2, Sparkles } from 'lucide-react';
import { WEDDING_EVENTS, type WeddingEvent } from '../data/weddingData';
import { DecoCorners, SectionHeader } from './ArtDecoOrnaments';

function downloadCalendarIcs(ev: WeddingEvent) {
  const icsContent = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Gatsby Royale//Genevieve and Julian Wedding//EN',
    'BEGIN:VEVENT',
    `UID:${ev.id}@gatsbyroyale2027.com`,
    `DTSTART;TZID=America/New_York:${ev.startIso}`,
    `DTEND;TZID=America/New_York:${ev.endIso}`,
    `SUMMARY:Genevieve & Julian — ${ev.title}`,
    `LOCATION:${ev.venueRoom}, ${ev.address}`,
    `DESCRIPTION:${ev.subtitle}. Attire: ${ev.attire}. ${ev.description}`,
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n');

  const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `${ev.id}-gatsby-royale.ics`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

export function EventsSection() {
  return (
    <section id="events" className="section-shell perspective-stage">
      <SectionHeader
        eyebrow="The Weekend Suite"
        title="Schedule of Celebrations"
        subtitle="Three luminous days of champagne soirées, solemn vows, swing orchestration, and farewell toasts."
      />

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: '2rem',
        }}
      >
        {WEDDING_EVENTS.map((ev) => (
          <article
            key={ev.id}
            className="marble-panel deco-frame light-sweep-card perspective-item"
            data-gsap-perspective
            style={{
              padding: '2.3rem 1.85rem',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
            }}
          >
            <DecoCorners />

            <div>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  marginBottom: '1rem',
                }}
              >
                <span
                  style={{
                    fontFamily: 'var(--font-sans)',
                    fontSize: '0.62rem',
                    letterSpacing: '0.26em',
                    textTransform: 'uppercase',
                    color: 'var(--champagne)',
                    padding: '0.32rem 0.65rem',
                    border: '1px solid rgba(214,180,107,0.35)',
                    background: 'rgba(18,58,50,0.35)',
                  }}
                >
                  {ev.tag}
                </span>
                <Sparkles size={17} color="#D6B46B" aria-hidden="true" />
              </div>

              <h3
                className="gold-foil-text"
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: '1.58rem',
                  fontWeight: 400,
                  margin: '0 0 0.25rem',
                }}
              >
                {ev.title}
              </h3>

              <p
                style={{
                  fontFamily: 'var(--font-editorial)',
                  fontStyle: 'italic',
                  fontSize: '1.12rem',
                  color: 'var(--ivory)',
                  margin: '0 0 1.25rem',
                }}
              >
                {ev.subtitle}
              </p>

              <div
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '0.6rem',
                  padding: '1rem 0',
                  borderTop: '1px solid rgba(214,180,107,0.2)',
                  borderBottom: '1px solid rgba(214,180,107,0.2)',
                  marginBottom: '1.15rem',
                  fontSize: '0.98rem',
                  color: 'var(--ivory-muted)',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                  <Clock size={15} color="#D6B46B" style={{ flexShrink: 0 }} />
                  <span>
                    <strong style={{ color: 'var(--ivory)', fontWeight: 600 }}>{ev.date}</strong> · {ev.time}
                  </span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                  <MapPin size={15} color="#D6B46B" style={{ flexShrink: 0 }} />
                  <span>
                    {ev.venueRoom} · {ev.address}
                  </span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                  <Music2 size={15} color="#D6B46B" style={{ flexShrink: 0 }} />
                  <span>{ev.entertainment}</span>
                </div>
              </div>

              <p
                style={{
                  fontFamily: 'var(--font-editorial)',
                  fontSize: '1.08rem',
                  lineHeight: 1.68,
                  color: 'var(--ivory-muted)',
                  margin: '0 0 1.15rem',
                }}
              >
                {ev.description}
              </p>

              <p
                style={{
                  fontFamily: 'var(--font-sans)',
                  fontSize: '0.65rem',
                  letterSpacing: '0.16em',
                  textTransform: 'uppercase',
                  color: 'var(--champagne)',
                  margin: '0 0 1.45rem',
                }}
              >
                Attire: {ev.attire}
              </p>
            </div>

            <button
              type="button"
              onClick={() => downloadCalendarIcs(ev)}
              className="btn-deco-outline"
              style={{ width: '100%', padding: '0.72rem 1rem', fontSize: '0.64rem' }}
            >
              <CalendarPlus size={15} />
              Save to Calendar (.ics)
            </button>
          </article>
        ))}
      </div>
    </section>
  );
}

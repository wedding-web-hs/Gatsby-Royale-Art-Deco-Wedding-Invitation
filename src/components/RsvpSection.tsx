import { useEffect, useState } from 'react';
import { Check, Edit3, MailCheck, Sparkles } from 'lucide-react';
import { COUPLE, WEDDING_EVENTS } from '../data/weddingData';
import { ArtDecoDivider, DecoCorners, SectionHeader } from './ArtDecoOrnaments';

interface RsvpRecord {
  guestName: string;
  email: string;
  attending: 'yes' | 'no';
  partySize: number;
  events: string[];
  entree: string;
  dietaryNotes: string;
  songRequest: string;
  message: string;
  submittedAt: string;
}

const STORAGE_KEY = 'gatsby-royale-rsvp-2027';

export function RsvpSection() {
  const [savedRsvp, setSavedRsvp] = useState<RsvpRecord | null>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? (JSON.parse(raw) as RsvpRecord) : null;
    } catch {
      return null;
    }
  });

  const [isEditing, setIsEditing] = useState<boolean>(!savedRsvp);
  const [guestName, setGuestName] = useState(savedRsvp?.guestName ?? '');
  const [email, setEmail] = useState(savedRsvp?.email ?? '');
  const [attending, setAttending] = useState<'yes' | 'no'>(savedRsvp?.attending ?? 'yes');
  const [partySize, setPartySize] = useState(savedRsvp?.partySize ?? 2);
  const [events, setEvents] = useState<string[]>(
    savedRsvp?.events ?? ['welcome-soiree', 'ceremony', 'reception', 'farewell-brunch']
  );
  const [entree, setEntree] = useState(savedRsvp?.entree ?? 'Herb-Crusted Filet Mignon & Truffle Jus');
  const [dietaryNotes, setDietaryNotes] = useState(savedRsvp?.dietaryNotes ?? '');
  const [songRequest, setSongRequest] = useState(savedRsvp?.songRequest ?? '');
  const [message, setMessage] = useState(savedRsvp?.message ?? '');
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    if (!savedRsvp) setIsEditing(true);
  }, [savedRsvp]);

  const toggleEvent = (id: string) => {
    setEvents((prev) => (prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!guestName.trim()) {
      setErrorMsg('Kindly enter your full name as it should appear on your gala place card.');
      return;
    }
    if (!email.trim() || !email.includes('@')) {
      setErrorMsg('Kindly provide a valid email address for your digital keepsake pass.');
      return;
    }
    if (attending === 'yes' && events.length === 0) {
      setErrorMsg('Please select at least one weekend celebration you will attend.');
      return;
    }

    setErrorMsg('');
    const record: RsvpRecord = {
      guestName: guestName.trim(),
      email: email.trim(),
      attending,
      partySize: attending === 'yes' ? partySize : 0,
      events: attending === 'yes' ? events : [],
      entree: attending === 'yes' ? entree : 'N/A',
      dietaryNotes: dietaryNotes.trim(),
      songRequest: songRequest.trim(),
      message: message.trim(),
      submittedAt: new Date().toLocaleDateString('en-US', {
        month: 'long',
        day: 'numeric',
        year: 'numeric',
      }),
    };

    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(record));
    } catch {
      // Ignore storage quota restrictions
    }
    setSavedRsvp(record);
    setIsEditing(false);
  };

  return (
    <section id="rsvp" className="section-shell perspective-stage">
      <SectionHeader
        eyebrow={`Kindly Reply By ${COUPLE.rsvpDeadline}`}
        title="RSVP & Gala Keepsake"
        subtitle="Confirm your presence beneath the chandeliers of The Astor Conservatory."
      />

      <div
        className="marble-panel deco-frame perspective-item"
        data-gsap-perspective
        style={{
          maxWidth: '860px',
          margin: '0 auto',
          padding: 'clamp(2rem, 5vw, 3.6rem) clamp(1.4rem, 4.5vw, 3.4rem)',
        }}
      >
        <DecoCorners />

        {savedRsvp && !isEditing ? (
          <div style={{ textAlign: 'center' }}>
            <div
              style={{
                width: '72px',
                height: '72px',
                margin: '0 auto 1.25rem',
                borderRadius: '50%',
                background: 'radial-gradient(circle at 35% 30%, #f5e2ae 0%, #d6b46b 45%, #927044 100%)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: '0 8px 28px rgba(214, 180, 107, 0.36)',
                color: '#101012',
              }}
            >
              <MailCheck size={30} />
            </div>

            <p className="section-eyebrow" style={{ margin: '0 0 0.5rem' }}>
              {savedRsvp.attending === 'yes' ? 'Invitation Sealed · Gala Pass Issued' : 'Response Recorded with Warmth'}
            </p>
            <h3 className="gold-foil-text" style={{ fontFamily: 'var(--font-display)', fontSize: '2.1rem', margin: '0 0 0.75rem' }}>
              {savedRsvp.guestName}
            </h3>

            <p style={{ fontSize: '1.15rem', color: 'var(--ivory-muted)', maxWidth: '580px', margin: '0 auto 1.75rem' }}>
              {savedRsvp.attending === 'yes'
                ? `We are honored to reserve ${savedRsvp.partySize} ${
                    savedRsvp.partySize === 1 ? 'seat' : 'seats'
                  } in your name for our celebration on October 16, 2027.`
                : 'Though we shall miss your company on the dance floor, we hold you warmly in our hearts.'}
            </p>

            {/* Personalized Gilded Gala Ticket Preview */}
            {savedRsvp.attending === 'yes' && (
              <div
                className="light-sweep-card"
                style={{
                  maxWidth: '620px',
                  margin: '0 auto 2rem',
                  padding: '1.85rem',
                  border: '1.5px solid var(--champagne)',
                  background:
                    'radial-gradient(circle at top right, rgba(214,180,107,0.16), transparent 55%), linear-gradient(145deg, #16161a, #101d19)',
                  textAlign: 'left',
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.85rem' }}>
                  <span style={{ fontFamily: 'var(--font-sans)', fontSize: '0.6rem', letterSpacing: '0.28em', color: 'var(--champagne)' }}>
                    ADMIT {savedRsvp.partySize} · BLACK-TIE GALA
                  </span>
                  <Sparkles size={16} color="#D6B46B" />
                </div>
                <p style={{ fontFamily: 'var(--font-display)', fontSize: '1.35rem', color: 'var(--ivory)', margin: '0 0 0.75rem' }}>
                  Genevieve &amp; Julian · October 16, 2027
                </p>
                <p style={{ fontSize: '0.96rem', color: 'var(--champagne)', margin: '0 0 0.45rem' }}>
                  Reserved Celebrations:
                </p>
                <ul style={{ margin: '0 0 0.9rem', paddingLeft: '1.15rem', color: 'var(--ivory-muted)', lineHeight: 1.7 }}>
                  {WEDDING_EVENTS.filter((ev) => savedRsvp.events.includes(ev.id)).map((ev) => (
                    <li key={ev.id}>
                      {ev.title} ({ev.date})
                    </li>
                  ))}
                </ul>
                <div
                  style={{
                    borderTop: '1px solid rgba(214,180,107,0.28)',
                    paddingTop: '0.75rem',
                    display: 'flex',
                    flexWrap: 'wrap',
                    gap: '1rem',
                    justifyContent: 'space-between',
                    fontSize: '0.92rem',
                    color: 'var(--ivory-muted)',
                  }}
                >
                  <span>Entrée: {savedRsvp.entree}</span>
                  <span>Confirmed: {savedRsvp.submittedAt}</span>
                </div>
              </div>
            )}

            <button
              type="button"
              onClick={() => setIsEditing(true)}
              className="btn-deco-outline"
            >
              <Edit3 size={15} />
              Amend Your Response
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate>
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
                gap: '1.35rem',
                marginBottom: '1.5rem',
              }}
            >
              <div>
                <label
                  htmlFor="rsvp-name"
                  style={{
                    display: 'block',
                    fontFamily: 'var(--font-sans)',
                    fontSize: '0.64rem',
                    letterSpacing: '0.24em',
                    textTransform: 'uppercase',
                    color: 'var(--champagne)',
                    marginBottom: '0.5rem',
                  }}
                >
                  Honored Guest Name(s) *
                </label>
                <input
                  id="rsvp-name"
                  type="text"
                  className="deco-input"
                  placeholder="Lord & Lady / Full Name(s)"
                  value={guestName}
                  onChange={(e) => setGuestName(e.target.value)}
                  required
                />
              </div>

              <div>
                <label
                  htmlFor="rsvp-email"
                  style={{
                    display: 'block',
                    fontFamily: 'var(--font-sans)',
                    fontSize: '0.64rem',
                    letterSpacing: '0.24em',
                    textTransform: 'uppercase',
                    color: 'var(--champagne)',
                    marginBottom: '0.5rem',
                  }}
                >
                  Correspondence Email *
                </label>
                <input
                  id="rsvp-email"
                  type="email"
                  className="deco-input"
                  placeholder="guest@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>
            </div>

            {/* Attendance Choice */}
            <div style={{ marginBottom: '1.65rem' }}>
              <span
                style={{
                  display: 'block',
                  fontFamily: 'var(--font-sans)',
                  fontSize: '0.64rem',
                  letterSpacing: '0.24em',
                  textTransform: 'uppercase',
                  color: 'var(--champagne)',
                  marginBottom: '0.65rem',
                }}
              >
                Your Response
              </span>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1rem' }}>
                <button
                  type="button"
                  onClick={() => setAttending('yes')}
                  style={{
                    padding: '1rem 1.25rem',
                    border: attending === 'yes' ? '1.5px solid var(--champagne)' : '1px solid rgba(214,180,107,0.28)',
                    background: attending === 'yes' ? 'rgba(18, 58, 50, 0.55)' : 'rgba(10,10,12,0.65)',
                    color: attending === 'yes' ? 'var(--ivory)' : 'var(--ivory-muted)',
                    fontFamily: 'var(--font-serif-title)',
                    fontSize: '0.92rem',
                    letterSpacing: '0.12em',
                    cursor: 'pointer',
                    textAlign: 'center',
                  }}
                >
                  Joyfully Accepts
                </button>
                <button
                  type="button"
                  onClick={() => setAttending('no')}
                  style={{
                    padding: '1rem 1.25rem',
                    border: attending === 'no' ? '1.5px solid var(--champagne)' : '1px solid rgba(214,180,107,0.28)',
                    background: attending === 'no' ? 'rgba(146, 112, 68, 0.25)' : 'rgba(10,10,12,0.65)',
                    color: attending === 'no' ? 'var(--ivory)' : 'var(--ivory-muted)',
                    fontFamily: 'var(--font-serif-title)',
                    fontSize: '0.92rem',
                    letterSpacing: '0.12em',
                    cursor: 'pointer',
                    textAlign: 'center',
                  }}
                >
                  Regretfully Declines
                </button>
              </div>
            </div>

            {attending === 'yes' && (
              <>
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
                    gap: '1.35rem',
                    marginBottom: '1.65rem',
                  }}
                >
                  <div>
                    <label
                      htmlFor="rsvp-guests"
                      style={{
                        display: 'block',
                        fontFamily: 'var(--font-sans)',
                        fontSize: '0.64rem',
                        letterSpacing: '0.24em',
                        textTransform: 'uppercase',
                        color: 'var(--champagne)',
                        marginBottom: '0.5rem',
                      }}
                    >
                      Number of Guests
                    </label>
                    <select
                      id="rsvp-guests"
                      className="deco-select"
                      value={partySize}
                      onChange={(e) => setPartySize(Number(e.target.value))}
                    >
                      {[1, 2, 3, 4].map((num) => (
                        <option key={num} value={num} style={{ background: '#101012', color: '#F5EFE3' }}>
                          {num} {num === 1 ? 'Guest' : 'Guests'}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="rsvp-entree"
                      style={{
                        display: 'block',
                        fontFamily: 'var(--font-sans)',
                        fontSize: '0.64rem',
                        letterSpacing: '0.24em',
                        textTransform: 'uppercase',
                        color: 'var(--champagne)',
                        marginBottom: '0.5rem',
                      }}
                    >
                      Gala Entrée Selection
                    </label>
                    <select
                      id="rsvp-entree"
                      className="deco-select"
                      value={entree}
                      onChange={(e) => setEntree(e.target.value)}
                    >
                      <option value="Herb-Crusted Filet Mignon & Truffle Jus" style={{ background: '#101012' }}>
                        Herb-Crusted Filet Mignon &amp; Truffle Jus
                      </option>
                      <option value="Butter-Poached Atlantic Dover Sole" style={{ background: '#101012' }}>
                        Butter-Poached Atlantic Dover Sole
                      </option>
                      <option value="Wild Chanterelle & Champagne Risotto (Plant-Based)" style={{ background: '#101012' }}>
                        Wild Chanterelle &amp; Champagne Risotto (Plant-Based)
                      </option>
                    </select>
                  </div>
                </div>

                {/* Weekend Events Selection */}
                <div style={{ marginBottom: '1.65rem' }}>
                  <span
                    style={{
                      display: 'block',
                      fontFamily: 'var(--font-sans)',
                      fontSize: '0.64rem',
                      letterSpacing: '0.24em',
                      textTransform: 'uppercase',
                      color: 'var(--champagne)',
                      marginBottom: '0.65rem',
                    }}
                  >
                    Celebrations Attending
                  </span>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '0.85rem' }}>
                    {WEDDING_EVENTS.map((ev) => {
                      const active = events.includes(ev.id);
                      return (
                        <button
                          key={ev.id}
                          type="button"
                          onClick={() => toggleEvent(ev.id)}
                          style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '0.75rem',
                            padding: '0.85rem 1rem',
                            border: active ? '1px solid var(--champagne)' : '1px solid rgba(214,180,107,0.24)',
                            background: active ? 'rgba(18, 58, 50, 0.42)' : 'rgba(10,10,12,0.55)',
                            color: 'var(--ivory)',
                            cursor: 'pointer',
                            textAlign: 'left',
                          }}
                        >
                          <span
                            style={{
                              width: '18px',
                              height: '18px',
                              border: '1px solid var(--champagne)',
                              background: active ? 'var(--champagne)' : 'transparent',
                              color: '#101012',
                              display: 'inline-flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              flexShrink: 0,
                            }}
                          >
                            {active && <Check size={13} strokeWidth={3} />}
                          </span>
                          <span>
                            <strong style={{ display: 'block', fontFamily: 'var(--font-serif-title)', fontSize: '0.86rem' }}>
                              {ev.title}
                            </strong>
                            <small style={{ color: 'var(--ivory-muted)', fontSize: '0.85rem' }}>{ev.date}</small>
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
                    gap: '1.35rem',
                    marginBottom: '1.5rem',
                  }}
                >
                  <div>
                    <label
                      htmlFor="rsvp-dietary"
                      style={{
                        display: 'block',
                        fontFamily: 'var(--font-sans)',
                        fontSize: '0.64rem',
                        letterSpacing: '0.24em',
                        textTransform: 'uppercase',
                        color: 'var(--champagne)',
                        marginBottom: '0.5rem',
                      }}
                    >
                      Dietary Allergies &amp; Notes
                    </label>
                    <input
                      id="rsvp-dietary"
                      type="text"
                      className="deco-input"
                      placeholder="Gluten-free, shellfish allergy, etc."
                      value={dietaryNotes}
                      onChange={(e) => setDietaryNotes(e.target.value)}
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="rsvp-song"
                      style={{
                        display: 'block',
                        fontFamily: 'var(--font-sans)',
                        fontSize: '0.64rem',
                        letterSpacing: '0.24em',
                        textTransform: 'uppercase',
                        color: 'var(--champagne)',
                        marginBottom: '0.5rem',
                      }}
                    >
                      Orchestra Song Request
                    </label>
                    <input
                      id="rsvp-song"
                      type="text"
                      className="deco-input"
                      placeholder="A jazz standard or waltz to dance to"
                      value={songRequest}
                      onChange={(e) => setSongRequest(e.target.value)}
                    />
                  </div>
                </div>
              </>
            )}

            <div style={{ marginBottom: '1.5rem' }}>
              <label
                htmlFor="rsvp-message"
                style={{
                  display: 'block',
                  fontFamily: 'var(--font-sans)',
                  fontSize: '0.64rem',
                  letterSpacing: '0.24em',
                  textTransform: 'uppercase',
                  color: 'var(--champagne)',
                  marginBottom: '0.5rem',
                }}
              >
                Toast &amp; Blessing for Genevieve &amp; Julian
              </label>
              <textarea
                id="rsvp-message"
                rows={3}
                className="deco-textarea"
                placeholder="Share a memory or warm wish for the evening..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
              />
            </div>

            {errorMsg && (
              <p
                role="alert"
                style={{
                  color: '#f2b880',
                  fontSize: '0.98rem',
                  textAlign: 'center',
                  margin: '0 0 1rem',
                }}
              >
                {errorMsg}
              </p>
            )}

            <ArtDecoDivider />

            <div style={{ textAlign: 'center' }}>
              <button type="submit" className="btn-deco-gold light-sweep-card">
                Seal &amp; Dispatch RSVP
              </button>
            </div>
          </form>
        )}
      </div>
    </section>
  );
}

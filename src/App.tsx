import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowDown, RotateCcw } from 'lucide-react';
import { BallroomAudioEngine } from './audio/BallroomAudioEngine';
import { ArtDecoDivider } from './components/ArtDecoOrnaments';
import { CinematicOpening } from './components/CinematicOpening';
import { CountdownSection } from './components/CountdownSection';
import { CoupleAndFamilySection } from './components/CoupleAndFamilySection';
import { EventsSection } from './components/EventsSection';
import { GallerySection } from './components/GallerySection';
import { InvitationCard3D } from './components/InvitationCard3D';
import { MusicController } from './components/MusicController';
import { RsvpSection } from './components/RsvpSection';
import { StorySection } from './components/StorySection';
import { VenueSection } from './components/VenueSection';
import { COUPLE } from './data/weddingData';
import { BallroomScene, type IntroPhase } from './three/BallroomScene';

gsap.registerPlugin(ScrollTrigger);

const NAV_LINKS = [
  { href: '#couple', label: 'The Couple' },
  { href: '#story', label: 'Story' },
  { href: '#events', label: 'Schedule' },
  { href: '#countdown', label: 'Countdown' },
  { href: '#gallery', label: 'Gallery' },
  { href: '#venue', label: 'Venue' },
  { href: '#rsvp', label: 'RSVP' },
];

export default function App() {
  const [introPhase, setIntroPhase] = useState<IntroPhase>('dark');
  const [heroCardOpen, setHeroCardOpen] = useState(true);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [isScrolled, setIsScrolled] = useState(false);
  const [openingKey, setOpeningKey] = useState(0);

  const audioEngine = useMemo(() => new BallroomAudioEngine(), []);
  const [isPlaying, setIsPlaying] = useState(false);
  const [trackIndex, setTrackIndex] = useState(0);
  const mainRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    return () => {
      audioEngine.dispose();
    };
  }, [audioEngine]);

  // Track scroll progress for 3D Three.js ballroom perspective & header blur
  useEffect(() => {
    const onScroll = () => {
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      setScrollProgress(Math.min(1, Math.max(0, window.scrollY / maxScroll)));
      setIsScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Lock body scroll while cinematic opening is active
  useEffect(() => {
    if (introPhase !== 'settled') {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [introPhase]);

  // GSAP ScrollTrigger Perspective Transformations & Cinematic Image Reveals
  useEffect(() => {
    if (introPhase !== 'settled' || !mainRef.current) return;

    const ctx = gsap.context(() => {
      const perspectiveItems = gsap.utils.toArray<HTMLElement>('[data-gsap-perspective]');
      perspectiveItems.forEach((el) => {
        gsap.fromTo(
          el,
          {
            opacity: 0,
            y: 44,
            rotateX: 9,
            scale: 0.97,
            transformOrigin: '50% 10%',
          },
          {
            opacity: 1,
            y: 0,
            rotateX: 0,
            scale: 1,
            duration: 0.95,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: el,
              start: 'top 87%',
              end: 'top 42%',
              once: true,
            },
          }
        );
      });

      const revealFrames = gsap.utils.toArray<HTMLElement>('[data-gsap-image-reveal]');
      revealFrames.forEach((frame) => {
        const img = frame.querySelector('img');
        gsap.fromTo(
          frame,
          {
            clipPath: 'polygon(50% 50%, 50% 50%, 50% 50%, 50% 50%, 50% 50%, 50% 50%)',
            opacity: 0.35,
          },
          {
            clipPath: 'polygon(50% 0%, 100% 8%, 100% 92%, 50% 100%, 0% 92%, 0% 8%)',
            opacity: 1,
            duration: 1.15,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: frame,
              start: 'top 84%',
              once: true,
              onEnter: () => {
                frame.classList.add('light-sweep-active');
              },
            },
          }
        );

        if (img) {
          gsap.fromTo(
            img,
            { scale: 1.16 },
            {
              scale: 1,
              duration: 1.3,
              ease: 'power2.out',
              scrollTrigger: {
                trigger: frame,
                start: 'top 84%',
                once: true,
              },
            }
          );
        }
      });
    }, mainRef);

    const rafId = requestAnimationFrame(() => ScrollTrigger.refresh());
    return () => {
      cancelAnimationFrame(rafId);
      ctx.revert();
    };
  }, [introPhase]);

  const handleCompleteIntro = useCallback(
    async (withMusic = false) => {
      setIntroPhase('settled');
      setHeroCardOpen(true);
      window.scrollTo({ top: 0, behavior: 'auto' });
      if (withMusic && !audioEngine.getIsPlaying()) {
        await audioEngine.play();
        setIsPlaying(true);
      }
    },
    [audioEngine]
  );

  const handleReplayIntro = () => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    setOpeningKey((k) => k + 1);
    setIntroPhase('dark');
  };

  const handleTogglePlay = async () => {
    const playing = await audioEngine.toggle();
    setIsPlaying(playing);
  };

  const handleSelectTrack = (idx: number) => {
    audioEngine.setTrack(idx);
    setTrackIndex(audioEngine.getTrackIndex());
  };

  return (
    <div className="marble-surface" style={{ minHeight: '100vh', position: 'relative' }}>
      {/* Dark Black Opening Backdrop behind Three.js Metallic Emblem (zIndex 1 < BallroomScene zIndex 2) */}
      {introPhase !== 'settled' && (
        <div
          aria-hidden="true"
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 1,
            background:
              introPhase === 'dark'
                ? '#040406'
                : 'radial-gradient(ellipse at 50% 45%, rgba(18, 58, 50, 0.28) 0%, rgba(10, 10, 12, 0.94) 68%, #040406 100%)',
            transition: 'background 1.2s ease',
          }}
        />
      )}

      {/* Persistent Interactive Three.js Ballroom & Metallic Crest Scene */}
      <BallroomScene introPhase={introPhase} scrollProgress={scrollProgress} />

      {/* 3D Cinematic Opening Overlay */}
      {introPhase !== 'settled' && (
        <CinematicOpening
          key={openingKey}
          phase={introPhase}
          onSetPhase={setIntroPhase}
          onComplete={handleCompleteIntro}
        />
      )}

      {/* Top Art Deco Navigation */}
      {introPhase === 'settled' && (
      <nav className={`gala-nav ${isScrolled ? 'is-scrolled' : ''}`} aria-label="Wedding Invitation Sections">
        <div
          style={{
            maxWidth: '1280px',
            margin: '0 auto',
            padding: '0.95rem clamp(1.25rem, 3.5vw, 2.5rem)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '1rem',
          }}
        >
          <a
            href="#top"
            style={{
              textDecoration: 'none',
              display: 'flex',
              alignItems: 'center',
              gap: '0.65rem',
            }}
          >
            <span
              style={{
                width: '32px',
                height: '32px',
                border: '1px solid var(--champagne)',
                transform: 'rotate(45deg)',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                background: 'rgba(18,58,50,0.55)',
              }}
            >
              <span
                style={{
                  transform: 'rotate(-45deg)',
                  fontFamily: 'var(--font-display)',
                  fontSize: '0.7rem',
                  color: 'var(--champagne)',
                }}
              >
                G·J
              </span>
            </span>
            <span
              className="gold-foil-text"
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: '1.05rem',
                letterSpacing: '0.14em',
              }}
            >
              Gatsby Royale
            </span>
          </a>

          <div
            className="hide-mobile"
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '1.5rem',
            }}
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                style={{
                  textDecoration: 'none',
                  fontFamily: 'var(--font-sans)',
                  fontSize: '0.65rem',
                  fontWeight: 500,
                  letterSpacing: '0.22em',
                  textTransform: 'uppercase',
                  color: 'var(--ivory-muted)',
                  transition: 'color 0.25s ease',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.color = '#D6B46B';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.color = 'rgba(245, 239, 227, 0.76)';
                }}
              >
                {link.label}
              </a>
            ))}
          </div>

          <button
            type="button"
            onClick={handleReplayIntro}
            className="btn-deco-outline"
            style={{ padding: '0.48rem 0.95rem', fontSize: '0.6rem', letterSpacing: '0.2em' }}
            title="Replay 3D Cinematic Opening"
          >
            <RotateCcw size={13} />
            <span className="hide-mobile">Replay Opening</span>
          </button>
        </div>
      </nav>
      )}

      {/* Main Wedding Invitation Content */}
      <main
        id="top"
        ref={mainRef}
        style={{
          position: 'relative',
          zIndex: 10,
          opacity: introPhase === 'settled' ? 1 : 0,
          pointerEvents: introPhase === 'settled' ? 'auto' : 'none',
          transition: 'opacity 0.9s ease',
        }}
      >
        {/* HERO SECTION */}
        <section
          style={{
            minHeight: '100vh',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '6.5rem clamp(1.25rem, 4vw, 3rem) 4rem',
            position: 'relative',
          }}
        >
          {/* Ambient Couple Archway Portrait Silhouette Backdrop */}
          <div
            aria-hidden="true"
            style={{
              position: 'absolute',
              inset: '5.5rem auto auto auto',
              width: 'min(920px, 92vw)',
              height: 'min(620px, 72vh)',
              borderRadius: '460px 460px 8px 8px',
              overflow: 'hidden',
              opacity: 0.2,
              border: '1px solid rgba(214,180,107,0.35)',
              pointerEvents: 'none',
            }}
          >
            <img
              src="/images/couple-grand-arch.jpg"
              alt=""
              style={{ width: '100%', height: '100%', objectFit: 'cover', filter: 'contrast(1.1) brightness(0.75)' }}
            />
            <div
              style={{
                position: 'absolute',
                inset: 0,
                background: 'radial-gradient(circle at center, transparent 15%, #101012 85%)',
              }}
            />
          </div>

          <div style={{ position: 'relative', zIndex: 5, textAlign: 'center', maxWidth: '780px', marginBottom: '2rem' }}>
            <p className="section-eyebrow" style={{ margin: '0 0 0.65rem' }}>
              {COUPLE.themeTitle} — {COUPLE.themeSubtitle}
            </p>
            <p
              style={{
                fontFamily: 'var(--font-editorial)',
                fontStyle: 'italic',
                fontSize: 'clamp(1.12rem, 1.8vw, 1.38rem)',
                color: 'var(--ivory-muted)',
                margin: 0,
              }}
            >
              An Invitation to Celebrate the Marriage of
            </p>
          </div>

          {/* Interactive 3D Invitation Card */}
          <div style={{ position: 'relative', zIndex: 6, marginBottom: '2.2rem' }}>
            <InvitationCard3D
              isOpen={heroCardOpen}
              onToggleOpen={() => setHeroCardOpen((prev) => !prev)}
              interactiveTilt
              showControlHint
            />
          </div>

          <div
            style={{
              position: 'relative',
              zIndex: 6,
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'center',
              gap: '1rem',
            }}
          >
            <a href="#rsvp" className="btn-deco-gold light-sweep-card">
              Kindly Reply · RSVP
            </a>
            <a href="#events" className="btn-deco-outline">
              Gala Weekend Schedule
            </a>
          </div>

          <a
            href="#couple"
            aria-label="Scroll to Couple Introduction"
            style={{
              marginTop: '2.5rem',
              color: 'var(--champagne)',
              display: 'inline-flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '0.35rem',
              textDecoration: 'none',
              fontFamily: 'var(--font-sans)',
              fontSize: '0.58rem',
              letterSpacing: '0.28em',
              textTransform: 'uppercase',
              opacity: 0.78,
            }}
          >
            <span>Scroll to Unfold</span>
            <ArrowDown size={15} />
          </a>
        </section>

        <CoupleAndFamilySection />
        <StorySection />
        <EventsSection />
        <CountdownSection />
        <GallerySection />
        <VenueSection />
        <RsvpSection />

        {/* GRAND FINALE FOOTER */}
        <footer
          style={{
            borderTop: '1px solid rgba(214, 180, 107, 0.28)',
            background: 'linear-gradient(180deg, rgba(16,16,18,0.65) 0%, #070709 100%)',
            padding: '4rem 1.5rem 5.5rem',
            textAlign: 'center',
          }}
        >
          <p className="section-eyebrow" style={{ margin: '0 0 0.5rem' }}>
            {COUPLE.themeTitle} · {COUPLE.shortDate}
          </p>
          <h2
            className="gold-foil-text"
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(1.75rem, 3.6vw, 2.6rem)',
              fontWeight: 400,
              margin: '0 0 0.5rem',
            }}
          >
            {COUPLE.bride.first} &amp; {COUPLE.groom.first}
          </h2>
          <p style={{ fontFamily: 'var(--font-editorial)', fontStyle: 'italic', fontSize: '1.12rem', color: 'var(--ivory-muted)' }}>
            {COUPLE.venueName} · Fifth Avenue, New York
          </p>
          <ArtDecoDivider label="Eternal Love" />
          <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem', flexWrap: 'wrap' }}>
            <button type="button" onClick={handleReplayIntro} className="btn-deco-outline">
              <RotateCcw size={14} />
              Replay 3D Cinematic Opening
            </button>
            <a href="#top" className="btn-deco-outline">
              Return to Invitation Card
            </a>
          </div>
        </footer>
      </main>

      {/* Persistent Floating Art Deco Music Controls */}
      <MusicController
        engine={audioEngine}
        isPlaying={isPlaying}
        trackIndex={trackIndex}
        onTogglePlay={handleTogglePlay}
        onSelectTrack={handleSelectTrack}
      />
    </div>
  );
}

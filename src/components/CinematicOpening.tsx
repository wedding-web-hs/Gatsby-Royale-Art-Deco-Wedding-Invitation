import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import type { IntroPhase } from '../three/BallroomScene';
import { InvitationCard3D } from './InvitationCard3D';

interface CinematicOpeningProps {
  phase: IntroPhase;
  onSetPhase: (phase: IntroPhase) => void;
  onComplete: (withMusic?: boolean) => void;
}

export function CinematicOpening({ phase, onSetPhase, onComplete }: CinematicOpeningProps) {
  const frameSvgRef = useRef<SVGSVGElement | null>(null);
  const sweepRef = useRef<HTMLDivElement | null>(null);
  const cardWrapRef = useRef<HTMLDivElement | null>(null);
  const ctaRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const svg = frameSvgRef.current;
    const paths = svg ? Array.from(svg.querySelectorAll<SVGGeometryElement>('.deco-draw-path')) : [];

    paths.forEach((p) => {
      const len = typeof p.getTotalLength === 'function' ? p.getTotalLength() : 600;
      gsap.set(p, { strokeDasharray: len, strokeDashoffset: len, opacity: 1 });
    });

    if (cardWrapRef.current) {
      gsap.set(cardWrapRef.current, { opacity: 0, y: 46, scale: 0.84, rotateX: 16 });
    }
    if (sweepRef.current) {
      gsap.set(sweepRef.current, { xPercent: -140, opacity: 0 });
    }
    if (ctaRef.current) {
      gsap.set(ctaRef.current, { opacity: 0, y: 18 });
    }

    const tl = gsap.timeline();

    // 1. Dark black screen beat -> 2. Animated golden geometric lines construct giant Art Deco frame
    tl.call(() => onSetPhase('dark'), undefined, 0)
      .call(() => onSetPhase('lines'), undefined, 0.35)
      .to(
        paths,
        {
          strokeDashoffset: 0,
          duration: 1.75,
          stagger: 0.08,
          ease: 'power2.inOut',
        },
        0.4
      )
      // 3. 3D metallic emblem rotates into view
      .call(() => onSetPhase('emblem'), undefined, 1.45)
      // 4. Golden light travels across the frame & emblem
      .call(() => onSetPhase('sweep'), undefined, 2.55)
      .to(
        sweepRef.current,
        {
          opacity: 0.95,
          duration: 0.25,
        },
        2.55
      )
      .to(
        sweepRef.current,
        {
          xPercent: 155,
          duration: 1.25,
          ease: 'power2.inOut',
        },
        2.6
      )
      .to(
        sweepRef.current,
        {
          opacity: 0,
          duration: 0.35,
        },
        3.55
      )
      // 5. Floating invitation card appears
      .call(() => onSetPhase('card'), undefined, 3.65)
      .to(
        cardWrapRef.current,
        {
          opacity: 1,
          y: 0,
          scale: 1,
          rotateX: 0,
          duration: 1.25,
          ease: 'power3.out',
        },
        3.7
      )
      // 6. Card opens with realistic depth & shadow -> 7. Reveal couple names & date
      .call(() => onSetPhase('open'), undefined, 5.1)
      .to(
        ctaRef.current,
        {
          opacity: 1,
          y: 0,
          duration: 0.85,
          ease: 'power2.out',
        },
        6.1
      );

    return () => {
      tl.kill();
    };
  }, [onSetPhase]);

  // If guest clicks the central gold seal early while card is visible, show enter actions immediately
  useEffect(() => {
    if (phase === 'open' && ctaRef.current) {
      gsap.to(ctaRef.current, { opacity: 1, y: 0, duration: 0.65, ease: 'power2.out', delay: 0.35 });
    }
  }, [phase]);

  if (phase === 'settled') return null;

  const isCardOpen = phase === 'open';

  return (
    <section
      aria-label="3D Cinematic Wedding Opening"
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 60,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '5.5rem 1.25rem 1.25rem',
        background: 'transparent',
        pointerEvents: 'auto',
        overflow: 'hidden',
      }}
    >
      {/* Giant Animated Golden Art Deco Geometric Frame */}
      <svg
        ref={frameSvgRef}
        viewBox="0 0 1200 760"
        preserveAspectRatio="none"
        aria-hidden="true"
        style={{
          position: 'absolute',
          inset: 'clamp(12px, 3vw, 34px)',
          width: 'calc(100% - clamp(24px, 6vw, 68px))',
          height: 'calc(100% - clamp(24px, 6vw, 68px))',
          pointerEvents: 'none',
          zIndex: 2,
        }}
      >
        <rect className="deco-draw-path" x="14" y="14" width="1172" height="732" stroke="#D6B46B" strokeOpacity="0.72" strokeWidth="1.4" fill="none" />
        <rect className="deco-draw-path" x="28" y="28" width="1144" height="704" stroke="#927044" strokeOpacity="0.58" strokeWidth="1" fill="none" />
        <path className="deco-draw-path" d="M360 14 L420 56 H780 L840 14" stroke="#D6B46B" strokeWidth="1.6" fill="none" />
        <path className="deco-draw-path" d="M360 746 L420 704 H780 L840 746" stroke="#D6B46B" strokeWidth="1.6" fill="none" />
        <path className="deco-draw-path" d="M14 115 H72 V68 H125 V14" stroke="#D6B46B" strokeWidth="1.8" fill="none" />
        <path className="deco-draw-path" d="M1186 115 H1128 V68 H1075 V14" stroke="#D6B46B" strokeWidth="1.8" fill="none" />
        <path className="deco-draw-path" d="M14 645 H72 V692 H125 V746" stroke="#D6B46B" strokeWidth="1.8" fill="none" />
        <path className="deco-draw-path" d="M1186 645 H1128 V692 H1075 V746" stroke="#D6B46B" strokeWidth="1.8" fill="none" />
        <line className="deco-draw-path" x1="14" y1="14" x2="180" y2="145" stroke="#927044" strokeOpacity="0.5" strokeWidth="1" />
        <line className="deco-draw-path" x1="1186" y1="14" x2="1020" y2="145" stroke="#927044" strokeOpacity="0.5" strokeWidth="1" />
        <line className="deco-draw-path" x1="14" y1="746" x2="180" y2="615" stroke="#927044" strokeOpacity="0.5" strokeWidth="1" />
        <line className="deco-draw-path" x1="1186" y1="746" x2="1020" y2="615" stroke="#927044" strokeOpacity="0.5" strokeWidth="1" />
      </svg>

      {/* Golden Light Sweep Across the Giant Frame */}
      <div
        ref={sweepRef}
        aria-hidden="true"
        style={{
          position: 'absolute',
          top: '-20%',
          bottom: '-20%',
          left: 0,
          width: '38%',
          background:
            'linear-gradient(105deg, transparent 0%, rgba(214,180,107,0.08) 32%, rgba(250,235,192,0.45) 50%, rgba(214,180,107,0.08) 68%, transparent 100%)',
          transform: 'skewX(-18deg)',
          filter: 'blur(8px)',
          pointerEvents: 'none',
          zIndex: 5,
        }}
      />

      {/* Top Skip Intro Action */}
      <div
        style={{
          position: 'absolute',
          top: 'clamp(1.25rem, 3vw, 2.2rem)',
          right: 'clamp(1.4rem, 3.5vw, 2.8rem)',
          zIndex: 20,
        }}
      >
        <button
          type="button"
          onClick={() => onComplete(false)}
          className="btn-deco-outline"
          style={{ padding: '0.5rem 1.15rem', fontSize: '0.62rem', letterSpacing: '0.24em' }}
        >
          Skip Intro
        </button>
      </div>

      {/* Phase Caption */}
      <div
        style={{
          position: 'relative',
          zIndex: 10,
          marginBottom: '0.75rem',
          minHeight: '1.35rem',
          textAlign: 'center',
        }}
      >
        <p
          style={{
            fontFamily: 'var(--font-sans)',
            fontSize: '0.64rem',
            letterSpacing: '0.38em',
            textTransform: 'uppercase',
            color: 'var(--champagne)',
            opacity: phase === 'dark' ? 0 : 0.92,
            transition: 'opacity 0.8s ease',
            margin: 0,
          }}
        >
          {phase === 'lines' && '1920s · Fifth Avenue'}
          {phase === 'emblem' && 'The House of Beaumont & Sterling'}
          {phase === 'sweep' && 'Gatsby Royale'}
          {phase === 'card' && 'Touch the Seal or Await Reveal'}
          {phase === 'open' && 'An Evening of Eternal Love'}
        </p>
      </div>

      {/* Floating 3D Gatefold Invitation Card */}
      <div ref={cardWrapRef} style={{ position: 'relative', zIndex: 12 }}>
        <InvitationCard3D
          isOpen={isCardOpen}
          onToggleOpen={() => {
            if (phase !== 'open') onSetPhase('open');
          }}
          interactiveTilt
        />
      </div>

      {/* Enter Gala Controls */}
      <div
        ref={ctaRef}
        style={{
          position: 'relative',
          zIndex: 15,
          marginTop: '1.5rem',
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'center',
          gap: '1rem',
        }}
      >
        <button
          type="button"
          onClick={() => onComplete(true)}
          className="btn-deco-gold light-sweep-card"
        >
          Enter the Gala with Music
        </button>
        <button
          type="button"
          onClick={() => onComplete(false)}
          className="btn-deco-outline"
        >
          Enter Silently
        </button>
      </div>
    </section>
  );
}

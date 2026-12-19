import { useEffect, useState } from 'react';
import { Disc3, Pause, Play, SkipForward, Volume2, VolumeX } from 'lucide-react';
import { BALLROOM_TRACKS, type BallroomAudioEngine } from '../audio/BallroomAudioEngine';

interface MusicControllerProps {
  engine: BallroomAudioEngine;
  isPlaying: boolean;
  trackIndex: number;
  onTogglePlay: () => void;
  onSelectTrack: (idx: number) => void;
}

export function MusicController({
  engine,
  isPlaying,
  trackIndex,
  onTogglePlay,
  onSelectTrack,
}: MusicControllerProps) {
  const [expanded, setExpanded] = useState(false);
  const [volume, setVolume] = useState(0.55);
  const [bars, setBars] = useState<number[]>([0.2, 0.3, 0.25, 0.4, 0.28, 0.22, 0.18]);

  useEffect(() => {
    if (!isPlaying) {
      setBars([0.16, 0.16, 0.16, 0.16, 0.16, 0.16, 0.16]);
      return;
    }
    let raf = 0;
    const tick = () => {
      setBars(engine.getVisualizerBars(7));
      raf = requestAnimationFrame(tick);
    };
    tick();
    return () => cancelAnimationFrame(raf);
  }, [engine, isPlaying]);

  const handleVolumeChange = (nextVal: number) => {
    setVolume(nextVal);
    engine.setVolume(nextVal);
  };

  const track = BALLROOM_TRACKS[trackIndex];

  return (
    <aside
      aria-label="Ballroom Orchestra Music Controls"
      style={{
        position: 'fixed',
        bottom: '1.25rem',
        right: '1.25rem',
        zIndex: 55,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'flex-end',
        gap: '0.6rem',
      }}
    >
      {expanded && (
        <div
          className="marble-panel"
          style={{
            width: '290px',
            padding: '1.1rem 1.15rem',
            border: '1px solid var(--champagne)',
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.65rem' }}>
            <span
              style={{
                fontFamily: 'var(--font-sans)',
                fontSize: '0.58rem',
                letterSpacing: '0.24em',
                textTransform: 'uppercase',
                color: 'var(--champagne)',
              }}
            >
              The Savoy Salon Orchestra
            </span>
            <button
              type="button"
              onClick={() => setExpanded(false)}
              style={{
                background: 'none',
                border: 'none',
                color: 'var(--ivory-muted)',
                fontSize: '0.72rem',
                cursor: 'pointer',
              }}
            >
              Hide
            </button>
          </div>

          <p
            style={{
              fontFamily: 'var(--font-serif-title)',
              fontSize: '0.96rem',
              color: 'var(--ivory)',
              margin: '0 0 0.2rem',
            }}
          >
            {track.title}
          </p>
          <p
            style={{
              fontFamily: 'var(--font-editorial)',
              fontStyle: 'italic',
              fontSize: '0.9rem',
              color: 'var(--ivory-muted)',
              margin: '0 0 0.9rem',
            }}
          >
            {track.subtitle}
          </p>

          {/* Track Selector */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem', marginBottom: '0.9rem' }}>
            {BALLROOM_TRACKS.map((t, i) => (
              <button
                key={t.id}
                type="button"
                onClick={() => onSelectTrack(i)}
                style={{
                  textAlign: 'left',
                  padding: '0.45rem 0.65rem',
                  fontFamily: 'var(--font-editorial)',
                  fontSize: '0.95rem',
                  border: i === trackIndex ? '1px solid var(--champagne)' : '1px solid rgba(214,180,107,0.2)',
                  background: i === trackIndex ? 'rgba(18,58,50,0.45)' : 'rgba(10,10,12,0.55)',
                  color: i === trackIndex ? 'var(--champagne)' : 'var(--ivory-muted)',
                  cursor: 'pointer',
                }}
              >
                {i + 1}. {t.title}
              </button>
            ))}
          </div>

          {/* Volume Control */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
            <button
              type="button"
              aria-label={volume === 0 ? 'Unmute' : 'Mute'}
              onClick={() => handleVolumeChange(volume === 0 ? 0.55 : 0)}
              style={{
                background: 'none',
                border: 'none',
                color: 'var(--champagne)',
                cursor: 'pointer',
                padding: 0,
                display: 'flex',
              }}
            >
              {volume === 0 ? <VolumeX size={16} /> : <Volume2 size={16} />}
            </button>
            <input
              type="range"
              min={0}
              max={1}
              step={0.01}
              value={volume}
              aria-label="Ballroom music volume"
              onChange={(e) => handleVolumeChange(Number(e.target.value))}
              style={{ flex: 1, accentColor: '#D6B46B', cursor: 'pointer' }}
            />
          </div>
        </div>
      )}

      {/* Compact Floating Art Deco Gramophone Bar */}
      <div
        className="marble-panel"
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '0.65rem',
          padding: '0.52rem 0.85rem',
          border: '1px solid rgba(214, 180, 107, 0.58)',
          borderRadius: '999px',
          boxShadow: '0 10px 30px rgba(0, 0, 0, 0.72)',
        }}
      >
        <button
          type="button"
          onClick={onTogglePlay}
          aria-label={isPlaying ? 'Pause ballroom music' : 'Play ballroom music'}
          style={{
            width: '32px',
            height: '32px',
            borderRadius: '50%',
            background: 'linear-gradient(135deg, #D6B46B, #927044)',
            border: '1px solid #f5e2ae',
            color: '#101012',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
          }}
        >
          {isPlaying ? <Pause size={14} /> : <Play size={14} style={{ marginLeft: '1px' }} />}
        </button>

        {/* Live Audio-Reactive Equalizer Bars */}
        <div
          aria-hidden="true"
          style={{
            display: 'flex',
            alignItems: 'flex-end',
            gap: '2.5px',
            height: '20px',
            padding: '0 2px',
          }}
        >
          {bars.map((val, idx) => (
            <span
              key={idx}
              style={{
                width: '2.5px',
                height: `${Math.round(val * 20)}px`,
                background: 'linear-gradient(180deg, #f5e2ae, #D6B46B)',
                borderRadius: '2px',
                transition: 'height 0.08s linear',
              }}
            />
          ))}
        </div>

        <button
          type="button"
          onClick={() => setExpanded((prev) => !prev)}
          style={{
            background: 'none',
            border: 'none',
            color: 'var(--ivory)',
            display: 'flex',
            alignItems: 'center',
            gap: '0.4rem',
            cursor: 'pointer',
            fontFamily: 'var(--font-sans)',
            fontSize: '0.62rem',
            letterSpacing: '0.16em',
            textTransform: 'uppercase',
            padding: '0 0.2rem',
          }}
        >
          <Disc3
            size={14}
            color="#D6B46B"
            style={{
              animation: isPlaying ? 'spinSlow 4s linear infinite' : 'none',
            }}
          />
          <span className="hide-mobile">{track.title}</span>
        </button>

        <button
          type="button"
          onClick={() => onSelectTrack((trackIndex + 1) % BALLROOM_TRACKS.length)}
          aria-label="Next ballroom track"
          style={{
            background: 'none',
            border: 'none',
            color: 'var(--champagne)',
            display: 'flex',
            alignItems: 'center',
            cursor: 'pointer',
            padding: '0.15rem',
          }}
        >
          <SkipForward size={14} />
        </button>
      </div>

      <style>{`@keyframes spinSlow { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }`}</style>
    </aside>
  );
}

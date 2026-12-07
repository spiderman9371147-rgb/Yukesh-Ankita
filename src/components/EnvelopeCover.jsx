import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { THEME_IMAGES, WEDDING_DATA } from '../data/weddingData';
import './EnvelopeCover.css';

const PARTICLE_COLORS = ['#6f8a6a', '#2e4733', '#a9874e', '#efeae0'];

function createSeededRng(seedStr) {
  let hash = 0x811c9dc5;
  for (let i = 0; i < seedStr.length; i++) {
    hash ^= seedStr.charCodeAt(i);
    hash = Math.imul(hash, 0x1000193);
  }
  let state = hash >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t ^ (t + Math.imul(t ^ (t >>> 7), 61 | t))) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 0x100000000;
  };
}

function FlowerParticleSvg() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" width="1em" height="1em">
      <g>
        <ellipse cx="12" cy="5" rx="2.2" ry="4.5" />
        <ellipse cx="12" cy="5" rx="2.2" ry="4.5" transform="rotate(60 12 12)" />
        <ellipse cx="12" cy="5" rx="2.2" ry="4.5" transform="rotate(120 12 12)" />
        <ellipse cx="12" cy="5" rx="2.2" ry="4.5" transform="rotate(180 12 12)" />
        <ellipse cx="12" cy="5" rx="2.2" ry="4.5" transform="rotate(240 12 12)" />
        <ellipse cx="12" cy="5" rx="2.2" ry="4.5" transform="rotate(300 12 12)" />
      </g>
      <circle cx="12" cy="12" r="1.8" fillOpacity="0.45" />
    </svg>
  );
}

function playOpenChime() {
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const now = ctx.currentTime;

    [523.25, 659.25, 783.99, 1046.5].forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.type = 'sine';
      const start = now + 0.1 * idx;
      osc.frequency.setValueAtTime(freq, start);
      gain.gain.setValueAtTime(0, now);
      gain.gain.linearRampToValueAtTime(0.035 - 0.005 * idx, start + 0.01);
      gain.gain.exponentialRampToValueAtTime(0.001, start + 1.8);
      osc.start(start);
      osc.stop(start + 1.8);
    });

    [1567.98, 2093].forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.type = 'sine';
      const start = now + 0.35 + 0.1 * idx;
      osc.frequency.setValueAtTime(freq, start);
      gain.gain.setValueAtTime(0, now);
      gain.gain.linearRampToValueAtTime(0.015, start + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.001, start + 1.2);
      osc.start(start);
      osc.stop(start + 1.2);
    });

    const bassOsc = ctx.createOscillator();
    const bassGain = ctx.createGain();
    const filter = ctx.createBiquadFilter();
    bassOsc.connect(filter);
    filter.connect(bassGain);
    bassGain.connect(ctx.destination);
    bassOsc.type = 'sine';
    bassOsc.frequency.setValueAtTime(261.63, now);
    filter.type = 'lowpass';
    filter.frequency.value = 400;
    bassGain.gain.setValueAtTime(0, now);
    bassGain.gain.linearRampToValueAtTime(0.025, now + 0.4);
    bassGain.gain.setValueAtTime(0.02, now + 1);
    bassGain.gain.exponentialRampToValueAtTime(0.001, now + 2.5);
    bassOsc.start(now);
    bassOsc.stop(now + 2.5);

    setTimeout(() => {
      [783.99, 987.77, 1174.66, 1567.98].forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.type = 'sine';
        const start = ctx.currentTime + 0.06 * idx;
        osc.frequency.setValueAtTime(freq, start);
        gain.gain.setValueAtTime(0, ctx.currentTime);
        gain.gain.linearRampToValueAtTime(0.025, start + 0.01);
        gain.gain.exponentialRampToValueAtTime(0.001, start + 0.6);
        osc.start(start);
        osc.stop(start + 0.6);
      });
    }, 1200);
  } catch {
    // AudioContext blocked or unavailable
  }
}

export default function EnvelopeCover({ onOpen, onStartMusic }) {
  const [phase, setPhase] = useState('idle');
  const [burstParticles, setBurstParticles] = useState([]);
  const doneCalledRef = useRef(false);
  const openStartRef = useRef(null);

  const ambientParticles = useMemo(() => {
    const rng = createSeededRng(
      `jasmine_green:${WEDDING_DATA.groomShortName}:${WEDDING_DATA.brideShortName}`
    );
    return Array.from({ length: 12 }, (_, idx) => {
      const duration = 18 + 8 * rng();
      return {
        id: idx,
        x: 5 + 90 * rng(),
        color: PARTICLE_COLORS[Math.floor(rng() * PARTICLE_COLORS.length)],
        size: 10 + 14 * rng(),
        duration,
        delay: -rng() * duration,
        sway: (rng() - 0.5) * 60,
      };
    });
  }, []);

  const createBurstParticles = useCallback(() => {
    return Array.from({ length: 32 }, (_, idx) => {
      const angle = (2 * Math.PI * idx) / 32 + (Math.random() - 0.5) * 0.4;
      const radius = 25 + 60 * Math.random();
      return {
        id: idx,
        x: 50 + Math.cos(angle) * radius,
        y: 50 + Math.sin(angle) * radius,
        color: PARTICLE_COLORS[Math.floor(Math.random() * PARTICLE_COLORS.length)],
        size: 10 + 16 * Math.random(),
        rotStart: (Math.random() - 0.5) * 30,
        rotEnd: (Math.random() - 0.5) * 360,
        delay: 0.15 * Math.random(),
      };
    });
  }, []);

  const finishOpening = useCallback(() => {
    if (!doneCalledRef.current) {
      doneCalledRef.current = true;
      setPhase('done');
      onOpen?.();
    }
  }, [onOpen]);

  useEffect(() => {
    if (phase !== 'opening' && phase !== 'away') return undefined;
    let watchdog = setTimeout(finishOpening, 2600);
    const onVisChange = () => {
      if (document.visibilityState === 'visible') {
        openStartRef.current = Date.now();
        clearTimeout(watchdog);
        watchdog = setTimeout(finishOpening, 2600);
      }
    };
    document.addEventListener('visibilitychange', onVisChange);
    return () => {
      clearTimeout(watchdog);
      document.removeEventListener('visibilitychange', onVisChange);
    };
  }, [phase, finishOpening]);

  useEffect(() => {
    if (burstParticles.length === 0) return undefined;
    const timer = setTimeout(() => setBurstParticles([]), 1500);
    return () => clearTimeout(timer);
  }, [burstParticles]);

  if (phase === 'done') return null;

  const isBreaking = phase === 'opening' || phase === 'away';

  const handleOpenClick = (e) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) {
      return;
    }
    if (phase !== 'idle') {
      const started = openStartRef.current;
      if (started === null || Date.now() - started <= 2600) {
        e.preventDefault();
      }
      return;
    }

    e.preventDefault();
    openStartRef.current = Date.now();
    onStartMusic?.();
    playOpenChime();
    setPhase('opening');

    setTimeout(() => {
      setBurstParticles(createBurstParticles());
      setPhase('away');
    }, 500);

    setTimeout(() => {
      finishOpening();
    }, 1300);
  };

  return (
    <div
      data-landing-screenshot-id="invite-envelope"
      className={`envelope-overlay ${
        phase === 'idle' ? 'envelope-overlay--idle' : 'envelope-overlay--animating'
      }`}
    >
      <div className="envelope-ambient-layer">
        {ambientParticles.map((p) => (
          <div
            key={p.id}
            className="envelope-ambient-particle"
            style={{
              left: `${p.x}%`,
              color: p.color,
              fontSize: `${p.size}px`,
              '--sway': `${p.sway}px`,
              animation: `ambient-fall ${p.duration}s ease-in-out ${p.delay}s infinite`,
            }}
          >
            <FlowerParticleSvg />
          </div>
        ))}
      </div>

      {burstParticles.length > 0 && (
        <div className="envelope-burst-layer">
          {burstParticles.map((p) => (
            <div
              key={p.id}
              className="envelope-burst-particle"
              style={{
                color: p.color,
                fontSize: `${p.size}px`,
                textShadow: `0 0 10px ${p.color}`,
                '--dx': `${(p.x - 50) * 5}px`,
                '--dy': `${(p.y - 50) * 5}px`,
                '--rot-start': `${p.rotStart}deg`,
                '--rot-end': `${p.rotEnd}deg`,
                animation: `particle-burst 1.4s cubic-bezier(0.25, 0.46, 0.45, 0.94) ${p.delay}s forwards`,
              }}
            >
              <FlowerParticleSvg />
            </div>
          ))}
        </div>
      )}

      <div
        className={`envelope-center-wrap ${
          phase === 'away' ? 'envelope-center-wrap--away' : ''
        }`}
      >
        <div className="envelope-card-size">
          <div
            className={`envelope-seal ${
              phase === 'idle'
                ? 'envelope-seal--idle'
                : isBreaking
                  ? 'envelope-seal--breaking'
                  : ''
            }`}
          >
            <svg viewBox="0 0 24 24" className="envelope-seal-heart">
              <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
            </svg>
          </div>

          {isBreaking && <div className="envelope-seal-ring" />}

          <div className="envelope-card-surface">
            <div className="envelope-card-paper">
              <img
                src={THEME_IMAGES.flowerDecoration}
                alt=""
                aria-hidden="true"
                className="envelope-flower-tl"
              />
              <img
                src={THEME_IMAGES.flower2}
                alt=""
                aria-hidden="true"
                className="envelope-flower-br"
              />
            </div>

            <div className="envelope-card-body">
              <h1 className="envelope-couple-heading">
                <span className="envelope-name-line">{WEDDING_DATA.groomShortName}</span>
                <span className="envelope-ampersand">&amp;</span>
                <span className="envelope-name-line">{WEDDING_DATA.brideShortName}</span>
              </h1>

              <div className="envelope-divider-row">
                <div className="envelope-divider-line-left" />
                <span className="envelope-divider-leaf">❦</span>
                <div className="envelope-divider-line-right" />
              </div>

              <div className="envelope-date">
                <span dir="auto">{WEDDING_DATA.envelopeDate}</span>
              </div>

              <div className="envelope-greeting-wrap">
                <p className="envelope-greeting">
                  <span dir="auto">{WEDDING_DATA.envelopeGreeting}</span>
                </p>
              </div>

              <a
                href="?open=1"
                rel="nofollow"
                aria-busy={phase !== 'idle'}
                onClick={handleOpenClick}
                onKeyDown={(e) => {
                  if (e.key === ' ' || e.key === 'Spacebar') {
                    e.preventDefault();
                    e.currentTarget.click();
                  }
                }}
                className="envelope-open-btn"
              >
                <span dir="auto">{WEDDING_DATA.envelopeOpenButton}</span>
                <div className="envelope-open-shine" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

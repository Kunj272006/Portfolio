import React from 'react';
import {
  AbsoluteFill,
  Easing,
  Img,
  Sequence,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';

export type LutMode = 'log' | 'grade' | 'koda';

export interface KunjShowreelProps {
  lutMode?: LutMode;
  [key: string]: unknown;
}

const ISOM_EASE = {
  snapEnter: Easing.bezier(0.16, 1, 0.3, 1),
  heavySettle: Easing.bezier(0.22, 1, 0.36, 1),
  crispExit: Easing.bezier(0.7, 0, 0.84, 0),
  morph: Easing.bezier(0.83, 0, 0.17, 1),
};

const LUT_FILTERS: Record<LutMode, string> = {
  log: 'contrast(0.72) saturate(0.45) brightness(1.14)',
  grade: 'contrast(1.08) saturate(1.12) brightness(1.0)',
  koda: 'contrast(1.22) saturate(1.26) sepia(0.2) hue-rotate(-5deg) brightness(0.97)',
};

const LUT_LABELS: Record<LutMode, string> = {
  log: 'S-LOG3 / FLAT RAW',
  grade: 'REC.709 STUDIO MASTER',
  koda: 'KODACHROME 64 EMULATION',
};

const BUILD_ITEMS = [
  {
    idx: '01',
    tag: 'AI · HEALTHCARE',
    title: 'MediTriage AI',
    desc: 'Gemini Multimodal Clinical Symptom Assessment',
    img: 'assets/meditriage-logo.png',
    dark: false,
  },
  {
    idx: '02',
    tag: 'BRAND · STREETWEAR',
    title: 'True North Drip',
    desc: '400GSM Heavyweight Capsule Storefront',
    img: null,
    dark: true,
  },
  {
    idx: '03',
    tag: 'WEB · MOBILITY',
    title: 'RideHub',
    desc: 'Unified Self-Drive Geospatial Aggregator',
    img: 'assets/ridehub-logo.png',
    dark: false,
  },
];

const HookBeat: React.FC = () => {
  const frame = useCurrentFrame();

  const kickerP = interpolate(frame, [4, 24], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: ISOM_EASE.snapEnter,
  });

  const line1P = interpolate(frame, [12, 40], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: ISOM_EASE.snapEnter,
  });

  const line2P = interpolate(frame, [22, 52], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: ISOM_EASE.snapEnter,
  });

  const highlightP = interpolate(frame, [44, 72], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: ISOM_EASE.heavySettle,
  });

  const subP = interpolate(frame, [58, 84], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: ISOM_EASE.snapEnter,
  });

  const exitP = interpolate(frame, [142, 162], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: ISOM_EASE.crispExit,
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: '#E7E4DC',
        justifyContent: 'center',
        padding: '0 140px',
        opacity: 1 - exitP,
        transform: `scale(${1 + exitP * 0.03})`,
      }}
    >
      <div style={{ maxWidth: 1560 }}>
        <div
          style={{
            fontFamily: 'IBM Plex Mono, monospace',
            fontSize: 22,
            fontWeight: 700,
            letterSpacing: '0.16em',
            color: '#D2141C',
            marginBottom: 28,
            opacity: kickerP,
            transform: `translateY(${(1 - kickerP) * 18}px)`,
          }}
        >
          01 · PROLOGUE — CODE &amp; TIMELINE
        </div>

        <div
          style={{
            fontFamily: 'Libre Franklin, sans-serif',
            fontSize: 124,
            fontWeight: 800,
            lineHeight: 0.94,
            letterSpacing: '-0.045em',
            color: '#161514',
            opacity: line1P,
            transform: `translateY(${(1 - line1P) * 30}px)`,
            filter: `blur(${(1 - line1P) * 9}px)`,
          }}
        >
          NOT JUST CODE.
        </div>

        <div
          style={{
            display: 'flex',
            alignItems: 'baseline',
            gap: 28,
            marginTop: 12,
            opacity: line2P,
            transform: `translateY(${(1 - line2P) * 30}px)`,
            filter: `blur(${(1 - line2P) * 9}px)`,
          }}
        >
          <span
            style={{
              fontFamily: 'Libre Franklin, sans-serif',
              fontSize: 124,
              fontWeight: 800,
              lineHeight: 0.94,
              letterSpacing: '-0.045em',
              color: '#161514',
            }}
          >
            LIVING
          </span>
          <span
            style={{
              position: 'relative',
              display: 'inline-block',
              fontFamily: 'Instrument Serif, Georgia, serif',
              fontStyle: 'italic',
              fontSize: 154,
              lineHeight: 0.9,
              color: '#1048EF',
              padding: '0 20px',
              zIndex: 1,
            }}
          >
            <span
              style={{
                position: 'absolute',
                left: 0,
                right: 0,
                bottom: 10,
                height: 46,
                backgroundColor: '#F7C41F',
                borderRadius: 6,
                zIndex: -1,
                transformOrigin: 'left center',
                transform: `scaleX(${highlightP})`,
              }}
            />
            Motion.
          </span>
        </div>

        <div
          style={{
            marginTop: 48,
            paddingTop: 28,
            borderTop: '2px solid rgba(22, 21, 20, 0.16)',
            display: 'flex',
            justifyContent: 'space-between',
            fontFamily: 'IBM Plex Mono, monospace',
            fontSize: 22,
            color: '#6E6A5F',
            letterSpacing: '0.06em',
            opacity: subP,
            transform: `translateY(${(1 - subP) * 14}px)`,
          }}
        >
          <span>AI ENGINEERING · CREATIVE DEVELOPMENT · 4K EDITING</span>
          <span style={{ color: '#161514', fontWeight: 700 }}>REMOTION 60 FPS</span>
        </div>
      </div>
    </AbsoluteFill>
  );
};

const StudioBeat: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const wipeCols = 6;
  const wipeRows = 4;

  const enterP = interpolate(frame, [10, 38], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: ISOM_EASE.heavySettle,
  });

  const portraitSpring = spring({
    frame: frame - 18,
    fps,
    config: { mass: 1.1, stiffness: 180, damping: 24 },
  });

  const exitP = interpolate(frame, [205, 225], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: ISOM_EASE.crispExit,
  });

  const drift = Math.sin((frame / fps) * 1.4) * 34;

  const stackCards = [
    {
      num: '01',
      title: 'Gemini Multimodal AI',
      sub: 'Rule-Validated Triage & Vision Extraction',
    },
    {
      num: '02',
      title: 'Senior Frontend Craft',
      sub: 'React · TypeScript · GSAP · Lenis · Remotion',
    },
    {
      num: '03',
      title: 'DaVinci Resolve Studio',
      sub: 'Rec.709 · Kodachrome 64 · Sound Foley',
    },
  ];

  return (
    <AbsoluteFill
      style={{
        backgroundColor: '#0D0E12',
        color: '#F8F8FA',
        opacity: 1 - exitP,
        filter: `blur(${exitP * 8}px)`,
      }}
    >
      {/* Drifting ambient obsidian orbs */}
      <div
        style={{
          position: 'absolute',
          top: -120 + drift,
          left: -80,
          width: 760,
          height: 760,
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(16, 72, 239, 0.42), transparent 70%)',
          filter: 'blur(90px)',
        }}
      />
      <div
        style={{
          position: 'absolute',
          bottom: -140 - drift,
          right: 60,
          width: 680,
          height: 680,
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(247, 196, 31, 0.25), transparent 70%)',
          filter: 'blur(90px)',
        }}
      />

      <div
        style={{
          position: 'absolute',
          inset: '96px 110px',
          display: 'grid',
          gridTemplateColumns: '1.15fr 0.85fr',
          gap: 64,
          alignItems: 'center',
        }}
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
          <div
            style={{
              opacity: enterP,
              transform: `translateY(${(1 - enterP) * 20}px)`,
            }}
          >
            <div
              style={{
                fontFamily: 'IBM Plex Mono, monospace',
                fontSize: 19,
                letterSpacing: '0.16em',
                color: '#F7C41F',
                marginBottom: 14,
              }}
            >
              02 · THE SYSTEM
            </div>
            <div
              style={{
                fontFamily: 'Libre Franklin, sans-serif',
                fontSize: 70,
                fontWeight: 800,
                letterSpacing: '-0.035em',
                lineHeight: 0.96,
              }}
            >
              LOGIC MEETS{' '}
              <span
                style={{
                  fontFamily: 'Instrument Serif, Georgia, serif',
                  fontStyle: 'italic',
                  fontWeight: 400,
                  color: '#F7C41F',
                  fontSize: 84,
                }}
              >
                timing.
              </span>
            </div>
          </div>

          {stackCards.map((card, i) => {
            const p = interpolate(frame, [26 + i * 10, 56 + i * 10], [0, 1], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
              easing: ISOM_EASE.snapEnter,
            });
            const scannerPhase = interpolate(frame, [85 + i * 24, 115 + i * 24], [0, 1], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
            });
            const isHighlighted = scannerPhase > 0.1 && scannerPhase < 0.9;
            return (
              <div
                key={card.num}
                style={{
                  background: isHighlighted ? 'rgba(16, 72, 239, 0.18)' : 'rgba(255, 255, 255, 0.08)',
                  border: `1px solid ${isHighlighted ? 'rgba(247, 196, 31, 0.6)' : 'rgba(255, 255, 255, 0.14)'}`,
                  borderRadius: 20,
                  padding: '26px 32px',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  opacity: p,
                  transform: `translateX(${(1 - p) * -32}px) scale(${isHighlighted ? 1.02 : 1})`,
                }}
              >
                <div>
                  <div
                    style={{
                      fontFamily: 'Libre Franklin, sans-serif',
                      fontSize: 30,
                      fontWeight: 700,
                      letterSpacing: '-0.02em',
                    }}
                  >
                    {card.title}
                  </div>
                  <div
                    style={{
                      fontFamily: 'IBM Plex Mono, monospace',
                      fontSize: 16,
                      color: 'rgba(248, 248, 250, 0.68)',
                      marginTop: 6,
                    }}
                  >
                    {card.sub}
                  </div>
                </div>
                <span
                  style={{
                    fontFamily: 'IBM Plex Mono, monospace',
                    fontSize: 16,
                    fontWeight: 700,
                    padding: '8px 16px',
                    borderRadius: 999,
                    background: isHighlighted ? '#F7C41F' : 'rgba(255, 255, 255, 0.1)',
                    color: isHighlighted ? '#161514' : '#F8F8FA',
                  }}
                >
                  {card.num}
                </span>
              </div>
            );
          })}
        </div>

        <div
          style={{
            height: 760,
            borderRadius: 26,
            background: 'rgba(255, 255, 255, 0.05)',
            border: '1px solid rgba(255, 255, 255, 0.14)',
            display: 'flex',
            alignItems: 'flex-end',
            justifyContent: 'center',
            overflow: 'hidden',
            opacity: interpolate(portraitSpring, [0, 0.4], [0, 1], { extrapolateRight: 'clamp' }),
            transform: `translateY(${(1 - portraitSpring) * 40}px) scale(${0.95 + portraitSpring * 0.05})`,
          }}
        >
          <Img
            src={staticFile('assets/kunj-portrait.png')}
            style={{
              width: '86%',
              height: 'auto',
              objectFit: 'contain',
            }}
          />
        </div>
      </div>

      {/* Diagonal Cobalt & Gold Square Wipe Overlay (frames 0..24) */}
      {frame < 28 && (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            display: 'grid',
            gridTemplateColumns: `repeat(${wipeCols}, 1fr)`,
            gridTemplateRows: `repeat(${wipeRows}, 1fr)`,
            pointerEvents: 'none',
            zIndex: 50,
          }}
        >
          {Array.from({ length: wipeCols * wipeRows }).map((_, idx) => {
            const col = idx % wipeCols;
            const row = Math.floor(idx / wipeCols);
            const diag = (col + row) / (wipeCols + wipeRows - 2);
            const cellOut = interpolate(frame, [6 + diag * 10, 18 + diag * 10], [1, 0], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
              easing: ISOM_EASE.crispExit,
            });
            return (
              <div
                key={idx}
                style={{
                  backgroundColor: (col + row) % 3 === 1 ? '#F7C41F' : '#1048EF',
                  transform: `scale(${cellOut})`,
                }}
              />
            );
          })}
        </div>
      )}
    </AbsoluteFill>
  );
};

const BuildsBeat: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const headP = interpolate(frame, [0, 26], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: ISOM_EASE.snapEnter,
  });

  const exitP = interpolate(frame, [120, 138], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: ISOM_EASE.crispExit,
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: '#F6F3EC',
        padding: '96px 110px',
        justifyContent: 'center',
        opacity: 1 - exitP,
        transform: `translateY(${exitP * -24}px)`,
      }}
    >
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'flex-end',
          paddingBottom: 24,
          marginBottom: 48,
          borderBottom: '2px solid rgba(22, 21, 20, 0.14)',
          opacity: headP,
          transform: `translateY(${(1 - headP) * 20}px)`,
        }}
      >
        <div
          style={{
            fontFamily: 'Libre Franklin, sans-serif',
            fontSize: 82,
            fontWeight: 800,
            letterSpacing: '-0.04em',
            lineHeight: 0.95,
            color: '#161514',
          }}
        >
          THINGS THAT{' '}
          <span
            style={{
              fontFamily: 'Instrument Serif, Georgia, serif',
              fontStyle: 'italic',
              fontWeight: 400,
              color: '#1048EF',
              fontSize: 96,
            }}
          >
            exist.
          </span>
        </div>
        <div
          style={{
            fontFamily: 'IBM Plex Mono, monospace',
            fontSize: 20,
            color: '#6E6A5F',
            letterSpacing: '0.1em',
          }}
        >
          03 · VERIFIED BUILDS
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 36 }}>
        {BUILD_ITEMS.map((item, i) => {
          const s = spring({
            frame: frame - (10 + i * 8),
            fps,
            config: { mass: 0.9, stiffness: 210, damping: 24 },
          });
          return (
            <div
              key={item.idx}
              style={{
                background: '#FBF9F4',
                border: '1px solid rgba(22, 21, 20, 0.12)',
                borderRadius: 20,
                padding: 32,
                boxShadow: '0 24px 48px -22px rgba(40, 28, 8, 0.32)',
                opacity: interpolate(s, [0, 0.35], [0, 1], { extrapolateRight: 'clamp' }),
                transform: `translateY(${(1 - s) * 44}px) scale(${0.95 + s * 0.05})`,
              }}
            >
              <div
                style={{
                  height: 300,
                  borderRadius: 14,
                  background: item.dark ? '#141312' : '#EFEAE0',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  overflow: 'hidden',
                  marginBottom: 24,
                }}
              >
                {item.img ? (
                  <Img
                    src={staticFile(item.img)}
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                  />
                ) : (
                  <span
                    style={{
                      fontFamily: 'Instrument Serif, Georgia, serif',
                      fontSize: 44,
                      color: '#FFFFFF',
                      letterSpacing: '-0.02em',
                    }}
                  >
                    TRUE NORTH DRIP
                  </span>
                )}
              </div>
              <div
                style={{
                  fontFamily: 'IBM Plex Mono, monospace',
                  fontSize: 16,
                  color: '#D2141C',
                  fontWeight: 700,
                  letterSpacing: '0.1em',
                }}
              >
                {item.idx} · {item.tag}
              </div>
              <div
                style={{
                  fontFamily: 'Instrument Serif, Georgia, serif',
                  fontSize: 48,
                  color: '#161514',
                  marginTop: 8,
                  lineHeight: 1.05,
                }}
              >
                {item.title}
              </div>
              <div
                style={{
                  fontFamily: 'Newsreader, Georgia, serif',
                  fontSize: 22,
                  color: '#3B3934',
                  marginTop: 10,
                  lineHeight: 1.35,
                }}
              >
                {item.desc}
              </div>
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};

const EndCardBeat: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const markP = interpolate(frame, [6, 30], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: ISOM_EASE.heavySettle,
  });

  const stampSpring = spring({
    frame: frame - 16,
    fps,
    config: { mass: 0.7, stiffness: 260, damping: 18 },
  });

  const ctaP = interpolate(frame, [22, 42], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: ISOM_EASE.snapEnter,
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: '#E7E4DC',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <div style={{ textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 22 }}>
        <div
          style={{
            fontFamily: 'IBM Plex Mono, monospace',
            fontSize: 18,
            fontWeight: 700,
            letterSpacing: '0.18em',
            color: '#D2141C',
            border: '3px solid #D2141C',
            padding: '8px 20px',
            borderRadius: 8,
            transform: `scale(${0.85 + stampSpring * 0.15}) rotate(-4deg)`,
            opacity: interpolate(stampSpring, [0, 0.3], [0, 1], { extrapolateRight: 'clamp' }),
          }}
        >
          FROM SCRATCH · 2026
        </div>

        <div
          style={{
            fontFamily: 'Instrument Serif, Georgia, serif',
            fontSize: 196,
            lineHeight: 0.86,
            letterSpacing: '-0.04em',
            color: '#161514',
            opacity: markP,
            transform: `translateY(${(1 - markP) * 28}px)`,
            filter: `blur(${(1 - markP) * 8}px)`,
          }}
        >
          Kunj<span style={{ color: '#D2141C' }}>.</span>
        </div>

        <div
          style={{
            fontFamily: 'Newsreader, Georgia, serif',
            fontStyle: 'italic',
            fontSize: 44,
            color: '#3B3934',
            opacity: ctaP,
          }}
        >
          AI Engineer · Developer · Video Editor
        </div>

        <div
          style={{
            marginTop: 12,
            backgroundColor: '#1048EF',
            color: '#FFFFFF',
            fontFamily: 'IBM Plex Mono, monospace',
            fontSize: 22,
            fontWeight: 600,
            padding: '18px 38px',
            borderRadius: 999,
            opacity: ctaP,
            transform: `translateY(${(1 - ctaP) * 14}px)`,
          }}
        >
          kunjsodhi1@gmail.com
        </div>
      </div>
    </AbsoluteFill>
  );
};

export const KunjShowreel: React.FC<KunjShowreelProps> = ({ lutMode = 'grade' }) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const currentSec = Math.floor(frame / fps);
  const ff = String(frame % fps).padStart(2, '0');
  const ss = String(currentSec % 60).padStart(2, '0');
  const mm = String(Math.floor(currentSec / 60)).padStart(2, '0');
  const progressPct = Math.round((frame / (durationInFrames - 1)) * 100);

  return (
    <AbsoluteFill
      style={{
        backgroundColor: '#E7E4DC',
        filter: LUT_FILTERS[lutMode],
      }}
    >
      <Sequence from={0} durationInFrames={165}>
        <HookBeat />
      </Sequence>
      <Sequence from={155} durationInFrames={230}>
        <StudioBeat />
      </Sequence>
      <Sequence from={375} durationInFrames={140}>
        <BuildsBeat />
      </Sequence>
      <Sequence from={500} durationInFrames={100}>
        <EndCardBeat />
      </Sequence>

      {/* Studio Monitor Chrome Overlay */}
      <div
        style={{
          position: 'absolute',
          top: 28,
          left: 44,
          right: 44,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          pointerEvents: 'none',
          fontFamily: 'IBM Plex Mono, monospace',
          fontSize: 16,
          fontWeight: 700,
          letterSpacing: '0.1em',
          zIndex: 80,
        }}
      >
        <span
          style={{
            background: 'rgba(22, 21, 20, 0.86)',
            color: '#F7C41F',
            padding: '6px 14px',
            borderRadius: 6,
            border: '1px solid rgba(255, 255, 255, 0.16)',
          }}
        >
          REC ● {mm}:{ss}:{ff}
        </span>

        <span
          style={{
            background: 'rgba(22, 21, 20, 0.86)',
            color: '#F6F3EC',
            padding: '6px 14px',
            borderRadius: 6,
            border: '1px solid rgba(255, 255, 255, 0.16)',
          }}
        >
          LUT: {LUT_LABELS[lutMode]} · {progressPct}%
        </span>
      </div>
    </AbsoluteFill>
  );
};

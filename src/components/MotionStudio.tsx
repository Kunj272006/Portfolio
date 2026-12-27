import React, { useEffect, useRef, useState } from 'react';
import { Player, type PlayerRef } from '@remotion/player';
import '@hyperframes/player';
import type { HyperframesPlayer } from '@hyperframes/player';
import { KunjShowreel, type LutMode } from '../remotion/KunjShowreel';
import { sfx } from '../utils/sound';

type EngineMode = 'remotion' | 'hyperframes';

export const MotionStudio: React.FC = () => {
  const [engine, setEngine] = useState<EngineMode>('remotion');
  const [lutMode, setLutMode] = useState<LutMode>('grade');
  const [isPlaying, setIsPlaying] = useState(false);
  const [hfTime, setHfTime] = useState(0);
  const [hfDuration, setHfDuration] = useState(12);

  const remotionRef = useRef<PlayerRef>(null);
  const hfRef = useRef<HyperframesPlayer | null>(null);

  useEffect(() => {
    const player = hfRef.current;
    if (!player || engine !== 'hyperframes') return;

    const onReady = (e: Event) => {
      const detail = (e as CustomEvent<{ duration?: number }>).detail;
      if (detail?.duration) setHfDuration(detail.duration);
    };
    const onTime = (e: Event) => {
      const detail = (e as CustomEvent<{ currentTime?: number }>).detail;
      if (typeof detail?.currentTime === 'number') setHfTime(detail.currentTime);
    };
    const onPlay = () => setIsPlaying(true);
    const onPause = () => setIsPlaying(false);

    player.addEventListener('ready', onReady);
    player.addEventListener('timeupdate', onTime);
    player.addEventListener('play', onPlay);
    player.addEventListener('pause', onPause);

    return () => {
      player.removeEventListener('ready', onReady);
      player.removeEventListener('timeupdate', onTime);
      player.removeEventListener('play', onPlay);
      player.removeEventListener('pause', onPause);
    };
  }, [engine]);

  useEffect(() => {
    const player = remotionRef.current;
    if (!player || engine !== 'remotion') return;
    const onPlay = () => setIsPlaying(true);
    const onPause = () => setIsPlaying(false);
    player.addEventListener('play', onPlay);
    player.addEventListener('pause', onPause);
    return () => {
      player.removeEventListener('play', onPlay);
      player.removeEventListener('pause', onPause);
    };
  }, [engine]);

  const handleEngineSwitch = (next: EngineMode) => {
    sfx.playSnap();
    setIsPlaying(false);
    setEngine(next);
  };

  const handleLutSwitch = (lut: LutMode) => {
    sfx.playClick(700);
    setLutMode(lut);
  };

  const handleTogglePlay = () => {
    sfx.playClick(640);
    if (engine === 'remotion' && remotionRef.current) {
      remotionRef.current.toggle();
    } else if (engine === 'hyperframes' && hfRef.current) {
      if (hfRef.current.paused) {
        hfRef.current.play();
      } else {
        hfRef.current.pause();
      }
    }
  };

  const handleRestart = () => {
    sfx.playSnap();
    if (engine === 'remotion' && remotionRef.current) {
      remotionRef.current.seekTo(0);
      remotionRef.current.play();
    } else if (engine === 'hyperframes' && hfRef.current) {
      hfRef.current.seek(0, { keepPlaying: true });
      hfRef.current.play();
    }
  };

  return (
    <section className="scene editing" id="editing">
      <svg
        aria-hidden="true"
        className="torn"
        viewBox="0 0 1200 28"
        preserveAspectRatio="none"
      >
        <path d="M0 28 L0 15 L44 6 L96 18 L156 7 L218 18 L286 6 L356 17 L430 7 L506 19 L584 6 L662 17 L740 7 L818 19 L896 6 L974 17 L1052 7 L1128 16 L1200 8 L1200 28 Z" />
      </svg>

      <div className="container">
        <div className="editing__grid">
          {/* Left Editorial Column */}
          <div className="editing__copy">
            <span className="kicker mono">03 · CINEMATIC TIMELINE &amp; MOTION LAB</span>
            <h2 className="editing__title">
              I ALSO EDIT.
              <br />
              YES, THE OTHER <em>timeline.</em>
            </h2>
            <p className="editing__lead">
              Code has logic. Editing has timing. I like working with both.
            </p>
            <p className="editing__text">
              Beyond web engineering, I cut kinetic commercial edits in DaVinci Resolve and build
              deterministic motion systems in <strong>Remotion</strong> &amp;{' '}
              <strong>HyperFrames</strong>. Switch engines or apply a live Rec.709 / Kodachrome LUT
              right inside the studio monitor.
            </p>

            {/* Engine Specs */}
            <div className="editing__specs">
              <div className="editing__spec-card">
                <span className="mono" style={{ color: 'var(--blue)' }}>
                  ENGINE 01 · REMOTION
                </span>
                <p>React-driven 60 FPS live composition accepting real-time LUT props.</p>
              </div>
              <div className="editing__spec-card">
                <span className="mono" style={{ color: 'var(--red)' }}>
                  ENGINE 02 · HYPERFRAMES
                </span>
                <p>Deterministic HTML + GSAP timeline verified with frame-by-frame audit.</p>
              </div>
            </div>

            <div className="hero__actions" style={{ marginTop: '1.8rem' }}>
              <a
                href="https://kunj272006.github.io/Editing-Portfolio-/"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--blue magnetic-target"
              >
                View Editing Portfolio ↗
              </a>
              <button
                type="button"
                className="btn btn--paper magnetic-target"
                onClick={handleTogglePlay}
              >
                {isPlaying ? 'Pause Timeline ⏸' : 'Play Showreel ▶'}
              </button>
            </div>
          </div>

          {/* Right Live Motion Engine Monitor */}
          <div className="studio-monitor">
            {/* Top Hardware Bar */}
            <div className="studio-monitor__bar">
              <div className="engine-tabs" role="tablist" aria-label="Motion Engine Switcher">
                <button
                  type="button"
                  role="tab"
                  aria-selected={engine === 'remotion'}
                  className={`engine-tab${engine === 'remotion' ? ' is-on' : ''}`}
                  onClick={() => handleEngineSwitch('remotion')}
                >
                  Remotion · 60fps
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={engine === 'hyperframes'}
                  className={`engine-tab${engine === 'hyperframes' ? ' is-on' : ''}`}
                  onClick={() => handleEngineSwitch('hyperframes')}
                >
                  HyperFrames · GSAP
                </button>
              </div>

              <div className="studio-monitor__meters">
                <span className="mono studio-monitor__badge">
                  {engine === 'remotion'
                    ? 'REACT PLAYER'
                    : `${hfTime.toFixed(1)}s / ${hfDuration.toFixed(0)}s`}
                </span>
                <div
                  className={`davinci-vu-meters${isPlaying ? ' is-live' : ''}`}
                  aria-hidden="true"
                  title="Audio Foley Meter"
                >
                  <span />
                  <span />
                  <span />
                  <span />
                  <span />
                </div>
              </div>
            </div>

            {/* Viewport Container */}
            <div className="studio-monitor__viewport">
              {engine === 'remotion' ? (
                <Player
                  ref={remotionRef}
                  component={KunjShowreel}
                  inputProps={{ lutMode }}
                  durationInFrames={600}
                  compositionWidth={1920}
                  compositionHeight={1080}
                  fps={60}
                  controls
                  loop
                  acknowledgeRemotionLicense
                  style={{
                    width: '100%',
                    aspectRatio: '16 / 9',
                    borderRadius: '8px',
                    overflow: 'hidden',
                  }}
                />
              ) : (
                <div className={`hf-grade-wrap is-${lutMode}`}>
                  <hyperframes-player
                    ref={hfRef}
                    src="/hyperframes/kunj-reel/index.html"
                    runtime-src="/hyperframes/runtime.iife.js"
                    width="1920"
                    height="1080"
                    controls
                    loop
                    assets-loading-ui="player"
                    style={{
                      width: '100%',
                      aspectRatio: '16 / 9',
                      borderRadius: '8px',
                      overflow: 'hidden',
                    }}
                  />
                </div>
              )}
            </div>

            {/* DaVinci Resolve Grade LUT & Transport Controls */}
            <div className="studio-monitor__footer">
              <div className="lut-group">
                <span className="mono lut-label">DaVinci LUT:</span>
                {(['log', 'grade', 'koda'] as LutMode[]).map((lut) => (
                  <button
                    key={lut}
                    type="button"
                    className={`davinci-btn${lutMode === lut ? ' is-active' : ''}`}
                    onClick={() => handleLutSwitch(lut)}
                  >
                    {lut === 'log'
                      ? 'LOG RAW'
                      : lut === 'grade'
                        ? 'Rec.709 Master'
                        : 'Kodachrome 64'}
                  </button>
                ))}
              </div>

              <button type="button" className="davinci-btn" onClick={handleRestart}>
                ↺ Cue 00:00
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

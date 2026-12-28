import React, { useState } from 'react';
import { sfx } from '../utils/sound';

type SuiteTab = 'color' | 'timeline' | 'audio';
type LutMode = 'log' | 'grade' | 'koda';

interface ColorNode {
  id: string;
  code: string;
  label: string;
  spec: string;
  note: string;
}

const COLOR_NODES: ColorNode[] = [
  {
    id: 'cst',
    code: '01',
    label: 'CST IN',
    spec: 'S-Gamut3.Cine → DWG',
    note: 'Color space transform normalizing camera log telemetry into linear DaVinci Wide Gamut.',
  },
  {
    id: 'bal',
    code: '02',
    label: 'BALANCE',
    spec: 'Lift -0.01 · Gain 1.04',
    note: 'Primary offset trim locking skin-tone IRE at 58–66% without clipping specular highlights.',
  },
  {
    id: 'lut',
    code: '03',
    label: 'PRINT LUT',
    spec: 'Kodak 2383 D65',
    note: 'Subtractive density curve compressing cool teal shadows against golden archival highlights.',
  },
  {
    id: 'hal',
    code: '04',
    label: 'HALATION',
    spec: 'Spread 0.28 · 14%',
    note: 'Subtle red-orange gate halation & 35mm fine grain pass for organic optical roll-off.',
  },
];

const LUT_PRESETS: Array<{
  id: LutMode;
  label: string;
  badge: string;
  lift: string;
  gamma: string;
  gain: string;
  curveScaleR: number;
  curveScaleG: number;
  curveScaleB: number;
}> = [
  {
    id: 'log',
    label: 'S-Log3 Flat',
    badge: 'RAW LOG',
    lift: '0.18 / 0.18',
    gamma: '0.50 FLAT',
    gain: '0.78',
    curveScaleR: 0.72,
    curveScaleG: 0.74,
    curveScaleB: 0.71,
  },
  {
    id: 'grade',
    label: 'Rec.709 Master',
    badge: 'REC.709',
    lift: '0.04 / 0.04',
    gamma: '0.96',
    gain: '1.00',
    curveScaleR: 1.0,
    curveScaleG: 0.96,
    curveScaleB: 0.94,
  },
  {
    id: 'koda',
    label: 'Kodak 2383 Film',
    badge: '2383',
    lift: '0.02 / 0.06',
    gamma: '1.08 WARM',
    gain: '1.06',
    curveScaleR: 1.12,
    curveScaleG: 0.94,
    curveScaleB: 0.84,
  },
];

const CHECKER_SWATCHES = [
  { name: 'Skin Dark', hex: '#735244' },
  { name: 'Skin Light', hex: '#c29682' },
  { name: 'Cobalt Ink', hex: '#1048ef' },
  { name: 'Foliage', hex: '#576c43' },
  { name: 'Archive Gold', hex: '#f7c41f' },
  { name: 'Proof Crimson', hex: '#c4121a' },
  { name: 'Teal Shadow', hex: '#287e7f' },
  { name: 'Paper Warm', hex: '#e7e4dc' },
  { name: 'Orange Film', hex: '#d67e2c' },
  { name: 'Deep Violet', hex: '#5e3c6c' },
  { name: 'Olive Moss', hex: '#9dbc40' },
  { name: 'Slate Gray', hex: '#555555' },
];

const TIMELINE_CUTS = [
  {
    id: 'cut1',
    tc: '01:00:00:00',
    title: 'HOOK · HARD COLD OPEN',
    left: '0%',
    width: '22%',
    detail: '0.0s–2.4s · Visual proof before title card. Sub-transient whip cut into beat 1.',
  },
  {
    id: 'cut2',
    tc: '01:00:14:18',
    title: 'MATCH ON ACTION · L-CUT',
    left: '23%',
    width: '27%',
    detail: 'Audio leads visual by +4 frames so eye-trace locks naturally on movement.',
  },
  {
    id: 'cut3',
    tc: '01:00:38:06',
    title: 'RAMP · 340% → 100%',
    left: '51%',
    width: '26%',
    detail: 'Cubic speed ramp settling into clean 480ms hold before callout typography enters.',
  },
  {
    id: 'cut4',
    tc: '01:01:02:12',
    title: 'RESOLVE · END FRAME',
    left: '78%',
    width: '22%',
    detail: 'Reverb tail decay to -48 dB with 2.0s static brand breathing room.',
  },
];

const AUDIO_STEMS = [
  { id: 'vo', label: 'Dialogue / VO', lufs: '-14.0 LUFS', peak: '-1.4 dBTP', pct: 84, note: 'Presence boost +2.5 dB @ 2.4 kHz' },
  { id: 'sfx', label: 'Tonal SFX & Foley', lufs: '-18.5 dB', peak: '-3.2 dBTP', pct: 68, note: 'Pitched whooshes tuned to track root key' },
  { id: 'score', label: 'Music Bed (LPF)', lufs: '-22.0 dB', peak: '-6.0 dBTP', pct: 52, note: 'Dynamic 650 Hz low-pass ducked under VO' },
];

export const MotionStudio: React.FC = () => {
  const [tab, setTab] = useState<SuiteTab>('color');
  const [lut, setLut] = useState<LutMode>('koda');
  const [activeNodeId, setActiveNodeId] = useState<string>('lut');
  const [activeCutIdx, setActiveCutIdx] = useState<number>(1);
  const [activeStemId, setActiveStemId] = useState<string>('vo');

  const activeLut = LUT_PRESETS.find((l) => l.id === lut) ?? LUT_PRESETS[2];
  const activeNode = COLOR_NODES.find((n) => n.id === activeNodeId) ?? COLOR_NODES[2];
  const activeCut = TIMELINE_CUTS[activeCutIdx] ?? TIMELINE_CUTS[0];
  const activeStem = AUDIO_STEMS.find((s) => s.id === activeStemId) ?? AUDIO_STEMS[0];

  const handleLutChange = (nextLut: LutMode) => {
    setLut(nextLut);
    sfx.playClick(640);
  };

  const handleCycleLut = () => {
    const idx = LUT_PRESETS.findIndex((p) => p.id === lut);
    const next = LUT_PRESETS[(idx + 1) % LUT_PRESETS.length];
    handleLutChange(next.id);
  };

  const displayTimecode =
    tab === 'timeline'
      ? activeCut.tc
      : lut === 'log'
        ? '01:02:11:04'
        : lut === 'grade'
          ? '01:02:14:19'
          : '01:02:18:22';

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
            <span className="kicker mono">03 · DAVINCI RESOLVE &amp; EDITING SUITE</span>
            <h2 className="editing__title">
              I ALSO EDIT.
              <br />
              YES, THE OTHER <em>timeline.</em>
            </h2>
            <p className="editing__lead">
              Code has logic. Editing has timing. I like working with both.
            </p>
            <p className="editing__text">
              Outside web engineering, I cut real commercial stories, kinetic brand films, and
              sound-first edits inside <strong>DaVinci Resolve Studio</strong>. No template slides
              here—explore how I grade color nodes, time magnetic cuts, and balance Fairlight stems,
              or jump straight to my finished video portfolio.
            </p>

            {/* Real Post-Production Craft Cards */}
            <div className="editing__specs">
              <div className="editing__spec-card">
                <span className="mono" style={{ color: 'var(--blue)' }}>
                  01 · COLOR &amp; LUT PIPELINE
                </span>
                <p>DaVinci Wide Gamut node trees, film halation, and Kodak 2383 emulation.</p>
              </div>
              <div className="editing__spec-card">
                <span className="mono" style={{ color: 'var(--red)' }}>
                  02 · RHYTHM &amp; FAIRLIGHT
                </span>
                <p>23.976 fps beat cuts, L/J audio pre-laps, and tonal SFX sound spotting.</p>
              </div>
            </div>

            <div className="hero__actions" style={{ marginTop: '1.8rem' }}>
              <a
                href="https://kunj272006.github.io/Editing-Portfolio-/"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--blue magnetic-target"
              >
                Watch Real Edits &amp; Reels ↗
              </a>
              <button
                type="button"
                className="btn btn--paper magnetic-target"
                onClick={handleCycleLut}
              >
                Cycle LUT: {activeLut.label}
              </button>
            </div>
          </div>

          {/* Right DaVinci Hardware Console (Interactive Scopes, Nodes & NLE Deck — Zero Fake AI Video) */}
          <div className="studio-monitor">
            <div className="studio-monitor__bar">
              <div className="engine-tabs" role="tablist" aria-label="DaVinci Resolve workspace pages">
                <button
                  type="button"
                  role="tab"
                  aria-selected={tab === 'color'}
                  className={`engine-tab${tab === 'color' ? ' is-on' : ''}`}
                  onClick={() => {
                    setTab('color');
                    sfx.playClick(600);
                  }}
                >
                  Color · LUTs
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={tab === 'timeline'}
                  className={`engine-tab${tab === 'timeline' ? ' is-on' : ''}`}
                  onClick={() => {
                    setTab('timeline');
                    sfx.playClick(680);
                  }}
                >
                  Edit · Timeline
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={tab === 'audio'}
                  className={`engine-tab${tab === 'audio' ? ' is-on' : ''}`}
                  onClick={() => {
                    setTab('audio');
                    sfx.playClick(740);
                  }}
                >
                  Fairlight · Mix
                </button>
              </div>

              <div className="studio-monitor__meters">
                <span className="mono studio-monitor__badge">
                  24FPS · {activeLut.badge}
                </span>
                <span className="mono studio-monitor__tc">{displayTimecode}</span>
                <div className="davinci-vu-meters is-live" aria-hidden="true">
                  <span />
                  <span />
                  <span />
                  <span />
                  <span />
                </div>
              </div>
            </div>

            <div className="studio-monitor__viewport">
              {tab === 'color' && (
                <div className="nle-console">
                  {/* Serial Node Graph */}
                  <div className="nle-nodes" aria-label="DaVinci serial color node tree">
                    {COLOR_NODES.map((node, index) => (
                      <React.Fragment key={node.id}>
                        <button
                          type="button"
                          className={`nle-node${activeNodeId === node.id ? ' is-on' : ''}`}
                          onClick={() => {
                            setActiveNodeId(node.id);
                            sfx.playClick(560);
                          }}
                        >
                          <span className="mono nle-node__num">N{node.code}</span>
                          <span className="nle-node__name">{node.label}</span>
                        </button>
                        {index < COLOR_NODES.length - 1 && (
                          <span className="nle-node__link" aria-hidden="true" />
                        )}
                      </React.Fragment>
                    ))}
                  </div>

                  {/* Calibration Color Checker + Live RGB Parade Scope */}
                  <div className="nle-color-split">
                    <div className={`nle-checker hf-grade-wrap is-${lut}`}>
                      <div className="nle-checker__head">
                        <span className="mono">COLOR CHECKER · DWG</span>
                        <span className="mono">{activeLut.gamma}</span>
                      </div>
                      <div className="nle-checker__grid">
                        {CHECKER_SWATCHES.map((swatch) => (
                          <div
                            key={swatch.name}
                            className="nle-swatch"
                            title={swatch.name}
                            style={{ backgroundColor: swatch.hex }}
                          />
                        ))}
                      </div>
                      <div className="nle-ramp" aria-label="10-step IRE exposure wedge">
                        <span style={{ opacity: 0.08 }} />
                        <span style={{ opacity: 0.2 }} />
                        <span style={{ opacity: 0.34 }} />
                        <span style={{ opacity: 0.5 }} />
                        <span style={{ opacity: 0.68 }} />
                        <span style={{ opacity: 0.84 }} />
                        <span style={{ opacity: 1 }} />
                      </div>
                    </div>

                    <div className="nle-parade">
                      <div className="nle-parade__head">
                        <span className="mono">RGB PARADE SCOPE</span>
                        <span className="mono">IRE 0–100</span>
                      </div>
                      <svg
                        className="nle-parade__svg"
                        viewBox="0 0 240 108"
                        preserveAspectRatio="none"
                        aria-hidden="true"
                      >
                        <line x1="0" y1="18" x2="240" y2="18" stroke="rgba(255,255,255,0.08)" strokeDasharray="3 3" />
                        <line x1="0" y1="54" x2="240" y2="54" stroke="rgba(255,255,255,0.1)" strokeDasharray="3 3" />
                        <line x1="0" y1="90" x2="240" y2="90" stroke="rgba(255,255,255,0.08)" strokeDasharray="3 3" />
                        {/* Red Channel */}
                        <path
                          d={`M 6 ${92 - 44 * activeLut.curveScaleR} C 22 ${80 - 52 * activeLut.curveScaleR}, 40 ${54 - 22 * activeLut.curveScaleR}, 58 ${48 - 18 * activeLut.curveScaleR} S 72 ${82 - 30 * activeLut.curveScaleR}, 76 ${88 - 32 * activeLut.curveScaleR}`}
                          fill="none"
                          stroke="#ff4b3e"
                          strokeWidth="2.4"
                          strokeLinecap="round"
                        />
                        {/* Green Channel */}
                        <path
                          d={`M 86 ${92 - 40 * activeLut.curveScaleG} C 102 ${76 - 44 * activeLut.curveScaleG}, 122 ${56 - 24 * activeLut.curveScaleG}, 138 ${50 - 20 * activeLut.curveScaleG} S 150 ${76 - 24 * activeLut.curveScaleG}, 156 ${86 - 28 * activeLut.curveScaleG}`}
                          fill="none"
                          stroke="#10b981"
                          strokeWidth="2.4"
                          strokeLinecap="round"
                        />
                        {/* Blue Channel */}
                        <path
                          d={`M 166 ${92 - 34 * activeLut.curveScaleB} C 182 ${76 - 38 * activeLut.curveScaleB}, 200 ${58 - 20 * activeLut.curveScaleB}, 216 ${52 - 18 * activeLut.curveScaleB} S 228 ${78 - 20 * activeLut.curveScaleB}, 234 ${88 - 22 * activeLut.curveScaleB}`}
                          fill="none"
                          stroke="#3b82f6"
                          strokeWidth="2.4"
                          strokeLinecap="round"
                        />
                      </svg>
                      <div className="nle-parade__telemetry mono">
                        <span>LIFT {activeLut.lift}</span>
                        <span>GAIN {activeLut.gain}</span>
                      </div>
                    </div>
                  </div>

                  {/* Active Node Readout */}
                  <div className="nle-readout">
                    <div className="nle-readout__top">
                      <span className="mono nle-readout__tag">
                        NODE {activeNode.code} · {activeNode.spec}
                      </span>
                    </div>
                    <p>{activeNode.note}</p>
                  </div>
                </div>
              )}

              {tab === 'timeline' && (
                <div className="nle-console">
                  <div className="nle-timeline-header mono">
                    <span>MAGNETIC TIMELINE SCRUBBER · CLICK A BEAT TO INSPECT</span>
                    <span>{activeCut.tc}</span>
                  </div>

                  <div className="nle-tracks">
                    <div className="nle-track">
                      <span className="nle-track__label mono">V2 · LUT</span>
                      <div className="nle-track__lane">
                        <div className="nle-clip nle-clip--lut" style={{ left: '0%', width: '100%' }}>
                          <span className="mono">{activeLut.badge} ADJUSTMENT LAYER</span>
                        </div>
                      </div>
                    </div>

                    <div className="nle-track">
                      <span className="nle-track__label mono">V1 · CUT</span>
                      <div className="nle-track__lane">
                        {TIMELINE_CUTS.map((cut, idx) => (
                          <button
                            key={cut.id}
                            type="button"
                            className={`nle-clip nle-clip--video${activeCutIdx === idx ? ' is-on' : ''}`}
                            style={{ left: cut.left, width: cut.width }}
                            onClick={() => {
                              setActiveCutIdx(idx);
                              sfx.playClick(540 + idx * 70);
                            }}
                          >
                            <span className="mono">CUT 0{idx + 1}</span>
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="nle-track">
                      <span className="nle-track__label mono">A1 · SFX</span>
                      <div className="nle-track__lane">
                        <div className="nle-clip nle-clip--sfx" style={{ left: '19%', width: '11%' }}>
                          <span className="mono">WHIP</span>
                        </div>
                        <div className="nle-clip nle-clip--sfx" style={{ left: '48%', width: '14%' }}>
                          <span className="mono">SUB HIT</span>
                        </div>
                        <div className="nle-clip nle-clip--sfx" style={{ left: '75%', width: '12%' }}>
                          <span className="mono">RISER</span>
                        </div>
                      </div>
                    </div>

                    <div className="nle-track">
                      <span className="nle-track__label mono">A2 · BED</span>
                      <div className="nle-track__lane">
                        <div className="nle-clip nle-clip--score" style={{ left: '0%', width: '100%' }}>
                          <span className="mono">STEM SCORE · DUCKED -9 DB UNDER VO</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="nle-readout">
                    <div className="nle-readout__top">
                      <span className="mono nle-readout__tag">
                        {activeCut.tc} · {activeCut.title}
                      </span>
                    </div>
                    <p>{activeCut.detail}</p>
                  </div>
                </div>
              )}

              {tab === 'audio' && (
                <div className="nle-console">
                  <div className="nle-timeline-header mono">
                    <span>FAIRLIGHT AUDIO BUS · LOUDNESS TARGET -14 LUFS</span>
                    <span>TRUE PEAK -1.0 dBTP</span>
                  </div>

                  <div className="nle-stems">
                    {AUDIO_STEMS.map((stem) => {
                      const isOn = stem.id === activeStemId;
                      return (
                        <button
                          key={stem.id}
                          type="button"
                          className={`nle-stem${isOn ? ' is-on' : ''}`}
                          onClick={() => {
                            setActiveStemId(stem.id);
                            sfx.playClick(720);
                          }}
                        >
                          <div className="nle-stem__row">
                            <span className="nle-stem__name">{stem.label}</span>
                            <span className="mono nle-stem__lufs">{stem.lufs}</span>
                          </div>
                          <div className="nle-stem__bar">
                            <span style={{ width: `${stem.pct}%` }} />
                          </div>
                        </button>
                      );
                    })}
                  </div>

                  <div className="nle-readout">
                    <div className="nle-readout__top">
                      <span className="mono nle-readout__tag">
                        BUS {activeStem.label.toUpperCase()} · {activeStem.peak}
                      </span>
                    </div>
                    <p>{activeStem.note}</p>
                  </div>
                </div>
              )}
            </div>

            {/* Footer Controls */}
            <div className="studio-monitor__footer">
              <div className="lut-group">
                <span className="mono lut-label">GRADE LUT:</span>
                {LUT_PRESETS.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    className={`davinci-btn${lut === item.id ? ' is-active' : ''}`}
                    onClick={() => handleLutChange(item.id)}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
              <a
                href="https://kunj272006.github.io/Editing-Portfolio-/"
                target="_blank"
                rel="noopener noreferrer"
                className="davinci-btn davinci-btn--link"
              >
                Full Video Reels ↗
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

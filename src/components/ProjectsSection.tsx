import React, { useLayoutEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { PROJECTS, TRIAGE_CASES, type ProjectItem } from '../data/portfolioData';
import { sfx } from '../utils/sound';

gsap.registerPlugin(ScrollTrigger);

interface ProjectsSectionProps {
  onOpenProject: (project: ProjectItem) => void;
  onNavigate: (id: string) => void;
}

const RIDE_OPTIONS = [
  { id: 'scooter', label: 'City Scooter', eta: '3 min', rate: '₹4 / min', hub: 'Sector 17 Hub' },
  { id: 'bike', label: 'Street Bike', eta: '5 min', rate: '₹7 / min', hub: 'Elante Dock' },
  { id: 'car', label: 'Hatchback', eta: '7 min', rate: '₹14 / min', hub: 'IT Park Gate 2' },
];

export const ProjectsSection: React.FC<ProjectsSectionProps> = ({
  onOpenProject,
  onNavigate,
}) => {
  const [activeIdx, setActiveIdx] = useState(0);
  const [prevIdx, setPrevIdx] = useState(0);
  const [triageId, setTriageId] = useState(TRIAGE_CASES[0].id);
  const [dripMode, setDripMode] = useState<'obsidian' | 'chalk'>('obsidian');
  const [rideId, setRideId] = useState(RIDE_OPTIONS[0].id);

  const sectionRef = useRef<HTMLElement>(null);
  const spotlightRef = useRef<HTMLElement>(null);
  const frameRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const loopSvgRefs = useRef<Array<SVGSVGElement | null>>([]);
  const activeIdxRef = useRef(activeIdx);
  activeIdxRef.current = activeIdx;
  const hasEnteredViewRef = useRef(false);
  const isFirstRenderRef = useRef(true);

  const activeProject = PROJECTS[activeIdx];
  const activeTriage = TRIAGE_CASES.find((t) => t.id === triageId) ?? TRIAGE_CASES[0];
  const activeRide = RIDE_OPTIONS.find((r) => r.id === rideId) ?? RIDE_OPTIONS[0];

  const animateLoop = (idx: number, oldIdx?: number) => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    loopSvgRefs.current.forEach((el, i) => {
      if (!el || i === idx) return;
      gsap.killTweensOf(el);
      if (i === oldIdx) {
        gsap.fromTo(
          el,
          { opacity: 1, scale: 1 },
          {
            opacity: 0,
            scale: 0.96,
            duration: reduced ? 0 : 0.18,
            ease: 'power2.in',
          }
        );
      } else {
        gsap.set(el, { opacity: 0 });
      }
    });

    const svg = loopSvgRefs.current[idx];
    if (!svg) return;

    const primary = svg.querySelector<SVGPathElement>('.film__loop-primary');
    const secondary = svg.querySelector<SVGPathElement>('.film__loop-secondary');
    const accent = svg.querySelector<SVGPathElement>('.film__loop-accent');

    gsap.killTweensOf([svg, primary, secondary, accent].filter(Boolean));

    if (reduced) {
      gsap.set(svg, { opacity: 1, scale: 1, rotate: 0 });
      if (primary) gsap.set(primary, { strokeDashoffset: 0, opacity: 1 });
      if (secondary) gsap.set(secondary, { strokeDashoffset: 0, opacity: 0.72 });
      if (accent) gsap.set(accent, { strokeDashoffset: 0, opacity: 0.9 });
      return;
    }

    const tl = gsap.timeline({ overwrite: 'auto' });

    tl.fromTo(
      svg,
      { opacity: 0.9, scale: 1.045, rotate: -1.6, transformOrigin: '50% 50%' },
      { opacity: 1, scale: 1, rotate: 0, duration: 0.64, ease: 'expo.out' },
      0
    );

    if (primary) {
      tl.fromTo(
        primary,
        { strokeDasharray: 102, strokeDashoffset: 102, opacity: 1 },
        { strokeDashoffset: 0, duration: 0.56, ease: 'power3.out' },
        0
      );
    }

    if (secondary) {
      tl.fromTo(
        secondary,
        { strokeDasharray: 102, strokeDashoffset: 102, opacity: 0.74 },
        { strokeDashoffset: 0, duration: 0.44, ease: 'power2.out' },
        0.11
      );
    }

    if (accent) {
      tl.fromTo(
        accent,
        { strokeDasharray: 102, strokeDashoffset: 102, opacity: 0.92 },
        { strokeDashoffset: 0, duration: 0.24, ease: 'power2.out' },
        0.34
      );
    }
  };

  useLayoutEffect(() => {
    const sectionEl = sectionRef.current;
    if (!sectionEl) return;

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: sectionEl,
        start: 'top 76%',
        once: true,
        onEnter: () => {
          if (hasEnteredViewRef.current) return;
          hasEnteredViewRef.current = true;
          animateLoop(activeIdxRef.current);
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  useLayoutEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isInitial = isFirstRenderRef.current;
    isFirstRenderRef.current = false;

    if (isInitial) {
      const svg = loopSvgRefs.current[activeIdx];
      if (svg && !hasEnteredViewRef.current && !reduced) {
        const primary = svg.querySelector('.film__loop-primary');
        const secondary = svg.querySelector('.film__loop-secondary');
        const accent = svg.querySelector('.film__loop-accent');
        gsap.set(svg, { opacity: 1 });
        gsap.set([primary, secondary, accent].filter(Boolean), {
          strokeDasharray: 102,
          strokeDashoffset: 102,
        });
      }
      return;
    }

    hasEnteredViewRef.current = true;
    animateLoop(activeIdx, prevIdx);

    const sheet = spotlightRef.current;
    if (!sheet || reduced) return;

    const dir = activeIdx >= prevIdx ? 1 : -1;
    const beats = sheet.querySelectorAll(
      '.project-spotlight__meta, .project-spotlight__name, .project-spotlight__line, .sandbox-box, .project-spotlight__stack, .project-spotlight__actions'
    );
    const media = sheet.querySelector('.print, .drip-specimen');

    gsap.killTweensOf([...beats, media].filter(Boolean));

    const tl = gsap.timeline({ overwrite: 'auto' });
    if (beats.length > 0) {
      tl.fromTo(
        beats,
        {
          opacity: 0,
          y: 16,
          x: dir * 18,
          filter: 'blur(4px)',
        },
        {
          opacity: 1,
          y: 0,
          x: 0,
          filter: 'blur(0px)',
          duration: 0.48,
          stagger: 0.042,
          ease: 'expo.out',
          clearProps: 'filter,transform',
        },
        0
      );
    }

    if (media) {
      tl.fromTo(
        media,
        {
          opacity: 0,
          y: 22,
          x: dir * 26,
          scale: 0.96,
          rotate: dir > 0 ? 3.2 : -1.2,
        },
        {
          opacity: 1,
          y: 0,
          x: 0,
          scale: 1,
          rotate: 1.2,
          duration: 0.56,
          ease: 'expo.out',
          clearProps: 'transform,rotate',
        },
        0.04
      );
    }
  }, [activeIdx]);

  const selectProject = (idx: number) => {
    if (idx === activeIdx) return;
    setPrevIdx(activeIdx);
    setActiveIdx(idx);
    sfx.playClick(480 + idx * 90);
    if (window.innerWidth < 1024) {
      frameRefs.current[idx]?.scrollIntoView({
        behavior: 'smooth',
        inline: 'center',
        block: 'nearest',
      });
    }
  };

  return (
    <div className="act">
      {/* Full-Bleed Cobalt Blue Chapter Beat */}
      <section className="chapter chapter--blue" aria-label="Chapter 02: Verified Builds">
        <svg
          aria-hidden="true"
          className="torn"
          viewBox="0 0 1200 28"
          preserveAspectRatio="none"
        >
          <path d="M0 28 L0 14 L46 6 L96 18 L160 7 L224 19 L292 6 L360 16 L432 8 L508 18 L584 5 L662 17 L740 8 L818 19 L896 6 L976 17 L1054 7 L1132 16 L1200 9 L1200 28 Z" />
        </svg>
        <div className="chapter__inner">
          <span className="chapter__num mono">02 / VERIFIED BUILDS</span>
          <h2 className="chapter__title">
            LESS TALK.
            <br />
            <em>more shipped.</em>
          </h2>
          <p className="chapter__kicker mono">
            IDEAS ARE CHEAP · MAKING THEM WORK IS THE INTERESTING PART
          </p>
        </div>
      </section>

      {/* Light Table & 35mm Filmstrip Scene */}
      <section className="scene builder" id="projects" ref={sectionRef}>
        <svg
          aria-hidden="true"
          className="torn"
          viewBox="0 0 1200 28"
          preserveAspectRatio="none"
        >
          <path d="M0 28 L0 16 L42 7 L92 18 L152 6 L216 17 L284 8 L352 19 L422 6 L496 18 L572 7 L650 16 L728 8 L806 18 L884 6 L962 17 L1042 7 L1122 18 L1200 9 L1200 28 Z" />
        </svg>

        <div className="container builder__inner">
          <header className="builder__head">
            <div>
              <span className="kicker mono">02 · LIGHT TABLE ARCHIVE</span>
              <h3 className="builder__title">
                Things that <em>actually</em> exist.
              </h3>
            </div>
            <ul className="builder__stats">
              <li>
                <b>03</b>
                <span className="mono">Shipped Products</span>
              </li>
              <li>
                <b>60</b>
                <span className="mono">FPS Craft Standard</span>
              </li>
              <li>
                <b>100%</b>
                <span className="mono">Built From Scratch</span>
              </li>
            </ul>
          </header>

          {/* 35mm Filmstrip Frame Selector */}
          <div className="film" role="tablist" aria-label="Select project reel frame">
            <div className="film__track">
              {PROJECTS.map((proj, idx) => {
                const isOn = idx === activeIdx;
                return (
                  <button
                    ref={(el) => {
                      frameRefs.current[idx] = el;
                    }}
                    key={proj.id}
                    type="button"
                    role="tab"
                    aria-selected={isOn}
                    className={`frame${isOn ? ' is-on' : ''}`}
                    onClick={() => selectProject(idx)}
                  >
                    <span className="frame__no mono">
                      FRAME 0{idx + 1} // {proj.tag.toUpperCase()}
                    </span>
                    <span className={`frame__shot${proj.image ? ' has-img' : ''}`}>
                      <span className="frame__media">
                        {proj.image ? (
                          <img src={proj.image} alt={`${proj.name} preview`} />
                        ) : (
                          <span className="frame__term">
                            <span className="frame__cmd">$ capsule --drop=archive-2026</span>
                            <span className="frame__brand-word">TRUE NORTH DRIP</span>
                            <span className="frame__sum">400GSM · LIMITED CAPSULE</span>
                          </span>
                        )}
                      </span>
                      <svg
                        ref={(el) => {
                          loopSvgRefs.current[idx] = el;
                        }}
                        aria-hidden="true"
                        className={`hand-loop film__loop${isOn ? ' is-drawn' : ''}`}
                        viewBox="0 0 320 216"
                        preserveAspectRatio="none"
                        fill="none"
                      >
                        <path
                          className="film__loop-primary"
                          pathLength={100}
                          d="M 74 10 C 148 1, 252 2, 298 18 C 317 52, 317 156, 303 192 C 282 214, 52 215, 19 196 C 3 162, 4 54, 24 20 C 48 4, 114 2, 168 9"
                          stroke="currentColor"
                          strokeWidth="3.2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                        <path
                          className="film__loop-secondary"
                          pathLength={100}
                          d="M 142 7 C 222 2, 288 8, 308 32 C 318 68, 316 146, 301 182 C 278 208, 174 214, 88 212"
                          stroke="currentColor"
                          strokeWidth="1.5"
                          strokeLinecap="round"
                          strokeDasharray="102"
                        />
                      </svg>
                    </span>
                  </button>
                );
              })}

              <button
                type="button"
                className="frame frame--blank"
                onClick={() => {
                  sfx.playSnap();
                  onNavigate('contact');
                }}
              >
                <span className="frame__no mono">FRAME 04 // OPEN SLOT</span>
                <span className="frame__shot">
                  <span className="frame__yours">your idea next?</span>
                </span>
              </button>
            </div>
          </div>

          {/* Spotlight Project Dossier Sheet */}
          <article
            ref={spotlightRef}
            className="sheet project-spotlight"
            data-project-id={activeProject.id}
          >
            <span
              aria-hidden="true"
              className={`tape tape--${activeProject.stampColor === 'blue' ? 'blue' : activeProject.stampColor === 'red' ? 'pink' : 'yellow'}`}
              style={{ top: '-13px', left: '10%' }}
            />

            <div className="project-spotlight__copy">
              <div className="project-spotlight__meta">
                <span className="tag">{activeProject.tag}</span>
                <span className="mono" style={{ color: 'var(--ink-3)' }}>
                  {activeProject.idx}
                </span>
                <span className={`stamp stamp--sm stamp--${activeProject.stampColor}`}>
                  {activeProject.stamp}
                </span>
              </div>

              <h4 className="project-spotlight__name">{activeProject.name}</h4>
              <p className="project-spotlight__line">{activeProject.summary}</p>

              {/* Interactive Sandbox Per Project */}
              {activeProject.id === 'meditriage' && (
                <div className="sandbox-box">
                  <div className="sandbox-box__head mono">
                    <span>INTERACTIVE TRIAGE SIMULATOR · GEMINI API</span>
                    <span className="sandbox-live">
                      <i /> ACTIVE ENGINE
                    </span>
                  </div>
                  <div className="sandbox-pills">
                    {TRIAGE_CASES.map((tc) => (
                      <button
                        key={tc.id}
                        type="button"
                        className={`pill${tc.id === triageId ? ' is-on' : ''}`}
                        onClick={() => {
                          setTriageId(tc.id);
                          sfx.playClick(
                            tc.urgency === 'critical' ? 440 : tc.urgency === 'urgent' ? 620 : 820
                          );
                        }}
                      >
                        {tc.label}
                      </button>
                    ))}
                  </div>
                  <div className="sandbox-console">
                    <div className="sandbox-console__top">
                      <span className={`urgency-badge urgency-badge--${activeTriage.urgency}`}>
                        {activeTriage.badge}
                      </span>
                      <span className="mono">{activeTriage.vitals}</span>
                    </div>
                    <p>{activeTriage.reason}</p>
                  </div>
                </div>
              )}

              {activeProject.id === 'truenorth' && (
                <div className="sandbox-box">
                  <div className="sandbox-box__head mono">
                    <span>CAPSULE ARCHIVE LOOKBOOK PREVIEW</span>
                    <span>400 GSM HEAVYWEIGHT</span>
                  </div>
                  <div className="sandbox-pills">
                    <button
                      type="button"
                      className={`pill${dripMode === 'obsidian' ? ' is-on' : ''}`}
                      onClick={() => {
                        setDripMode('obsidian');
                        sfx.playClick(520);
                      }}
                    >
                      Drop 01 · Obsidian Ink
                    </button>
                    <button
                      type="button"
                      className={`pill${dripMode === 'chalk' ? ' is-on' : ''}`}
                      onClick={() => {
                        setDripMode('chalk');
                        sfx.playClick(660);
                      }}
                    >
                      Drop 02 · Bone Chalk
                    </button>
                  </div>
                  <div className="sandbox-console">
                    <p>
                      {dripMode === 'obsidian'
                        ? 'Oversized boxy drop-shoulder silhouette in washed carbon cotton with distressed tonal puff print.'
                        : 'Limited run 400GSM archival fleece in raw bone dye with contrast cobalt neck-label weave.'}
                    </p>
                  </div>
                </div>
              )}

              {activeProject.id === 'ridehub' && (
                <div className="sandbox-box">
                  <div className="sandbox-box__head mono">
                    <span>LIVE MOBILITY AGGREGATOR PREVIEW</span>
                    <span>KYC VERIFIED</span>
                  </div>
                  <div className="sandbox-pills">
                    {RIDE_OPTIONS.map((opt) => (
                      <button
                        key={opt.id}
                        type="button"
                        className={`pill${opt.id === rideId ? ' is-on' : ''}`}
                        onClick={() => {
                          setRideId(opt.id);
                          sfx.playClick(660);
                        }}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                  <div className="sandbox-console">
                    <div className="sandbox-console__top">
                      <span className="urgency-badge urgency-badge--routine">
                        ETA {activeRide.eta}
                      </span>
                      <span className="mono">
                        {activeRide.rate} · {activeRide.hub}
                      </span>
                    </div>
                    <p>
                      Instant paperless pickup unlocked via Supabase RLS verification and live
                      Leaflet hub clustering.
                    </p>
                  </div>
                </div>
              )}

              <ul className="project-spotlight__stack">
                {activeProject.stack.map((tech) => (
                  <li key={tech} className="mono">
                    {tech}
                  </li>
                ))}
              </ul>

              <div className="project-spotlight__actions">
                <a
                  href={activeProject.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn--blue magnetic-target"
                >
                  {activeProject.liveLabel}
                </a>
                {activeProject.repoUrl && (
                  <a
                    href={activeProject.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn--paper magnetic-target"
                  >
                    Source Code ↗
                  </a>
                )}
                <button
                  type="button"
                  className="btn btn--ink magnetic-target"
                  onClick={() => {
                    sfx.playSnap();
                    onOpenProject(activeProject);
                  }}
                >
                  Open Case File →
                </button>
              </div>
            </div>

            {/* Right Visual Specimen Frame */}
            <div className="project-spotlight__visual">
              {activeProject.image ? (
                <div className="print">
                  <span className="tape print__tape" aria-hidden="true" />
                  <img src={activeProject.image} alt={`${activeProject.name} brand showcase`} />
                  <span className="tag print__label">{activeProject.name}</span>
                </div>
              ) : (
                <div
                  className={`drip-specimen${dripMode === 'chalk' ? ' is-chalk' : ''}`}
                >
                  <div className="drip-specimen__ticker mono" aria-hidden="true">
                    <span>
                      HEAVYWEIGHT 400GSM · ARCHIVE 2026 · LIMITED CAPSULE · STREET CULTURE ·
                    </span>
                    <span>
                      HEAVYWEIGHT 400GSM · ARCHIVE 2026 · LIMITED CAPSULE · STREET CULTURE ·
                    </span>
                  </div>
                  <div className="drip-specimen__center">
                    <span className="drip-specimen__title">TRUE NORTH DRIP</span>
                    <span className="mono drip-specimen__sub">
                      IDENTITY · CULTURE · SCARCITY
                    </span>
                  </div>
                </div>
              )}
            </div>
          </article>
        </div>
      </section>
    </div>
  );
};

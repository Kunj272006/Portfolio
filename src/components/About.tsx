import React, { useState } from 'react';
import { sfx } from '../utils/sound';

const PROCESS_CARDS = [
  {
    step: '01',
    word: 'THINK',
    label: 'SYSTEMS FIRST',
    note: 'Break complex products into clear state machines, deterministic rules, and intentional user flows before touching pixels.',
  },
  {
    step: '02',
    word: 'BUILD',
    label: 'CRAFTED CODE',
    note: 'Engineer fast React, TypeScript, and AI interfaces with tactile feedback, magnetic physics, and zero wasted frames.',
  },
  {
    step: '03',
    word: 'CUT',
    label: 'TIMELINE PACING',
    note: 'Shape footage, typography, color LUTs, and foley audio so every transition holds breathing room and lands on the beat.',
  },
];

export const About: React.FC = () => {
  const [padIdx, setPadIdx] = useState(0);
  const current = PROCESS_CARDS[padIdx];

  return (
    <section className="scene about" id="about">
      {/* Signature Torn Paper Divider overlapping sticky Hero */}
      <svg
        aria-hidden="true"
        className="torn"
        viewBox="0 0 1200 28"
        preserveAspectRatio="none"
      >
        <path d="M0 28 L0 15 L38 7 L84 19 L142 6 L198 18 L266 8 L334 17 L412 5 L492 18 L568 7 L646 19 L724 6 L802 17 L880 8 L962 18 L1044 6 L1124 16 L1200 8 L1200 28 Z" />
      </svg>

      <div className="container about__inner">
        <div className="about__grid">
          {/* Left Sticky Column: Headline + Flip Desk Pad */}
          <div className="about__left">
            <span className="kicker mono">01 · THE PERSPECTIVE</span>
            <h2 className="about__title">
              NOT JUST
              <br />
              WRITING <em>code.</em>
            </h2>

            <div className="about__stamp-wrap">
              <span className="stamp">
                FROM SCRATCH
                <small>EST. 2026</small>
              </span>
            </div>

            {/* Interactive Flip Desk Calendar / Process Pad */}
            <div className="cal-wrap">
              <div className="cal" role="region" aria-label="Working philosophy switcher">
                <div className="cal__binding" aria-hidden="true">
                  <i />
                  <i />
                  <i />
                  <i />
                  <i />
                </div>
                <div className="cal__pad">
                  <div className="cal__page">
                    <span className="cal__small mono">{current.label}</span>
                    <span className="cal__big is-now">{current.word}</span>
                    <span className="cal__no mono">
                      BEAT {current.step} / 03 — CLICK TO FLIP
                    </span>
                  </div>
                </div>
              </div>

              <div className="cal-controls">
                {PROCESS_CARDS.map((card, i) => (
                  <button
                    key={card.step}
                    type="button"
                    className={`pill${i === padIdx ? ' is-on' : ''}`}
                    onClick={() => {
                      sfx.playSnap();
                      setPadIdx(i);
                    }}
                  >
                    {card.step}. {card.word}
                  </button>
                ))}
              </div>
              <p className="cal-note">{current.note}</p>
            </div>
          </div>

          {/* Right Editorial Narrative + Lined Notebook */}
          <div className="about__right">
            <div className="about__prose">
              <p className="reveal-line">
                I&apos;m <strong>Kunj Sodhi</strong> — an AI-focused developer and video editor who
                enjoys turning ideas into things people can actually use.
              </p>
              <p className="reveal-line">
                From experimenting with AI-powered applications to building websites for real-world
                ideas and creating cinematic edits, I enjoy working at the intersection of
                technology and creativity.
              </p>
              <p className="reveal-line">
                I care about how things work, but also about how they look, feel, and make people
                interact with them.
              </p>
            </div>

            {/* Ruled Spiral Notebook Quote Sheet */}
            <div className="notebook">
              <span className="tape tape--coral notebook__tape" aria-hidden="true" />
              <p className="notebook__label mono">FIELD NOTE // MY PHILOSOPHY</p>
              <blockquote className="notebook__text">
                “Build it. Break it. Debug it. Make it better. Repeat.”
              </blockquote>
              <p className="notebook__sign">— Kunj Sodhi</p>
              <div className="notebook__stamp">
                <span className="stamp stamp--blue">
                  ITERATE
                  <small>DAILY</small>
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

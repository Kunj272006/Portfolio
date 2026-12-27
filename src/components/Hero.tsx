import React from 'react';
import { sfx } from '../utils/sound';

interface HeroProps {
  onNavigate: (id: string) => void;
}

export const Hero: React.FC<HeroProps> = ({ onNavigate }) => {

  return (
    <section className="hero" id="hero">
      <div className="hero__shade" aria-hidden="true" />
      <div className="hero__inner">
        <div className="container hero__layout">
          {/* Left Editorial Typography */}
          <div className="hero__copy">
            <p className="hero__eyebrow mono hero-enter">
              AI ENGINEERING · DEVELOPMENT · CREATIVE EDITING
            </p>

            <h1 className="hero__title">
              <span className="line hero-enter">HI, I&apos;M KUNJ.</span>
              <span className="line hero-enter">I BUILD THINGS.</span>
              <span className="line hero-enter">
                <span className="hl" data-hl>
                  SOME EVEN WORK.
                </span>
              </span>
            </h1>

            <p className="hero__dek hero-enter">
              I build <strong>AI-powered experiences</strong>, turn ideas into digital products,
              and edit videos that refuse to be boring.
            </p>

            <p className="hero__personality hero-enter">
              Part engineer. Part editor. Full-time debugging my life.
            </p>

            <div className="hero__actions hero-enter">
              <a
                href="#projects"
                className="btn btn--blue btn--big magnetic-target"
                onClick={(e) => {
                  e.preventDefault();
                  sfx.playClick(640);
                  onNavigate('projects');
                }}
              >
                Explore my work <span aria-hidden="true">↓</span>
              </a>
              <a
                href="#editing"
                className="btn btn--paper btn--big magnetic-target"
                onClick={(e) => {
                  e.preventDefault();
                  sfx.playClick(720);
                  onNavigate('editing');
                }}
              >
                Motion &amp; edits <span aria-hidden="true">↗</span>
              </a>
            </div>

            <p className="hero__status mono hero-enter">
              CURRENTLY LEARNING. CONSTANTLY BUILDING. OCCASIONALLY DEBUGGING.
            </p>
          </div>

          {/* Right Tactile Paper Collage */}
          <div className="hero__collage">
            {/* Diagonal Archival Paper Strips */}
            <div className="hero__strips" aria-hidden="true">
              <span className="strip strip--yellow" />
              <span className="strip strip--blue" />
              <span className="strip strip--red" />
            </div>

            {/* Tilted Sticky Note Spec Card */}
            <aside className="hero__sticker hero-float" aria-label="Current studio checklist">
              <div className="sheet answer">
                <span className="tape answer__tape" aria-hidden="true" />
                <div className="answer__label mono">
                  <span className="dot" />
                  <span>LIVE SPEC · 2026</span>
                </div>
                <p className="answer__q">What&apos;s on the desk today?</p>
                <ul className="answer__list">
                  <li>
                    <span className="mono">01</span> AI triage &amp; Gemini systems
                  </li>
                  <li>
                    <span className="mono">02</span> 60fps React + Remotion
                  </li>
                  <li>
                    <span className="mono">03</span> DaVinci 4K timelines
                  </li>
                  <li>
                    <span className="mono">04</span> Sleep <span className="answer__blank" />
                  </li>
                </ul>
              </div>
            </aside>

            {/* Cutout Portrait Sticker */}
            <div className="hero__me hero-float">
              <div className="hero__me-art">
                <span className="tape hero__me-tape" aria-hidden="true" />
                <img
                  src="/assets/kunj-portrait.png"
                  alt="Illustrated portrait of Kunj Sodhi wearing sunglasses and a black hoodie"
                  className="hero__portrait"
                />

                {/* Hello My Name Is Badge */}
                <div className="nametag" aria-hidden="true">
                  <span className="nametag__hello">HELLO</span>
                  <span className="nametag__sub">MY NAME IS</span>
                  <span className="nametag__name">Kunj</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Scroll Cue */}
        <div className="hero__foot">
          <a
            href="#about"
            className="hero__cue mono"
            onClick={(e) => {
              e.preventDefault();
              sfx.playClick(640);
              onNavigate('about');
            }}
          >
            <span>Scroll to explore</span>
            <i aria-hidden="true">↓</i>
          </a>
        </div>
      </div>
    </section>
  );
};

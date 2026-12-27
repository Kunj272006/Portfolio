import React, { useState } from 'react';
import { HUMOR_CARDS, SKILL_GROUPS } from '../data/portfolioData';
import { sfx } from '../utils/sound';

export const ToolkitBoard: React.FC = () => {
  const [activeGroup, setActiveGroup] = useState<string>('all');

  const visibleGroups =
    activeGroup === 'all'
      ? SKILL_GROUPS
      : SKILL_GROUPS.filter((g) => g.id === activeGroup);

  return (
    <div className="act">
      {/* Canary Yellow Sticky Chapter Beat */}
      <section className="chapter chapter--yellow" aria-label="Chapter 04: Toolkit and Diagnostics">
        <svg
          aria-hidden="true"
          className="torn"
          viewBox="0 0 1200 28"
          preserveAspectRatio="none"
        >
          <path d="M0 28 L0 14 L48 6 L104 18 L168 7 L232 19 L302 6 L372 17 L446 7 L522 18 L598 5 L676 17 L754 7 L832 18 L912 6 L992 17 L1072 7 L1144 17 L1200 9 L1200 28 Z" />
        </svg>
        <div className="chapter__inner">
          <span className="chapter__num mono">04 / TOOLKIT &amp; DIAGNOSTICS</span>
          <h2 className="chapter__title">
            MY STACK.
            <br />
            <em>not my whole vibe.</em>
          </h2>
          <p className="chapter__kicker mono">
            ALWAYS LEARNING · CONSTANTLY SHIPPING · OCCASIONALLY DEBUGGING
          </p>
        </div>
      </section>

      {/* Toolkit Index Cards */}
      <section className="scene toolkit" id="skills">
        <svg
          aria-hidden="true"
          className="torn"
          viewBox="0 0 1200 28"
          preserveAspectRatio="none"
        >
          <path d="M0 28 L0 15 L44 6 L98 18 L162 7 L226 19 L296 6 L366 17 L438 7 L512 18 L588 5 L664 17 L742 7 L820 18 L898 6 L976 17 L1054 7 L1132 16 L1200 8 L1200 28 Z" />
        </svg>

        <div className="container">
          <header className="toolkit__head">
            <div>
              <span className="kicker mono">04 · WEAPONS OF CHOICE</span>
              <h3 className="section-title">
                My toolkit.
                <br />
                Not my entire <em>personality.</em>
              </h3>
            </div>
            <div className="toolkit__filters" role="group" aria-label="Filter toolkit categories">
              <button
                type="button"
                className={`pill${activeGroup === 'all' ? ' is-on' : ''}`}
                onClick={() => {
                  setActiveGroup('all');
                  sfx.playClick(700);
                }}
              >
                All (4)
              </button>
              {SKILL_GROUPS.map((grp) => (
                <button
                  key={grp.id}
                  type="button"
                  className={`pill${activeGroup === grp.id ? ' is-on' : ''}`}
                  onClick={() => {
                    setActiveGroup(grp.id);
                    sfx.playClick(740);
                  }}
                >
                  {grp.title.split(' ')[0]}
                </button>
              ))}
            </div>
          </header>

          <div className="toolkit__grid">
            {visibleGroups.map((grp, idx) => (
              <article
                key={grp.id}
                className="sheet card toolkit-card"
                style={{ ['--r' as string]: `${idx % 2 === 0 ? -0.45 : 0.45}deg` }}
              >
                <span className={`pin pin--${grp.pinColor}`} style={{ top: '12px', left: '50%' }} />
                <div className="toolkit-card__head">
                  <span className="mono" style={{ color: 'var(--red)' }}>
                    0{SKILL_GROUPS.findIndex((g) => g.id === grp.id) + 1} // STACK
                  </span>
                </div>
                <h4 className="toolkit-card__title">{grp.title}</h4>
                <p className="toolkit-card__sub">{grp.subtitle}</p>
                <div className="toolkit-card__chips">
                  {grp.items.map((item) => (
                    <span key={item} className="skill-chip">
                      {item}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>

          <p className="toolkit__footer mono">
            STILL LEARNING. STILL EXPERIMENTING. STILL FINDING BUGS I DEFINITELY DIDN&apos;T PUT
            THERE.
          </p>
        </div>
      </section>

      {/* Pinned Evidence Board — Developer Humor / Status */}
      <section className="scene humor-board" id="humor">
        <div className="container">
          <header className="humor-board__head">
            <span className="kicker mono">05 · BRIEF TECHNICAL STATUS REPORT</span>
            <h3 className="section-title">
              It works on my <em>machine.</em>
            </h3>
            <p className="projects-sub">
              Learning to build sharper software, one feature, one bug, and one questionable
              debugging decision at a time.
            </p>
          </header>

          <div className="humor-stage">
            {/* Animated Red Evidence Strings connecting the 3 memos */}
            <svg
              className="strings humor-strings"
              viewBox="0 0 1000 80"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <path
                data-draw-path
                pathLength={100}
                d="M 162 22 Q 331 58 500 22"
              />
              <path
                data-draw-path
                pathLength={100}
                d="M 500 22 Q 669 58 838 22"
              />
            </svg>

            <div className="humor-grid">
              {HUMOR_CARDS.map((card, i) => (
                <article
                  key={card.key}
                  className="sheet humor-memo"
                  style={{ ['--r' as string]: card.tilt }}
                >
                  <span
                    className={`pin pin--${i === 0 ? 'red' : i === 1 ? 'blue' : 'yellow'}`}
                    style={{ top: '14px', left: '50%' }}
                  />
                  <p className="humor-memo__key mono">{card.key}</p>
                  <p className="humor-memo__val">{card.val}</p>
                  <p className="humor-memo__tag mono">{card.tag}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

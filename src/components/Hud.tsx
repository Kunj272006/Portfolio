import React, { useEffect, useState } from 'react';
import { sfx } from '../utils/sound';

interface HudProps {
  activeSection: string;
  fps: number;
  soundEnabled: boolean;
  onToggleSound: () => void;
  onNavigate: (id: string) => void;
}

const NAV_ITEMS = [
  { id: 'about', label: 'About' },
  { id: 'projects', label: 'Builds' },
  { id: 'editing', label: 'Motion' },
  { id: 'skills', label: 'Toolkit' },
  { id: 'humor', label: 'Status' },
  { id: 'contact', label: 'Contact' },
];

export const Hud: React.FC<HudProps> = ({
  activeSection,
  fps,
  soundEnabled,
  onToggleSound,
  onNavigate,
}) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [tucked, setTucked] = useState(false);

  useEffect(() => {
    let lastY = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      if (y > 140 && y > lastY + 8) {
        setTucked(true);
      } else if (y < lastY - 6 || y < 100) {
        setTucked(false);
      }
      lastY = y;
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle('is-locked', menuOpen);
    return () => document.documentElement.classList.remove('is-locked');
  }, [menuOpen]);

  return (
    <>
      <header className={`hud${tucked && !menuOpen ? ' is-tucked' : ''}`}>
        <div className="hud__left">
          <a
            href="#hero"
            className="hud__mark"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('hero');
            }}
          >
            Kunj<span>.</span>
          </a>
          <span className="hud__status mono" title="Live frame rate">
            <span className="pulse-dot" />
            <span>2026 // {fps} FPS</span>
          </span>
        </div>

        <nav className="hud__nav" aria-label="Primary Navigation">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={activeSection === item.id ? 'is-on' : ''}
              onClick={(e) => {
                e.preventDefault();
                sfx.playClick(740);
                onNavigate(item.id);
              }}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hud__right">
          <button
            type="button"
            className="hud__sound mono"
            aria-pressed={soundEnabled}
            onClick={onToggleSound}
            title="Toggle procedural Web Audio SFX"
          >
            <svg
              className="hud__speaker"
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
              {soundEnabled ? (
                <path d="M15.5 8.5a5 5 0 0 1 0 7M18.5 6a9 9 0 0 1 0 12" />
              ) : (
                <path d="M22 9l-6 6M16 9l6 6" />
              )}
            </svg>
            <span className={`eq${soundEnabled ? ' is-on' : ''}`} aria-hidden="true">
              <i />
              <i />
              <i />
            </span>
            <span className="hud__sound-label">
              {soundEnabled ? 'Sound on' : 'Sound off'}
            </span>
          </button>

          <a
            href="#contact"
            className="btn btn--blue hud__cta magnetic-target"
            onClick={(e) => {
              e.preventDefault();
              sfx.playClick(680);
              onNavigate('contact');
            }}
          >
            Let&apos;s talk
          </a>

          <button
            type="button"
            className="hud__menu mono"
            aria-expanded={menuOpen}
            onClick={() => {
              sfx.playClick(700);
              setMenuOpen(true);
            }}
          >
            Menu
          </button>
        </div>
      </header>

      {/* Mobile Menu Sheet */}
      {menuOpen && (
        <div className="menu" role="dialog" aria-modal="true" aria-label="Site Navigation">
          <button
            type="button"
            className="menu__scrim"
            aria-label="Close menu"
            onClick={() => setMenuOpen(false)}
          />
          <div className="menu__sheet">
            <div className="menu__top">
              <span className="hud__mark">
                Kunj<span>.</span>
              </span>
              <button
                type="button"
                className="menu__close mono"
                onClick={() => setMenuOpen(false)}
              >
                Close ×
              </button>
            </div>
            <div className="menu__list">
              {NAV_ITEMS.map((item, idx) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className={activeSection === item.id ? 'is-on' : ''}
                  onClick={(e) => {
                    e.preventDefault();
                    setMenuOpen(false);
                    sfx.playClick(740);
                    onNavigate(item.id);
                  }}
                >
                  <span className="mono">0{idx + 1}</span>
                  <span>{item.label}</span>
                </a>
              ))}
            </div>
            <div className="menu__foot mono">
              <a href="mailto:kunjsodhi1@gmail.com">kunjsodhi1@gmail.com</a>
              <a
                href="https://kunj272006.github.io/Editing-Portfolio-/"
                target="_blank"
                rel="noopener noreferrer"
              >
                Editing Reel ↗
              </a>
            </div>
            <svg
              aria-hidden="true"
              className="torn torn--flip"
              viewBox="0 0 1200 28"
              preserveAspectRatio="none"
            >
              <path d="M0 28 L0 12 L42 6 L88 18 L140 8 L205 19 L270 7 L340 16 L410 5 L485 17 L560 9 L640 18 L720 6 L795 16 L870 7 L955 19 L1035 8 L1120 15 L1200 9 L1200 28 Z" />
            </svg>
          </div>
        </div>
      )}
    </>
  );
};

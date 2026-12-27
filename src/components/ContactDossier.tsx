import React, { useState } from 'react';
import { sfx } from '../utils/sound';

interface ContactDossierProps {
  onNavigate: (id: string) => void;
}

const ROLES = ['Founder', 'Agency', 'Creator', 'Recruiter'];
const INTENTS = ['Build an AI product', 'Develop a web app', 'Direct a video film'];

export const ContactDossier: React.FC<ContactDossierProps> = ({ onNavigate }) => {
  const [role, setRole] = useState(ROLES[0]);
  const [intent, setIntent] = useState(INTENTS[0]);
  const [clientName, setClientName] = useState('');
  const [copied, setCopied] = useState(false);

  const subject = encodeURIComponent(`Project Collaboration: ${role} — ${intent}`);
  const body = encodeURIComponent(
    `Hi Kunj,\n\nI'm a ${role} and I'd like to collaborate with you on: ${intent}.\n\n` +
      `My Name / Website: ${clientName.trim() || '(Not provided)'}\n\nLet me know when we can connect.\n`
  );
  const mailtoHref = `mailto:kunjsodhi1@gmail.com?subject=${subject}&body=${body}`;

  const handleCopy = () => {
    navigator.clipboard
      .writeText('kunjsodhi1@gmail.com')
      .then(() => {
        setCopied(true);
        sfx.playSnap();
        window.setTimeout(() => setCopied(false), 2400);
      })
      .catch(() => {
        window.location.href = 'mailto:kunjsodhi1@gmail.com';
      });
  };

  return (
    <>
      <section className="scene casefile" id="contact">
        <svg
          aria-hidden="true"
          className="torn"
          viewBox="0 0 1200 28"
          preserveAspectRatio="none"
        >
          <path d="M0 28 L0 15 L44 7 L98 18 L162 6 L228 19 L298 7 L370 16 L444 8 L520 18 L596 5 L674 17 L752 8 L830 19 L908 6 L986 17 L1064 7 L1138 17 L1200 9 L1200 28 Z" />
        </svg>

        <div className="container">
          <header className="casefile__head">
            <span className="kicker mono">06 · TRANSMISSION DOSSIER</span>
            <h2 className="casefile__title">
              Got an idea?
              <br />
              Let&apos;s build something that <em>doesn&apos;t suck.</em>
            </h2>
          </header>

          <div className="folder">
            <span className="folder__tab mono">CASE FILE · COLLABORATION #2026</span>
            <div className="folder__body">
              {/* Left Brief Sheet */}
              <div className="sheet brief">
                <span aria-hidden="true" className="tape brief__tape" />
                <div className="brief__head mono">
                  <span>DIRECT DISPATCH CHANNELS</span>
                  <span>OPEN FOR PROJECTS</span>
                </div>

                <dl className="brief__rows">
                  <dt>EMAIL</dt>
                  <dd>
                    <a href="mailto:kunjsodhi1@gmail.com">kunjsodhi1@gmail.com</a>
                  </dd>
                  <dt>GITHUB</dt>
                  <dd>
                    <a
                      href="https://github.com/Kunj272006/Kunj272006"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      github.com/Kunj272006&nbsp;↗
                    </a>
                  </dd>
                  <dt>LINKEDIN</dt>
                  <dd>
                    <a
                      href="https://www.linkedin.com/in/kunj-sodhi-71741734a/"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      kunj-sodhi-71741734a&nbsp;↗
                    </a>
                  </dd>
                  <dt>INSTAGRAM</dt>
                  <dd>
                    <a
                      href="https://www.instagram.com/kunj_sodhi/"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      @kunj_sodhi&nbsp;↗
                    </a>
                  </dd>
                  <dt>EDIT REEL</dt>
                  <dd>
                    <a
                      href="https://kunj272006.github.io/Editing-Portfolio-/"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Editing-Portfolio-&nbsp;↗
                    </a>
                  </dd>
                </dl>

                <p className="brief__note">
                  Have a product, an AI workflow, or a launch film that needs sharp engineering and
                  visual timing? Dispatch a brief directly.
                </p>

                <div className="brief__stamp">
                  <span className="stamp">
                    AVAILABLE
                    <small>2026</small>
                  </span>
                </div>
              </div>

              {/* Right Interactive Brief Form with Paperclip */}
              <div className="form">
                <svg
                  aria-hidden="true"
                  className="paperclip form__clip"
                  viewBox="0 0 28 70"
                  fill="none"
                >
                  <path
                    d="M8 20 V52 a6 6 0 0 0 12 0 V12 a9 9 0 0 0 -18 0 V48"
                    stroke="#77736A"
                    strokeWidth="2.8"
                    strokeLinecap="round"
                  />
                </svg>

                <div className="form__head">
                  <span className="mono" style={{ fontWeight: 700, color: 'var(--blue)' }}>
                    CASE FILE BRIEF
                  </span>
                  <span className="stamp stamp--sm stamp--red">NEW</span>
                </div>

                <div className="form__group">
                  <span className="form__label mono">I AM A</span>
                  <div className="chips">
                    {ROLES.map((item) => (
                      <button
                        key={item}
                        type="button"
                        className="chip mono"
                        aria-pressed={role === item}
                        onClick={() => {
                          setRole(item);
                          sfx.playClick(640);
                        }}
                      >
                        {item}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="form__group">
                  <span className="form__label mono">I WANT TO</span>
                  <div className="chips">
                    {INTENTS.map((item) => (
                      <button
                        key={item}
                        type="button"
                        className="chip mono"
                        aria-pressed={intent === item}
                        onClick={() => {
                          setIntent(item);
                          sfx.playClick(720);
                        }}
                      >
                        {item}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="form__group">
                  <label className="form__label mono" htmlFor="clientSiteInput">
                    MY WEBSITE OR NAME
                  </label>
                  <input
                    id="clientSiteInput"
                    type="text"
                    className="form__input"
                    value={clientName}
                    onChange={(e) => setClientName(e.target.value)}
                    placeholder="yourbrand.com or your name"
                  />
                </div>

                <a
                  href={mailtoHref}
                  className="btn btn--blue btn--big form__submit magnetic-target"
                >
                  Dispatch Case File →
                </a>

                <p className="form__fine">
                  Opens a pre-filled draft to kunjsodhi1@gmail.com.{' '}
                  <button type="button" className="form__copy" onClick={handleCopy}>
                    {copied ? '✓ Email copied!' : 'Copy email instead'}
                  </button>
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Studio Obsidian Footer */}
      <footer className="foot">
        <svg
          aria-hidden="true"
          className="torn"
          viewBox="0 0 1200 28"
          preserveAspectRatio="none"
        >
          <path d="M0 28 L0 15 L44 6 L98 18 L162 6 L228 19 L298 7 L370 16 L444 8 L520 18 L596 5 L674 17 L752 8 L830 19 L908 6 L986 17 L1064 7 L1138 17 L1200 9 L1200 28 Z" />
        </svg>

        <div className="container">
          <div className="foot__grid">
            <div className="foot__lead">
              <span className="foot__kicker mono">FINALE // OPEN FOR 2026 PROJECTS</span>
              <blockquote className="foot__quote">
                “Designed with intent. Built with code. Debugged with{' '}
                <em>questionable optimism.</em>”
              </blockquote>
              <div className="foot__actions">
                <a
                  href="mailto:kunjsodhi1@gmail.com"
                  className="btn btn--blue magnetic-target"
                >
                  kunjsodhi1@gmail.com ↗
                </a>
                <button
                  type="button"
                  className="btn foot__top-btn magnetic-target"
                  onClick={() => {
                    sfx.playClick(680);
                    onNavigate('hero');
                  }}
                >
                  Back to top ↑
                </button>
              </div>
            </div>

            <div className="foot__cols">
              <div className="foot__links">
                <p className="foot__label mono">EXPLORE</p>
                <a
                  href="#about"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('about');
                  }}
                >
                  About
                </a>
                <a
                  href="#projects"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('projects');
                  }}
                >
                  Verified Builds
                </a>
                <a
                  href="#editing"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('editing');
                  }}
                >
                  Motion Studio
                </a>
                <a
                  href="#skills"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('skills');
                  }}
                >
                  Toolkit
                </a>
                <a
                  href="#contact"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('contact');
                  }}
                >
                  Contact
                </a>
              </div>

              <div className="foot__links">
                <p className="foot__label mono">CONNECT</p>
                <a
                  href="https://github.com/Kunj272006/Kunj272006"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  GitHub ↗
                </a>
                <a
                  href="https://www.linkedin.com/in/kunj-sodhi-71741734a/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  LinkedIn ↗
                </a>
                <a
                  href="https://www.instagram.com/kunj_sodhi/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Instagram ↗
                </a>
                <a
                  href="https://kunj272006.github.io/Editing-Portfolio-/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Editing Portfolio ↗
                </a>
              </div>
            </div>
          </div>

          <div className="foot__bottom">
            <div className="foot__brand">
              <span className="foot__logo">
                Kunj<span>.</span>
              </span>
              <span className="mono foot__role">AI ENGINEER · DEVELOPER · VIDEO EDITOR</span>
            </div>
            <p className="foot__legal mono">
              © 2026 KUNJ SODHI · BUILT TO BE READ BY PEOPLE AND BY AI
            </p>
          </div>
        </div>
      </footer>
    </>
  );
};

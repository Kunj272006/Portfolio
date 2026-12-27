import React, { useEffect } from 'react';
import { PROJECTS, type ProjectItem } from '../data/portfolioData';
import { sfx } from '../utils/sound';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
  onSelectProject: (project: ProjectItem) => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({
  project,
  onClose,
  onSelectProject,
}) => {
  useEffect(() => {
    if (!project) return;
    document.documentElement.classList.add('is-locked');
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.documentElement.classList.remove('is-locked');
      window.removeEventListener('keydown', onKey);
    };
  }, [project, onClose]);

  if (!project) return null;

  const curIdx = PROJECTS.findIndex((p) => p.id === project.id);
  const prevProj = PROJECTS[(curIdx - 1 + PROJECTS.length) % PROJECTS.length];
  const nextProj = PROJECTS[(curIdx + 1) % PROJECTS.length];

  return (
    <div className="pfile" role="dialog" aria-modal="true" aria-label={`${project.name} Case File`}>
      <div className="pfile__backdrop" onClick={onClose} />
      <div className="pfile__folder">
        <span className="pfile__tab mono">CASE FILE // {project.id.toUpperCase()}</span>
        <div className="pfile__scroll">
          <button
            type="button"
            className="pfile__close mono"
            onClick={() => {
              sfx.playClick(640);
              onClose();
            }}
          >
            Close dossier ×
          </button>

          <div className="pfile__sheet">
            <div className="pfile__head">
              <span className="pfile__meta mono">
                {project.idx} · {project.tag}
              </span>
              <h2 className="pfile__name">{project.name}</h2>
              <p className="pfile__line">{project.tagline}</p>
              <div className="pfile__stamp">
                <span className={`stamp stamp--${project.stampColor}`}>{project.stamp}</span>
              </div>
            </div>

            <div className="pfile__grid">
              <div className="pfile__main">
                <section>
                  <h3 className="pfile__h mono">01 · SYSTEM ARCHITECTURE</h3>
                  <p>{project.architecture}</p>
                </section>

                <section>
                  <h3 className="pfile__h mono">02 · WHAT WAS BUILT</h3>
                  <ul className="pfile__built">
                    {project.builtHighlights.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </section>

                <section>
                  <h3 className="pfile__h mono">03 · BENCHMARKS &amp; CRAFT</h3>
                  <div className="pchart">
                    <div className="pchart__title">Engineering Signal Profile</div>
                    <ul>
                      {project.metrics.map((m) => (
                        <li key={m.label} className={m.hot ? 'is-hot' : ''}>
                          <span className="pchart__label">{m.label}</span>
                          <span className="pchart__bar">
                            <i style={{ ['--v' as string]: `${m.value}%` }} />
                          </span>
                          <span className="pchart__value mono">{m.display}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </section>
              </div>

              <aside className="pfile__side">
                {project.image && (
                  <div className="print pfile__print">
                    <span className="tape print__tape" aria-hidden="true" />
                    <img src={project.image} alt={`${project.name} mark`} />
                  </div>
                )}

                <pre className="pfile__term mono">
                  {project.terminalLines.map((line, i) => (
                    <span key={line} className={i === 0 ? 'frame__cmd' : ''}>
                      {line}
                    </span>
                  ))}
                </pre>

                <div className="pfile__links">
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn--blue"
                  >
                    {project.liveLabel}
                  </a>
                  {project.repoUrl && (
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn--paper"
                    >
                      GitHub Source ↗
                    </a>
                  )}
                </div>
              </aside>
            </div>

            <nav className="pfile__nav" aria-label="Case file navigation">
              <button
                type="button"
                className="mono"
                onClick={() => {
                  sfx.playClick(580);
                  onSelectProject(prevProj);
                }}
              >
                ← {prevProj.name}
              </button>
              <button
                type="button"
                className="mono"
                onClick={() => {
                  sfx.playClick(680);
                  onSelectProject(nextProj);
                }}
              >
                {nextProj.name} →
              </button>
            </nav>
          </div>
        </div>
      </div>
    </div>
  );
};

import React, { useCallback, useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Hud } from './components/Hud';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { ProjectsSection } from './components/ProjectsSection';
import { MotionStudio } from './components/MotionStudio';
import { ToolkitBoard } from './components/ToolkitBoard';
import { ContactDossier } from './components/ContactDossier';
import { ProjectModal } from './components/ProjectModal';
import { Companion } from './components/Companion';
import { type ProjectItem } from './data/portfolioData';
import { sfx } from './utils/sound';

gsap.registerPlugin(ScrollTrigger);

const SECTION_IDS = ['hero', 'about', 'projects', 'editing', 'skills', 'humor', 'contact'];

export const App: React.FC = () => {
  const pageRef = useRef<HTMLDivElement>(null);
  const lenisRef = useRef<Lenis | null>(null);

  const [activeSection, setActiveSection] = useState('hero');
  const [fps, setFps] = useState(60);
  const [soundEnabled, setSoundEnabled] = useState(false);
  const [modalProject, setModalProject] = useState<ProjectItem | null>(null);

  // Smooth scrolling + GSAP ScrollTrigger sync + live telemetry
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const lenis = new Lenis({
      duration: prefersReduced ? 0 : 1.18,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      smoothWheel: !prefersReduced,
      wheelMultiplier: 1.08,
    });
    lenisRef.current = lenis;

    lenis.on('scroll', ScrollTrigger.update);

    const tick = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    const updateScrollState = () => {
      let current = 'hero';
      const triggerY = window.innerHeight * 0.45;
      for (const id of SECTION_IDS) {
        const el = document.getElementById(id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= triggerY) {
          current = id;
        }
      }
      setActiveSection(current);
    };

    lenis.on('scroll', updateScrollState);
    window.addEventListener('scroll', updateScrollState, { passive: true });
    updateScrollState();

    // Live FPS readout
    let frames = 0;
    let last = performance.now();
    let fpsRaf = 0;
    const measureFps = (now: number) => {
      frames += 1;
      if (now - last >= 1000) {
        setFps(Math.min(120, Math.round((frames * 1000) / (now - last))));
        frames = 0;
        last = now;
      }
      fpsRaf = requestAnimationFrame(measureFps);
    };
    fpsRaf = requestAnimationFrame(measureFps);

    // GSAP Choreographed Entrance & Scroll Beats
    const ctx = gsap.context(() => {
      if (prefersReduced) {
        gsap.set('[data-hl]', { '--p': '100%' });
        return;
      }

      // Hero Entrance Timeline (ISOM Snap Enter + Highlight Sweep)
      const heroTl = gsap.timeline({ delay: 0.08 });
      heroTl
        .fromTo(
          '.hero-enter',
          { opacity: 0, y: 24, filter: 'blur(7px)' },
          {
            opacity: 1,
            y: 0,
            filter: 'blur(0px)',
            duration: 0.65,
            stagger: 0.08,
            ease: 'expo.out',
            clearProps: 'filter',
          }
        )
        .fromTo(
          '.hero-float',
          { opacity: 0, y: 30, scale: 0.96 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.72,
            stagger: 0.12,
            ease: 'expo.out',
          },
          0.16
        )
        .fromTo(
          '[data-hl]',
          { '--p': '0%' },
          { '--p': '100%', duration: 0.62, ease: 'power3.out' },
          0.42
        );

      // Sticky Hero Depth Recession as About tears upward
      gsap.to('.hero__inner', {
        scale: 0.955,
        y: -26,
        ease: 'none',
        scrollTrigger: {
          trigger: '#about',
          start: 'top bottom',
          end: 'top top',
          scrub: true,
        },
      });

      gsap.to('.hero__shade', {
        opacity: 0.45,
        ease: 'none',
        scrollTrigger: {
          trigger: '#about',
          start: 'top bottom',
          end: 'top top',
          scrub: true,
        },
      });

      // Hand-drawn SVG stroke paths (arrows + evidence red strings)
      gsap.utils.toArray<SVGPathElement>('[data-draw-path]').forEach((pathEl) => {
        gsap.fromTo(
          pathEl,
          { strokeDasharray: '100 120', strokeDashoffset: 110 },
          {
            strokeDashoffset: 0,
            duration: 0.85,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: pathEl,
              start: 'top 86%',
              once: true,
            },
          }
        );
      });

      // Chapter Splash Typographic Reveals
      gsap.utils.toArray<HTMLElement>('.chapter__inner').forEach((ch) => {
        gsap.fromTo(
          ch,
          { opacity: 0, y: 36, scale: 0.96 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.7,
            ease: 'expo.out',
            scrollTrigger: {
              trigger: ch,
              start: 'top 82%',
              once: true,
            },
          }
        );
      });

      // Editorial Prose & Paper Cards Reveal
      gsap.utils.toArray<HTMLElement>('.reveal-line, .notebook, .studio-monitor, .folder').forEach((el) => {
        gsap.fromTo(
          el,
          { opacity: 0, y: 26 },
          {
            opacity: 1,
            y: 0,
            duration: 0.65,
            ease: 'expo.out',
            scrollTrigger: {
              trigger: el,
              start: 'top 85%',
              once: true,
            },
          }
        );
      });

      // Staggered Toolkit & Humor Memos
      gsap.fromTo(
        '.toolkit-card',
        { opacity: 0, y: 28 },
        {
          opacity: 1,
          y: 0,
          duration: 0.55,
          stagger: 0.09,
          ease: 'expo.out',
          scrollTrigger: {
            trigger: '.toolkit__grid',
            start: 'top 84%',
            once: true,
          },
        }
      );

      gsap.fromTo(
        '.humor-memo',
        { opacity: 0, y: 28 },
        {
          opacity: 1,
          y: 0,
          duration: 0.55,
          stagger: 0.1,
          ease: 'expo.out',
          scrollTrigger: {
            trigger: '.humor-grid',
            start: 'top 84%',
            once: true,
          },
        }
      );
    }, pageRef);

    // Magnetic hover pull for buttons (fine pointers only)
    const cleanupMagnetics: Array<() => void> = [];
    if (window.matchMedia('(hover: hover) and (pointer: fine)').matches && !prefersReduced) {
      document.querySelectorAll<HTMLElement>('.magnetic-target').forEach((el) => {
        const onMove = (e: MouseEvent) => {
          const rect = el.getBoundingClientRect();
          const dx = (e.clientX - (rect.left + rect.width / 2)) * 0.24;
          const dy = (e.clientY - (rect.top + rect.height / 2)) * 0.24;
          el.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0)`;
        };
        const onLeave = () => {
          el.style.transform = '';
        };
        el.addEventListener('mousemove', onMove);
        el.addEventListener('mouseleave', onLeave);
        cleanupMagnetics.push(() => {
          el.removeEventListener('mousemove', onMove);
          el.removeEventListener('mouseleave', onLeave);
        });
      });
    }

    return () => {
      cleanupMagnetics.forEach((fn) => fn());
      ctx.revert();
      cancelAnimationFrame(fpsRaf);
      gsap.ticker.remove(tick);
      window.removeEventListener('scroll', updateScrollState);
      lenis.destroy();
    };
  }, []);

  const handleNavigate = useCallback((id: string) => {
    const target = document.getElementById(id);
    if (!target) return;
    if (lenisRef.current) {
      lenisRef.current.scrollTo(target, { offset: id === 'hero' ? 0 : -12, duration: 1.25 });
    } else {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  }, []);

  const handleToggleSound = useCallback(() => {
    const next = sfx.toggle();
    setSoundEnabled(next);
  }, []);

  return (
    <div className="story-page" ref={pageRef}>
      {/* Tactile Archival Paper Grain & Subtle Edge Vignette */}
      <div className="grain" aria-hidden="true" />
      <div className="vignette" aria-hidden="true" />

      <Hud
        activeSection={activeSection}
        fps={fps}
        soundEnabled={soundEnabled}
        onToggleSound={handleToggleSound}
        onNavigate={handleNavigate}
      />

      <main>
        <Hero onNavigate={handleNavigate} />
        <About />
        <ProjectsSection
          onOpenProject={(proj) => setModalProject(proj)}
          onNavigate={handleNavigate}
        />
        <MotionStudio />
        <ToolkitBoard />
        <ContactDossier onNavigate={handleNavigate} />
      </main>

      <Companion />

      <ProjectModal
        project={modalProject}
        onClose={() => setModalProject(null)}
        onSelectProject={(proj) => setModalProject(proj)}
      />
    </div>
  );
};

export default App;

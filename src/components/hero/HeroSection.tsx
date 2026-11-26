import { useEffect, useRef } from 'react';
import './Hero.css';
import './Cinema.css';

function smoothstep(start: number, end: number, value: number) {
  const t = Math.max(0, Math.min(1, (value - start) / (end - start)));
  return t * t * (3 - 2 * t);
}

export function HeroSection() {
  const trackRef = useRef<HTMLElement>(null);
  const sceneRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const track = trackRef.current;
    const scene = sceneRef.current;
    if (!track || !scene) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let frame = 0;
    let lastProgress = -1;

    const update = () => {
      frame = 0;
      const distance = track.offsetHeight - scene.offsetHeight;
      const progress = reducedMotion.matches || distance <= 0
        ? 0
        : Math.max(0, Math.min(1, -track.getBoundingClientRect().top / distance));
      if (progress === lastProgress) return;
      lastProgress = progress;

      const titleFade = smoothstep(0, .34, progress);
      const approach = progress * progress;
      scene.style.setProperty('--portrait-opacity', String(1 - smoothstep(0, .48, progress)));
      scene.style.setProperty('--title-opacity', String(1 - titleFade));
      scene.style.setProperty('--title-rise', `${-16 * titleFade}px`);
      scene.style.setProperty('--car-scale', String(1 + 4 * approach));
      scene.style.setProperty('--car-travel', `${26 * approach}%`);
      scene.style.setProperty('--car-opacity', String(1 - smoothstep(.62, .90, progress)));
      scene.style.setProperty('--scene-opacity', String(1 - smoothstep(.76, 1, progress)));
      scene.dataset.titleHidden = String(titleFade === 1);
    };

    function schedule() {
      if (!frame) frame = requestAnimationFrame(update);
    }

    const resizeObserver = new ResizeObserver(schedule);
    resizeObserver.observe(track);
    resizeObserver.observe(scene);
    update();
    window.addEventListener('scroll', schedule, { passive: true });
    reducedMotion.addEventListener('change', schedule);
    return () => {
      cancelAnimationFrame(frame);
      resizeObserver.disconnect();
      window.removeEventListener('scroll', schedule);
      reducedMotion.removeEventListener('change', schedule);
    };
  }, []);

  return (
    <section id="hero" className="drive-hero" ref={trackRef} aria-labelledby="drive-title">
      <div className="drive-scene" ref={sceneRef}>
        <div className="drive-stage">
          <div className="drive-portraits" aria-hidden="true">
            <div className="drive-portrait drive-portrait-human"><img src="/images/lh.png" alt="" width="718" height="835" decoding="async" /></div>
            <div className="drive-portrait drive-portrait-goat"><img src="/images/hamilton-goat.png" alt="" width="1170" height="1337" decoding="async" /></div>
          </div>
          <h1 id="drive-title" className="drive-title" aria-label="Sir Lewis Hamilton">
            <span className="drive-first-name">
              <span className="drive-honorific">SIR</span>
              <span className="drive-lewis">LEWIS</span>
            </span>{' '}
            <span>HAMILTON</span>
          </h1>
          <div className="drive-track-lines" aria-hidden="true" />
          <div className="drive-car">
            <img
              src="/images/ferrari-44.webp"
              alt="Hamilton’s number 44 Ferrari, viewed head-on"
              width="1672"
              height="941"
              fetchPriority="high"
            />
          </div>
          <div className="drive-caption">
            <span>Seven-time world champion</span>
            <a href="#about">
              <span className="drive-scroll-label">Scroll to drive</span>
              <span className="drive-story-label">Read his story</span>
              <span className="drive-arrow" aria-hidden="true">↓</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export default HeroSection;

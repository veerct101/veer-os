import { Cpu, CircleDot } from 'lucide-react';
import { APP_META } from '../../data/modules.js';
import './HeroSection.css';

export function HeroSection() {
  return (
    <section className="hero-section" aria-label="VEER.OS introduction">
      <div className="hero-left">
        <div className="hero-eyebrow mono">
          <span className="hero-eyebrow-rule" aria-hidden="true" />
          <span>{APP_META.environmentLabel}</span>
        </div>

        <h1 className="hero-title">
          VEER<span className="accent-green">.OS</span>
        </h1>

        <p className="hero-lead">
          A living interface for{' '}
          <span className="accent-green">building things</span>, solving
          problems, and leaving a signal.
        </p>

        <div className="hero-meta-row mono">
          <span className="hero-meta-item">
            <Cpu size={14} className="accent-green" aria-hidden="true" />
            <span>MERN STACK / C++</span>
          </span>
          <span className="hero-meta-item">
            <CircleDot size={14} className="accent-green" aria-hidden="true" />
            <span>AVAILABLE FOR COLLABORATION</span>
          </span>
        </div>
      </div>

      <div className="hero-right" aria-hidden="true">
        <span className="orbit-label-top mono">BUILD / SHIP / REPEAT</span>

        <div className="orbit-stage">
          <div className="orbit-ring orbit-ring-outer" />
          <div className="orbit-ring orbit-ring-inner" />
          <div className="orbit-core">
            <span>V</span>
          </div>
          <span className="orbit-satellite" />
        </div>

        <span className="orbit-label-bottom mono">23.02° N / 72.57° E</span>
      </div>
    </section>
  );
}

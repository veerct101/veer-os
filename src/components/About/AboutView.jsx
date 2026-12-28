import {
  Code2,
  GraduationCap,
  Heart,
  ShieldCheck,
  Terminal,
  Trophy,
  User,
} from 'lucide-react';
import { ABOUT_DATA } from '../../data/portfolioData.js';
import './AboutView.css';

export function AboutView({ onBackToTerminal, onNavigate }) {
  const { name, role, summary, education, development, leadership, interests } =
    ABOUT_DATA;

  return (
    <div className="about-page">
      <div className="glass-panel about-intro-bar">
        <div>
          <p className="about-name">{name}</p>
          <p className="about-role mono">{role}</p>
        </div>
        <p className="about-summary">{summary}</p>
      </div>

      <div className="about-grid">
        {/* Education Card */}
        <article className="glass-panel about-card about-edu-card">
          <div className="about-card-head">
            <span className="about-card-icon" aria-hidden="true">
              <GraduationCap size={19} />
            </span>
            <div>
              <span className="about-card-label mono">Education</span>
              <h2 className="about-card-title">{education.institution}</h2>
            </div>
          </div>

          <p className="about-edu-degree">{education.degree}</p>

          <div className="about-edu-metrics">
            <div className="about-metric-box">
              <span className="cp-metric-label">Duration</span>
              <strong className="about-metric-val mono">
                {education.duration}
              </strong>
            </div>
            <div className="about-metric-box">
              <span className="cp-metric-label">CGPA</span>
              <strong className="about-metric-val accent-green mono">
                {education.cgpa}
              </strong>
            </div>
          </div>
        </article>

        {/* Development & Languages */}
        <article className="glass-panel about-card">
          <div className="about-card-head">
            <span className="about-card-icon" aria-hidden="true">
              <Code2 size={19} />
            </span>
            <div>
              <span className="about-card-label mono">Development</span>
              <h2 className="about-card-title">{development.focus}</h2>
            </div>
          </div>

          <p className="about-card-text">
            Building full-stack web applications with React.js, Node.js,
            Express.js, MongoDB, and Redis, backed by strong fundamentals in C,
            C++, and JavaScript.
          </p>

          <div className="about-pill-group">
            {development.languages.map((lang) => (
              <span className="about-pill mono" key={lang}>
                {lang}
              </span>
            ))}
            <span className="about-pill mono">MERN Stack</span>
          </div>
        </article>

        {/* Competitive Programming */}
        <article className="glass-panel about-card">
          <div className="about-card-head">
            <span className="about-card-icon" aria-hidden="true">
              <Trophy size={19} />
            </span>
            <div>
              <span className="about-card-label mono">
                Competitive Programming
              </span>
              <h2 className="about-card-title">Algorithmic Practice</h2>
            </div>
          </div>

          <p className="about-card-text">
            Active on LeetCode, Codeforces, and CodeChef, focusing on data
            structures, algorithms, and timed contest problem-solving.
          </p>

          <div className="about-pill-group">
            {development.platforms.map((platform) => (
              <span className="about-pill mono" key={platform}>
                {platform}
              </span>
            ))}
          </div>

          {onNavigate && (
            <button
              type="button"
              className="about-inline-link mono"
              onClick={() => onNavigate('cp-stats')}
            >
              Open CP Analytics →
            </button>
          )}
        </article>

        {/* Leadership */}
        <article className="glass-panel about-card">
          <div className="about-card-head">
            <span className="about-card-icon" aria-hidden="true">
              <ShieldCheck size={19} />
            </span>
            <div>
              <span className="about-card-label mono">Leadership</span>
              <h2 className="about-card-title">{leadership.role}</h2>
            </div>
          </div>

          <p className="about-card-text">
            Serving as {leadership.role} at {leadership.organization},
            contributing to technical events, peer mentorship, and campus
            developer initiatives.
          </p>
        </article>

        {/* Interests */}
        <article className="glass-panel about-card about-interests-card">
          <div className="about-card-head">
            <span className="about-card-icon" aria-hidden="true">
              <Heart size={19} />
            </span>
            <div>
              <span className="about-card-label mono">Personal</span>
              <h2 className="about-card-title">Interests</h2>
            </div>
          </div>

          <div className="about-pill-group">
            {interests.map((interest) => (
              <span className="about-pill is-accent mono" key={interest}>
                {interest}
              </span>
            ))}
          </div>
        </article>
      </div>
    </div>
  );
}

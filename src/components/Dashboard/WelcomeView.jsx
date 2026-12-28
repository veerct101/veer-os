import { ArrowUpRight, Layers, Sparkles, Terminal } from 'lucide-react';
import { APP_META, OS_MODULES } from '../../data/modules.js';
import './WelcomeView.css';

export function WelcomeView({ onSelectModule }) {
  const visibleModules = OS_MODULES.filter((mod) => !mod.hidden);
  const registeredModules = visibleModules.filter((mod) => mod.id !== 'overview');
  const activeCount = visibleModules.filter(
    (mod) => mod.status === 'active'
  ).length;

  return (
    <div className="welcome-view">
      {/* Terminal-inspired welcome hero */}
      <section
        className="glass-panel welcome-terminal"
        aria-label="VEER.OS welcome panel"
      >
        <div className="terminal-chrome">
          <div className="terminal-dots" aria-hidden="true">
            <span className="dot dot-red" />
            <span className="dot dot-amber" />
            <span className="dot dot-green" />
          </div>
          <span className="terminal-chrome-title">
            {APP_META.promptHost}:~/overview
          </span>
          <span className="terminal-chrome-tag">{APP_META.version}</span>
        </div>

        <div className="terminal-body">
          <div className="welcome-eyebrow">
            <Sparkles size={14} aria-hidden="true" />
            <span>{APP_META.environmentLabel}</span>
          </div>

          <h1 className="welcome-heading">
            Welcome to <span className="gradient-text">VEER.OS</span>
          </h1>

          <p className="welcome-lead">
            An interactive developer portfolio designed as a personal operating
            system — uniting a futuristic workspace, an upcoming command
            terminal, project explorer, and live developer analytics.
          </p>

          <div className="terminal-prompt-box" aria-label="Environment note">
            <div className="prompt-line">
              <span className="prompt-user">{APP_META.promptHost}</span>
              <span className="prompt-symbol">$</span>
              <span className="prompt-cmd">status --env</span>
            </div>
            <div className="prompt-output">
              <span>
                shell: <strong className="accent-green">initialized</strong>
              </span>
              <span>
                modules:{' '}
                <strong className="accent-cyan">
                  {activeCount}/{visibleModules.length} active
                </strong>
              </span>
              <span>
                mode: <strong>foundation setup</strong>
              </span>
            </div>
          </div>

          <div className="welcome-actions">
            <button
              type="button"
              className="btn-primary"
              onClick={() => onSelectModule('terminal')}
            >
              <Terminal size={15} aria-hidden="true" />
              <span>Launch Terminal</span>
            </button>
            <button
              type="button"
              className="btn-secondary"
              onClick={() => onSelectModule('skills')}
            >
              <Layers size={15} aria-hidden="true" />
              <span>Explore Skill Universe</span>
            </button>
          </div>
        </div>
      </section>

      {/* Registered modules overview */}
      <section
        className="registry-section"
        aria-labelledby="module-registry-heading"
      >
        <div className="registry-header">
          <div>
            <h2 id="module-registry-heading" className="registry-title">
              Module Registry
            </h2>
            <p className="registry-subtitle">
              All future OS sections are registered here and ready for
              incremental implementation.
            </p>
          </div>
          <span className="registry-count mono">
            {registeredModules.length} slots reserved
          </span>
        </div>

        <div className="registry-grid">
          {registeredModules.map((mod) => {
            const Icon = mod.icon;
            const isActive = mod.status === 'active';

            return (
              <button
                type="button"
                className={`glass-panel registry-card ${isActive ? 'is-active-module' : ''}`}
                key={mod.id}
                onClick={() => onSelectModule(mod.id)}
              >
                <div className="registry-card-top">
                  <span className="registry-card-icon" aria-hidden="true">
                    <Icon size={17} />
                  </span>
                  <span
                    className={`registry-card-status ${isActive ? 'is-active' : ''}`}
                  >
                    {isActive ? 'Active' : 'Planned'}
                  </span>
                </div>

                <div className="registry-card-body">
                  <h3 className="registry-card-title">
                    {mod.label}
                    <ArrowUpRight
                      size={14}
                      className="registry-card-arrow"
                      aria-hidden="true"
                    />
                  </h3>
                  <p className="registry-card-desc">{mod.description}</p>
                </div>

                <div className="registry-card-footer">
                  <code className="registry-cmd">$ {mod.command}</code>
                </div>
              </button>
            );
          })}
        </div>
      </section>
    </div>
  );
}

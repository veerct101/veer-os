import { useEffect, useState } from 'react';
import { ArrowUp, ArrowUpRight } from 'lucide-react';
import { getVisibleModules } from '../../data/modules.js';
import { useSystemStatus } from '../../hooks/useSystemStatus.js';
import { TopBar } from './TopBar.jsx';
import { HeroSection } from './HeroSection.jsx';
import './OSShell.css';

const NAV_MODULES = getVisibleModules();

export function OSShell({
  activeModule,
  onSelectModule,
  matrixEnabled = false,
  onToggleMatrix,
  onReplayBoot,
  terminalSlot,
  children,
}) {
  const { isOnline } = useSystemStatus();
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setShowScrollTop(window.scrollY > 260);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const totalSections = String(NAV_MODULES.length).padStart(2, '0');

  return (
    <div className="os-shell">
      <TopBar
        isOnline={isOnline}
        matrixEnabled={matrixEnabled}
        onToggleMatrix={onToggleMatrix}
        onReplayBoot={onReplayBoot}
      />

      <main className="os-main" id="main-content">
        <div className="os-content-container">
          <HeroSection />

          {terminalSlot}

          {/* Editorial Horizontal Navigation */}
          <nav className="section-nav" aria-label="Portfolio sections">
            {NAV_MODULES.map((mod) => {
              const isActive = mod.id === activeModule.id;
              return (
                <button
                  key={mod.id}
                  type="button"
                  className={`section-nav-item mono ${isActive ? 'is-active' : ''}`}
                  aria-current={isActive ? 'page' : undefined}
                  onClick={() => onSelectModule(mod.id)}
                >
                  <span>{mod.navLabel}</span>
                  <ArrowUpRight size={13} aria-hidden="true" />
                </button>
              );
            })}
          </nav>

          {/* Editorial Section Header */}
          <div className="editorial-section-header" id="active-section">
            <div className="editorial-header-top">
              <div>
                <p className="editorial-code mono">
                  {activeModule.sectionCode} / {activeModule.navLabel}
                </p>
                <h2 className="editorial-title">
                  {activeModule.sectionHeading}
                </h2>
              </div>

              <span className="editorial-counter mono">
                {activeModule.sectionCode} / {totalSections}
              </span>
            </div>
            <div className="editorial-rule" />
          </div>

          <div className="editorial-section-body">{children}</div>
        </div>
      </main>

      <footer className="os-footer">
        <div className="os-footer-inner mono">
          <span>© {new Date().getFullYear()} VEER TEJANI</span>
          <span>
            CRAFTED WITH <span className="accent-green">///</span> CURIOSITY
          </span>
          <span>NO TRACKING. JUST SIGNAL.</span>
        </div>
      </footer>

      {showScrollTop && (
        <button
          type="button"
          className="scroll-top-btn"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label="Scroll to top"
          title="Back to top"
        >
          <ArrowUp size={16} />
        </button>
      )}
    </div>
  );
}

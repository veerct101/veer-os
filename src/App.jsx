import { useCallback, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useDashboardNav } from './hooks/useDashboardNav.js';
import { useTerminalSession } from './hooks/useTerminalSession.js';
import { BootScreen } from './components/Layout/BootScreen.jsx';
import { OSShell } from './components/Layout/OSShell.jsx';
import { MatrixRain } from './components/Common/MatrixRain.jsx';
import { ModulePending } from './components/Common/ModulePending.jsx';
import { TerminalWindow } from './components/Terminal/TerminalWindow.jsx';
import { CPDashboard } from './components/CPStats/CPDashboard.jsx';
import { GitHubDashboard } from './components/GitHub/GitHubDashboard.jsx';
import { SkillUniverseView } from './components/SkillUniverse/SkillUniverseView.jsx';
import { AchievementsView } from './components/Achievements/AchievementsView.jsx';
import { AboutView } from './components/About/AboutView.jsx';
import { ContactView } from './components/Contact/ContactView.jsx';

function App() {
  const [isBooting, setIsBooting] = useState(true);
  const nav = useDashboardNav('skills');

  const handleNavigateFromTerminal = useCallback(
    (targetId) => {
      if (targetId === 'terminal') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }
      nav.navigateTo(targetId);
      window.requestAnimationFrame(() => {
        document
          .getElementById('active-section')
          ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    },
    [nav]
  );

  const terminal = useTerminalSession({
    onNavigate: handleNavigateFromTerminal,
  });

  const handleBootComplete = useCallback(() => {
    setIsBooting(false);
  }, []);

  const handleReplayBoot = useCallback(() => {
    setIsBooting(true);
  }, []);

  const scrollToTerminal = useCallback(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const renderActiveModule = () => {
    switch (nav.activeModule.id) {
      case 'about':
        return (
          <AboutView
            onBackToTerminal={scrollToTerminal}
            onNavigate={nav.navigateTo}
          />
        );
      case 'cp-stats':
        return <CPDashboard onBackToTerminal={scrollToTerminal} />;
      case 'skills':
        return <SkillUniverseView onBackToTerminal={scrollToTerminal} />;
      case 'github':
        return <GitHubDashboard onBackToTerminal={scrollToTerminal} />;
      case 'achievements':
        return <AchievementsView onBackToTerminal={scrollToTerminal} />;
      case 'contact':
        return <ContactView onBackToTerminal={scrollToTerminal} />;
      default:
        return (
          <ModulePending
            module={nav.activeModule}
            onBackToOverview={() => nav.navigateTo('about')}
            onBackToTerminal={scrollToTerminal}
          />
        );
    }
  };

  return (
    <>
      <MatrixRain active={terminal.matrixEnabled} />

      <AnimatePresence>
        {isBooting && <BootScreen key="boot" onComplete={handleBootComplete} />}
      </AnimatePresence>

      <OSShell
        activeModule={nav.activeModule}
        onSelectModule={nav.navigateTo}
        matrixEnabled={terminal.matrixEnabled}
        onToggleMatrix={terminal.toggleMatrix}
        onReplayBoot={handleReplayBoot}
        terminalSlot={<TerminalWindow session={terminal} />}
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={nav.activeModule.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
          >
            {renderActiveModule()}
          </motion.div>
        </AnimatePresence>
      </OSShell>
    </>
  );
}

export default App;

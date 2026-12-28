import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import { APP_META, MODULE_GROUPS, OS_MODULES } from '../../data/modules.js';
import './Sidebar.css';

function SidebarContent({ activeModuleId, onSelectModule, onClose }) {
  return (
    <div className="sidebar-inner">
      <div className="sidebar-mobile-header">
        <span className="sidebar-mobile-title">{APP_META.name}</span>
        <button
          type="button"
          className="sidebar-close-btn"
          onClick={onClose}
          aria-label="Close navigation menu"
        >
          <X size={18} />
        </button>
      </div>

      <nav className="sidebar-nav" aria-label="VEER.OS modules">
        {MODULE_GROUPS.map((group) => {
          const groupModules = OS_MODULES.filter(
            (mod) => mod.group === group.id && !mod.hidden
          );

          return (
            <div className="sidebar-group" key={group.id}>
              <p className="sidebar-group-label">{group.label}</p>
              <ul className="sidebar-list">
                {groupModules.map((mod) => {
                  const Icon = mod.icon;
                  const isActive = mod.id === activeModuleId;
                  const isPlanned = mod.status === 'planned';

                  return (
                    <li key={mod.id}>
                      <button
                        type="button"
                        className={`sidebar-item ${isActive ? 'is-active' : ''} ${
                          isPlanned ? 'is-planned' : ''
                        }`}
                        aria-current={isActive ? 'page' : undefined}
                        onClick={() => onSelectModule(mod.id)}
                      >
                        {isActive && (
                          <motion.span
                            layoutId="activeNavIndicator"
                            className="sidebar-active-bg"
                            transition={{
                              type: 'spring',
                              stiffness: 420,
                              damping: 34,
                            }}
                            aria-hidden="true"
                          />
                        )}
                        <Icon
                          size={16}
                          className="sidebar-item-icon"
                          aria-hidden="true"
                        />
                        <span className="sidebar-item-label">{mod.label}</span>
                        {isPlanned && (
                          <span className="sidebar-badge">Soon</span>
                        )}
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>
          );
        })}
      </nav>

      <div className="sidebar-footer">
        <p className="sidebar-footer-title">{APP_META.environmentLabel}</p>
        <p className="sidebar-footer-sub">
          Modular shell ready for feature integration.
        </p>
      </div>
    </div>
  );
}

export function Sidebar({
  activeModuleId,
  onSelectModule,
  isOpen,
  onClose,
}) {
  return (
    <>
      <aside className="sidebar-desktop" aria-label="Primary navigation">
        <SidebarContent
          activeModuleId={activeModuleId}
          onSelectModule={onSelectModule}
          onClose={onClose}
        />
      </aside>

      <AnimatePresence>
        {isOpen && (
          <div className="sidebar-mobile-portal">
            <motion.div
              className="sidebar-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={onClose}
              aria-hidden="true"
            />
            <motion.aside
              className="sidebar-drawer"
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
              aria-label="Mobile navigation"
            >
              <SidebarContent
                activeModuleId={activeModuleId}
                onSelectModule={onSelectModule}
                onClose={onClose}
              />
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}

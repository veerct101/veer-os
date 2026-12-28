import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Link2, X } from 'lucide-react';
import { SkillLogo } from './SkillLogo.jsx';

export function SkillInfoPanel({
  skill,
  relatedSkills,
  accentColor,
  onSelectRelated,
  onClose,
}) {
  return (
    <AnimatePresence mode="wait">
      {skill && (
        <motion.aside
          key={skill.id}
          className="skill-info-shell"
          aria-label="Technology details"
          initial={{ opacity: 0, x: 10 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: 8 }}
          transition={{ duration: 0.18, ease: 'easeOut' }}
        >
          <div
            className="glass-panel skill-info-card"
            style={{ '--panel-accent': accentColor }}
          >
            <div className="skill-info-top">
              <div className="skill-info-identity">
                <span className="skill-info-logo">
                  <SkillLogo id={skill.id} size={20} />
                </span>
                <div>
                  <span className="skill-info-category mono">
                    {skill.category}
                  </span>
                  <h3 className="skill-info-name">{skill.name}</h3>
                </div>
              </div>

              <button
                type="button"
                className="skill-info-close"
                onClick={onClose}
                aria-label="Close technology details"
              >
                <X size={16} />
              </button>
            </div>

            <p className="skill-info-desc">{skill.description}</p>

            <div className="skill-relations-block">
              <div className="skill-relations-header">
                <Link2 size={13} aria-hidden="true" />
                <span>Connected ({relatedSkills.length})</span>
              </div>

              {relatedSkills.length > 0 ? (
                <div className="skill-relations-list">
                  {relatedSkills.map(({ skill: rel, relation }) => (
                    <button
                      type="button"
                      key={rel.id}
                      className="skill-relation-chip"
                      onClick={() => onSelectRelated(rel.id)}
                    >
                      <SkillLogo id={rel.id} size={14} />
                      <span className="relation-name">{rel.name}</span>
                      <span className="relation-meta mono">{relation}</span>
                      <ArrowRight
                        size={12}
                        className="relation-arrow"
                        aria-hidden="true"
                      />
                    </button>
                  ))}
                </div>
              ) : (
                <p className="skill-relations-empty">
                  No direct links defined.
                </p>
              )}
            </div>
          </div>
        </motion.aside>
      )}
    </AnimatePresence>
  );
}

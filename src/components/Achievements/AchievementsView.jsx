import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { Award, Code2, Medal, ShieldCheck, Terminal, Trophy } from 'lucide-react';
import { ACHIEVEMENTS_DATA } from '../../data/portfolioData.js';
import './AchievementsView.css';

const CATEGORY_ICONS = {
  'Competitive Programming': Code2,
  Hackathon: Trophy,
  Leadership: ShieldCheck,
};

export function AchievementsView({ onBackToTerminal }) {
  const [selectedCategory, setSelectedCategory] = useState('All');

  const categories = useMemo(() => {
    const unique = Array.from(new Set(ACHIEVEMENTS_DATA.map((a) => a.category)));
    return ['All', ...unique];
  }, []);

  const visibleAchievements = useMemo(() => {
    if (selectedCategory === 'All') return ACHIEVEMENTS_DATA;
    return ACHIEVEMENTS_DATA.filter((a) => a.category === selectedCategory);
  }, [selectedCategory]);

  return (
    <div className="achievements-page">
      <div
        className="achievements-filter-bar"
        role="group"
        aria-label="Filter achievements by category"
      >
        {categories.map((cat) => (
          <button
            key={cat}
            type="button"
            className={`gh-filter-pill ${
              selectedCategory === cat ? 'is-active' : ''
            }`}
            onClick={() => setSelectedCategory(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      <section className="achievements-grid" aria-label="Achievement wall">
        {visibleAchievements.map((item, idx) => {
          const Icon = CATEGORY_ICONS[item.category] ?? Medal;

          return (
            <motion.article
              key={item.id}
              className="glass-panel achievement-card"
              style={{ '--ach-accent': item.accent }}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.28,
                delay: idx * 0.05,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              <div className="achievement-top">
                <span className="achievement-icon" aria-hidden="true">
                  <Icon size={20} />
                </span>
                <span className="achievement-badge mono">{item.badge}</span>
              </div>

              <div className="achievement-highlight mono">{item.highlight}</div>

              <div className="achievement-body">
                <h2 className="achievement-title">{item.title}</h2>
                <p className="achievement-subtitle">{item.subtitle}</p>
                <p className="achievement-desc">{item.description}</p>
              </div>

              <div className="achievement-footer mono">
                <span>{item.category}</span>
              </div>
            </motion.article>
          );
        })}
      </section>
    </div>
  );
}

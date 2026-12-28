import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { APP_META } from '../../data/modules.js';
import './BootScreen.css';

const BOOT_STEPS = [
  'Initializing VEER.OS design tokens...',
  'Mounting navigation registry...',
  'Preparing responsive workspace shell...',
  'Environment ready.',
];

const STEP_INTERVAL_MS = 420;
const COMPLETE_HOLD_MS = 380;

export function BootScreen({ onComplete }) {
  const [stepIndex, setStepIndex] = useState(0);

  useEffect(() => {
    const isLastStep = stepIndex >= BOOT_STEPS.length - 1;
    const delay = isLastStep ? COMPLETE_HOLD_MS : STEP_INTERVAL_MS;

    const timer = window.setTimeout(() => {
      if (isLastStep) {
        onComplete();
      } else {
        setStepIndex((prev) => prev + 1);
      }
    }, delay);

    return () => window.clearTimeout(timer);
  }, [stepIndex, onComplete]);

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (
        event.key === 'Escape' ||
        event.key === 'Enter' ||
        event.key === ' '
      ) {
        event.preventDefault();
        onComplete();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onComplete]);

  const progress = Math.round(((stepIndex + 1) / BOOT_STEPS.length) * 100);

  return (
    <motion.div
      className="boot-screen"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.02 }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      role="dialog"
      aria-modal="true"
      aria-label="VEER.OS boot sequence"
    >
      <div className="boot-panel glass-panel">
        <div className="boot-emblem" aria-hidden="true">
          <svg viewBox="0 0 64 64" fill="none">
            <rect
              x="4"
              y="4"
              width="56"
              height="56"
              rx="12"
              stroke="url(#bootGrad)"
              strokeWidth="2"
            />
            <path
              d="M19 22L30 32L19 42"
              stroke="#f5b942"
              strokeWidth="3.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <line
              x1="34"
              y1="42"
              x2="46"
              y2="42"
              stroke="#38bdf8"
              strokeWidth="3.5"
              strokeLinecap="round"
            />
            <defs>
              <linearGradient
                id="bootGrad"
                x1="4"
                y1="4"
                x2="60"
                y2="60"
                gradientUnits="userSpaceOnUse"
              >
                <stop stopColor="#f5b942" />
                <stop offset="0.6" stopColor="#38bdf8" />
                <stop offset="1" stopColor="#818cf8" />
              </linearGradient>
            </defs>
          </svg>
        </div>

        <div className="boot-heading-group">
          <h1 className="boot-brand">
            VEER<span className="accent-green">.OS</span>
          </h1>
          <p className="boot-subtitle">{APP_META.environmentLabel}</p>
        </div>

        <div className="boot-progress-wrap" aria-hidden="true">
          <div className="boot-progress-track">
            <motion.div
              className="boot-progress-fill"
              initial={{ width: '0%' }}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.3, ease: 'easeOut' }}
            />
          </div>
          <span className="boot-progress-value">{progress}%</span>
        </div>

        <p className="boot-status-line" aria-live="polite">
          <span className="boot-caret" aria-hidden="true">
            &gt;
          </span>{' '}
          {BOOT_STEPS[stepIndex]}
        </p>

        <button type="button" className="boot-skip-btn" onClick={onComplete}>
          Skip boot sequence
        </button>
      </div>
    </motion.div>
  );
}

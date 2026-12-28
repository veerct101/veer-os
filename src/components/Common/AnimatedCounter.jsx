import { useEffect, useState } from 'react';
import { animate } from 'framer-motion';
import { formatNumber } from '../../utils/formatters.js';

/**
 * Smoothly animates numeric values when available.
 * Renders `fallback` (default "—") if value is null or undefined.
 */
export function AnimatedCounter({ value, fallback = '—', duration = 0.75 }) {
  const isNumeric = typeof value === 'number' && !Number.isNaN(value);
  const [displayValue, setDisplayValue] = useState(isNumeric ? 0 : null);

  useEffect(() => {
    if (!isNumeric) {
      setDisplayValue(null);
      return undefined;
    }

    const controls = animate(0, value, {
      duration,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (latest) => setDisplayValue(Math.round(latest)),
    });

    return () => controls.stop();
  }, [isNumeric, value, duration]);

  if (!isNumeric || displayValue === null) {
    return <span>{fallback}</span>;
  }

  return <span>{formatNumber(displayValue)}</span>;
}

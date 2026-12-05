import { motion } from 'framer-motion';
import { pct } from '../utils/score.js';

export default function ProgressBar({ value, max, label }) {
  const p = pct(value, max);
  return (
    <div className="progress" role="progressbar" aria-valuenow={value} aria-valuemin={0} aria-valuemax={max} aria-label={label}>
      <motion.div
        className={`progress-fill ${p >= 100 ? 'is-done' : ''}`}
        initial={{ scaleX: 0 }}
        animate={{ scaleX: p / 100 }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
      />
    </div>
  );
}

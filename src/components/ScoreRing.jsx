import { motion } from 'framer-motion';

export default function ScoreRing({ score, size = 96 }) {
  const r = 42, c = 2 * Math.PI * r;
  const tone = score >= 70 ? 'var(--ok)' : score >= 40 ? 'var(--warn)' : 'var(--brand)';
  return (
    <div className="score-ring" style={{ width: size, height: size }} role="img" aria-label={`Demand score ${score} of 100`}>
      <svg viewBox="0 0 100 100" aria-hidden>
        <circle cx="50" cy="50" r={r} className="ring-track" />
        <motion.circle
          cx="50" cy="50" r={r} stroke={tone} className="ring-fill"
          strokeDasharray={c}
          initial={{ strokeDashoffset: c }}
          whileInView={{ strokeDashoffset: c * (1 - score / 100) }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: 'easeOut' }}
        />
      </svg>
      <span><strong>{score}</strong><small>/100</small></span>
    </div>
  );
}

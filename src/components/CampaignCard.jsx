import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { BadgeCheck, Clock } from 'lucide-react';
import SmartImg from './SmartImg.jsx';
import Avatar from './Avatar.jsx';
import ProgressBar from './ProgressBar.jsx';
import { demandScore, taka, pct } from '../utils/score.js';

export default function CampaignCard({ c, index = 0 }) {
  const score = demandScore(c);
  return (
    <motion.article
      className="card campaign-card"
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.35, delay: (index % 3) * 0.06 }}
    >
      <Link to={`/campaign/${c.id}`} className="card-link" aria-label={`${c.name}, ${pct(c.deposits, c.goal)}% funded`}>
        <SmartImg src={c.image} alt={c.name} category={c.category} />
        <span className="chip chip-float">{c.category}</span>
        <span className={`score-pill ${score >= 70 ? 'good' : ''}`}>Score {score}</span>
        <div className="card-body">
          <h3>{c.name}</h3>
          <p className="bn" lang="bn">{c.bn}</p>
          <div className="founder-row">
            <Avatar src={c.founder.avatar} name={c.founder.name} />
            <span>{c.founder.name}</span>
            {c.founder.verified && <BadgeCheck size={16} className="verified" aria-label="Verified founder" />}
          </div>
          <ProgressBar value={c.deposits} max={c.goal} label={`${c.name} pre-orders`} />
          <div className="card-meta">
            <span><strong>{c.deposits}</strong> / {c.goal} pre-orders</span>
            <span><Clock size={14} aria-hidden /> {c.daysLeft}d left</span>
          </div>
          <p className="price">{taka(c.price)} <small>/ {c.unit}</small></p>
        </div>
      </Link>
    </motion.article>
  );
}

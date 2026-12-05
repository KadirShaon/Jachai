import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Package, Wallet, Clock, TrendingUp, Lightbulb, Factory, Store, Landmark, Check } from 'lucide-react';
import ScoreRing from '../components/ScoreRing.jsx';
import ProgressBar from '../components/ProgressBar.jsx';
import { CAMPAIGNS, FOUNDER } from '../utils/data.js';
import { demandScore, weightedIntent, taka, WEIGHTS } from '../utils/score.js';

const OFFER_ICONS = { factory: Factory, retail: Store, loan: Landmark };

export default function Dashboard() {
  const c = CAMPAIGNS.find((x) => x.id === FOUNDER.campaignId);
  const [accepted, setAccepted] = useState([]);
  const total = weightedIntent(c);

  const tiles = [
    { icon: Package, label: 'Pre-orders', value: `${c.deposits} / ${c.goal}` },
    { icon: Wallet, label: 'Deposits held', value: taka(c.deposits * 100) },
    { icon: TrendingUp, label: 'Pre-order value', value: taka(c.deposits * c.price) },
    { icon: Clock, label: 'Days left', value: c.daysLeft },
  ];

  return (
    <div className="container page">
      <header className="page-head row">
        <div>
          <p className="eyebrow">Founder dashboard · {FOUNDER.plan}</p>
          <h1>Hi {FOUNDER.name.split(' ')[0]}, your chips are close.</h1>
        </div>
        <Link to={`/campaign/${c.id}`} className="btn btn-ghost">View public page</Link>
      </header>

      <div className="tiles">
        {tiles.map(({ icon: Icon, label, value }, i) => (
          <motion.div key={label} className="card tile" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}>
            <Icon size={20} aria-hidden />
            <span>{label}</span>
            <strong>{value}</strong>
          </motion.div>
        ))}
      </div>

      <div className="dash-grid">
        <section className="card">
          <h2>Demand score</h2>
          <div className="score-box big">
            <ScoreRing score={demandScore(c)} size={140} />
            <div>
              <p><strong>Strong demand.</strong> {c.goal - c.deposits} more pre-orders to unlock Launch Track.</p>
              <ProgressBar value={c.deposits} max={c.goal} label="Goal progress" />
            </div>
          </div>
          <h3 className="sub">Where the score comes from</h3>
          <ul className="bars">
            {Object.entries(WEIGHTS).map(([k, w]) => {
              const share = Math.round((c[k] * w * 100) / total);
              return (
                <li key={k}>
                  <span className="bar-label">{k} <small>×{w}</small></span>
                  <span className="bar"><motion.span initial={{ width: 0 }} animate={{ width: `${share}%` }} transition={{ duration: 0.8 }} /></span>
                  <span className="bar-val">{share}%</span>
                </li>
              );
            })}
          </ul>
        </section>

        <section className="card">
          <h2><Lightbulb size={20} aria-hidden /> AI insights</h2>
          <ul className="insights">{FOUNDER.insights.map((t) => <li key={t}>{t}</li>)}</ul>
        </section>
      </div>

      <section className="section-sm">
        <h2>Launch Track offers</h2>
        <p className="muted">Partners respond when your campaign proves demand. Jachai takes 3% revenue or 2–5% equity only if you accept.</p>
        <div className="grid-3">
          {FOUNDER.offers.map((o) => {
            const Icon = OFFER_ICONS[o.id];
            const on = accepted.includes(o.id);
            return (
              <article key={o.id} className={`card offer ${on ? 'is-accepted' : ''}`}>
                <Icon size={28} aria-hidden />
                <h3>{o.title}</h3>
                <p className="muted small">{o.partner}</p>
                <p>{o.detail}</p>
                <button className={`btn ${on ? 'btn-ghost' : 'btn-primary'} btn-block`} aria-pressed={on} onClick={() => setAccepted(on ? accepted.filter((x) => x !== o.id) : [...accepted, o.id])}>
                  {on ? <><Check size={18} aria-hidden /> Accepted</> : 'Accept'}
                </button>
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
}

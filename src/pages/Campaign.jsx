import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import { ArrowLeft, BadgeCheck, ThumbsUp, ThumbsDown, Share2, Clock, MapPin } from 'lucide-react';
import SmartImg from '../components/SmartImg.jsx';
import Avatar from '../components/Avatar.jsx';
import ProgressBar from '../components/ProgressBar.jsx';
import ScoreRing from '../components/ScoreRing.jsx';
import DepositModal from '../components/DepositModal.jsx';
import { CAMPAIGNS, COMMENTS } from '../utils/data.js';
import { demandScore, taka, WEIGHTS } from '../utils/score.js';

const TAG_CLASS = { 'Buy intent': 'ok', Question: 'info', 'Price concern': 'warn', 'Bot filtered': 'muted' };

export default function Campaign() {
  const { id } = useParams();
  const base = CAMPAIGNS.find((c) => c.id === id);
  const [c, setC] = useState(base);
  const [vote, setVote] = useState(null);
  const [modal, setModal] = useState(false);
  const [copied, setCopied] = useState(false);

  if (!c) return <div className="container empty"><h1>Campaign not found</h1><Link to="/explore" className="btn btn-ghost">Back to explore</Link></div>;

  const castVote = (v) => setVote(vote === v ? null : v);
  const share = async () => {
    await navigator.clipboard?.writeText(window.location.href).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };
  const live = { ...c, votes: c.votes + (vote === 'up' ? 1 : 0) };
  const score = demandScore(live);

  return (
    <div className="container page">
      <Link to="/explore" className="back"><ArrowLeft size={18} aria-hidden /> All campaigns</Link>
      <div className="detail-grid">
        <div>
          <SmartImg src={c.image.replace('w=800', 'w=1200')} alt={c.name} ratio="16 / 11" className="detail-img" category={c.category} />
          <section className="detail-section">
            <h2>About this product</h2>
            <p>{c.pitch}</p>
            <div className="founder-card">
              <Avatar src={c.founder.avatar} name={c.founder.name} size={52} />
              <div>
                <strong>{c.founder.name} {c.founder.verified && <BadgeCheck size={16} className="verified" aria-label="Verified founder" />}</strong>
                <span><MapPin size={14} aria-hidden /> {c.founder.city}</span>
              </div>
            </div>
          </section>
          <section className="detail-section">
            <h2>What buyers are saying</h2>
            <p className="muted small">Tagged by Jachai’s Bangla/Banglish AI · {c.comments} comments</p>
            <ul className="comments">
              {COMMENTS.map((m) => (
                <li key={m.who} className={m.tag === 'Bot filtered' ? 'is-filtered' : ''}>
                  <div><strong>{m.who}</strong><span className={`tag ${TAG_CLASS[m.tag]}`}>{m.tag}</span></div>
                  <p>{m.text}</p>
                </li>
              ))}
            </ul>
          </section>
        </div>

        <aside className="card buy-box">
          <span className="chip">{c.category}</span>
          <h1>{c.name}</h1>
          <p className="bn" lang="bn">{c.bn}</p>
          <p className="price lg">{taka(c.price)} <small>/ {c.unit}</small></p>
          <ProgressBar value={c.deposits} max={c.goal} label="Pre-orders" />
          <div className="card-meta">
            <span><strong>{c.deposits}</strong> of {c.goal} pre-orders</span>
            <span><Clock size={14} aria-hidden /> {c.daysLeft} days left</span>
          </div>
          <button className="btn btn-primary btn-block btn-lg" onClick={() => setModal(true)}>Pre-order · ৳100 deposit</button>
          <div className="vote-row">
            <button className={`btn btn-ghost ${vote === 'up' ? 'is-on' : ''}`} aria-pressed={vote === 'up'} onClick={() => castVote('up')}><ThumbsUp size={18} aria-hidden /> Would buy</button>
            <button className={`btn btn-ghost ${vote === 'down' ? 'is-on' : ''}`} aria-pressed={vote === 'down'} onClick={() => castVote('down')}><ThumbsDown size={18} aria-hidden /> Not for me</button>
            <button className="icon-btn" onClick={share} aria-label="Copy share link"><Share2 size={18} /></button>
          </div>
          <p className="sr-live" aria-live="polite">{copied ? 'Link copied' : ''}</p>

          <div className="score-box">
            <ScoreRing score={score} />
            <div>
              <strong>Demand score</strong>
              <p className="muted small">Same public rules for every product.</p>
            </div>
          </div>
          <table className="intent-table">
            <caption className="sr-only">Intent signals</caption>
            <tbody>
              {Object.entries(WEIGHTS).map(([k, w]) => (
                <tr key={k}><th scope="row">{k}</th><td>{live[k].toLocaleString('en-IN')}</td><td className="muted">×{w}</td></tr>
              ))}
            </tbody>
          </table>
        </aside>
      </div>

      <AnimatePresence>
        {modal && <DepositModal campaign={c} onClose={() => setModal(false)} onConfirm={() => setC({ ...c, deposits: c.deposits + 1 })} />}
      </AnimatePresence>
    </div>
  );
}

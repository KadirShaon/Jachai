import { useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import CampaignCard from '../components/CampaignCard.jsx';
import { CAMPAIGNS, CATEGORIES } from '../utils/data.js';
import { demandScore } from '../utils/score.js';

const SORTS = {
  score: (a, b) => demandScore(b) - demandScore(a),
  ending: (a, b) => a.daysLeft - b.daysLeft,
  newest: (a, b) => b.daysLeft - a.daysLeft,
};

export default function Explore() {
  const [cat, setCat] = useState('All');
  const [q, setQ] = useState('');
  const [sort, setSort] = useState('score');

  const list = useMemo(() => {
    const term = q.toLowerCase();
    return CAMPAIGNS
      .filter((c) => (cat === 'All' || c.category === cat) && (c.name + c.bn).toLowerCase().includes(term))
      .sort(SORTS[sort]);
  }, [cat, q, sort]);

  return (
    <div className="container page">
      <header className="page-head">
        <p className="eyebrow">Explore</p>
        <h1>Back an idea for ৳100.</h1>
        <p className="muted">Refunded automatically if the goal isn’t reached.</p>
      </header>

      <div className="toolbar">
        <label className="search">
          <Search size={18} aria-hidden />
          <span className="sr-only">Search campaigns</span>
          <input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search chips, achar, tote…" />
        </label>
        <label className="select">
          <span className="sr-only">Sort by</span>
          <select value={sort} onChange={(e) => setSort(e.target.value)}>
            <option value="score">Highest score</option>
            <option value="ending">Ending soon</option>
            <option value="newest">Newest</option>
          </select>
        </label>
      </div>

      <div className="chips" role="tablist" aria-label="Categories">
        {CATEGORIES.map((c) => (
          <button key={c} role="tab" aria-selected={cat === c} className={`chip ${cat === c ? 'is-active' : ''}`} onClick={() => setCat(c)}>{c}</button>
        ))}
      </div>

      {list.length ? (
        <div className="grid-3">{list.map((c, i) => <CampaignCard key={c.id} c={c} index={i} />)}</div>
      ) : (
        <div className="empty"><p>No campaigns match “{q}”.</p><button className="btn btn-ghost" onClick={() => { setQ(''); setCat('All'); }}>Clear filters</button></div>
      )}
    </div>
  );
}

import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Upload, Vote, Wallet, Rocket, ArrowRight, Brain, ShieldAlert, Heart } from 'lucide-react';
import CampaignCard from '../components/CampaignCard.jsx';
import SmartImg from '../components/SmartImg.jsx';
import { useCountUp } from '../hooks/useCountUp.js';
import { CAMPAIGNS, STATS } from '../utils/data.js';

const STEPS = [
  { icon: Upload, title: 'Upload', text: 'Add a mockup, price and goal — like 500 pre-orders in 30 days.' },
  { icon: Vote, title: 'Validate', text: 'We post it on Jachai’s Facebook and Instagram pages. People vote and review.' },
  { icon: Wallet, title: 'Pre-order', text: '৳100 deposit, refunded if the goal is missed. Founders are paid after delivery.' },
  { icon: Rocket, title: 'Launch Track', text: 'Winners get factory, retail and loan access from partners.' },
];

const fade = { initial: { opacity: 0, y: 20 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true }, transition: { duration: 0.45 } };

function Stat({ s }) {
  const [ref, val] = useCountUp(s.value);
  const shown = s.decimals ? val.toFixed(s.decimals) : Math.round(val).toLocaleString('en-IN');
  return (
    <div className="stat" ref={ref}>
      <strong>{shown}{s.suffix}</strong>
      <span>{s.label}</span>
    </div>
  );
}

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="container hero-grid">
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
            <p className="eyebrow">Startup validation for Bangladesh</p>
            <h1>Know if Bangladesh will buy, <em>before</em> you spend lakhs.</h1>
            <p className="lead">Post your product idea. Real buyers vote, comment and put down a ৳100 refundable deposit. Our Bangla AI tells you if it’s real demand.</p>
            <div className="hero-cta">
              <Link to="/launch" className="btn btn-primary btn-lg">Test my product <ArrowRight size={18} aria-hidden /></Link>
              <Link to="/explore" className="btn btn-ghost btn-lg">Browse campaigns</Link>
            </div>
          </motion.div>
          <motion.div className="hero-visual" initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.6, delay: 0.1 }}>
            <SmartImg src={CAMPAIGNS[0].image} alt="Chili chips campaign" ratio="4 / 5" category="Snacks" />
            <motion.div className="float-card fc-1" animate={{ y: [0, -8, 0] }} transition={{ duration: 4, repeat: Infinity }}>
              <small>Pre-orders</small><strong>412</strong><small>of 500 goal</small>
            </motion.div>
            <motion.div className="float-card fc-2" animate={{ y: [0, 8, 0] }} transition={{ duration: 5, repeat: Infinity }}>
              <small>Demand score</small><strong className="ok">81</strong>
            </motion.div>
          </motion.div>
        </div>
      </section>

      <section className="stats-band">
        <div className="container stats">{STATS.map((s) => <Stat key={s.label} s={s} />)}</div>
      </section>

      <section className="section">
        <div className="container">
          <motion.div {...fade} className="section-head">
            <p className="eyebrow">How it works</p>
            <h2>Test with real buyers before you build.</h2>
          </motion.div>
          <ol className="steps">
            {STEPS.map(({ icon: Icon, title, text }, i) => (
              <motion.li key={title} className="step" {...fade} transition={{ duration: 0.4, delay: i * 0.08 }}>
                <span className="step-num">0{i + 1}</span>
                <Icon size={28} aria-hidden />
                <h3>{title}</h3>
                <p>{text}</p>
              </motion.li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section ai-band">
        <div className="container ai-grid">
          <motion.div {...fade}>
            <p className="eyebrow light">Why AI, not a form</p>
            <h2>Likes aren’t demand.</h2>
            <p>Our fine-tuned Bangla/Banglish model reads 500+ comments per campaign and weighs real buying intent.</p>
          </motion.div>
          <ul className="ai-points">
            <li><Heart aria-hidden /> <div><strong>Weighted intent</strong><span>like ×1 · comment ×3 · vote ×5 · ৳100 deposit ×20</span></div></li>
            <li><Brain aria-hidden /> <div><strong>Reads Banglish</strong><span>“5 pack pre-order dilam” counts as buy intent</span></div></li>
            <li><ShieldAlert aria-hidden /> <div><strong>Stops scams</strong><span>Copied photos, fake-vote rings and bots are filtered</span></div></li>
          </ul>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head row">
            <div><p className="eyebrow">Live now</p><h2>Trending campaigns</h2></div>
            <Link to="/explore" className="link-arrow">See all <ArrowRight size={16} aria-hidden /></Link>
          </div>
          <div className="grid-3">{CAMPAIGNS.slice(0, 3).map((c, i) => <CampaignCard key={c.id} c={c} index={i} />)}</div>
        </div>
      </section>

      <section className="section">
        <motion.div {...fade} className="container cta-block">
          <h2>Your next idea deserves proof, not guesses.</h2>
          <p>Pro is free for pilot founders from university clubs and seller groups.</p>
          <Link to="/launch" className="btn btn-light btn-lg">Start a campaign</Link>
        </motion.div>
      </section>
    </>
  );
}

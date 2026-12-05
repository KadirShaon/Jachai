import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ImagePlus, Facebook, Instagram, MessageCircle, Linkedin, CheckCircle2, ArrowLeft, ArrowRight, Sparkles } from 'lucide-react';
import { CATEGORIES } from '../utils/data.js';
import { taka } from '../utils/score.js';

const STEP_NAMES = ['Product', 'Channels', 'Review'];
const CHANNELS = [
  { id: 'facebook', label: 'Facebook', icon: Facebook, note: 'Jachai’s category page' },
  { id: 'instagram', label: 'Instagram', icon: Instagram, note: 'Jachai’s category page' },
  { id: 'whatsapp', label: 'WhatsApp', icon: MessageCircle, note: 'Share link to your buyers' },
  { id: 'linkedin', label: 'LinkedIn', icon: Linkedin, note: 'Share link for B2B' },
];

function validate(f) {
  const e = {};
  if (!f.name.trim()) e.name = 'Give your product a name';
  if (!(Number(f.price) > 0)) e.price = 'Enter a price above ৳0';
  if (!(Number(f.goal) >= 10)) e.goal = 'Goal must be at least 10 pre-orders';
  if (!f.image) e.image = 'Add a mockup or photo';
  return e;
}

export default function Launch() {
  const [step, setStep] = useState(0);
  const [done, setDone] = useState(false);
  const [errors, setErrors] = useState({});
  const [f, setF] = useState({ name: '', price: '', goal: '500', days: '30', category: 'Snacks', pitch: '', image: '', channels: ['facebook', 'instagram'] });
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });

  const next = () => {
    if (step === 0) {
      const e = validate(f);
      setErrors(e);
      if (Object.keys(e).length) return document.getElementById(Object.keys(e)[0])?.focus();
    }
    step < 2 ? setStep(step + 1) : setDone(true);
  };
  const toggle = (id) => setF({ ...f, channels: f.channels.includes(id) ? f.channels.filter((c) => c !== id) : [...f.channels, id] });
  const onFile = (e) => {
    const file = e.target.files?.[0];
    if (file) setF({ ...f, image: URL.createObjectURL(file) });
  };
  const aiPitch = () => setF({ ...f, pitch: `${f.name || 'আমাদের নতুন পণ্য'} — দেশি উপাদানে তৈরি, সাশ্রয়ী দামে। এখনই ৳১০০ দিয়ে প্রি-অর্ডার করুন, লক্ষ্য পূরণ না হলে টাকা ফেরত!` });

  if (done) return (
    <div className="container page narrow center">
      <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="card success">
        <CheckCircle2 size={64} className="ok" aria-hidden />
        <h1>Campaign submitted</h1>
        <p>We’ll check your product within 24 hours, then post “{f.name}” on {f.channels.length} channel{f.channels.length > 1 ? 's' : ''}.</p>
        <Link to="/dashboard" className="btn btn-primary">Go to dashboard</Link>
      </motion.div>
    </div>
  );

  return (
    <div className="container page narrow">
      <header className="page-head">
        <p className="eyebrow">New campaign</p>
        <h1>Test a product</h1>
      </header>

      <ol className="stepper" aria-label="Progress">
        {STEP_NAMES.map((s, i) => (
          <li key={s} className={i === step ? 'is-current' : i < step ? 'is-done' : ''} aria-current={i === step ? 'step' : undefined}>
            <span>{i + 1}</span>{s}
          </li>
        ))}
      </ol>

      <div className="card form-card">
        <AnimatePresence mode="wait">
          <motion.div key={step} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} transition={{ duration: 0.2 }}>
            {step === 0 && (
              <div className="form-grid">
                <div className="field full">
                  <label htmlFor="image">Mockup or photo</label>
                  <label className={`dropzone ${errors.image ? 'has-error' : ''}`} htmlFor="image">
                    {f.image ? <img src={f.image} alt="Product preview" /> : <><ImagePlus size={32} aria-hidden /><span>Tap to upload (JPG/PNG)</span></>}
                  </label>
                  <input id="image" type="file" accept="image/*" onChange={onFile} className="sr-only" />
                  {errors.image && <p className="field-error" role="alert">{errors.image}</p>}
                </div>
                <div className="field full">
                  <label htmlFor="name">Product name</label>
                  <input id="name" value={f.name} onChange={set('name')} placeholder="e.g. Jhal Chili Chips" aria-invalid={!!errors.name} />
                  {errors.name && <p className="field-error" role="alert">{errors.name}</p>}
                </div>
                <div className="field">
                  <label htmlFor="price">Price (৳)</label>
                  <input id="price" type="number" min="1" inputMode="numeric" value={f.price} onChange={set('price')} placeholder="40" aria-invalid={!!errors.price} />
                  {errors.price && <p className="field-error" role="alert">{errors.price}</p>}
                </div>
                <div className="field">
                  <label htmlFor="category">Category</label>
                  <select id="category" value={f.category} onChange={set('category')}>
                    {CATEGORIES.slice(1).map((c) => <option key={c}>{c}</option>)}
                  </select>
                </div>
                <div className="field">
                  <label htmlFor="goal">Pre-order goal</label>
                  <input id="goal" type="number" min="10" inputMode="numeric" value={f.goal} onChange={set('goal')} aria-invalid={!!errors.goal} />
                  {errors.goal && <p className="field-error" role="alert">{errors.goal}</p>}
                </div>
                <div className="field">
                  <label htmlFor="days">Campaign length</label>
                  <select id="days" value={f.days} onChange={set('days')}>
                    {['14', '30', '45'].map((d) => <option key={d} value={d}>{d} days</option>)}
                  </select>
                </div>
                <div className="field full">
                  <div className="label-row">
                    <label htmlFor="pitch">Short pitch</label>
                    <button type="button" className="btn btn-text" onClick={aiPitch}><Sparkles size={16} aria-hidden /> Write in Bangla with AI</button>
                  </div>
                  <textarea id="pitch" rows="3" value={f.pitch} onChange={set('pitch')} placeholder="What is it and who is it for?" />
                </div>
              </div>
            )}

            {step === 1 && (
              <fieldset className="channel-list">
                <legend>Where should we post?</legend>
                {CHANNELS.map(({ id, label, icon: Icon, note }) => (
                  <label key={id} className={`channel ${f.channels.includes(id) ? 'is-on' : ''}`}>
                    <input type="checkbox" checked={f.channels.includes(id)} onChange={() => toggle(id)} />
                    <Icon size={22} aria-hidden />
                    <span><strong>{label}</strong><small>{note}</small></span>
                  </label>
                ))}
              </fieldset>
            )}

            {step === 2 && (
              <div className="review">
                {f.image && <img src={f.image} alt="" />}
                <dl>
                  <dt>Product</dt><dd>{f.name}</dd>
                  <dt>Price</dt><dd>{taka(Number(f.price))}</dd>
                  <dt>Goal</dt><dd>{f.goal} pre-orders in {f.days} days</dd>
                  <dt>Category</dt><dd>{f.category}</dd>
                  <dt>Channels</dt><dd>{f.channels.join(', ') || 'Share link only'}</dd>
                </dl>
                <p className="muted small">Buyers pay a ৳100 deposit held by the gateway. You’re paid only after delivery, minus a 5% pre-order fee.</p>
              </div>
            )}
          </motion.div>
        </AnimatePresence>

        <div className="form-actions">
          {step > 0 && <button className="btn btn-ghost" onClick={() => setStep(step - 1)}><ArrowLeft size={18} aria-hidden /> Back</button>}
          <button className="btn btn-primary" onClick={next}>{step === 2 ? 'Publish campaign' : 'Continue'} {step < 2 && <ArrowRight size={18} aria-hidden />}</button>
        </div>
      </div>
    </div>
  );
}

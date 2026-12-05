import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { X, ShieldCheck, CheckCircle2 } from 'lucide-react';

const METHODS = ['bKash', 'Nagad', 'Card'];

export default function DepositModal({ campaign, onClose, onConfirm }) {
  const [method, setMethod] = useState('bKash');
  const [phone, setPhone] = useState('');
  const [error, setError] = useState('');
  const [done, setDone] = useState(false);
  const firstRef = useRef(null);

  useEffect(() => {
    firstRef.current?.focus();
    const onKey = (e) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  const submit = (e) => {
    e.preventDefault();
    // Bangladeshi mobile: 01 + operator digit 3–9 + 8 digits
    if (method !== 'Card' && !/^01[3-9]\d{8}$/.test(phone)) return setError('Enter an 11-digit number like 017XXXXXXXX');
    setError('');
    setDone(true);
    onConfirm();
  };

  return (
    <motion.div className="modal-backdrop" onClick={onClose} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
      <motion.div
        className="modal" role="dialog" aria-modal="true" aria-labelledby="dep-title"
        onClick={(e) => e.stopPropagation()}
        initial={{ y: 40, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 20, opacity: 0 }}
        transition={{ type: 'spring', stiffness: 380, damping: 32 }}
      >
        <button className="icon-btn modal-close" onClick={onClose} aria-label="Close" ref={firstRef}><X size={20} /></button>
        {done ? (
          <div className="modal-done">
            <CheckCircle2 size={56} className="ok" aria-hidden />
            <h2 id="dep-title">Pre-order placed!</h2>
            <p>Your ৳100 is held by the payment gateway. If {campaign.name} misses its goal, you get it back automatically.</p>
            <button className="btn btn-primary" onClick={onClose}>Done</button>
          </div>
        ) : (
          <form onSubmit={submit} noValidate>
            <h2 id="dep-title">Pre-order {campaign.name}</h2>
            <p className="muted">Pay a ৳100 refundable deposit. The rest is paid on delivery.</p>
            <fieldset className="seg">
              <legend>Pay with</legend>
              {METHODS.map((m) => (
                <label key={m} className={method === m ? 'is-active' : ''}>
                  <input type="radio" name="method" value={m} checked={method === m} onChange={() => setMethod(m)} />
                  {m}
                </label>
              ))}
            </fieldset>
            {method !== 'Card' && (
              <div className="field">
                <label htmlFor="phone">{method} number</label>
                <input id="phone" inputMode="numeric" autoComplete="tel" value={phone} onChange={(e) => setPhone(e.target.value.trim())} placeholder="017XXXXXXXX" aria-invalid={!!error} aria-describedby="phone-err" />
                {error && <p className="field-error" id="phone-err" role="alert">{error}</p>}
              </div>
            )}
            <p className="trust"><ShieldCheck size={18} aria-hidden /> Held by SSLCommerz, never by Jachai. Founder is paid only after delivery.</p>
            <button className="btn btn-primary btn-block" type="submit">Pay ৳100 deposit</button>
          </form>
        )}
      </motion.div>
    </motion.div>
  );
}

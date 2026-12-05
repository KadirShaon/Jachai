import { useState } from 'react';
import { Cookie, Sparkles, ShoppingBag, House, Zap, Package } from 'lucide-react';

const ICONS = { Snacks: Cookie, Beauty: Sparkles, Fashion: ShoppingBag, Home: House, Tech: Zap };
const TONES = { Snacks: ['#e8743b', '#c2441f'], Beauty: ['#d98aa0', '#9c3d5c'], Fashion: ['#3f7d6e', '#1d4a40'], Home: ['#b98252', '#7a4a24'], Tech: ['#e0b23a', '#8a6410'] };

// Lazy stock photo with fixed aspect ratio. If it can't load (offline, or a host that blocks remote images),
// shows drawn category art instead of a broken image.
export default function SmartImg({ src, alt, ratio = '4 / 3', className = '', category }) {
  const [failed, setFailed] = useState(false);
  const Icon = ICONS[category] || Package;
  const [a, b] = TONES[category] || ['#c2441f', '#141414'];
  return (
    <div className={`img-wrap ${className}`} style={{ aspectRatio: ratio }}>
      {failed ? (
        <div className="img-art" role="img" aria-label={alt} style={{ background: `radial-gradient(circle at 30% 25%, ${a}, ${b})` }}>
          <span className="img-art-disc"><Icon size={56} strokeWidth={1.6} aria-hidden /></span>
          <span className="img-art-name">{alt}</span>
        </div>
      ) : (
        <img src={src} alt={alt} loading="lazy" onError={() => setFailed(true)} />
      )}
    </div>
  );
}

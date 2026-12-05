import { useState } from 'react';

// Founder photo; falls back to initials if the image can't load.
export default function Avatar({ src, name, size = 26 }) {
  const [failed, setFailed] = useState(false);
  const initials = name.split(' ').map((w) => w[0]).join('').slice(0, 2);
  return failed ? (
    <span className="avatar avatar-initials" style={{ width: size, height: size, fontSize: size * 0.4 }} aria-hidden>{initials}</span>
  ) : (
    <img className="avatar" src={src} alt="" loading="lazy" width={size} height={size} onError={() => setFailed(true)} />
  );
}

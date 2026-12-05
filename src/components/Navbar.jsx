import { useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { Menu, X, Plus } from 'lucide-react';

const LINKS = [
  { to: '/explore', label: 'Explore' },
  { to: '/dashboard', label: 'Dashboard' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  return (
    <header className="nav">
      <div className="container nav-inner">
        <Link to="/" className="logo" onClick={() => setOpen(false)}>
          Jachai<span>.</span> <small lang="bn">যাচাই</small>
        </Link>
        <nav className={`nav-links ${open ? 'is-open' : ''}`} aria-label="Main">
          {LINKS.map((l) => (
            <NavLink key={l.to} to={l.to} onClick={() => setOpen(false)}>{l.label}</NavLink>
          ))}
          <Link to="/launch" className="btn btn-primary btn-sm" onClick={() => setOpen(false)}>
            <Plus size={16} aria-hidden /> Test a product
          </Link>
        </nav>
        <button className="icon-btn nav-toggle" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} onClick={() => setOpen(!open)}>
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>
    </header>
  );
}

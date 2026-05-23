'use client';
import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

const links = [
  { label: 'Keyboards', href: '#products' },
  { label: 'Switches', href: '#switches' },
  { label: 'Features', href: '#features' },
  { label: 'Reviews', href: '#reviews' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 30);
    window.addEventListener('scroll', fn);
    return () => window.removeEventListener('scroll', fn);
  }, []);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
      style={scrolled ? { background: 'rgba(14,12,9,0.92)', backdropFilter: 'blur(16px)', borderBottom: '1px solid var(--border)' } : {}}>
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <a href="#" className="text-base font-bold tracking-[0.2em] uppercase" style={{ color: 'var(--fg)' }}>
          PIX<span style={{ color: 'var(--amber)' }}>CORE</span>
        </a>
        <nav className="hidden md:flex items-center gap-8">
          {links.map(l => (
            <a key={l.href} href={l.href} className="text-sm tracking-wide transition-colors"
              style={{ color: 'var(--fg-muted)' }}
              onMouseEnter={e => (e.currentTarget.style.color = 'var(--fg)')}
              onMouseLeave={e => (e.currentTarget.style.color = 'var(--fg-muted)')}>
              {l.label}
            </a>
          ))}
          <a href="#products" className="text-sm px-5 py-2.5 rounded-full font-semibold transition-all amber-glow"
            style={{ background: 'var(--amber)', color: '#000' }}>
            Shop Now
          </a>
        </nav>
        <button className="md:hidden p-2" onClick={() => setOpen(!open)} style={{ color: 'var(--fg)' }}>
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>
      {open && (
        <div className="md:hidden px-6 py-6 flex flex-col gap-5"
          style={{ background: 'var(--bg-soft)', borderTop: '1px solid var(--border)' }}>
          {links.map(l => (
            <a key={l.href} href={l.href} className="text-base" style={{ color: 'var(--fg-muted)' }}
              onClick={() => setOpen(false)}>{l.label}</a>
          ))}
          <a href="#products" className="text-sm px-5 py-3 rounded-full text-center font-semibold"
            style={{ background: 'var(--amber)', color: '#000' }} onClick={() => setOpen(false)}>
            Shop Now
          </a>
        </div>
      )}
    </header>
  );
}

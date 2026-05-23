export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="px-6 py-10" style={{ background: '#080600', borderTop: '1px solid var(--border)' }}>
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        <a href="#" className="text-base font-bold tracking-[0.2em] uppercase" style={{ color: 'var(--fg)' }}>
          PIX<span style={{ color: 'var(--amber)' }}>CORE</span>
        </a>
        <p className="text-xs" style={{ color: 'rgba(245,240,232,0.18)' }}>
          © {year} Pixcore. All rights reserved.
        </p>
        <div className="flex items-center gap-6">
          {['Reddit', 'Geekhack', 'Discord'].map(s => (
            <a key={s} href="#" className="text-xs transition-opacity hover:opacity-70"
              style={{ color: 'rgba(245,240,232,0.25)' }}>{s}</a>
          ))}
        </div>
      </div>
    </footer>
  );
}

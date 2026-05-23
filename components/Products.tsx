'use client';
import { Check } from 'lucide-react';
import FadeIn from './FadeIn';

const products = [
  {
    name: 'Pixcore 65',
    layout: '65% Compact',
    price: '฿4,990',
    desc: 'The minimal powerhouse. No numpad, no function row — just pure typing real estate for coders who live on shortcuts.',
    keys: 68,
    features: ['68-key layout', 'Hot-swap PCB', 'PBT doubleshot caps', 'Per-key RGB', 'USB-C detachable', 'Tray-mount design'],
    colors: ['#f59e0b','#e8e0d0','#4a90d9'],
    highlight: false,
  },
  {
    name: 'Pixcore 65 Pro',
    layout: '65% Premium',
    price: '฿8,490',
    desc: 'All the compactness of the 65 with gasket mount for that premium flex and thock. The keyboard serious devs reach for.',
    keys: 68,
    features: ['68-key layout', 'Gasket mount', 'POM plate option', 'South-facing RGB', 'Brass weight', 'QMK + VIA ready'],
    colors: ['#f59e0b','#c0b090','#2a2018'],
    highlight: true,
  },
  {
    name: 'Pixcore TKL',
    layout: 'Tenkeyless',
    price: '฿6,290',
    desc: 'Function row, arrow keys, and no numpad. The balanced daily driver that doesn\'t compromise on usability.',
    keys: 87,
    features: ['87-key layout', 'Hot-swap PCB', 'PBT doubleshot caps', 'Per-key RGB', 'Steel plate', 'Dual-layer foam'],
    colors: ['#f59e0b','#e0ddd8','#1a2a3a'],
    highlight: false,
  },
];

export default function Products() {
  return (
    <section id="products" className="py-32 px-6" style={{ background: 'var(--bg)' }}>
      <div className="max-w-7xl mx-auto">
        <FadeIn>
          <p className="text-xs font-mono tracking-[0.3em] uppercase mb-4" style={{ color: 'var(--amber)' }}>
            Product Line
          </p>
          <h2 className="text-5xl sm:text-6xl font-bold leading-tight mb-4" style={{ color: 'var(--fg)' }}>
            Choose your<br />
            <span style={{ color: 'var(--amber)' }}>board.</span>
          </h2>
          <p className="text-lg mb-16 max-w-lg" style={{ color: 'var(--fg-muted)' }}>
            Every Pixcore ships bare (no switches) so you build it exactly the way you want it.
          </p>
        </FadeIn>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {products.map((p, i) => (
            <FadeIn key={p.name} delay={i * 0.1}>
              <div className="relative rounded-2xl p-8 flex flex-col h-full transition-transform duration-300 hover:-translate-y-1"
                style={{
                  background: p.highlight ? 'linear-gradient(145deg,#1e1a10,#141008)' : 'var(--bg-card)',
                  border: `1px solid ${p.highlight ? 'rgba(245,158,11,0.25)' : 'var(--border)'}`,
                  boxShadow: p.highlight ? '0 0 40px rgba(245,158,11,0.08)' : 'none',
                }}>
                {p.highlight && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full text-xs font-semibold whitespace-nowrap"
                    style={{ background: 'var(--amber)', color: '#000' }}>
                    Best Seller
                  </div>
                )}

                {/* Keyboard miniature */}
                <div className="rounded-xl p-3 mb-6 flex flex-col gap-1"
                  style={{ background: p.highlight ? 'rgba(245,158,11,0.05)' : 'var(--bg-soft)', border: '1px solid var(--border)' }}>
                  {[4, 5, 5].map((count, ri) => (
                    <div key={ri} className="flex gap-1 justify-center">
                      {Array.from({ length: count }).map((_, ki) => (
                        <div key={ki} className="w-6 h-5 rounded"
                          style={{
                            background: ki === 0 && ri === 0
                              ? p.highlight ? 'var(--amber)' : 'rgba(245,158,11,0.3)'
                              : 'var(--bg-card)',
                            border: '1px solid rgba(245,158,11,0.1)',
                            boxShadow: ki === 0 && ri === 0 ? '0 0 6px rgba(245,158,11,0.4)' : 'none',
                          }}
                        />
                      ))}
                    </div>
                  ))}
                  {/* Space bar */}
                  <div className="flex justify-center mt-1">
                    <div className="h-4 rounded" style={{ width: '60%', background: 'var(--bg-card)', border: '1px solid rgba(245,158,11,0.1)' }}/>
                  </div>
                </div>

                <div className="mb-2">
                  <span className="text-xs font-mono tracking-widest uppercase" style={{ color: 'var(--amber)' }}>
                    {p.layout} · {p.keys} keys
                  </span>
                </div>
                <h3 className="text-2xl font-bold mb-2" style={{ color: 'var(--fg)' }}>{p.name}</h3>
                <p className="text-sm leading-relaxed mb-4" style={{ color: 'var(--fg-muted)' }}>{p.desc}</p>

                {/* Color swatches */}
                <div className="flex gap-2 mb-6">
                  {p.colors.map(c => (
                    <div key={c} className="w-5 h-5 rounded-full border-2"
                      style={{ background: c, borderColor: 'rgba(255,255,255,0.1)' }}/>
                  ))}
                  <span className="text-xs self-center ml-1" style={{ color: 'var(--fg-muted)' }}>3 colorways</span>
                </div>

                <ul className="flex flex-col gap-2.5 flex-1 mb-8">
                  {p.features.map(f => (
                    <li key={f} className="flex items-start gap-2.5 text-sm">
                      <Check size={13} className="mt-0.5 flex-shrink-0" style={{ color: 'var(--amber)' }}/>
                      <span style={{ color: 'var(--fg-muted)' }}>{f}</span>
                    </li>
                  ))}
                </ul>

                <div className="flex items-center justify-between">
                  <span className="text-2xl font-bold" style={{ color: p.highlight ? 'var(--amber)' : 'var(--fg)' }}>
                    {p.price}
                  </span>
                  <a href="#"
                    className="px-5 py-2.5 rounded-full text-sm font-semibold transition-all"
                    style={p.highlight
                      ? { background: 'var(--amber)', color: '#000', boxShadow: 'var(--amber-glow)' }
                      : { border: '1px solid var(--border)', color: 'var(--fg)' }}>
                    Add to Cart
                  </a>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>

        <FadeIn delay={0.3}>
          <p className="text-center text-sm mt-8" style={{ color: 'var(--fg-muted)' }}>
            All keyboards ship bare (no switches). Switches sold separately from ฿890.{' '}
            <a href="#switches" className="underline underline-offset-4" style={{ color: 'var(--amber)' }}>Pick your switches →</a>
          </p>
        </FadeIn>
      </div>
    </section>
  );
}

'use client';
import { useState } from 'react';
import FadeIn from './FadeIn';

const switches = [
  {
    id: 'linear',
    name: 'Linear',
    subtitle: 'Smooth. Silent. Fast.',
    color: '#f59e0b',
    colorDim: 'rgba(245,158,11,0.1)',
    description: 'Zero bump, zero resistance — pure smooth travel from top to bottom. Preferred by speed typists and gamers who need rapid keystrokes without tactile interruption.',
    feel: 'Silky smooth',
    sound: 'Near silent',
    ideal: 'Speed coding, late-night sessions',
    actuation: '45g / 2mm',
    travel: '4mm total',
    models: ['Pixcore Red', 'Pixcore Silent Red', 'Pixcore Speed Silver'],
  },
  {
    id: 'tactile',
    name: 'Tactile',
    subtitle: 'Feel every keystroke.',
    color: '#a78bfa',
    colorDim: 'rgba(167,139,250,0.1)',
    description: 'A satisfying bump at the actuation point gives you tactile feedback without the noise. The go-to choice for programmers who want confidence in every keypress.',
    feel: 'Bumpy & precise',
    sound: 'Subtle thock',
    ideal: 'All-day typing, coding',
    actuation: '55g / 2mm',
    travel: '4mm total',
    models: ['Pixcore Brown', 'Pixcore Clear', 'Pixcore Holy Panda'],
  },
  {
    id: 'clicky',
    name: 'Clicky',
    subtitle: 'Loud and proud.',
    color: '#34d399',
    colorDim: 'rgba(52,211,153,0.1)',
    description: 'A tactile bump plus an audible click. Satisfying and decisive — you always know when you\'ve registered a keypress. The classic dev keyboard experience.',
    feel: 'Tactile + click',
    sound: 'Crisp click',
    ideal: 'Writers, mechanical enthusiasts',
    actuation: '60g / 2.2mm',
    travel: '4mm total',
    models: ['Pixcore Blue', 'Pixcore Green', 'Pixcore Jade'],
  },
];

export default function Switches() {
  const [active, setActive] = useState('tactile');
  const sw = switches.find(s => s.id === active)!;

  return (
    <section id="switches" className="py-32 px-6" style={{ background: 'var(--bg-soft)' }}>
      <div className="max-w-7xl mx-auto">
        <FadeIn>
          <p className="text-xs font-mono tracking-[0.3em] uppercase mb-4" style={{ color: 'var(--amber)' }}>
            Switch Types
          </p>
          <h2 className="text-5xl sm:text-6xl font-bold leading-tight mb-4" style={{ color: 'var(--fg)' }}>
            Find your<br />
            <span style={{ color: 'var(--amber)' }}>perfect feel.</span>
          </h2>
          <p className="text-lg mb-12 max-w-lg" style={{ color: 'var(--fg-muted)' }}>
            Every developer types differently. Choose the switch that matches your style.
          </p>
        </FadeIn>

        {/* Switch selector tabs */}
        <FadeIn delay={0.1}>
          <div className="flex gap-3 mb-10 flex-wrap">
            {switches.map(s => (
              <button key={s.id} onClick={() => setActive(s.id)}
                className="px-6 py-3 rounded-full text-sm font-semibold transition-all"
                style={active === s.id
                  ? { background: s.color, color: '#000', boxShadow: `0 0 20px ${s.colorDim}` }
                  : { border: '1px solid var(--border)', color: 'var(--fg-muted)', background: 'transparent' }}>
                {s.name}
              </button>
            ))}
          </div>
        </FadeIn>

        {/* Detail panel */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <FadeIn direction="right">
            <div className="rounded-2xl p-8 h-full" style={{ background: 'var(--bg-card)', border: '1px solid var(--border)' }}>
              <div className="flex items-start gap-4 mb-6">
                {/* Switch visual */}
                <div className="w-14 h-14 rounded-xl flex items-center justify-center flex-shrink-0"
                  style={{ background: sw.colorDim, border: `1px solid ${sw.color}33` }}>
                  <div className="w-6 h-6 rounded-full" style={{ background: sw.color, boxShadow: `0 0 12px ${sw.color}66` }}/>
                </div>
                <div>
                  <h3 className="text-2xl font-bold" style={{ color: 'var(--fg)' }}>{sw.name}</h3>
                  <p className="text-sm" style={{ color: sw.color }}>{sw.subtitle}</p>
                </div>
              </div>

              <p className="text-sm leading-relaxed mb-8" style={{ color: 'var(--fg-muted)' }}>{sw.description}</p>

              <div className="grid grid-cols-2 gap-4 mb-8">
                {[
                  { label: 'Feel', value: sw.feel },
                  { label: 'Sound', value: sw.sound },
                  { label: 'Actuation', value: sw.actuation },
                  { label: 'Travel', value: sw.travel },
                ].map(d => (
                  <div key={d.label} className="rounded-xl p-4" style={{ background: 'var(--bg-soft)' }}>
                    <div className="text-xs mb-1" style={{ color: 'var(--fg-muted)' }}>{d.label}</div>
                    <div className="text-sm font-semibold font-mono" style={{ color: 'var(--fg)' }}>{d.value}</div>
                  </div>
                ))}
              </div>

              <div className="text-xs mb-2" style={{ color: 'var(--fg-muted)' }}>Ideal for</div>
              <p className="text-sm" style={{ color: sw.color }}>{sw.ideal}</p>
            </div>
          </FadeIn>

          <FadeIn direction="left" delay={0.1}>
            <div className="rounded-2xl p-8 h-full" style={{ background: 'var(--bg-card)', border: '1px solid var(--border)' }}>
              <p className="text-xs font-mono tracking-widest uppercase mb-6" style={{ color: 'var(--fg-muted)' }}>
                Available in these models
              </p>
              <div className="flex flex-col gap-3 mb-8">
                {sw.models.map((m, i) => (
                  <div key={m} className="flex items-center justify-between px-5 py-4 rounded-xl"
                    style={{ background: 'var(--bg-soft)', border: '1px solid var(--border)' }}>
                    <div className="flex items-center gap-3">
                      <div className="w-2 h-2 rounded-full" style={{ background: sw.color }}/>
                      <span className="text-sm font-medium" style={{ color: 'var(--fg)' }}>{m}</span>
                    </div>
                    {i === 1 && (
                      <span className="text-xs px-2.5 py-1 rounded-full font-medium"
                        style={{ background: 'var(--amber-dim)', color: 'var(--amber)' }}>Popular</span>
                    )}
                  </div>
                ))}
              </div>

              {/* Force curve visual */}
              <p className="text-xs font-mono tracking-widest uppercase mb-4" style={{ color: 'var(--fg-muted)' }}>
                Force Curve
              </p>
              <div className="rounded-xl p-4" style={{ background: 'var(--bg-soft)' }}>
                <svg viewBox="0 0 200 60" className="w-full h-12">
                  {sw.id === 'linear' && (
                    <path d="M 10,50 C 60,50 80,10 100,10 L 190,10" fill="none" stroke={sw.color} strokeWidth="2" strokeLinecap="round"/>
                  )}
                  {sw.id === 'tactile' && (
                    <path d="M 10,50 C 50,50 60,30 80,15 C 90,5 95,20 100,18 L 190,18" fill="none" stroke={sw.color} strokeWidth="2" strokeLinecap="round"/>
                  )}
                  {sw.id === 'clicky' && (
                    <path d="M 10,50 C 50,50 60,28 80,12 L 83,30 L 86,10 L 190,10" fill="none" stroke={sw.color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  )}
                  <text x="10" y="58" fontSize="8" fill="var(--fg-muted)">0mm</text>
                  <text x="175" y="58" fontSize="8" fill="var(--fg-muted)">4mm</text>
                </svg>
              </div>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}

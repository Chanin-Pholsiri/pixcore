import { Star } from 'lucide-react';
import FadeIn from './FadeIn';

const reviews = [
  {
    name: 'toshi_dev',
    role: 'Senior SWE @ Stripe',
    text: "Switched from a ¥40,000 HHKB to the Pixcore 65 Pro. Not looking back. The gasket mount changed how typing feels entirely — like the keyboard has just the right amount of give.",
    stars: 5,
    initials: 'TD',
  },
  {
    name: 'maeveOS',
    role: 'Open source contributor, TypeScript',
    text: "Got the tactile build. The thock is insane. My coworkers hate me in the office, my fingers love me. QMK support means I finally retired my 4 different keyboards into one.",
    stars: 5,
    initials: 'MO',
  },
  {
    name: 'rauf.codes',
    role: 'Full-stack dev, 12yr WPM addict',
    text: "Tried linear (too floaty), tactile (perfect), clicky (too loud for meetings). Pixcore's hot-swap made experimenting trivial. Best ฿8,490 I've spent on my setup.",
    stars: 5,
    initials: 'RC',
  },
  {
    name: 'leila_writes',
    role: 'Technical writer @ Vercel',
    text: "I write 5,000+ words a day. The PE foam mod + silent linear switches = zero fatigue. My wrists stopped hurting after week two. That alone is worth the price.",
    stars: 5,
    initials: 'LW',
  },
];

export default function Reviews() {
  return (
    <section id="reviews" className="py-32 px-6" style={{ background: 'var(--bg)' }}>
      <div className="max-w-7xl mx-auto">
        <FadeIn>
          <p className="text-xs font-mono tracking-[0.3em] uppercase mb-4" style={{ color: 'var(--amber)' }}>
            From the Community
          </p>
          <h2 className="text-5xl sm:text-6xl font-bold leading-tight mb-4" style={{ color: 'var(--fg)' }}>
            Devs who<br />
            <span style={{ color: 'var(--amber)' }}>switched.</span>
          </h2>
          <div className="flex items-center gap-4 mb-16">
            <div className="flex">
              {[...Array(5)].map((_, i) => <Star key={i} size={16} fill="#f59e0b" style={{ color: 'var(--amber)' }}/>)}
            </div>
            <span className="text-sm" style={{ color: 'var(--fg-muted)' }}>4.9 / 5 — 3,200+ reviews on Reddit & Geekhack</span>
          </div>
        </FadeIn>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {reviews.map((r, i) => (
            <FadeIn key={r.name} delay={i * 0.08}>
              <div className="card-hover rounded-2xl p-7 flex flex-col h-full transition-all duration-300"
                style={{ background: 'var(--bg-card)', border: '1px solid var(--border)' }}>
                <div className="flex mb-4 gap-0.5">
                  {[...Array(r.stars)].map((_, j) => <Star key={j} size={13} fill="#f59e0b" style={{ color: 'var(--amber)' }}/>)}
                </div>
                <p className="text-sm leading-relaxed flex-1 mb-6" style={{ color: 'rgba(245,240,232,0.7)' }}>
                  &ldquo;{r.text}&rdquo;
                </p>
                <div className="flex items-center gap-3 pt-5" style={{ borderTop: '1px solid var(--border)' }}>
                  <div className="w-9 h-9 rounded-full flex items-center justify-center text-xs font-bold"
                    style={{ background: 'var(--amber-dim)', color: 'var(--amber)', border: '1px solid rgba(245,158,11,0.2)' }}>
                    {r.initials}
                  </div>
                  <div>
                    <div className="text-sm font-semibold font-mono" style={{ color: 'var(--fg)' }}>{r.name}</div>
                    <div className="text-xs" style={{ color: 'var(--fg-muted)' }}>{r.role}</div>
                  </div>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}

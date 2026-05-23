import { Cpu, Layers, Zap, Palette, Volume2, Wrench } from 'lucide-react';
import FadeIn from './FadeIn';

const features = [
  { icon: Cpu, title: 'QMK + VIA Ready', desc: 'Full QMK firmware support with VIA configurator. Remap any key, set macros, and build layers — all without flashing.' },
  { icon: Layers, title: 'Gasket Mount', desc: 'The gasket sits between the top and bottom case, isolating the PCB for a softer, bouncier typing experience on every keystroke.' },
  { icon: Zap, title: 'Hot-Swap PCB', desc: 'Swap switches without soldering. Pull, push, done. Try every switch in your collection without picking up an iron.' },
  { icon: Palette, title: 'Per-key South-facing RGB', desc: 'South-facing LEDs shine through the keycaps without shining in your eyes. Consistent underglow with minimal reflection.' },
  { icon: Volume2, title: 'PE Foam Modded', desc: 'Factory-installed PE foam between PCB and plate deadens the hollow ping and gives a meatier, more satisfying sound profile.' },
  { icon: Wrench, title: 'Fully Customizable', desc: 'Every component — plate material, case color, switch type, stabilizer — can be configured at checkout or swapped later.' },
];

export default function Features() {
  return (
    <section id="features" className="py-32 px-6" style={{ background: 'var(--bg-soft)' }}>
      <div className="max-w-7xl mx-auto">
        <FadeIn>
          <p className="text-xs font-mono tracking-[0.3em] uppercase mb-4" style={{ color: 'var(--amber)' }}>
            Why Pixcore
          </p>
          <h2 className="text-5xl sm:text-6xl font-bold leading-tight mb-4" style={{ color: 'var(--fg)' }}>
            Every detail<br />
            <span style={{ color: 'var(--amber)' }}>matters.</span>
          </h2>
          <p className="text-lg mb-16 max-w-lg" style={{ color: 'var(--fg-muted)' }}>
            Obsessive attention to the details most keyboard makers ignore.
          </p>
        </FadeIn>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {features.map((f, i) => (
            <FadeIn key={f.title} delay={i * 0.07}>
              <div className="card-hover rounded-2xl p-7 h-full transition-all duration-300"
                style={{ background: 'var(--bg-card)', border: '1px solid var(--border)' }}>
                <div className="w-11 h-11 rounded-xl flex items-center justify-center mb-5"
                  style={{ background: 'var(--amber-dim)' }}>
                  <f.icon size={20} style={{ color: 'var(--amber)' }}/>
                </div>
                <h3 className="text-sm font-semibold mb-3" style={{ color: 'var(--fg)' }}>{f.title}</h3>
                <p className="text-sm leading-relaxed" style={{ color: 'var(--fg-muted)' }}>{f.desc}</p>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}

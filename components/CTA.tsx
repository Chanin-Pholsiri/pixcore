'use client';
import { motion } from 'framer-motion';
import { ArrowRight, Package, RefreshCcw, ShieldCheck } from 'lucide-react';

const perks = [
  { icon: Package, label: 'Free Shipping', sub: 'Orders over ฿2,000' },
  { icon: RefreshCcw, label: '30-Day Returns', sub: 'Unused, original packaging' },
  { icon: ShieldCheck, label: '1-Year Warranty', sub: 'On all hardware defects' },
];

export default function CTA() {
  return (
    <section className="py-32 px-6 relative overflow-hidden noise-bg"
      style={{ background: 'var(--bg-soft)' }}>
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[700px] h-60 pointer-events-none"
        style={{ background: 'radial-gradient(ellipse, rgba(245,158,11,0.07) 0%, transparent 70%)' }}/>

      <div className="max-w-4xl mx-auto text-center relative z-10">
        <motion.div initial={{opacity:0,y:30}} whileInView={{opacity:1,y:0}}
          viewport={{once:true}} transition={{duration:0.7}}>

          <p className="text-xs font-mono tracking-[0.3em] uppercase mb-6" style={{ color: 'var(--amber)' }}>
            Limited Stock
          </p>
          <h2 className="text-5xl sm:text-7xl font-bold leading-[0.9] tracking-tight mb-6"
            style={{ color: 'var(--fg)' }}>
            Your best<br />
            <span style={{ color: 'var(--amber)', textShadow: '0 0 40px rgba(245,158,11,0.4)' }}>
              keyboard
            </span><br />
            is waiting.
          </h2>
          <p className="text-lg mb-10 max-w-lg mx-auto" style={{ color: 'var(--fg-muted)' }}>
            Pick your layout, pick your switches, and start typing the way you always should have.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
            <a href="#products"
              className="group inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full text-sm font-semibold transition-all amber-glow"
              style={{ background: 'var(--amber)', color: '#000' }}>
              Shop All Keyboards
              <ArrowRight size={16} className="group-hover:translate-x-0.5 transition-transform"/>
            </a>
            <a href="#switches"
              className="inline-flex items-center justify-center px-8 py-4 rounded-full text-sm font-semibold"
              style={{ border: '1px solid var(--border)', color: 'var(--fg)' }}>
              Browse Switches
            </a>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {perks.map((p, i) => (
              <motion.div key={p.label}
                initial={{opacity:0,y:12}} whileInView={{opacity:1,y:0}}
                viewport={{once:true}} transition={{duration:0.5,delay:i*0.09}}
                className="flex items-center gap-3 px-5 py-4 rounded-2xl"
                style={{ background: 'var(--bg-card)', border: '1px solid var(--border)' }}>
                <div className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0"
                  style={{ background: 'var(--amber-dim)' }}>
                  <p.icon size={16} style={{ color: 'var(--amber)' }}/>
                </div>
                <div className="text-left">
                  <div className="text-sm font-semibold" style={{ color: 'var(--fg)' }}>{p.label}</div>
                  <div className="text-xs" style={{ color: 'var(--fg-muted)' }}>{p.sub}</div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

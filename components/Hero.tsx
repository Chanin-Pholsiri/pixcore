'use client';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

const ROW1 = ['Esc','1','2','3','4','5','6','7','8','9','0','-','='];
const ROW2 = ['Tab','Q','W','E','R','T','Y','U','I','O','P','[',']'];
const ROW3 = ['Caps','A','S','D','F','G','H','J','K','L',';',"'"];
const ROW4 = ['Shift','Z','X','C','V','B','N','M',',','.','/'];
const DEV_KEYS = new Set(['Esc','Tab','Caps','Shift','/','`','[',']',';',"'",'\\']);
const ACCENT_KEYS = new Set(['A','S','D','F','J','K','L']);

export default function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col justify-center px-6 pt-24 overflow-hidden noise-bg"
      style={{ background: 'var(--bg)' }}>
      {/* ambient */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[900px] h-[300px] pointer-events-none"
        style={{ background: 'radial-gradient(ellipse, rgba(245,158,11,0.05) 0%, transparent 70%)' }} />

      <div className="max-w-7xl mx-auto w-full relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

          {/* Left */}
          <div>
            <motion.div initial={{opacity:0,y:10}} animate={{opacity:1,y:0}} transition={{duration:0.5,delay:0.1}}
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-mono mb-8"
              style={{ border:'1px solid rgba(245,158,11,0.2)', color:'var(--amber)', background:'var(--amber-dim)' }}>
              <span className="w-1.5 h-1.5 rounded-full bg-current" />
              Now shipping — Pixcore 65 Pro
            </motion.div>

            <motion.h1 initial={{opacity:0,y:40}} animate={{opacity:1,y:0}}
              transition={{duration:0.9,delay:0.2,ease:[0.22,1,0.36,1]}}
              className="text-[clamp(2.8rem,8vw,7rem)] font-bold leading-[0.9] tracking-tight mb-6"
              style={{ color:'var(--fg)' }}>
              Built for<br />
              the ones who<br />
              <span style={{ color:'var(--amber)' }}>type.</span>
            </motion.h1>

            <motion.p initial={{opacity:0,y:20}} animate={{opacity:1,y:0}}
              transition={{duration:0.7,delay:0.4}}
              className="text-lg leading-relaxed max-w-md mb-10" style={{ color:'var(--fg-muted)' }}>
              Pixcore keyboards are engineered for developers — premium switches,
              programmable per-key RGB, and a build quality that outlasts your codebase.
            </motion.p>

            <motion.div initial={{opacity:0,y:16}} animate={{opacity:1,y:0}}
              transition={{duration:0.6,delay:0.55}}
              className="flex flex-col sm:flex-row gap-4 mb-14">
              <a href="#products"
                className="group inline-flex items-center justify-center gap-2 px-7 py-4 rounded-full text-sm font-semibold transition-all amber-glow"
                style={{ background:'var(--amber)', color:'#000' }}>
                Shop Keyboards
                <ArrowRight size={16} className="group-hover:translate-x-0.5 transition-transform"/>
              </a>
              <a href="#switches"
                className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-full text-sm font-semibold transition-colors"
                style={{ border:'1px solid var(--border-soft)', color:'var(--fg)' }}
                onMouseEnter={e=>(e.currentTarget.style.borderColor='rgba(245,158,11,0.3)')}
                onMouseLeave={e=>(e.currentTarget.style.borderColor='var(--border-soft)')}>
                Explore Switches
              </a>
            </motion.div>

            <motion.div initial={{opacity:0}} animate={{opacity:1}} transition={{duration:0.6,delay:0.7}}
              className="grid grid-cols-3 gap-6 pt-8" style={{ borderTop:'1px solid var(--border)' }}>
              {[
                { num:'QMK', label:'Fully Programmable' },
                { num:'1ms', label:'Polling Rate' },
                { num:'PBT', label:'Double-shot Keycaps' },
              ].map((s,i) => (
                <motion.div key={s.label} initial={{opacity:0,y:10}} animate={{opacity:1,y:0}}
                  transition={{duration:0.4,delay:0.8+i*0.08}}>
                  <div className="text-xl font-bold font-mono" style={{ color:'var(--amber)' }}>{s.num}</div>
                  <div className="text-xs mt-1" style={{ color:'var(--fg-muted)' }}>{s.label}</div>
                </motion.div>
              ))}
            </motion.div>
          </div>

          {/* Right: keyboard art */}
          <motion.div initial={{opacity:0,y:30}} animate={{opacity:1,y:0}}
            transition={{duration:1,delay:0.35,ease:[0.22,1,0.36,1]}}
            className="flex items-center justify-center">
            <div className="relative">
              {/* Glow under keyboard */}
              <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 w-full h-16 pointer-events-none"
                style={{ background:'radial-gradient(ellipse, rgba(245,158,11,0.2) 0%, transparent 70%)' }}/>

              <div className="rounded-2xl p-5 select-none"
                style={{ background:'linear-gradient(145deg,#1e1a12,#100e08)', border:'1px solid rgba(245,158,11,0.12)', boxShadow:'0 20px 60px rgba(0,0,0,0.6), 0 0 40px rgba(245,158,11,0.06)' }}>
                {[ROW1,ROW2,ROW3,ROW4].map((row,ri) => (
                  <div key={ri} className="flex gap-1.5 mb-1.5">
                    {row.map(k => {
                      const isAccent = ACCENT_KEYS.has(k);
                      const isDev = DEV_KEYS.has(k);
                      const isWide = ['Tab','Caps','Shift'].includes(k);
                      return (
                        <div key={k}
                          className={`flex items-center justify-center rounded-md text-[9px] font-mono transition-all duration-150 cursor-default ${isWide ? 'px-3' : 'w-8'} h-8`}
                          style={{
                            background: isAccent
                              ? 'linear-gradient(145deg,#2a200a,#1e1608)'
                              : isDev
                              ? 'linear-gradient(145deg,#1a1612,#131008)'
                              : 'linear-gradient(145deg,#1e1a12,#161210)',
                            border: isAccent
                              ? '1px solid rgba(245,158,11,0.35)'
                              : '1px solid rgba(245,158,11,0.08)',
                            color: isAccent ? 'var(--amber)' : isDev ? 'rgba(245,240,232,0.5)' : 'rgba(245,240,232,0.35)',
                            boxShadow: isAccent ? '0 0 6px rgba(245,158,11,0.25), 0 2px 4px rgba(0,0,0,0.5)' : '0 2px 4px rgba(0,0,0,0.4)',
                          }}>
                          {k.length <= 3 ? k : k[0]}
                        </div>
                      );
                    })}
                  </div>
                ))}
                {/* Space bar row */}
                <div className="flex gap-1.5 mt-1.5">
                  {['Ctrl','Alt','Cmd'].map(k => (
                    <div key={k} className="flex items-center justify-center w-12 h-8 rounded-md text-[9px] font-mono"
                      style={{ background:'linear-gradient(145deg,#1a1612,#131008)', border:'1px solid rgba(245,158,11,0.08)', color:'rgba(245,240,232,0.3)', boxShadow:'0 2px 4px rgba(0,0,0,0.4)' }}>
                      {k}
                    </div>
                  ))}
                  <div className="flex-1 flex items-center justify-center h-8 rounded-md"
                    style={{ background:'linear-gradient(145deg,#1e1a12,#161210)', border:'1px solid rgba(245,158,11,0.1)', boxShadow:'0 2px 6px rgba(0,0,0,0.5)' }}/>
                  {['Fn','◄','▼','►'].map(k => (
                    <div key={k} className="flex items-center justify-center w-8 h-8 rounded-md text-[9px] font-mono"
                      style={{ background:'linear-gradient(145deg,#1a1612,#131008)', border:'1px solid rgba(245,158,11,0.08)', color:'rgba(245,240,232,0.3)', boxShadow:'0 2px 4px rgba(0,0,0,0.4)' }}>
                      {k}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}

import { Calendar } from 'lucide-react';
import { motion } from 'motion/react';
import Logo from './Logo';

interface SlideTitleProps {
  onStartPlanner: () => void;
}

export default function SlideTitle({ onStartPlanner }: SlideTitleProps) {
  return (
    <div className="flex flex-col items-center justify-center text-center h-full w-full max-w-4xl mx-auto py-10 px-4">
      {/* Visual Side */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="space-y-8 flex flex-col items-center"
      >
        {/* Uptown & Upper Borough Multi-host indicator */}
        <div className="inline-block">
          <Logo variant="co-brand" size={44} />
        </div>

        <div className="text-[11px] font-mono font-black tracking-[0.25em] text-brand uppercase bg-brand/15 px-4 py-1.5 border border-brand/20">
          Discipline • Self-Confidence • Protective Skills
        </div>

        <h1 className="text-4xl sm:text-6xl lg:text-7xl font-black uppercase tracking-tighter text-white leading-[0.9] max-w-3xl">
          Martial Arts <span className="text-brand">For Everyone</span>
        </h1>

        <p className="text-sm md:text-base text-slate-300 max-w-2xl leading-relaxed font-semibold">
          A transformative, safety-focused, two-hour experience designed to build confidence, deep understanding, and teach participants how to protect themselves through the discipline of combat and community support. UBMA hosted by Uptown Movement.
        </p>

        {/* Quick Stats Grid */}
        <div className="grid grid-cols-3 gap-4 w-full max-w-xl pt-2">
          <div className="p-4 bg-white/5 border border-white/10 flex flex-col gap-0.5">
            <span className="text-[10px] uppercase tracking-widest text-[#C5A880] font-black font-mono">Duration</span>
            <span className="text-2xl font-black text-white">2.0 HRS</span>
            <span className="text-[10px] text-slate-400 font-mono uppercase">Intensive</span>
          </div>
          <div className="p-4 bg-white/5 border border-white/10 flex flex-col gap-0.5">
            <span className="text-[10px] uppercase tracking-widest text-[#C5A880] font-black font-mono">Investment</span>
            <span className="text-2xl font-black text-white">$65.00</span>
            <span className="text-[10px] text-slate-400 font-mono uppercase">Per Kid</span>
          </div>
          <div className="p-4 bg-white/5 border border-white/10 flex flex-col gap-0.5">
            <span className="text-[10px] uppercase tracking-widest text-[#C5A880] font-black font-mono">Pedagogy</span>
            <span className="text-2xl font-black text-white">Everyone</span>
            <span className="text-[10px] text-slate-400 font-mono uppercase">Rooted</span>
          </div>
        </div>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row items-center gap-6 pt-4">
          <button
            id="title-btn-planner"
            onClick={onStartPlanner}
            className="px-8 py-3.5 bg-brand text-black hover:bg-brand-hover text-xs font-black uppercase tracking-wider transition-colors inline-flex items-center justify-center gap-2 cursor-pointer shadow-lg shadow-brand/25"
          >
            Interactive Planner
          </button>
          <div className="flex items-center gap-3 justify-center text-slate-400 text-xs">
            <div className="flex -space-x-2">
              <div className="w-8 h-8 rounded-full border-2 border-[#0F0F10] bg-brand text-black text-[10px] font-black flex items-center justify-center shadow-xs font-mono" title="Ethan Spann">ES</div>
              <div className="w-8 h-8 rounded-full border-2 border-[#0F0F10] bg-zinc-800 text-white text-[10px] font-black flex items-center justify-center shadow-xs font-mono" title="Frans Koster">FK</div>
              <div className="w-8 h-8 rounded-full border-2 border-[#0F0F10] bg-zinc-650 text-[#C5A880] text-[10px] font-black flex items-center justify-center shadow-xs font-mono" title="Dave McAlinden">DM</div>
            </div>
            <span className="font-bold tracking-wider uppercase text-[10px] font-mono">Led by Ethan, Frans & Dave</span>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

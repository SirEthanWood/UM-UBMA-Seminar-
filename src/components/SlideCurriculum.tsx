import { Dumbbell, ShieldAlert, Swords, Footprints, Anchor, Compass } from 'lucide-react';
import { motion } from 'motion/react';
import { useState } from 'react';

export default function SlideCurriculum() {
  const [activeSegment, setActiveSegment] = useState<number>(0);

  const curriculumTimeline = [
    {
      id: 'warmup',
      time: '00 - 20 min',
      title: 'Somatic Warm-Up',
      subtitle: 'Somatic Prep & Safety Mechanics',
      icon: Dumbbell,
      focus: 'Initial Point: Learn How to Protect Yourself',
      description: 'The initial point of our circuit focusing on safety reflexes. Learn how to protect yourself with secure landing postures, dynamic mobility drills on safety mats, structural joint warm-ups, and breathing control to enhance our experience.',
      drills: [
        'Break falls (learn safe landing postures to protect head & spine)',
        'Warming mat drills & light gymnastics core movements',
        'Focused stretching & dynamic coordination routines',
        'Breathing control and centering exercises'
      ]
    },
    {
      id: 'striking',
      time: '20 - 45 min',
      title: 'Standing Fundamentals',
      subtitle: 'What to do when you are standing',
      icon: Swords,
      focus: 'Standing Phase: Striking & Spacing',
      description: 'In the standing phase of our circuit, we focus on mastering distance, target zones, and learning what to do when you are standing. Learn strike fundamentals like the Jab, Hook, and Low Kick, plus defensive evasion to learn how to protect yourself.',
      drills: [
        'Standing stance: maintaining stable balance and distance',
        'Offensive tools: Jab, Hook, and Low Kick fundamentals',
        'Evasion & defense: punch-slip dodging and intercepting kicks'
      ]
    },
    {
      id: 'break-1',
      time: '45 - 50 min',
      title: 'Hydration & Rest Break',
      isBreak: true
    },
    {
      id: 'wrestling',
      time: '50 - 75 min',
      title: 'Wrestling & Clenches',
      subtitle: "What to do if there's an altercation",
      icon: Footprints,
      focus: 'Learn how to get someone to the ground',
      description: "When an altercation happens and you are intertwined, leverage replaces speed. We practice physical redirection to learn how to get someone to the ground safely, or quickly defend incoming takedowns using sprawling to secure balance.",
      drills: [
        'Intertwined control: secure stable frames in clinch positions',
        'Takedown response: punch cover to body lock capture',
        'Sprawl Defense: dropping hips to rapidly stop leg catches'
      ]
    },
    {
      id: 'break-2',
      time: '75 - 80 min',
      title: 'Hydration & Rest Break',
      isBreak: true
    },
    {
      id: 'bjj',
      time: '80 - 105 min',
      title: 'BJJ Ground Management',
      subtitle: "What to do once you're on the ground",
      icon: Anchor,
      focus: 'Learn what to do once you\'re on the ground',
      description: "Positional ground management and escapes. Learn what to do once you're on the ground, utilizing leverage-led transitions, framing, and technical escapes that neutralize muscle weight to build confidence and understanding.",
      drills: [
        'Ground postures: safe defense and framing from bottom positions',
        'Transition controls: climbing to the seatbelt back control',
        'Technical escapes: sweeps and soft-hold submission controls'
      ]
    },
    {
      id: 'drilling',
      time: '105 - 120 min',
      title: 'Open Mat & Review',
      subtitle: 'Circuit Unification & Graduation',
      icon: Compass,
      focus: 'Connecting All Three Circuit Phases',
      description: 'Unify all three circuit levels (standing, intertwined option, and once on the ground) under close coach instruction. Practice seamless transitions in a controlled setting, followed by community Q&A and safety certifications.',
      drills: [
        'Unifying review: seamless standing-to-ground drills',
        'Positional rolling: gamified friendly sparring under supervision',
        'Syllabus graduation: group certificate handouts'
      ]
    }
  ];

  const current: any = curriculumTimeline[activeSegment] || curriculumTimeline[0];
  const CurrentIcon = current.icon || Dumbbell;

  return (
    <div className="flex flex-col h-full w-full max-w-6xl mx-auto py-4 px-4 justify-between">
      {/* Header section */}
      <div className="space-y-1 mb-4 text-center lg:text-left">
        <h2 className="text-3xl font-black text-white tracking-tight uppercase">Full Combat Circuit Training</h2>
        <p className="text-sm text-slate-300 max-w-2xl font-medium">
          The transformational safety focus is designed to enhance our experience. The program is designed to teach a full combat circuit training. From the initial point, the goal is to cover: what to do when you are standing, what to do if there's an altercation, and what to do once you're on the ground. It is building self-confidence through the discipline of combat and community support — UBMA hosted by Uptown Movement.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch flex-1">
        {/* Timeline navigation - left side */}
        <div className="col-span-1 lg:col-span-4 flex flex-col justify-center gap-2">
          {curriculumTimeline.map((item, idx) => {
            if (item.isBreak) {
              return (
                <div
                  key={idx}
                  className="w-full h-11 border border-brand/20 bg-brand/5 flex items-center justify-between px-3 relative border-dashed text-slate-300 pointer-events-none select-none shrink-0"
                >
                  <div className="flex items-center gap-2">
                    <span className="text-[9px] font-mono font-black bg-black text-brand px-1 py-0.5 leading-none">
                      {item.time.split(' ')[0]}
                    </span>
                    <span className="text-[10px] font-black uppercase tracking-wider text-slate-300">
                      {item.title}
                    </span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className="text-[9px] font-mono font-black bg-brand/10 text-brand px-1 py-0.5 leading-none">
                      5 MIN
                    </span>
                    <span className="w-1.5 h-1.5 rounded-full bg-brand animate-pulse" />
                  </div>
                </div>
              );
            }

            const IsActive = idx === activeSegment;
            const ItemIcon = item.icon || Dumbbell;
            return (
              <button
                id={`curr-seg-${idx}`}
                key={idx}
                onClick={() => setActiveSegment(idx)}
                className={`w-full text-left p-3.5 border flex items-center gap-4 transition-all cursor-pointer relative ${
                  IsActive
                    ? 'border-brand bg-brand text-black shadow-lg shadow-brand/20 scale-[1.01]'
                    : 'border-white/10 bg-white/5 hover:border-white/15 hover:bg-white/10 text-white'
                }`}
              >
                {IsActive && (
                  <div className="absolute left-0 top-0 bottom-0 w-1 bg-black" />
                )}
                <div className={`p-1.5 text-xs font-mono font-black shrink-0 ${IsActive ? 'bg-black text-brand' : 'bg-white/10 text-white'}`}>
                  {item.time.split(' ')[0]}
                </div>
                
                <div className="flex-1 min-w-0">
                  <span className={`text-[9px] font-mono uppercase tracking-wider block font-bold ${IsActive ? 'text-black/80 font-black' : 'text-slate-400'}`}>{item.time} Slot</span>
                  <span className={`text-xs font-black uppercase tracking-tight truncate block leading-tight mt-0.5 ${IsActive ? 'text-black' : 'text-white'}`}>{item.title}</span>
                </div>

                <div className={`shrink-0 ${IsActive ? 'text-black animate-pulse' : 'text-slate-400'}`}>
                  <ItemIcon className="w-4 h-4" />
                </div>
              </button>
            );
          })}
        </div>

        {/* Detailed syllabus card - right side */}
        <div className="col-span-1 lg:col-span-8 flex flex-col justify-center">
          <motion.div
            key={activeSegment}
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.3 }}
            className="bg-white text-black border-4 border-brand p-6 flex flex-col justify-between h-full shadow-2xl"
          >
            <div className="space-y-4">
              {/* Card Header Info */}
              <div className="flex items-start justify-between gap-4 border-b border-black/10 pb-3">
                <div className="space-y-1">
                  <div className="inline-block px-2.5 py-0.5 text-[9px] font-mono font-black bg-black text-white uppercase tracking-widest">
                    {current.time} INTERVAL
                  </div>
                  <h3 className="text-xl font-black text-black leading-tight uppercase tracking-tight mt-1">
                    {current.title}
                  </h3>
                  <p className="text-[10px] font-black text-brand font-mono uppercase tracking-widest leading-none">
                    {current.subtitle}
                  </p>
                </div>

                <div className="p-3 bg-black text-brand shrink-0">
                  <CurrentIcon className="w-5 h-5" />
                </div>
              </div>

              {/* Body text */}
              <p className="text-zinc-800 text-sm leading-relaxed font-medium">
                {current.description}
              </p>

              {/* Drills Section */}
              <div className="space-y-2 border-t border-black/10 pt-4">
                <div className="flex items-center gap-2 text-zinc-900 font-black">
                  <Compass className="w-4 h-4 text-brand" />
                  <span className="text-[10px] font-mono tracking-widest uppercase">Key Syllabus Drills & Activities</span>
                </div>
                
                <ul className="grid grid-cols-1 md:grid-cols-2 gap-2 pl-0">
                  {current.drills.map((drill, dIdx) => (
                    <li key={dIdx} className="flex gap-2 items-start bg-black/5 p-2 border border-black/5 text-xs text-zinc-900 font-bold">
                      <span className="text-[#FF3E00] font-black font-mono shrink-0">0{dIdx + 1}.</span>
                      <span>{drill}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Price reference safety guard */}
            <div className="pt-3 mt-4 border-t border-black/10 flex justify-between items-center text-[10px] font-bold uppercase font-mono text-zinc-500">
              <div className="flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-brand animate-pulse" />
                <span>All Mat Gear & Safety Pads Provided</span>
              </div>
              <span className="text-brand font-black">Admission Included • $65.00/Kid</span>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}

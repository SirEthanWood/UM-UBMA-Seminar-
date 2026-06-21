import { ShieldCheck, Award, Star, Compass } from 'lucide-react';
import { motion } from 'motion/react';

export default function SlideInstructors() {
  const instructors = [
    {
      name: 'Ethan Spann',
      role: 'Grappling & Brazilian Jiu-Jitsu Specialist',
      initials: 'ES',
      bio: 'Ethan focuses on Brazilian Jiu-Jitsu and teaching children the appropriate responses and counters to different techniques. Through patient instruction and leverage-based ground work, he helps students build a strong tactical foundation, confident positioning, and reliable self-defense habits.',
      experience: '7+ YEARS ACTIVE COACH',
      favTech: 'Back Control & Frame Alignment',
      achievements: [
        'BJJ Grappling Specialist',
        'Youth Safety Certified',
        'Leverage & Mechanics Coach'
      ]
    },
    {
      name: 'Frans Koster',
      role: 'Master Karate Black Belt & Muay Thai Specialist',
      initials: 'FK',
      bio: 'Frans brings over 30 years of martial arts mastery, specializing in structured coaching that makes training accessible to every child. He details self-protection concepts with a focus on building alert evasion reflexes, disciplined self-control, and physical literacy.',
      experience: '30+ YEARS MASTER INSTRUCTOR',
      favTech: 'Axe Kick & Guard Controls',
      achievements: [
        'Karate Black Belt Holder',
        'Adaptive Coaching Specialist',
        'Striking & Evasion Specialist'
      ]
    },
    {
      name: 'Dave McAlinden',
      role: 'Technical Wrestling & Body Mechanics',
      initials: 'DM',
      bio: 'Dave brings over 15 years of dedicated wrestling experience combined with a passionate youth coaching style. He specializes in high-tempo agility drills, structured ground transitions, and physical motor patterns that empower children to build coordination and self-discipline.',
      experience: 'YOUTH STRENGTH SPECIALIST',
      favTech: 'Defensive Cover & Spacing',
      achievements: [
        'Youth Safety Supervisor',
        'Community Strength Mentor',
        'Confidence Builder Specialist'
      ]
    }
  ];

  return (
    <div className="flex flex-col h-full w-full max-w-6xl mx-auto py-4 px-4 justify-between">
      {/* Upper header */}
      <div className="space-y-1 mb-4 text-center lg:text-left">
        <span className="text-xs uppercase tracking-widest font-mono text-brand font-black">Expert Instructorship</span>
        <h2 className="text-3xl font-black text-white tracking-tight uppercase">Your Seminars Coaches</h2>
        <p className="text-sm text-slate-300 max-w-2xl font-medium">
          Experienced educators committed to martial arts for everyone—built on respect, clinical safety, patience, and progressive physical skill acquisition.
        </p>
      </div>

      {/* Grid Layout of Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-stretch flex-1 my-auto">
        {instructors.map((ins, idx) => (
          <motion.div
            key={ins.name}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: idx * 0.1 }}
            className="border-4 border-brand bg-white text-black p-5 flex flex-col justify-between shadow-2xl relative"
          >
            {/* Upper Content segment */}
            <div className="space-y-4">
              {/* Profile Row */}
              <div className="flex items-center gap-4 border-b border-black/10 pb-3">
                {/* Visual Avatar */}
                <div className="w-14 h-14 bg-black text-brand flex items-center justify-center font-black text-lg font-mono relative">
                  <span>{ins.initials}</span>
                  
                  {/* Absolute Badge */}
                  <div className="absolute -bottom-1 -right-1 bg-brand p-1 border-2 border-white text-white">
                    <Award className="w-3 h-3" />
                  </div>
                </div>

                <div>
                  <h3 className="text-md sm:text-lg font-black text-black uppercase tracking-tight leading-tight">
                    {ins.name}
                  </h3>
                  <p className="text-[10px] font-bold text-slate-500 uppercase tracking-wide mt-0.5 leading-tight">
                    {ins.role}
                  </p>
                  <div className="inline-block mt-1 px-2 py-0.5 bg-black text-white text-[9px] font-black uppercase tracking-widest font-mono">
                    {ins.experience}
                  </div>
                </div>
              </div>

              {/* Bio Block */}
              <p className="text-zinc-800 text-xs sm:text-sm leading-relaxed text-left font-medium">
                {ins.bio}
              </p>

              {/* Achievements Bullet Set */}
              <div className="space-y-1.5 border-t border-black/10 pt-3">
                <div className="text-[10px] font-black uppercase tracking-widest text-brand font-mono flex items-center gap-1 mb-1">
                  <ShieldCheck className="w-4 h-4 text-brand" />
                  <span>Credential Highlights</span>
                </div>
                
                <div className="grid grid-cols-1 gap-1">
                  {ins.achievements.map((ach, aIdx) => (
                    <div key={aIdx} className="flex items-center gap-2 text-xs text-zinc-90 w-full font-bold">
                      <Star className="w-3.5 h-3.5 text-black shrink-0 fill-black" />
                      <span className="font-bold text-zinc-900 text-xs truncate uppercase tracking-tight">{ach}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Bottom Technique details */}
            <div className="border-t border-black/10 pt-3.5 mt-3.5 flex items-center gap-3 bg-black/5 p-3 border border-black/5">
              <Compass className="w-4 h-4 text-brand shrink-0" />
              <div className="min-w-0">
                <span className="text-[9px] uppercase tracking-widest font-mono text-slate-500 font-extrabold block leading-none">Favorite Coaching Focus</span>
                <span className="text-xs font-black text-black block truncate mt-1 uppercase tracking-tight">{ins.favTech}</span>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

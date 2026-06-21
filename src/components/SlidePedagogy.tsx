import { Compass, Users, Target, Shield } from 'lucide-react';

export default function SlidePedagogy() {
  const pillars = [
    {
      icon: Users,
      title: "For Everyone",
      description: "Our school welcomes children of all athletic backgrounds, with a patience-focused, inclusive approach designed to build character on and off the mats."
    },
    {
      icon: Compass,
      title: "Three Crucial Phases",
      description: "The core syllabus focuses on understanding three distinct environments: what to do when standing, transitioning safely to the ground, and how to protect yourself once you get there."
    }
  ];

  return (
    <div className="flex flex-col h-full w-full max-w-5xl mx-auto py-8 px-6 justify-center">
      <div className="text-center space-y-3 mb-10">
        <span className="text-xs uppercase tracking-widest font-mono text-brand font-black">Our Philosophy</span>
        <h2 className="text-3xl sm:text-4xl font-black text-white uppercase tracking-tight">Pedagogy & Purpose</h2>
        <p className="text-sm sm:text-base text-slate-300 max-w-2xl mx-auto font-semibold leading-relaxed">
          We believe martial arts is a vehicles for lifetime self-confidence, build not through violence, but through structure, self-control, and physical literacy.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pb-6">
        {pillars.map((pillar, i) => {
          const Icon = pillar.icon;
          return (
            <div 
              key={i} 
              className="border-2 border-white/5 bg-white/5 p-6 flex flex-col justify-between hover:border-brand/40 transition-colors"
            >
              <div className="space-y-4">
                <div className="w-10 h-10 bg-brand text-black flex items-center justify-center font-black">
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-black uppercase text-white tracking-wider">{pillar.title}</h3>
                <p className="text-sm text-slate-300 leading-relaxed font-semibold">
                  {pillar.description}
                </p>
              </div>
              <div className="border-t border-white/10 mt-6 pt-4 flex items-center justify-between text-[10px] font-mono font-black uppercase text-brand tracking-wider">
                <span>Phase Orientation</span>
                <span className="w-1.5 h-1.5 rounded-full bg-brand" />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

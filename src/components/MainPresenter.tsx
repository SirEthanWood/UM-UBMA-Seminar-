import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  ChevronLeft,
  ChevronRight,
  Maximize2,
  Minimize2,
  Play,
  Pause,
  RotateCcw,
  BookOpen,
  Printer,
  Sliders,
  Sparkles,
  Info
} from 'lucide-react';

// Slide components
import SlideTitle from './SlideTitle';
import SlidePedagogy from './SlidePedagogy';
import SlideCurriculum from './SlideCurriculum';
import SlideInstructors from './SlideInstructors';
import SlidePlanner from './SlidePlanner';
import SlideNextSteps from './SlideNextSteps';
import Logo from './Logo';

interface MainPresenterProps {
  onStartPlanner?: () => void;
}

export default function MainPresenter({ onStartPlanner }: MainPresenterProps) {
  // Slide state tracking
  const [currentSlideIndex, setCurrentSlideIndex] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [isPresenterMode, setIsPresenterMode] = useState(false);
  const [isPrintLayout, setIsPrintLayout] = useState(false);
  const [presentationTheme, setPresentationTheme] = useState<'bold-typography' | 'classic-light' | 'mint-forest' | 'dark-cosmic'>('bold-typography');

  // Practicing timer state
  const [timerSeconds, setTimerSeconds] = useState(0);
  const [isTimerRunning, setIsTimerRunning] = useState(false);

  const slidesData = [
    { id: 'cover', title: 'Empowerment Title', component: () => <SlideTitle onStartPlanner={() => setCurrentSlideIndex(4)} />, category: 'Introduction' },
    { id: 'pedagogy', title: 'Pedagogy & Purpose', component: () => <SlidePedagogy />, category: 'Core Philosophy' },
    { id: 'curriculum', title: 'Interactive Syllabus', component: () => <SlideCurriculum />, category: 'Curriculum' },
    { id: 'instructors', title: 'Certified Instructors', component: () => <SlideInstructors />, category: 'Team Bios' },
    { id: 'planner', title: 'Seminar Proposal Planner', component: () => <SlidePlanner />, category: 'Budget Customizer' },
    { id: 'roadmap', title: 'Next Steps After Seminar', component: () => <SlideNextSteps />, category: 'Next Steps' }
  ];

  // Key presenter notes for Ethan, Frans & Dave to pitch seamlessly
  const presenterNotes = [
    "Introduction: Establish credibility. Present name, duration of 2 hours, and participant rate ($65). Let them know this is an active, physical, but highly safe and emotionally grounded seminar.",
    "Pedagogy: Emphasize that martial arts is for everyone. Detail the goal of this class: clear physical literacy on standing up, transitioning safely to the ground, and protecting oneself once there.",
    "Curriculum: Walk them through the timeline blocks: warm-up, core striking (jab/hook/kick), wrestling/takedowns from level changes, and BJJ (armbar/back take/RNC). Underline the 5-min hydration breaks and review.",
    "Instructors: Ethan, Frans and Dave McAlinden. Tell the client we have deep, specialized backgrounds in grappling/BJJ, karate/weapons, and wrestling/athletic training.",
    "Planner: Direct the client to the interactive slider. Show them how the budget scale works on a strict $65 rate. Remind them they can request a custom invoice right now in real time.",
    "Next Steps: Encourage parents to register with Upper Borough Martial Arts (UBMA NY) and join our mailing list to stay updated on future seminars and possible open mats."
  ];

  // Practice timer logic
  useEffect(() => {
    let interval: any = null;
    if (isTimerRunning) {
      interval = setInterval(() => {
        setTimerSeconds((prev) => prev + 1);
      }, 1000);
    } else {
      clearInterval(interval);
    }
    return () => clearInterval(interval);
  }, [isTimerRunning]);

  // Keyboard navigation event binding
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (isPrintLayout) return; // Disable keyboard slide nav in print layout
      if (e.key === 'ArrowRight' || e.key === 'Space') {
        e.preventDefault();
        nextSlide();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        prevSlide();
      } else if (e.key === 'Escape' && isFullscreen) {
        setIsFullscreen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentSlideIndex, isFullscreen, isPrintLayout]);

  const nextSlide = () => {
    if (currentSlideIndex < slidesData.length - 1) {
      setCurrentSlideIndex((c) => c + 1);
    }
  };

  const prevSlide = () => {
    if (currentSlideIndex > 0) {
      setCurrentSlideIndex((c) => c - 1);
    }
  };

  const formatTimer = (secs: number) => {
    const m = Math.floor(secs / 60).toString().padStart(2, '0');
    const s = (secs % 60).toString().padStart(2, '0');
    return `${m}:${s}`;
  };

  const resetTimer = () => {
    setTimerSeconds(0);
    setIsTimerRunning(false);
  };

  const toggleFullscreen = () => {
    setIsFullscreen(!isFullscreen);
  };

  // Theme variable map to style classes
  const getThemeClasses = () => {
    switch (presentationTheme) {
      case 'bold-typography':
        return {
          background: 'bg-black text-[#E5E7EB]',
          card: 'bg-[#0E0E0E]/95 border-2 border-brand/65 shadow-2xl shadow-black/100',
          accentColor: 'text-brand',
          indicatorActive: 'bg-brand',
          btnPrimary: 'bg-brand text-black hover:bg-brand-hover font-black uppercase tracking-wider',
          btnOutline: 'border-brand/40 hover:bg-brand/10 text-white font-black uppercase tracking-wider'
        };
      case 'mint-forest':
        return {
          background: 'bg-emerald-950/20 text-emerald-100',
          card: 'bg-emerald-950/90 border border-emerald-800 shadow-emerald-900/50',
          accentColor: 'text-emerald-400',
          indicatorActive: 'bg-emerald-400',
          btnPrimary: 'bg-emerald-500 text-slate-950 hover:bg-emerald-400',
          btnOutline: 'border-emerald-800 hover:bg-emerald-900 text-emerald-300'
        };
      case 'dark-cosmic':
        return {
          background: 'bg-slate-950 text-slate-100',
          card: 'bg-slate-900 border border-slate-800 shadow-slate-900/50',
          accentColor: 'text-cyan-400',
          indicatorActive: 'bg-cyan-400',
          btnPrimary: 'bg-cyan-500 text-slate-950 hover:bg-cyan-400',
          btnOutline: 'border-slate-800 hover:bg-slate-800 text-slate-300'
        };
      case 'classic-light':
      default:
        return {
          background: 'bg-slate-50/40 text-slate-900',
          card: 'bg-white shadow-slate-200/60 border border-slate-100',
          accentColor: 'text-cyan-600',
          indicatorActive: 'bg-slate-900',
          btnPrimary: 'bg-slate-900 text-white hover:bg-slate-800',
          btnOutline: 'border-slate-200 hover:bg-slate-50 text-slate-700'
        };
    }
  };

  const themeStyle = getThemeClasses();

  // Printable layout compilation
  if (isPrintLayout) {
    return (
      <div className="bg-white min-h-screen p-8 max-w-4xl mx-auto space-y-12 text-slate-950 print:p-0">
        <div className="flex justify-between items-center border-b border-slate-200 pb-4 print:hidden">
          <div className="flex items-center gap-2">
            <Info className="text-cyan-600 w-5 h-5 shrink-0" />
            <span className="text-xs font-semibold text-slate-500 font-mono">
              Ready for PDF Export. Press standard <b>Ctrl+P</b> or <b>Cmd+P</b> to print.
            </span>
          </div>

          <button
            id="print-btn-exit"
            onClick={() => setIsPrintLayout(false)}
            className="px-4 py-1.5 rounded-lg border border-slate-300 text-xs font-bold hover:bg-slate-50 cursor-pointer"
          >
            Exit Print Layout
          </button>
        </div>

        {/* Vertical Compilation layout */}
        <div className="space-y-16">
          {slidesData.map((s, idx) => (
            <div key={s.id} className="border border-slate-200 rounded-3xl p-8 page-break-after-always shadow-xs bg-slate-50/30">
              <div className="flex justify-between items-center text-xs font-mono text-slate-400 border-b border-slate-200 pb-4 mb-6">
                <span>UBMA YOUTH SEMINAR PROPOSAL</span>
                <span>SLIDE {idx + 1} / {slidesData.length}</span>
              </div>
              <div className="min-h-[380px] flex flex-col justify-between">
                {s.component()}
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className={`min-h-screen py-4 px-4 sm:px-6 flex flex-col justify-between transition-colors duration-300 ${isPresenterMode ? 'bg-[#0f141d] text-white' : themeStyle.background}`}>
      {/* Top Navigation Frame */}
      <header className="max-w-6xl w-full mx-auto flex flex-col sm:flex-row justify-between items-center gap-2 border-b pb-2 border-slate-200/10 mb-3">
        <div className="flex items-center gap-2">
          <span className="text-xs font-black uppercase tracking-widest text-[#C5A880]">
            UBMA
          </span>
          <span className="text-[10px] text-slate-500 font-mono uppercase tracking-wider hidden sm:inline">
            // Youth Seminar Proposal
          </span>
        </div>

        {/* Deck Toolbar Controllers */}
        <div className="flex items-center gap-2 flex-wrap">
          {/* Theme Option Toggler */}
          <div className="flex items-center gap-1 border border-slate-200 bg-white/80 rounded-lg p-1 text-xs shadow-xs">
            <Sliders className="w-3.5 h-3.5 text-slate-400 ml-1 shrink-0" />
            <select
              id="theme-select"
              value={presentationTheme}
              onChange={(e: any) => setPresentationTheme(e.target.value)}
              className="font-mono text-[10px] font-black bg-transparent text-slate-800 outline-none border-none py-0.5 pr-2 pl-1 cursor-pointer uppercase tracking-wider"
            >
              <option value="bold-typography">Uptown Gold</option>
              <option value="classic-light">Slate Light</option>
              <option value="mint-forest">Mint Teal</option>
              <option value="dark-cosmic">Cosmic Dark</option>
            </select>
          </div>

          {/* Toggle Presenter Companion Panel */}
          <button
            id="btn-toggle-presenter"
            onClick={() => setIsPresenterMode(!isPresenterMode)}
            className={`px-3 py-1.5 rounded-lg border text-xs font-bold flex items-center gap-1.5 cursor-pointer transition-colors ${
              isPresenterMode
                ? 'bg-cyan-500 border-cyan-400 text-slate-950 font-black shadow-xs'
                : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50 hover:border-slate-300 shadow-xs'
            }`}
            title="Shows private logs, pitch notes, and training clock timers"
          >
            <BookOpen className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Presenter Notes</span>
          </button>

          {/* Printable layouts Compilation trigger */}
          <button
            id="btn-print-compile"
            onClick={() => setIsPrintLayout(true)}
            className="p-1.5 px-3 rounded-lg border border-slate-200 bg-white text-slate-600 text-xs font-bold hover:bg-slate-50 hover:border-slate-300 flex items-center gap-1.5 shadow-xs cursor-pointer"
            title="Convert to standard vertical printable pages for PDF Generation"
          >
            <Printer className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Print / PDF</span>
          </button>
        </div>
      </header>

      {/* Main presentation canvas */}
      <main className="max-w-6xl w-full mx-auto flex-1 flex flex-col lg:flex-row items-stretch gap-6 justify-center">
        {/* Presenter Mode Left column: Pitch Notes and Practicing Stopwatch */}
        {isPresenterMode && (
          <motion.aside
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            className="w-full lg:w-1/3 flex flex-col gap-4 bg-slate-900 border border-slate-800 rounded-2xl p-4 text-slate-200 shadow-xl"
          >
            <div className="border-b border-slate-800 pb-3 flex justify-between items-center">
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-cyan-400 animate-pulse" />
                <h4 className="text-xs font-bold uppercase tracking-widest font-mono text-cyan-400">Coaching Pitch Companion</h4>
              </div>

              {/* Reset clock trigger */}
              <button
                id="btn-reset-timer"
                onClick={resetTimer}
                className="text-slate-400 hover:text-white transition-colors"
                title="Reset pitch stopwatch"
              >
                <RotateCcw className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Practical Practice Stopwatch clock */}
            <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 flex items-center justify-between">
              <div>
                <span className="text-[9px] font-mono uppercase tracking-widest text-slate-500 block leading-tight">Pitch Practice Clock</span>
                <span className="text-3xl font-black font-mono text-white tracking-widest block mt-1">
                  {formatTimer(timerSeconds)}
                </span>
              </div>

              <button
                id="btn-toggle-timer"
                onClick={() => setIsTimerRunning(!isTimerRunning)}
                className={`p-3 rounded-lg flex items-center justify-center cursor-pointer transition-colors ${
                  isTimerRunning ? 'bg-amber-500 hover:bg-amber-400 text-slate-950' : 'bg-cyan-500 hover:bg-cyan-400 text-slate-950'
                }`}
                title={isTimerRunning ? 'Pause tracking' : 'Start tracking'}
              >
                {isTimerRunning ? <Pause className="w-4 h-4 shrink-0" /> : <Play className="w-4 h-4 shrink-0" />}
              </button>
            </div>

            {/* Secret Presenter Pitch Notes */}
            <div className="flex-1 flex flex-col justify-between gap-3">
              <div className="space-y-2">
                <span className="text-[10px] font-mono uppercase tracking-widest font-bold text-slate-500 block">Trainer Pitch Directives</span>
                <div className="bg-slate-950/80 p-3.5 rounded-xl border border-slate-800 text-xs text-slate-300 leading-relaxed font-sans italic text-justify min-h-[140px]">
                  "{presenterNotes[currentSlideIndex]}"
                </div>
              </div>

              {/* Dynamic Slides Thumbnail Checklist */}
              <div className="space-y-1.5 border-t border-slate-800 pt-3">
                <span className="text-[10px] font-mono uppercase tracking-widest font-bold text-slate-500 block mb-1">Slide Index Listing</span>
                <div className="grid grid-cols-1 gap-1 max-h-[160px] overflow-y-auto pr-1">
                  {slidesData.map((slide, sIdx) => (
                    <button
                      id={`thumb-nav-${sIdx}`}
                      key={slide.id}
                      onClick={() => setCurrentSlideIndex(sIdx)}
                      className={`text-left p-1.5 pr-2.5 rounded-lg text-xs font-mono flex items-center justify-between border cursor-pointer ${
                        currentSlideIndex === sIdx
                          ? 'bg-cyan-500/10 border-cyan-500/40 text-cyan-400 font-bold'
                          : 'bg-transparent border-transparent hover:bg-slate-800 text-slate-400'
                      }`}
                    >
                      <span className="truncate">0{sIdx + 1}. {slide.category}</span>
                      {currentSlideIndex === sIdx && <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </motion.aside>
        )}

        {/* Central Display slide canvas area */}
        <section className={`flex-1 flex flex-col justify-between border p-6 min-h-[440px] md:min-h-[500px] rounded-3xl ${isPresenterMode ? 'bg-slate-950/50 border-slate-800 shadow-2xl' : themeStyle.card} relative overflow-hidden transition-all duration-300`}>
          {/* Central content fade transition wrapper */}
          <div className="flex-1 flex items-center justify-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentSlideIndex}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.35 }}
                className="w-full h-full flex flex-col justify-between"
              >
                {slidesData[currentSlideIndex].component()}
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Canvas Bottom Slide Controller Rail */}
          <div className="border-t border-slate-100/10 pt-4 mt-5 flex flex-col sm:flex-row justify-between items-center gap-3">
            {/* Direct Category Stamp */}
            <div className="text-[11px] font-mono tracking-widest uppercase font-black text-slate-400 flex items-center gap-1">
              <Sparkles className={`w-3.5 h-3.5 animate-pulse ${presentationTheme === 'bold-typography' ? 'text-brand' : 'text-brand'}`} />
              <span>Section: {slidesData[currentSlideIndex].category}</span>
            </div>

            {/* Nav Arrows & Indicators */}
            <div className="flex items-center gap-4.5">
              <button
                id="slide-nav-prev"
                onClick={prevSlide}
                disabled={currentSlideIndex === 0}
                className={`p-2 rounded-xl border flex items-center justify-center transition-all cursor-pointer ${
                  currentSlideIndex === 0
                    ? 'border-slate-100/5 text-slate-300 opacity-30 cursor-not-allowed'
                    : 'border-slate-200/80 bg-white text-slate-700 hover:bg-slate-50 hover:shadow-xs'
                }`}
                title="Previous Slide (Left Arrow)"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>

              {/* Dynamic Progress Dots */}
              <div className="flex items-center gap-2">
                {slidesData.map((_, dotIdx) => (
                  <button
                    id={`dot-nav-${dotIdx}`}
                    key={dotIdx}
                    onClick={() => setCurrentSlideIndex(dotIdx)}
                    className={`w-2.5 h-2.5 rounded-full transition-all cursor-pointer ${
                      currentSlideIndex === dotIdx
                        ? `${themeStyle.indicatorActive} scale-[1.3] shadow-xs`
                        : 'bg-slate-200 hover:bg-slate-300'
                    }`}
                    title={`Jump to slide ${dotIdx + 1}`}
                  />
                ))}
              </div>

              <button
                id="slide-nav-next"
                onClick={nextSlide}
                disabled={currentSlideIndex === slidesData.length - 1}
                className={`p-2 rounded-xl border flex items-center justify-center transition-all cursor-pointer ${
                  currentSlideIndex === slidesData.length - 1
                    ? 'border-slate-100/5 text-slate-300 opacity-30 cursor-not-allowed'
                    : 'border-slate-200/80 bg-white text-slate-700 hover:bg-slate-50 hover:shadow-xs'
                }`}
                title="Next Slide (Right Arrow or Spacebar)"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>

            {/* Relative numeric scale indicator */}
            <div className="text-xs font-mono text-slate-400">
              <span className={`font-black ${presentationTheme === 'classic-light' ? 'text-slate-700' : 'text-white'}`}>{currentSlideIndex + 1}</span> / {slidesData.length}
            </div>
          </div>
        </section>
      </main>

      {/* Page Footer copyrights safety labels */}
      <footer className="max-w-6xl w-full mx-auto text-center border-t border-slate-200/40 pt-4 mt-6 flex flex-col md:flex-row justify-between items-center text-[10px] font-mono text-slate-400 gap-2">
        <div>
          <span>© 2026 UBMA. All Rights Reserved.</span>
        </div>
        <div className="flex gap-4">
          <span>Ages 5 - 17 Coaching Approved</span>
          <span>Zero-Risk Liability Protection Policy</span>
        </div>
      </footer>
    </div>
  );
}

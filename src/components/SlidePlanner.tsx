import { Calculator, DollarSign, Calendar, ArrowRight, ShieldCheck } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useState, useEffect, FormEvent } from 'react';
import { Inquiry } from '../types';

export default function SlidePlanner() {
  // Calculator state
  const [students, setStudents] = useState<number>(20);
  const [ageGroup, setAgeGroup] = useState<string>('Ages 8-12 (Primary)');
  const [focusArea, setFocusArea] = useState<string>('Confidence & Boundary Skills');

  // Contact Form State
  const [schoolName, setSchoolName] = useState('');
  const [contactName, setContactName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [preferredDate, setPreferredDate] = useState('');
  const [specialNotes, setSpecialNotes] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  // Inquiry storage
  const [inquiries, setInquiries] = useState<Inquiry[]>([]);
  const [showSuccess, setShowSuccess] = useState(false);
  const [latestInquiry, setLatestInquiry] = useState<Inquiry | null>(null);

  // Load inquiries from localStorage on mount
  useEffect(() => {
    try {
      const stored = localStorage.getItem('seminar_inquiries');
      if (stored) {
        setInquiries(JSON.parse(stored));
      }
    } catch (e) {
      console.error('Error reading localStorage', e);
    }
  }, []);

  const pricePerStudent = 65;
  const totalCost = students * pricePerStudent;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!schoolName || !contactName || !email) {
      setErrorMsg('Required fields are missing! Please fill in School, Coordinator Name, and Email.');
      return;
    }

    setErrorMsg('');

    const newInquiry: Inquiry = {
      id: Math.random().toString(36).substring(2, 11),
      schoolName,
      contactName,
      email,
      phone,
      targetAgeGroup: ageGroup,
      estimatedStudents: students,
      preferredDate: preferredDate || 'TBD',
      specialNotes,
      timestamp: new Date().toLocaleDateString()
    };

    const updated = [newInquiry, ...inquiries];
    setInquiries(updated);
    try {
      localStorage.setItem('seminar_inquiries', JSON.stringify(updated));
    } catch (err) {
      console.error(err);
    }

    setLatestInquiry(newInquiry);
    setShowSuccess(true);

    // Reset fields
    setSchoolName('');
    setContactName('');
    setEmail('');
    setPhone('');
    setPreferredDate('');
    setSpecialNotes('');
  };

  const clearSuccess = () => {
    setShowSuccess(false);
    setLatestInquiry(null);
  };

  return (
    <div className="flex flex-col h-full w-full max-w-6xl mx-auto py-3 px-4 justify-between">
      {/* Header section */}
      <div className="space-y-1 mb-2 text-center lg:text-left">
        <span className="text-xs uppercase tracking-widest font-mono text-brand font-black">Proposal Calculator</span>
        <h2 className="text-3xl font-black text-white tracking-tight uppercase">Booking & Estimation Planner</h2>
        <p className="text-sm text-slate-300 max-w-2xl font-medium">
          Estimate budget parameters for a custom 2-hour Youth Seminar at $65 per participant, select target focus options, and register interest instantly.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch flex-1">
        {/* Left Side: Budget Calculator & Parameter Selection */}
        <div className="col-span-1 lg:col-span-5 flex flex-col justify-center space-y-4">
          <div className="border-4 border-brand bg-[#141416]/90 p-5 space-y-4 shadow-2xl text-white">
            <h3 className="text-xs font-black text-brand uppercase tracking-widest flex items-center gap-1.5 border-b border-white/10 pb-2 font-mono">
              <Calculator className="w-4 h-4 text-brand" />
              Budget Cost Estimator
            </h3>

            {/* Slider for participant count */}
            <div className="space-y-1.5">
              <div className="flex justify-between items-center text-xs uppercase tracking-wider font-extrabold font-mono">
                <span className="text-slate-300">Participants:</span>
                <span className="font-extrabold text-brand text-sm">{students} Kids</span>
              </div>
              <input
                id="students-range"
                type="range"
                min="5"
                max="60"
                value={students}
                onChange={(e) => setStudents(parseInt(e.target.value))}
                className="w-full h-2 bg-white/10 rounded-none appearance-none cursor-pointer accent-brand"
              />
              <div className="flex justify-between text-[9px] text-slate-400 font-mono uppercase font-black tracking-widest">
                <span>Min: 5</span>
                <span>Ideal: 15 - 30</span>
                <span>Max: 60</span>
              </div>
            </div>

            {/* Price Calculations Indicator */}
            <div className="bg-white border-2 border-brand p-3.5 flex justify-between items-center text-black shadow-lg">
              <div>
                <span className="text-[9px] text-slate-500 font-mono uppercase font-black block leading-none">Rate Formula</span>
                <span className="text-xs font-black text-zinc-950 block mt-1 uppercase tracking-wider">{students} × $65.00</span>
              </div>

              <div className="text-right">
                <span className="text-[9px] text-slate-500 font-mono uppercase font-black block leading-none">Proposed Budget</span>
                <span className="text-xl font-black text-brand font-mono flex items-center justify-end leading-none mt-1">
                  <DollarSign className="w-4 h-4 text-brand" />
                  {totalCost}.00
                </span>
              </div>
            </div>

            {/* Core Age Group Selector */}
            <div className="grid grid-cols-1 gap-3 pt-1">
              <div>
                <label className="text-[10px] font-mono uppercase tracking-widest text-slate-300 block mb-1">Target Age Cohort</label>
                <select
                  id="planner-age"
                  value={ageGroup}
                  onChange={(e) => setAgeGroup(e.target.value)}
                  className="w-full p-2 bg-black border border-white/10 text-white rounded-none text-xs font-black uppercase tracking-wider focus:outline-none focus:border-brand cursor-pointer"
                >
                  <option>Ages 5-7 (Tiny Tigers & Grapplers)</option>
                  <option>Ages 8-12 (Primary Empowerment)</option>
                  <option>Ages 13-17 (Youth Defenses)</option>
                </select>
              </div>

              <div>
                <label className="text-[10px] font-mono uppercase tracking-widest text-slate-300 block mb-1">Primary Pedagogy Accent</label>
                <select
                  id="planner-focus"
                  value={focusArea}
                  onChange={(e) => setFocusArea(e.target.value)}
                  className="w-full p-2 bg-black border border-white/10 text-white rounded-none text-xs font-black uppercase tracking-wider focus:outline-none focus:border-brand cursor-pointer"
                >
                  <option>Confidence & Boundary Skills (Recommended)</option>
                  <option>De-escalation & Self-Protection Focus</option>
                  <option>Brazilian Jiu-Jitsu Ground Leverage Focus</option>
                  <option>Striking Fundamentals & Circuit Conditioning</option>
                </select>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side: Interactive Request Form */}
        <div className="col-span-1 lg:col-span-7 flex flex-col justify-center">
          <div className="border-4 border-brand p-5 bg-white text-black shadow-2xl relative overflow-hidden h-full flex flex-col justify-between">
            <AnimatePresence mode="wait">
              {!showSuccess ? (
                <motion.form
                  key="form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onSubmit={handleSubmit}
                  className="space-y-3 flex-1 flex flex-col justify-between"
                >
                  <div className="space-y-3">
                    <h4 className="text-xs font-black uppercase tracking-widest text-black flex items-center gap-1.5 border-b border-black/10 pb-1.5 leading-none">
                      <Calendar className="w-4 h-4 text-brand" />
                      Request Seminar Proposal Details
                    </h4>

                    {errorMsg && (
                      <div className="p-2 border border-brand bg-brand/10 text-brand text-[10px] uppercase font-black tracking-wider rounded-none">
                        ⚠️ {errorMsg}
                      </div>
                    )}

                    {/* School & Contact Grids */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      <div>
                        <label className="text-[9px] uppercase font-mono tracking-widest font-black text-slate-500 block mb-1">Group / School Name *</label>
                        <input
                          id="planner-school"
                          type="text"
                          required
                          placeholder="e.g. Schechter Bergen PTA"
                          value={schoolName}
                          onChange={(e) => setSchoolName(e.target.value)}
                          className="w-full p-2 border-2 border-black bg-black/5 text-black text-xs font-bold uppercase tracking-tight focus:outline-none focus:border-brand placeholder-slate-400"
                        />
                      </div>

                      <div>
                        <label className="text-[9px] uppercase font-mono tracking-widest font-black text-slate-500 block mb-1">Contact Coordinator *</label>
                        <input
                          id="planner-contact"
                          type="text"
                          required
                          placeholder="e.g. Jessica Miller"
                          value={contactName}
                          onChange={(e) => setContactName(e.target.value)}
                          className="w-full p-2 border-2 border-black bg-black/5 text-black text-xs font-bold uppercase tracking-tight focus:outline-none focus:border-brand placeholder-slate-400"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                      <div className="md:col-span-2">
                        <label className="text-[9px] uppercase font-mono tracking-widest font-black text-slate-500 block mb-1">Email *</label>
                        <input
                          id="planner-email"
                          type="email"
                          required
                          placeholder="j.miller@example.com"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          className="w-full p-2 border-2 border-black bg-black/5 text-black text-xs font-bold uppercase tracking-tight focus:outline-none focus:border-brand placeholder-slate-400"
                        />
                      </div>

                      <div>
                        <label className="text-[9px] uppercase font-mono tracking-widest font-black text-slate-500 block mb-1">Preferred Date</label>
                        <input
                          id="planner-date"
                          type="date"
                          value={preferredDate}
                          onChange={(e) => setPreferredDate(e.target.value)}
                          className="w-full p-2 border-2 border-black bg-black/5 text-black text-xs font-bold uppercase tracking-tight focus:outline-none focus:border-brand placeholder-slate-400"
                        />
                      </div>
                    </div>

                    {/* Special requests/Notes */}
                    <div>
                      <label className="text-[9px] uppercase font-mono tracking-widest font-black text-slate-500 block mb-1">Pedagogical Requests & Medical Considerations</label>
                      <textarea
                        id="planner-notes"
                        rows={2}
                        placeholder="Please note any sensory accommodations or specific behavioral goals desired for this session."
                        value={specialNotes}
                        onChange={(e) => setSpecialNotes(e.target.value)}
                        className="w-full p-2 border-2 border-black bg-black/5 text-black text-xs font-bold uppercase tracking-tight focus:outline-none focus:border-brand placeholder-slate-400"
                      />
                    </div>
                  </div>

                  <div className="pt-2">
                    <button
                      id="planner-btn-submit"
                      type="submit"
                      className="w-full py-2.5 bg-brand hover:bg-brand-hover text-xs font-black uppercase tracking-wider text-black shadow-lg transition-colors flex items-center justify-center gap-1.5 cursor-pointer shadow-brand/25"
                    >
                      Receive Formal Seminar Proposal
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </motion.form>
              ) : (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  className="text-center py-6 flex flex-col h-full justify-between items-center"
                >
                  <div className="space-y-3">
                    <div className="w-12 h-12 bg-black text-brand flex items-center justify-center mx-auto mb-2">
                      <ShieldCheck className="w-7 h-7" />
                    </div>

                    <h4 className="text-md font-black uppercase tracking-tight text-black leading-none">Seminar Request Registered!</h4>
                    <p className="text-xs text-slate-600 max-w-sm mx-auto leading-relaxed font-semibold">
                      Thank you, <span className="font-extrabold text-black">{latestInquiry?.contactName}</span>. We have generated a custom proposal estimation receipt for <span className="font-extrabold text-black">{latestInquiry?.schoolName}</span>. Let’s bring this seminar to life!
                    </p>

                    {/* Interactive Receipt */}
                    <div className="bg-black/5 border-2 border-black p-4 text-left max-w-sm mx-auto space-y-2.5 mt-2">
                      <p className="text-[10px] font-mono tracking-widest text-brand border-b border-black/10 pb-1.5 text-center font-black uppercase">
                        SEMINAR ESTIMATION PROPOSAL
                      </p>
                      <div className="grid grid-cols-2 text-xs font-mono uppercase text-black font-extrabold leading-relaxed">
                        <span className="text-slate-500 font-bold">Target Cohort:</span>
                        <span className="text-black text-right truncate">{latestInquiry?.targetAgeGroup.split(' ')[0]}</span>

                        <span className="text-slate-500 font-bold">Total Kids:</span>
                        <span className="text-black text-right">{latestInquiry?.estimatedStudents} Attendees</span>

                        <span className="text-slate-500 font-bold">Rate / Kid:</span>
                        <span className="text-black text-right">$65.00</span>

                        <span className="text-slate-500 font-bold">Total rate:</span>
                        <span className="text-brand text-right font-black">${latestInquiry ? latestInquiry.estimatedStudents * 65 : 0}.00</span>

                        <span className="text-slate-500 font-bold">Target Date:</span>
                        <span className="text-black text-right">{latestInquiry?.preferredDate || 'TBD'}</span>
                      </div>
                    </div>
                  </div>

                  <div className="pt-4">
                    <button
                      id="planner-btn-another"
                      onClick={clearSuccess}
                      className="px-4 py-2 border-2 border-black bg-black text-white hover:bg-zinc-800 text-xs font-black uppercase tracking-widest cursor-pointer"
                    >
                      Make Another Proposal
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
}

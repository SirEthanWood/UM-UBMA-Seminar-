import React, { useState } from 'react';
import { Mail, Calendar, Sparkles, CheckCircle2, ArrowRight, ShieldCheck, HelpCircle } from 'lucide-react';
import { motion } from 'motion/react';

export default function SlideNextSteps() {
  const [email, setEmail] = useState('');
  const [isSubscribed, setIsSubscribed] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !email.includes('@')) {
      setErrorMsg('Please enter a valid email address.');
      return;
    }
    setErrorMsg('');
    setIsSubscribed(true);
  };

  return (
    <div className="flex flex-col h-full w-full max-w-5xl mx-auto py-6 px-6 justify-center">
      {/* Title Header */}
      <div className="text-center space-y-3 mb-8">
        <span className="text-xs uppercase tracking-widest font-mono text-brand font-black">Continuing The Journey</span>
        <h2 className="text-3xl sm:text-4xl font-black text-white uppercase tracking-tight">Next Steps After Seminar</h2>
        <p className="text-sm text-slate-300 max-w-2xl mx-auto font-semibold leading-relaxed">
          Carry the momentum forward. Learn how to progress your child's skills, maintain safety habits, and join our active training family.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch pb-4">
        {/* Left Column: Upper Borough Martial Arts Info */}
        <div className="lg:col-span-7 space-y-6 flex flex-col justify-between">
          <div className="space-y-5">
            <div className="border-l-4 border-brand pl-4 py-1">
              <h3 className="text-xl font-bold uppercase tracking-wide text-white">
                Register with Upper Borough Martial Arts
              </h3>
              <p className="text-slate-400 text-xs font-mono tracking-widest mt-0.5 lowercase">
                your pathway to consistent progress
              </p>
            </div>

            <p className="text-sm text-slate-300 leading-relaxed font-semibold">
              The journey of self-defense, somatic safety, and physical confidence is built on consistent practice. 
              The ultimate next step after your seminar is to transition into our core classes.
            </p>

            {/* Opportunities List */}
            <div className="space-y-4 pt-2">
              <div className="flex gap-3 items-start">
                <div className="w-8 h-8 rounded-full bg-brand/10 border border-brand/20 text-brand flex items-center justify-center shrink-0 mt-0.5">
                  <Sparkles className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-xs font-black uppercase tracking-wider text-white">Consistent Seminars</h4>
                  <p className="text-slate-400 text-xs mt-0.5 leading-relaxed font-semibold">
                    Get priority invites to upcoming, topic-specific de-escalation, grappling foundations, and self-protection seminars.
                  </p>
                </div>
              </div>

              <div className="flex gap-3 items-start">
                <div className="w-8 h-8 rounded-full bg-brand/10 border border-brand/20 text-brand flex items-center justify-center shrink-0 mt-0.5">
                  <Calendar className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-xs font-black uppercase tracking-wider text-white">Possible Open Mats</h4>
                  <p className="text-slate-400 text-xs mt-0.5 leading-relaxed font-semibold">
                    Participate in structured, parent-supervised community open mats. A great chance for kids to play, build bonds, and practice under experienced eye.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Quick FAQ footer */}
          <div className="border-t border-white/10 pt-4 flex items-center gap-3 text-xs text-slate-400">
            <ShieldCheck className="w-4 h-4 text-brand shrink-0" />
            <span className="font-semibold">All classes are held under strict expert oversight focusing on safety first.</span>
          </div>
        </div>

        {/* Right Column: Mailing List Form */}
        <div className="lg:col-span-5 flex items-center justify-center">
          <div className="border-4 border-brand bg-white text-black p-6 shadow-2xl w-full relative overflow-hidden flex flex-col justify-between h-full min-h-[300px]">
            {/* Design accents */}
            <div className="absolute top-0 right-0 w-16 h-16 bg-brand transform rotate-45 translate-x-8 -translate-y-8" />
            
            {!isSubscribed ? (
              <form onSubmit={handleSubmit} className="space-y-5 h-full flex flex-col justify-between">
                <div className="space-y-3">
                  <div className="flex items-center gap-3 border-b border-black/10 pb-3">
                    <div className="w-8 h-8 bg-black text-brand flex items-center justify-center">
                      <Mail className="w-4.5 h-4.5" />
                    </div>
                    <div>
                      <p className="text-[9px] uppercase font-mono tracking-widest text-slate-500 font-extrabold leading-none">JOIN THE LIST</p>
                      <p className="text-black text-sm font-black mt-1 uppercase tracking-tight leading-none">Keep In Touch</p>
                    </div>
                  </div>

                  <p className="text-xs text-slate-800 leading-normal font-semibold">
                    The absolute only step needed to stay updated is joining our list. Receive direct notifications for registration, future open mats, and seminar dates.
                  </p>

                  <div className="space-y-1.5 pt-2">
                    <label htmlFor="student-email" className="text-[10px] font-mono tracking-wider font-extrabold uppercase text-slate-500 block">
                      Email Address
                    </label>
                    <input
                      id="student-email"
                      type="email"
                      placeholder="parent@example.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full bg-slate-50 border-2 border-black p-2.5 text-xs font-semibold focus:outline-none focus:border-brand placeholder:text-zinc-400"
                    />
                    {errorMsg && (
                      <p className="text-[10px] font-bold text-red-600 bg-red-50 p-1.5 border border-red-200">
                        {errorMsg}
                      </p>
                    )}
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full bg-black text-white hover:bg-brand hover:text-black font-black uppercase text-xs tracking-widest py-3 px-4 flex items-center justify-center gap-2 transition-all mt-4"
                >
                  <span>Subscribe Now</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </form>
            ) : (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-6 flex flex-col items-center justify-center h-full space-y-4"
              >
                <div className="w-12 h-12 bg-black text-brand rounded-full flex items-center justify-center shadow-md">
                  <CheckCircle2 className="w-7 h-7" />
                </div>
                <div className="space-y-1.5">
                  <h4 className="text-md font-black uppercase tracking-tight text-black">You're on the list!</h4>
                  <p className="text-xs text-zinc-700 leading-relaxed font-semibold max-w-xs mx-auto">
                    Thank you! We've registered <span className="font-extrabold text-black block truncate">{email}</span> to stay updated with Upper Borough Martial Arts (UBMA NY) for future seminars and open mat schedules.
                  </p>
                </div>
                <button
                  onClick={() => {
                    setIsSubscribed(false);
                    setEmail('');
                  }}
                  className="text-[9px] font-mono font-black uppercase tracking-wider text-slate-500 hover:text-black underline pt-2"
                >
                  Sign Up Another Email
                </button>
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

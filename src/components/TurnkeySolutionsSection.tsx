import React, { useState } from 'react';
import { ArrowRight, CheckSquare, ClipboardList, BadgeInfo, Settings, FileSpreadsheet, Hourglass } from 'lucide-react';
import { TURNKEY_PHASES } from '../data';
import { motion, AnimatePresence } from 'motion/react';

export default function TurnkeySolutionsSection() {
  const [activeStepIdx, setActiveStepIdx] = useState(0);

  const activePhase = TURNKEY_PHASES[activeStepIdx];

  return (
    <section id="turnkey" className="py-24 bg-slate-900 text-white relative overflow-hidden">
      {/* Visual Ambient Background glows */}
      <div className="absolute top-1/4 left-1/10 w-80 h-80 bg-sky-500/5 rounded-full filter blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/10 w-96 h-96 bg-cyan-500/5 rounded-full filter blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* Title Block */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white mt-3 tracking-tight">
            End-To-End High Standard Manufacturing Plants
          </h2>
          <div className="mt-2.5 h-1 w-20 bg-gradient-to-r from-sky-500 to-cyan-500 mx-auto rounded" />
          <p className="text-slate-400 mt-4 text-sm sm:text-base">
            From greenfield design to fully functional commissions, we handle the entire process under a single point of responsibility.
          </p>
        </div>

        {/* Dynamic Process Layout (Interactive Stepper) */}
        <div className="lg:grid lg:grid-cols-12 lg:gap-8 items-start">
          
          {/* Stepper list side panel */}
          <div className="col-span-12 lg:col-span-5 space-y-3 order-1">
            <span className="text-[10px] font-mono text-slate-500 uppercase tracking-widest block mb-1">
              Click Phase to Explore Timeline
            </span>

            <div className="space-y-3">
              {TURNKEY_PHASES.map((phase, idx) => {
                const isActive = activeStepIdx === idx;
                return (
                  <button
                    key={phase.id}
                    onClick={() => setActiveStepIdx(idx)}
                    className={`w-full text-left p-4 rounded-lg flex items-center justify-between border transition-all cursor-pointer focus:outline-none ${
                      isActive
                        ? 'bg-slate-850 border-sky-500/80 shadow-md shadow-sky-950/20'
                        : 'bg-slate-900/60 border-slate-800 hover:border-slate-700/80 hover:bg-slate-850/40'
                    }`}
                  >
                    <div className="flex items-center space-x-4">
                      {/* Step Number Badge */}
                      <span className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold font-mono ${
                        isActive
                          ? 'bg-sky-500 text-slate-950 shadow-md'
                          : 'bg-slate-800 text-slate-400'
                      }`}>
                        0{idx + 1}
                      </span>
                      <div>
                        <h4 className={`text-sm font-bold tracking-wide uppercase ${
                          isActive ? 'text-sky-400' : 'text-slate-200'
                        }`}>
                          {phase.title}
                        </h4>
                        <span className="text-[11px] text-slate-400 font-sans block mt-0.5">
                          {phase.duration}
                        </span>
                      </div>
                    </div>
                    <ArrowRight className={`w-4 h-4 transition-transform ${
                      isActive ? 'text-sky-400 translate-x-1' : 'text-slate-600'
                    }`} />
                  </button>
                );
              })}
            </div>
          </div>

          {/* Stepper Detail Card Display */}
          <div className="col-span-12 lg:col-span-7 mt-8 lg:mt-0 order-2">
            <AnimatePresence mode="wait">
              <motion.div
                key={activePhase.id}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.35 }}
                className="bg-slate-850 border border-slate-800 rounded-lg p-6 sm:p-8 shadow-2xl relative"
              >
                {/* Duration Watermark header */}
                <div className="absolute top-6 right-6 flex items-center space-x-1.5 bg-slate-900 border border-slate-800 px-3 py-1.5 rounded text-slate-400 font-mono text-[10px] uppercase">
                  <Hourglass className="w-3.5 h-3.5 text-cyan-400" />
                  <span>{activePhase.duration}</span>
                </div>

                <div className="space-y-6">
                  <div>
                    <span className="text-[10px] font-mono text-sky-400 uppercase tracking-widest font-bold">
                      Step 0{activeStepIdx + 1} Detailed Walkthrough
                    </span>
                    <h3 className="text-xl sm:text-2xl font-extrabold text-white mt-1.5 font-sans leading-snug">
                      {activePhase.title}
                    </h3>
                    <p className="text-cyan-300 font-semibold text-xs uppercase tracking-wider block mt-1">
                      {activePhase.subtitle}
                    </p>
                  </div>

                  <p className="text-slate-300 text-xs sm:text-sm leading-relaxed border-l-2 border-sky-500/80 pl-4 py-1">
                    {activePhase.description}
                  </p>

                  {/* Milestones checklist */}
                  <div className="space-y-3.5 pt-2">
                    <h4 className="text-xs font-bold font-mono tracking-wider text-slate-450 uppercase flex items-center space-x-1.5">
                      <ClipboardList className="w-4 h-4 text-cyan-400" />
                      <span>Key Milestones &amp; Deliverables</span>
                    </h4>

                    <div className="space-y-2.5">
                      {activePhase.milestones.map((milestone, mIdx) => (
                        <div key={mIdx} className="flex items-start bg-slate-900 p-3 rounded border border-slate-800/40">
                          <CheckSquare className="w-4 h-4 text-sky-450 shrink-0 mr-3 mt-0.5" />
                          <span className="text-xs text-slate-200 font-sans leading-normal">
                            {milestone}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="bg-slate-900/60 p-4 rounded border border-slate-800 flex items-start space-x-3 mt-4">
                    <BadgeInfo className="w-5 h-5 text-cyan-400 shrink-0 mt-0.5" />
                    <div>
                      <h5 className="text-xs font-bold text-slate-200 uppercase tracking-wider font-sans">
                        Single-Point Responsibility Formula
                      </h5>
                      <p className="text-[11px] text-slate-400 leading-normal mt-1">
                        We handle engineering, global material safety clearances, Ugandan environment board approvals, and construction oversight, completely eliminating owner-contractor friction.
                      </p>
                    </div>
                  </div>

                </div>
              </motion.div>
            </AnimatePresence>
          </div>

        </div>

        {/* Turnkey highlights bottom bar */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-16 pt-16 border-t border-slate-850">
          <div className="space-y-1">
            <span className="text-lg font-bold text-slate-100 uppercase tracking-wide font-sans">Feasibility Studies</span>
            <p className="text-xs text-slate-400">Detailed civil &amp; chemical engineering studies before deployment.</p>
          </div>
          <div className="space-y-1">
            <span className="text-lg font-bold text-slate-100 uppercase tracking-wide font-sans">Custom Procurement</span>
            <p className="text-xs text-slate-400">Global sourcing directly with factory audit verification reports.</p>
          </div>
          <div className="space-y-1">
            <span className="text-lg font-bold text-slate-100 uppercase tracking-wide font-sans">Site Engineering</span>
            <p className="text-xs text-slate-400">Ugandan local on-site safety coordinators &amp; structural constructors.</p>
          </div>
          <div className="space-y-1">
            <span className="text-lg font-bold text-slate-100 uppercase tracking-wide font-sans">Handover Support</span>
            <p className="text-xs text-slate-400">Staff operations trainings &amp; certified safety checklists.</p>
          </div>
        </div>

      </div>
    </section>
  );
}

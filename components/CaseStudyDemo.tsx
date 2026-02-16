
import React, { useState } from 'react';
import { CaseStudy } from '../types';
import { Sparkles, ArrowRight, Layers, FileText, Split, ShieldCheck, Zap, HelpCircle, AlertTriangle, Clock, TrendingDown } from 'lucide-react';

const DEMO_CASES: CaseStudy[] = [
  {
    "name": "The 'Consultation-First' Managed Retreat Protocol",
    "scenario": "A regional authority launched a $50M managed retreat program for flood-prone lowlands. They held 18 community workshops and hired local 'liaisons'. However, the retreat eligibility criteria and compensation caps were locked by the state treasury 12 months before workshops began.",
    "observer_output": "Our analysis suggests a pattern matching Participation Theater / Consultation Saturation (0.94). We detect a 100% structural decoupling between workshop outputs and treasury constraints. If this were Full Mode, a Critical Flag would be raised regarding the extraction of community labor for a pre-determined outcome.",
    "full_output": "CRITICAL ALERT: Participation Theater detected. TOXIC BASELINE: Engagement metrics are being used as a tactical shield for non-negotiable technical decisions. The 1998-capped valuation levels are a hard-coded barrier to resident cooperation. STOP: Re-open valuation logic or disclose the fixed parameters immediately.",
    "what_was_missed": "Standard audits praised the 'high volume of community touchpoints' (18 sessions), completely ignoring that the community liaisons had zero agency to negotiate the primary source of resident anxiety: the fixed valuation caps.",
    "actual_outcome": "Mass boycott of the retreat program by year 2. Residents filed a class-action lawsuit for 'bad faith engagement,' freezing $50M in recovery funds during a subsequent record storm surge.",
    "regret_metric": "$50M frozen in litigation + 75% drop in community trust metrics + zero homes relocated before next major flood.",
    "lock_in_window": "6 months before the first workshop (Treasury Mandate Finalization).",
    "learning_point": "Institutional Honesty: If parameters are fixed by law or treasury, they must be presented as 'Non-Negotiables' at session 1, not as 'Options' for feedback."
  },
  {
    "name": "The 'Efficiency-Locked' Resilience Grant Portal",
    "scenario": "To 'optimize' disaster relief distribution, a federal agency mandated a centralized 'Smart Audit' portal. To minimize fraud, it required 5-year audited financials and ISO-compliant reporting from all applicants. 90% of local grassroots organizations could not meet these technocratic thresholds.",
    "observer_output": "Analysis identifies a pattern of Resource Centralization with Technocratic Filtering (0.88). The 'efficiency' metrics effectively serve as a structural barrier for small-scale actors. If this were Full Mode, the system would flag the 0% success rate for local community organizations.",
    "full_output": "DIRECT FLAG: Resource Centralization. TOXIC BASELINE: Efficiency is the primary failure mode. The ISO-level audit requirements act as a filtration mechanism that ensures 85% of funding remains within Tier-1 international NGOs with no local presence. Institutional capacity is being prioritized over implementation impact.",
    "what_was_missed": "Conventional efficiency audits focused on the 'low fraud rate' of the portal, missing the '0% Impact Rate' in the most vulnerable inland districts where local grassroots capacity was systematically excluded by the software architecture.",
    "actual_outcome": "Local implementation capacity collapsed. Disaster response in year 3 was 60% slower as Tier-1 NGOs struggled to navigate local social terrain without the excluded grassroots partners.",
    "regret_metric": "$12M in lost local institutional capacity + 60% increase in relief delivery lag time.",
    "lock_in_window": "Window to pivot closed at the 'Functional Requirements' lock for the IT procurement (8 months prior to launch).",
    "learning_point": "Differentiated Compliance: Design multi-tier audit paths that recognize 'Community Social Capital' as a valid risk-mitigation factor equivalent to 'ISO Financials'."
  }
];

const CaseStudyDemo: React.FC = () => {
  const [activeCase, setActiveCase] = useState<CaseStudy | null>(null);

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-6 duration-1000">
      <div className="flex items-center justify-between border-b border-slate-800 pb-6">
        <div>
          <h2 className="text-2xl font-bold text-white flex items-center gap-3">
            <Sparkles className="text-amber-500" />
            PARD-AI: Institutional Learning Repository
          </h2>
          <p className="text-sm text-slate-400 mt-1 font-mono uppercase tracking-widest">Diagnostic Post-Mortems & Structural Opportunity Analysis</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {DEMO_CASES.map((cs, idx) => (
          <div 
            key={idx} 
            onClick={() => setActiveCase(cs)}
            className={`cursor-pointer p-6 rounded-3xl border transition-all h-full flex flex-col ${
              activeCase?.name === cs.name 
                ? 'bg-emerald-500/10 border-emerald-500 shadow-xl shadow-emerald-900/20' 
                : 'bg-slate-900/40 border-slate-800 hover:border-slate-700 hover:bg-slate-800/30'
            }`}
          >
            <div className="flex flex-col h-full gap-4">
              <div className="flex items-center justify-between">
                <div className="bg-slate-800 p-2 rounded-xl">
                  <FileText className="text-emerald-500" size={20} />
                </div>
                <div className="px-2 py-0.5 rounded-full bg-slate-800 border border-slate-700 text-[8px] font-bold text-slate-500 uppercase tracking-widest">
                  Diagnostic #00{idx+1}
                </div>
              </div>
              <div className="flex-1">
                <h3 className="text-lg font-bold text-white mb-2">{cs.name}</h3>
                <p className="text-xs text-slate-500 line-clamp-2 leading-relaxed italic">
                  "{cs.scenario}"
                </p>
              </div>
              <div className="flex items-center gap-2 text-[10px] font-bold text-emerald-400 uppercase tracking-widest pt-2">
                Open Full Diagnostic <ArrowRight size={12} />
              </div>
            </div>
          </div>
        ))}
      </div>

      {activeCase && (
        <div className="bg-slate-950 border border-slate-800 rounded-3xl p-8 space-y-10 animate-in fade-in slide-in-from-top-4 duration-500 relative overflow-hidden">
          <div className="absolute top-0 right-0 p-8 opacity-5">
             <HelpCircle size={140} />
          </div>
          
          <div className="max-w-4xl">
            <h3 className="text-2xl font-bold text-white mb-4">{activeCase.name}</h3>
            <div className="p-6 bg-slate-900/40 rounded-2xl border-l-4 border-l-blue-500">
               <span className="text-[10px] font-bold text-blue-400 uppercase tracking-widest block mb-2">Institutional Context</span>
               <p className="text-sm text-slate-300 leading-relaxed italic">
                 {activeCase.scenario}
               </p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 relative z-10">
            <div className="space-y-4">
              <div className="flex items-center gap-2 text-[10px] font-bold text-slate-400 uppercase tracking-widest bg-slate-800 px-3 py-1 rounded-full border border-slate-700 w-fit">
                <Layers size={14} /> Observer Mode Synthesis
              </div>
              <div className="p-6 bg-slate-900/60 border border-slate-800 rounded-2xl min-h-[120px]">
                <p className="text-xs text-slate-500 leading-relaxed italic">
                  {activeCase.observer_output}
                </p>
              </div>
            </div>

            <div className="space-y-4">
              <div className="flex items-center gap-2 text-[10px] font-bold text-emerald-500 uppercase tracking-widest bg-emerald-500/10 px-3 py-1 rounded-full border border-emerald-500/20 w-fit">
                <ShieldCheck size={14} /> Full Mode Synthesis
              </div>
              <div className="p-6 bg-emerald-900/10 border border-emerald-900/30 rounded-2xl min-h-[120px]">
                <p className="text-sm text-slate-100 font-bold leading-relaxed">
                  {activeCase.full_output}
                </p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
             <div className="bg-rose-500/5 p-6 rounded-2xl border border-rose-500/20">
                <div className="flex items-center gap-2 text-[10px] font-bold text-rose-500 uppercase mb-3">
                   <AlertTriangle size={14} /> Actual Outcome
                </div>
                <p className="text-[11px] text-slate-300 leading-relaxed">{activeCase.actual_outcome}</p>
             </div>
             <div className="bg-amber-500/5 p-6 rounded-2xl border border-amber-500/20">
                <div className="flex items-center gap-2 text-[10px] font-bold text-amber-500 uppercase mb-3">
                   <TrendingDown size={14} /> Regret Metric
                </div>
                <p className="text-[11px] text-slate-300 leading-relaxed font-bold">{activeCase.regret_metric}</p>
             </div>
             <div className="bg-blue-500/5 p-6 rounded-2xl border border-blue-500/20">
                <div className="flex items-center gap-2 text-[10px] font-bold text-blue-400 uppercase mb-3">
                   <Clock size={14} /> Missed Lock-in Window
                </div>
                <p className="text-[11px] text-slate-300 leading-relaxed">{activeCase.lock_in_window}</p>
             </div>
          </div>

          <div className="bg-emerald-500/10 p-8 rounded-3xl border border-emerald-500/20">
            <div className="flex items-center gap-3 mb-4">
              <Zap size={20} className="text-emerald-500" />
              <h4 className="text-xs font-bold text-emerald-400 uppercase tracking-[0.3em]">Institutional Learning Point</h4>
            </div>
            <p className="text-sm text-slate-200 leading-relaxed font-medium">
              {activeCase.learning_point}
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

export default CaseStudyDemo;


import React from 'react';
import { ShieldCheck, Target, Zap, MessageSquare, Quote, Info, ArrowRightLeft, Radio, Globe, Layers } from 'lucide-react';

const BRIEF_DATA = {
  "elevator_pitch": "PARD-AI is an institutional intelligence layer that detects early structural patterns in governance, empowering leadership to optimize learning and mitigate risk through proactive signal detection before systemic friction escalates.",
  "stakeholder_value": {
    "leadership": "A structural radar for identifying governance blindspots before they compromise strategic objectives and institutional reputation.",
    "practitioners": "A safe amplifier for field-level signals, turning isolated observations into constructive institutional insights without individual confrontation.",
    "funders": "Quantifiable risk mitigation by identifying and correcting failure architectures early in the deployment lifecycle to ensure capital effectiveness."
  },
  "metaphors": [
    {
      "title": "Structural Radar",
      "description": "Like a radar for organizational blindspots, seeing through clouds of complexity.",
      "icon": Radio
    },
    {
      "title": "Institutional Memory",
      "description": "Translating scattered institutional memory into clear, actionable intelligence.",
      "icon": Layers
    },
    {
      "title": "Tension Management",
      "description": "Making implicit governance tensions explicitly manageable and productive.",
      "icon": MessageSquare
    }
  ],
  "say_this_not_that": [
    { "say": "Pattern Recognition", "not_that": "Finding Failures" },
    { "say": "Early Signal Detection", "not_that": "Calling Out" },
    { "say": "Institutional Learning", "not_that": "Criticism" },
    { "say": "Governance Optimization", "not_that": "Fixing Mistakes" },
    { "say": "Structural Correction", "not_that": "Assigning Blame" }
  ],
  "observer_mode": "A low-friction entry point that uses clinical, diagnostic language to frame insights as potential structural observations rather than definitive failures, facilitating non-confrontational adoption during the discovery phase."
};

const NarrativeGuide: React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto space-y-16 animate-in fade-in slide-in-from-bottom-8 duration-1000">
      {/* Header & Pitch */}
      <section className="text-center space-y-6">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-500 text-[10px] font-bold uppercase tracking-[0.3em]">
          Positioning Strategy 2025
        </div>
        <h2 className="text-4xl font-bold text-white tracking-tight">Narrative Brief: Institutional Learning</h2>
        <div className="p-8 bg-slate-900/60 border border-slate-800 rounded-3xl relative overflow-hidden group">
           <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
              <Quote size={120} />
           </div>
           <p className="text-xl text-slate-200 leading-relaxed italic font-medium relative z-10">
             "{BRIEF_DATA.elevator_pitch}"
           </p>
           <div className="mt-4 flex justify-center gap-4 text-[10px] text-slate-500 font-bold uppercase tracking-widest">
              <span>Elevator Pitch</span>
              <span className="text-slate-800">•</span>
              <span>30 Words</span>
           </div>
        </div>
      </section>

      {/* Stakeholder Value Props */}
      <section className="space-y-8">
        <h3 className="text-xs font-bold text-slate-500 uppercase tracking-[0.4em] flex items-center gap-3">
          <Target size={16} className="text-blue-500" /> Stakeholder Value Matrix
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
           <div className="bg-slate-900/40 p-6 rounded-2xl border border-slate-800 hover:border-blue-500/30 transition-all">
              <span className="text-[10px] font-bold text-blue-400 uppercase tracking-widest block mb-4">For Leadership</span>
              <p className="text-sm text-slate-300 leading-relaxed font-medium">{BRIEF_DATA.stakeholder_value.leadership}</p>
           </div>
           <div className="bg-slate-900/40 p-6 rounded-2xl border border-slate-800 hover:border-emerald-500/30 transition-all">
              <span className="text-[10px] font-bold text-emerald-400 uppercase tracking-widest block mb-4">For Practitioners</span>
              <p className="text-sm text-slate-300 leading-relaxed font-medium">{BRIEF_DATA.stakeholder_value.practitioners}</p>
           </div>
           <div className="bg-slate-900/40 p-6 rounded-2xl border border-slate-800 hover:border-amber-500/30 transition-all">
              <span className="text-[10px] font-bold text-amber-400 uppercase tracking-widest block mb-4">For Funders</span>
              <p className="text-sm text-slate-300 leading-relaxed font-medium">{BRIEF_DATA.stakeholder_value.funders}</p>
           </div>
        </div>
      </section>

      {/* Framing Metaphors */}
      <section className="space-y-8">
        <h3 className="text-xs font-bold text-slate-500 uppercase tracking-[0.4em] flex items-center gap-3">
          <Globe size={16} className="text-emerald-500" /> Framing Metaphors
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
           {BRIEF_DATA.metaphors.map((m, i) => (
             <div key={i} className="flex flex-col items-center text-center space-y-4">
                <div className="w-16 h-16 rounded-2xl bg-slate-800 flex items-center justify-center border border-slate-700">
                   <m.icon size={32} className="text-emerald-500" />
                </div>
                <div>
                   <h4 className="text-sm font-bold text-white mb-2">{m.title}</h4>
                   <p className="text-[11px] text-slate-500 leading-relaxed italic">{m.description}</p>
                </div>
             </div>
           ))}
        </div>
      </section>

      {/* Say This Not That */}
      <section className="space-y-8">
        <h3 className="text-xs font-bold text-slate-500 uppercase tracking-[0.4em] flex items-center gap-3">
          <ArrowRightLeft size={16} className="text-rose-500" /> Linguistic Guidance
        </h3>
        <div className="bg-slate-900/60 border border-slate-800 rounded-3xl overflow-hidden">
           <table className="w-full text-left">
              <thead className="bg-slate-800/40 border-b border-slate-800">
                 <tr>
                    <th className="px-8 py-4 text-[10px] font-bold text-emerald-500 uppercase tracking-[0.3em]">Institutional Usage (Say This)</th>
                    <th className="px-8 py-4 text-[10px] font-bold text-slate-600 uppercase tracking-[0.3em]">Critical Framing (Not That)</th>
                 </tr>
              </thead>
              <tbody className="divide-y divide-slate-800">
                 {BRIEF_DATA.say_this_not_that.map((item, i) => (
                    <tr key={i} className="group hover:bg-slate-800/20 transition-colors">
                       <td className="px-8 py-5 text-sm font-bold text-emerald-400/90">{item.say}</td>
                       <td className="px-8 py-5 text-sm font-medium text-slate-500 line-through decoration-slate-800">{item.not_that}</td>
                    </tr>
                 ))}
              </tbody>
           </table>
        </div>
      </section>

      {/* Observer Mode Explanation */}
      <section className="space-y-8">
        <h3 className="text-xs font-bold text-slate-500 uppercase tracking-[0.4em] flex items-center gap-3">
          <Info size={16} className="text-blue-500" /> Adoption Bridge
        </h3>
        <div className="p-8 bg-blue-500/5 border border-blue-500/20 rounded-3xl">
           <div className="flex items-center gap-3 mb-4">
              <ShieldCheck size={20} className="text-blue-500" />
              <h4 className="text-[10px] font-bold text-blue-400 uppercase tracking-[0.3em]">Observer Mode Strategy</h4>
           </div>
           <p className="text-sm text-slate-300 leading-relaxed italic">
             {BRIEF_DATA.observer_mode}
           </p>
           <div className="mt-8 flex items-center gap-2 text-[9px] font-bold text-blue-500/70 uppercase tracking-widest">
              <Zap size={10} /> Framework: "Correction without Confrontation"
           </div>
        </div>
      </section>

      {/* JSON Output as requested */}
      <section className="pt-12 border-t border-slate-800">
         <div className="flex items-center justify-between mb-4">
            <span className="text-[10px] font-bold text-slate-500 uppercase tracking-[0.2em]">Raw Brief (JSON Data)</span>
            <button className="text-[9px] font-bold text-emerald-500 uppercase border border-emerald-500/20 px-2 py-1 rounded hover:bg-emerald-500/10 transition-colors">Copy Data</button>
         </div>
         <pre className="p-6 bg-slate-950 rounded-2xl border border-slate-800 text-[10px] font-mono text-emerald-500/80 overflow-x-auto">
{JSON.stringify(BRIEF_DATA, null, 2)}
         </pre>
      </section>
    </div>
  );
};

export default NarrativeGuide;

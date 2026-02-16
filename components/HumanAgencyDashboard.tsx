
import React from 'react';
import { HumanAgencyPreservation } from '../types';
import { UserCheck, BookOpen, Quote, ShieldCheck, AlertCircle, Scale, Milestone } from 'lucide-react';

interface HumanAgencyDashboardProps {
  data: HumanAgencyPreservation;
}

const HumanAgencyDashboard: React.FC<HumanAgencyDashboardProps> = ({ data }) => {
  return (
    <div className="bg-slate-900/60 border border-indigo-900/30 rounded-2xl overflow-hidden backdrop-blur-md">
      <div className="p-4 border-b border-indigo-900/20 bg-indigo-950/20 flex items-center justify-between">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-indigo-400">
          <UserCheck size={16} className="text-indigo-400" />
          Human Agency Preservation Protocol
        </div>
        <div className="flex items-center gap-2">
           <span className="text-[10px] font-mono text-slate-500 uppercase">Decision Context:</span>
           <span className="text-[10px] font-mono text-indigo-400">{data.decisionContext}</span>
        </div>
      </div>

      <div className="p-8 space-y-10">
        {/* Ecosystem Learning */}
        <div className="space-y-4">
          <div className="flex items-center gap-2 text-xs font-bold text-slate-100 uppercase tracking-wider">
            <BookOpen size={16} className="text-blue-400" />
            Ecosystem Learning
          </div>
          <div className="p-6 rounded-xl bg-slate-900/80 border border-slate-800 text-slate-300 leading-relaxed italic border-l-4 border-l-blue-500">
            "{data.ecosystemLearning}"
          </div>
        </div>

        {/* Stakeholder Perspectives */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {data.multiplePerspectives.map((p, i) => (
            <div key={i} className="flex flex-col bg-slate-800/20 p-5 rounded-xl border border-slate-700/50 hover:border-indigo-500/30 transition-colors">
              <span className="text-[10px] font-bold text-indigo-400 uppercase tracking-widest mb-2">{p.role}</span>
              <div className="flex gap-3 mb-3">
                <Quote size={14} className="text-slate-600 shrink-0" />
                <p className="text-xs text-slate-300 leading-normal italic">{p.framing}</p>
              </div>
              <div className="mt-auto pt-3 border-t border-slate-800 flex items-center gap-2">
                <span className="text-[9px] text-slate-500 font-bold uppercase">Focus:</span>
                <span className="text-[9px] text-slate-400 font-mono">{p.focus}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Regret Forecasting */}
        <div className="space-y-4 pt-4 border-t border-slate-800/50">
          <div className="flex items-center gap-2 text-xs font-bold text-slate-100 uppercase tracking-wider">
            <Milestone size={16} className="text-amber-500" />
            Regret Forecast Patterns
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {data.regretForecast.map((rf, i) => (
              <div key={i} className="flex items-center gap-4 bg-slate-900/60 p-4 rounded-xl border border-slate-800">
                <div className="flex flex-col items-center justify-center w-12 h-12 rounded-lg bg-amber-500/10 border border-amber-500/20 shrink-0">
                  <span className="text-xs font-bold text-amber-500">{rf.prevalence}%</span>
                </div>
                <p className="text-xs text-slate-400 leading-tight">
                  <span className="text-slate-200 block font-bold mb-1">Common Regret:</span>
                  {rf.statement}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Agency Statement & Abdication Measures */}
        <div className="flex flex-col lg:flex-row gap-6 items-stretch pt-6">
          <div className="flex-1 bg-indigo-500/5 border border-indigo-500/20 rounded-2xl p-6 relative overflow-hidden">
             <div className="absolute -right-4 -bottom-4 opacity-5">
               <Scale size={120} />
             </div>
             <div className="flex items-center gap-2 text-indigo-400 text-xs font-bold uppercase tracking-widest mb-4">
                <ShieldCheck size={18} /> Authority Recognition
             </div>
             <p className="text-lg font-medium text-slate-100 leading-relaxed">
               {data.agencyStatement}
             </p>
          </div>

          {data.antiAbdicationMeasures && data.antiAbdicationMeasures.length > 0 && (
            <div className="w-full lg:w-96 bg-rose-500/5 border border-rose-500/20 rounded-2xl p-6">
              <div className="flex items-center gap-2 text-rose-400 text-xs font-bold uppercase tracking-widest mb-4">
                <AlertCircle size={18} /> Anti-Abdication Measures
              </div>
              <ul className="space-y-3">
                {data.antiAbdicationMeasures.map((m, i) => (
                  <li key={i} className="flex items-start gap-3 text-xs text-slate-400">
                    <div className="w-1.5 h-1.5 rounded-full bg-rose-500/50 mt-1 shrink-0" />
                    {m}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default HumanAgencyDashboard;

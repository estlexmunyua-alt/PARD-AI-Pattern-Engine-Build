
import React from 'react';
import { InstitutionalSelfAwareness } from '../types';
import { Eye, TrendingUp, ShieldCheck, Skull, Heart, Users, MapPin, Milestone, Sparkles } from 'lucide-react';

interface SelfAwarenessDashboardProps {
  data: InstitutionalSelfAwareness;
}

const SelfAwarenessDashboard: React.FC<SelfAwarenessDashboardProps> = ({ data }) => {
  return (
    <div className="bg-slate-900/60 border border-emerald-900/20 rounded-2xl overflow-hidden backdrop-blur-md">
      <div className="p-4 border-b border-emerald-900/10 bg-emerald-950/10 flex items-center justify-between">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-emerald-400">
          <Eye size={16} className="text-emerald-500" />
          Institutional Mirroring System
        </div>
        <div className="flex items-center gap-2">
           <span className="text-[10px] font-mono text-slate-500 uppercase">Organization:</span>
           <span className="text-[10px] font-mono text-emerald-400 font-bold">{data.organizationName}</span>
        </div>
      </div>

      <div className="p-8 space-y-10">
        {/* Revealed Preferences */}
        <div className="space-y-4">
          <div className="flex items-center gap-2 text-xs font-bold text-slate-100 uppercase tracking-wider">
            <TrendingUp size={16} className="text-blue-400" />
            Revealed Preferences (What actions show)
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {data.revealedPreferences.map((pref, i) => (
              <div key={i} className="bg-slate-800/20 p-4 rounded-xl border border-slate-700/30">
                <span className="text-[10px] font-bold text-blue-400 uppercase tracking-widest block mb-2">Priority {i + 1}</span>
                <p className="text-sm font-bold text-slate-100 mb-2">{pref.priority}</p>
                <div className="text-[10px] text-slate-500 font-mono leading-tight">
                  <span className="text-slate-400 block font-bold mb-1 uppercase text-[8px]">Evidence:</span>
                  {pref.evidence}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 2-Year Projection */}
        <div className="bg-slate-950/40 border border-slate-800 rounded-2xl p-6">
          <div className="flex items-center gap-2 text-xs font-bold text-slate-100 uppercase tracking-wider mb-6">
            <Milestone size={16} className="text-amber-500" />
            2-Year Pattern Projection
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div className="space-y-2">
              <span className="text-[9px] font-bold text-slate-500 uppercase tracking-widest block">Known For</span>
              <ul className="space-y-1">
                {data.projection.knownFor.map((item, i) => (
                  <li key={i} className="text-xs text-slate-300 flex items-start gap-2">
                    <div className="w-1 h-1 bg-amber-500 rounded-full mt-1.5 shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="space-y-2">
              <span className="text-[9px] font-bold text-slate-500 uppercase tracking-widest block">Struggling With</span>
              <ul className="space-y-1">
                {data.projection.strugglingWith.map((item, i) => (
                  <li key={i} className="text-xs text-slate-300 flex items-start gap-2">
                    <div className="w-1 h-1 bg-rose-500 rounded-full mt-1.5 shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="space-y-2">
              <span className="text-[9px] font-bold text-slate-500 uppercase tracking-widest block">Trusted By</span>
              <ul className="space-y-1">
                {data.projection.trustedBy.map((item, i) => (
                  <li key={i} className="text-xs text-slate-300 flex items-start gap-2">
                    <div className="w-1 h-1 bg-emerald-500 rounded-full mt-1.5 shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="space-y-2">
              <span className="text-[9px] font-bold text-slate-500 uppercase tracking-widest block">Distrusted By</span>
              <ul className="space-y-1">
                {data.projection.distrustedBy.map((item, i) => (
                  <li key={i} className="text-xs text-slate-300 flex items-start gap-2">
                    <div className="w-1 h-1 bg-slate-600 rounded-full mt-1.5 shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Legacy Forecasting */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-4">
           <div className="p-5 rounded-xl bg-emerald-500/5 border border-emerald-500/10">
              <div className="flex items-center gap-2 text-[10px] font-bold text-emerald-500 uppercase mb-3">
                 <Heart size={14} /> Community Memory
              </div>
              <p className="text-xs text-slate-300 leading-relaxed italic">"{data.legacyForecasting.communityMemory}"</p>
           </div>
           <div className="p-5 rounded-xl bg-blue-500/5 border border-blue-500/10">
              <div className="flex items-center gap-2 text-[10px] font-bold text-blue-500 uppercase mb-3">
                 <Users size={14} /> Staff Exit Interviews
              </div>
              <p className="text-xs text-slate-300 leading-relaxed italic">"{data.legacyForecasting.staffExitView}"</p>
           </div>
           <div className="p-5 rounded-xl bg-slate-500/5 border border-slate-500/10">
              <div className="flex items-center gap-2 text-[10px] font-bold text-slate-400 uppercase mb-3">
                 <Skull size={14} /> Organization Obituary
              </div>
              <p className="text-xs text-slate-400 leading-relaxed italic">"{data.legacyForecasting.obituaryHighlight}"</p>
           </div>
        </div>

        {/* Alternative Futures */}
        <div className="space-y-4 pt-4 border-t border-slate-800">
           <div className="flex items-center gap-2 text-xs font-bold text-slate-100 uppercase tracking-wider">
            <Sparkles size={16} className="text-emerald-400" />
            Alternative Futures
          </div>
          <div className="space-y-3">
             <div className="bg-slate-900/60 p-4 rounded-xl border-l-4 border-l-slate-700">
                <span className="text-[9px] font-bold text-slate-500 uppercase mb-1 block">Future A: Current Trajectory Continuation</span>
                <p className="text-xs text-slate-300">{data.alternativeFutures.futureA}</p>
             </div>
             <div className="bg-slate-900/60 p-4 rounded-xl border-l-4 border-l-blue-500">
                <span className="text-[9px] font-bold text-blue-500 uppercase mb-1 block">Future B: Moderate Structural Adjustment</span>
                <p className="text-xs text-slate-300">{data.alternativeFutures.futureB}</p>
             </div>
             <div className="bg-slate-900/60 p-4 rounded-xl border-l-4 border-l-emerald-500">
                <span className="text-[9px] font-bold text-emerald-500 uppercase mb-1 block">Future C: Transformative Pivot</span>
                <p className="text-xs text-slate-300">{data.alternativeFutures.futureC}</p>
             </div>
          </div>
        </div>

        {/* Agency Reminder */}
        <div className="bg-slate-950/80 p-6 rounded-2xl border border-emerald-500/20 flex flex-col items-center text-center">
           <ShieldCheck size={32} className="text-emerald-500 mb-3" />
           <p className="text-lg font-medium text-slate-100 max-w-2xl">
             "{data.agencyReminder}"
           </p>
           <span className="mt-4 text-[10px] text-slate-500 font-bold uppercase tracking-[0.2em]">Trajectories are not destinies.</span>
        </div>
      </div>
    </div>
  );
};

export default SelfAwarenessDashboard;

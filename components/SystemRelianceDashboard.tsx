
import React from 'react';
import { SystemOverReliance } from '../types';
import { ShieldAlert, Fingerprint, Zap, ListChecks, Calendar, AlertTriangle, Scale } from 'lucide-react';

interface SystemRelianceDashboardProps {
  data: SystemOverReliance;
}

const SystemRelianceDashboard: React.FC<SystemRelianceDashboardProps> = ({ data }) => {
  const getRiskColor = (level: string) => {
    switch (level) {
      case 'High': return 'text-rose-400 border-rose-500/30 bg-rose-500/10';
      case 'Medium': return 'text-amber-400 border-amber-500/30 bg-amber-500/10';
      default: return 'text-emerald-400 border-emerald-500/30 bg-emerald-500/10';
    }
  };

  const getInterventionLevelColor = (level: number) => {
    switch (level) {
      case 3: return 'bg-rose-600 text-white';
      case 2: return 'bg-amber-600 text-white';
      default: return 'bg-blue-600 text-white';
    }
  };

  return (
    <div className="bg-slate-900/60 border border-slate-800 rounded-2xl overflow-hidden backdrop-blur-md">
      <div className="p-4 border-b border-slate-800 bg-slate-900/40 flex items-center justify-between">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-slate-400">
          <ShieldAlert size={16} className="text-rose-500" />
          System-Over-Reliance Prevention
        </div>
        <div className="flex items-center gap-2">
           <span className="text-[10px] font-mono text-slate-500 uppercase">Risk Level:</span>
           <span className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded border ${getRiskColor(data.riskLevel)}`}>
             {data.riskLevel.toUpperCase()}
           </span>
        </div>
      </div>

      <div className="p-6 grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Detection Evidence */}
        <div className="space-y-4">
          <div className="flex items-center gap-2 text-[10px] font-bold text-slate-500 uppercase tracking-widest">
            <Fingerprint size={12} className="text-blue-400" /> Detection Evidence
          </div>
          <div className="space-y-2">
            {data.detectionEvidence.map((ev, i) => (
              <div key={i} className="flex items-start gap-3 bg-slate-800/40 p-3 rounded-lg border border-slate-700/50 text-xs text-slate-300">
                <div className="w-1 h-1 rounded-full bg-blue-500 mt-1.5 shrink-0" />
                {ev}
              </div>
            ))}
          </div>
        </div>

        {/* Intervention Protocol */}
        <div className="space-y-6">
          <div className="bg-slate-950/80 p-5 rounded-xl border border-slate-800 relative overflow-hidden">
            <div className="absolute top-0 right-0 p-3 opacity-10">
              <Scale size={48} />
            </div>
            <div className="flex items-center gap-3 mb-4">
               <div className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${getInterventionLevelColor(data.interventionLevel)}`}>
                 Level {data.interventionLevel} Protocol
               </div>
               <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Intervention Mode</span>
            </div>
            <p className="text-sm font-medium text-slate-200 leading-relaxed italic">
              "{data.interventionMessage}"
            </p>
          </div>

          <div className="space-y-3">
             <div className="flex items-center gap-2 text-[10px] font-bold text-emerald-500 uppercase tracking-widest">
                <ListChecks size={12} /> Required Actions to Restore Agency
             </div>
             <div className="grid grid-cols-1 gap-2">
                {data.requiredActions.map((action, i) => (
                  <div key={i} className="flex items-center gap-3 bg-emerald-500/5 p-3 rounded-lg border border-emerald-500/10 text-xs text-slate-300">
                    <Zap size={12} className="text-emerald-500 shrink-0" />
                    {action}
                  </div>
                ))}
             </div>
          </div>

          <div className="pt-4 border-t border-slate-800 flex items-center justify-between">
            <div className="flex items-center gap-2 text-[10px] text-slate-500 font-bold uppercase">
               <Calendar size={12} /> Follow-up Timeline
            </div>
            <span className="text-xs font-mono text-slate-400">{data.followUpTimeline}</span>
          </div>
        </div>
      </div>

      {data.riskLevel === 'High' && (
        <div className="px-6 py-3 bg-rose-500/10 border-t border-rose-500/20 flex items-center gap-3">
          <AlertTriangle size={16} className="text-rose-500 animate-pulse" />
          <p className="text-[10px] font-bold text-rose-400 uppercase tracking-wider">
            Critical Agency Risk: Algorithmic abdication detected. Human deliberation is mandatory.
          </p>
        </div>
      )}
    </div>
  );
};

export default SystemRelianceDashboard;

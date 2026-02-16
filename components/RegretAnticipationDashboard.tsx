
import React from 'react';
import { RegretAnticipation } from '../types';
import { History, Target, TrendingUp, AlertTriangle, Lightbulb, Map, FastForward, ShieldOff } from 'lucide-react';

interface RegretAnticipationDashboardProps {
  data: RegretAnticipation;
}

const RegretAnticipationDashboard: React.FC<RegretAnticipationDashboardProps> = ({ data }) => {
  return (
    <div className="bg-slate-900/60 border border-amber-900/30 rounded-2xl overflow-hidden backdrop-blur-md">
      <div className="p-4 border-b border-amber-900/20 bg-amber-950/20 flex items-center justify-between">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-amber-400">
          <History size={16} className="text-amber-500" />
          Regret Anticipation System
        </div>
        <div className="flex items-center gap-2">
           <span className="text-[10px] font-mono text-slate-500">CONFIDENCE:</span>
           <span className="text-[10px] font-mono text-amber-500">{(data.confidenceScore * 100).toFixed(0)}%</span>
        </div>
      </div>

      <div className="p-8">
        <div className="flex flex-col md:flex-row gap-8">
          {/* Main Forecast */}
          <div className="flex-1 space-y-8">
            <div>
              <span className="text-[10px] font-bold text-slate-500 uppercase block mb-1 tracking-widest">Decision Context</span>
              <h3 className="text-lg font-bold text-slate-100">{data.decisionContext}</h3>
            </div>

            <div className="space-y-4">
               <div className="flex items-center gap-2 text-xs font-bold text-slate-300 uppercase tracking-wider">
                  <FastForward size={14} className="text-amber-500" />
                  Top 3 Anticipated Regrets
               </div>
               <div className="space-y-4">
                  {data.topRegrets.map((regret, i) => (
                    <div key={i} className="group bg-slate-800/20 border border-slate-700/50 rounded-xl p-5 hover:border-amber-500/30 transition-all">
                       <div className="flex justify-between items-start mb-3">
                          <p className="text-sm font-bold text-slate-100 group-hover:text-amber-400 transition-colors italic">
                            "Five years from now, you'll likely wish you had {regret.statement.replace(/^you had /i, '')}"
                          </p>
                          <div className="flex flex-col items-end shrink-0 pl-4">
                             <span className="text-[10px] text-slate-500 font-bold uppercase">Likelihood</span>
                             <span className="text-xs font-mono text-amber-500">{regret.likelihood}%</span>
                          </div>
                       </div>
                       
                       <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 border-t border-slate-800">
                          <div>
                             <span className="text-[9px] font-bold text-rose-400/70 uppercase block mb-2 tracking-widest">Likelihood Multipliers</span>
                             <ul className="space-y-1">
                                {regret.increaseConditions.map((cond, j) => (
                                  <li key={j} className="text-[10px] text-slate-400 flex items-start gap-2">
                                     <AlertTriangle size={10} className="mt-0.5 text-rose-500/50" />
                                     {cond}
                                  </li>
                                ))}
                             </ul>
                          </div>
                          <div>
                             <span className="text-[9px] font-bold text-emerald-400/70 uppercase block mb-2 tracking-widest">Mitigation Strategies</span>
                             <ul className="space-y-1">
                                {regret.mitigationStrategies.map((strat, j) => (
                                  <li key={j} className="text-[10px] text-slate-400 flex items-start gap-2">
                                     <Lightbulb size={10} className="mt-0.5 text-emerald-500/50" />
                                     {strat}
                                  </li>
                                ))}
                             </ul>
                          </div>
                       </div>
                    </div>
                  ))}
               </div>
            </div>
          </div>

          {/* Minimization Pathways */}
          <div className="w-full md:w-80 shrink-0 space-y-6">
             <div className="bg-slate-950/50 p-6 rounded-2xl border border-slate-800">
                <div className="flex items-center gap-2 text-xs font-bold text-amber-500 uppercase tracking-widest mb-6">
                  <Map size={16} /> Minimization Pathways
                </div>
                
                <div className="space-y-6">
                   <div className="space-y-2">
                      <span className="text-[9px] font-bold text-blue-400 uppercase tracking-widest block">Pathway A: Targeted Prevention</span>
                      <p className="text-[11px] text-slate-400 leading-relaxed border-l border-blue-500/30 pl-3">
                         {data.pathways.pathwayA}
                      </p>
                   </div>
                   <div className="space-y-2">
                      <span className="text-[9px] font-bold text-amber-400 uppercase tracking-widest block">Pathway B: Harmonic Balance</span>
                      <p className="text-[11px] text-slate-400 leading-relaxed border-l border-amber-500/30 pl-3">
                         {data.pathways.pathwayB}
                      </p>
                   </div>
                   <div className="space-y-2">
                      <span className="text-[9px] font-bold text-rose-400 uppercase tracking-widest block">Pathway C: Strategic Sacrifice</span>
                      <p className="text-[11px] text-slate-400 leading-relaxed border-l border-rose-500/30 pl-3">
                         {data.pathways.pathwayC}
                      </p>
                   </div>
                </div>
             </div>

             <div className="p-5 rounded-2xl bg-slate-900/80 border border-slate-800 flex items-start gap-4">
                <ShieldOff size={24} className="text-slate-600 shrink-0" />
                <div className="space-y-1">
                   <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Regret Warning</span>
                   <p className="text-[10px] text-slate-500 leading-normal italic">
                      Forecasts are based on cross-sector failure architectures. Some regret is structural and inevitable; awareness preserves choice.
                   </p>
                </div>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RegretAnticipationDashboard;

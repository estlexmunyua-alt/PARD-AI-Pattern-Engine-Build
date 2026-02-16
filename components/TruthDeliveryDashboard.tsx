
import React from 'react';
import { TruthDelivery, IntensityPhase } from '../types';
import { BrainCircuit, Activity, HeartPulse, ShieldEllipsis, AlertCircle, TrendingUp } from 'lucide-react';

interface TruthDeliveryDashboardProps {
  data: TruthDelivery;
}

const TruthDeliveryDashboard: React.FC<TruthDeliveryDashboardProps> = ({ data }) => {
  const getPhaseColor = (phase: IntensityPhase) => {
    switch (phase) {
      case 'Diagnostic': return 'text-slate-400 border-slate-700 bg-slate-500/10';
      case 'Navigation': return 'text-blue-400 border-blue-700 bg-blue-500/10';
      case 'Affirmation': return 'text-emerald-400 border-emerald-700 bg-emerald-500/10';
      case 'Reckoning': return 'text-rose-400 border-rose-700 bg-rose-500/10';
      default: return 'text-slate-400 border-slate-700 bg-slate-500/10';
    }
  };

  const getStressColor = (level: string) => {
    switch (level) {
      case 'High': return 'text-rose-500';
      case 'Medium': return 'text-amber-500';
      default: return 'text-emerald-500';
    }
  };

  const phases: IntensityPhase[] = ['Diagnostic', 'Navigation', 'Affirmation', 'Reckoning'];

  return (
    <div className="bg-slate-900/60 border border-slate-800 rounded-2xl overflow-hidden backdrop-blur-md">
      <div className="p-4 border-b border-slate-800 bg-slate-900/40 flex items-center justify-between">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-slate-400">
          <BrainCircuit size={16} className="text-emerald-500" />
          Load Balancing Framework
        </div>
        <div className="flex items-center gap-2">
           <span className="text-[10px] font-mono text-slate-500">PROTOCOL:</span>
           <span className="text-[10px] font-mono text-emerald-500">{data.protocolStatus}</span>
        </div>
      </div>

      <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Pacing Logic */}
        <div className="space-y-6">
          <div>
            <div className="flex justify-between items-end mb-4">
              <div className="flex flex-col">
                <span className="text-[10px] font-bold text-slate-500 uppercase">Current Phase</span>
                <span className={`text-xl font-bold ${getPhaseColor(data.currentPhase).split(' ')[0]}`}>
                  {data.currentPhase.toUpperCase()}
                </span>
              </div>
              <div className="text-right">
                <span className="text-[10px] font-bold text-slate-500 uppercase block">Next Shift</span>
                <span className="text-xs text-slate-300">{data.nextPhaseShift}</span>
              </div>
            </div>

            <div className="flex gap-1 h-2">
              {phases.map(p => (
                <div 
                  key={p} 
                  className={`flex-1 rounded-full transition-all duration-500 ${data.currentPhase === p ? getPhaseColor(p).split(' ')[2] + ' ring-1 ' + getPhaseColor(p).split(' ')[1] : 'bg-slate-800'}`}
                />
              ))}
            </div>
          </div>

          <div className="bg-slate-900/80 p-4 rounded-xl border border-slate-800/50">
            <span className="text-[10px] font-bold text-slate-500 uppercase block mb-1">Phase Rationale</span>
            <p className="text-sm text-slate-300 leading-relaxed italic">"{data.phaseRationale}"</p>
          </div>
        </div>

        {/* User Stress & Recommendations */}
        <div className="space-y-6">
          <div className="flex gap-4">
            <div className="flex-1 bg-slate-900/80 p-4 rounded-xl border border-slate-800/50">
              <div className="flex items-center justify-between mb-2">
                <span className="text-[10px] font-bold text-slate-500 uppercase">User Stress</span>
                <HeartPulse size={14} className={getStressColor(data.userStressAssessment.level)} />
              </div>
              <div className={`text-lg font-bold ${getStressColor(data.userStressAssessment.level)}`}>
                {data.userStressAssessment.level}
              </div>
              <div className="mt-2 flex flex-wrap gap-1">
                {data.userStressAssessment.factors.map((f, i) => (
                  <span key={i} className="text-[8px] bg-slate-800 text-slate-500 px-1.5 py-0.5 rounded border border-slate-700">{f}</span>
                ))}
              </div>
            </div>

            <div className="flex-1 bg-slate-900/80 p-4 rounded-xl border border-slate-800/50">
              <div className="flex items-center justify-between mb-2">
                <span className="text-[10px] font-bold text-slate-500 uppercase">Load Governance</span>
                <ShieldEllipsis size={14} className="text-blue-400" />
              </div>
              <div className="text-[10px] text-slate-400 leading-tight">
                Sequencing truth to prevent disengagement and enable structural transformation.
              </div>
            </div>
          </div>

          <div className="space-y-2">
            <div className="flex items-center gap-2 text-[10px] font-bold text-emerald-500 uppercase tracking-widest">
              <TrendingUp size={12} /> Adaptive Recommendations
            </div>
            <div className="space-y-2">
              {data.adaptiveRecommendations.map((rec, i) => (
                <div key={i} className="flex items-center gap-3 bg-emerald-500/5 p-3 rounded-lg border border-emerald-500/10 text-xs text-slate-200">
                  <div className="w-1 h-1 rounded-full bg-emerald-500 shrink-0" />
                  {rec}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TruthDeliveryDashboard;


import React from 'react';
import { DualStreamOrchestration } from '../types';
import { GitBranch, MessageSquareQuote, Info, Sparkles, Layers, Box } from 'lucide-react';

interface OrchestrationBridgeProps {
  data: DualStreamOrchestration;
}

const OrchestrationBridge: React.FC<OrchestrationBridgeProps> = ({ data }) => {
  return (
    <div className="space-y-6 animate-in fade-in duration-700">
      {/* Bridging Questions */}
      <div className="bg-slate-900/40 border border-slate-800 rounded-2xl overflow-hidden backdrop-blur-md">
        <div className="p-4 border-b border-slate-800 bg-slate-900/60 flex items-center justify-between">
          <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-slate-400">
            <GitBranch size={14} className="text-emerald-400 rotate-90" />
            Synthesis Bridge: Connecting Pattern to Ambiguity
          </div>
          <div className="flex items-center gap-4">
             <div className="flex items-center gap-1.5">
               <span className="text-[9px] text-slate-500 font-bold uppercase">Confidence:</span>
               <span className="text-[9px] font-mono text-emerald-400">{(data.meta.patternConfidence * 100).toFixed(0)}%</span>
             </div>
             <div className="flex items-center gap-1.5">
               <span className="text-[9px] text-slate-500 font-bold uppercase">Tensions:</span>
               <span className="text-[9px] font-mono text-blue-400">{data.meta.tensionsIdentified}</span>
             </div>
          </div>
        </div>
        
        <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
          <div className="space-y-4">
            {data.bridgingQuestions.map((q, i) => (
              <div key={i} className="relative group">
                <div className="absolute -left-3 top-0 bottom-0 w-1 bg-emerald-500/20 group-hover:bg-emerald-500/50 transition-colors rounded-full" />
                <div className="flex gap-4 p-4 bg-slate-800/20 rounded-xl border border-slate-700/50 hover:border-emerald-500/30 transition-all">
                  <MessageSquareQuote size={20} className="text-emerald-500 shrink-0 mt-1" />
                  <p className="text-sm font-medium text-slate-200 leading-relaxed italic">
                    "{q}"
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="bg-slate-950/50 rounded-2xl p-6 border border-slate-800 relative overflow-hidden h-full flex flex-col justify-center">
            <div className="absolute top-0 right-0 p-4 opacity-5">
              <Layers size={80} />
            </div>
            <div className="flex items-center gap-2 text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-4">
              <Info size={14} /> Meta-Analytical Acknowledgment
            </div>
            <p className="text-xs text-slate-400 leading-relaxed font-mono">
              {data.meta.acknowledgment}
            </p>
            <div className="mt-6 flex items-center gap-3">
               <div className="flex items-center gap-2 bg-emerald-500/10 px-2 py-1 rounded text-[8px] font-bold text-emerald-500 uppercase border border-emerald-500/20">
                 <Sparkles size={10} /> Pattern Stream Active
               </div>
               <div className="flex items-center gap-2 bg-blue-500/10 px-2 py-1 rounded text-[8px] font-bold text-blue-500 uppercase border border-blue-500/20">
                 <Box size={10} /> Ambiguity Preservation Active
               </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrchestrationBridge;

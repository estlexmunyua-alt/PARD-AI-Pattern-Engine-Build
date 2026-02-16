import React from 'react';
import { Module2Analysis, Module2Scenario } from '../types';
import LatentSignalTimeline from './LatentSignalTimeline';
import { Waves, Radio, Database, Zap, ShieldCheck, Info, ArrowRight, Binary, Layers } from 'lucide-react';

interface Module2DashboardProps {
  analysis: Module2Analysis;
  demoScenarios?: Module2Scenario[];
}

const Module2Dashboard: React.FC<Module2DashboardProps> = ({ analysis, demoScenarios }) => {
  return (
    <div className="space-y-12 animate-in fade-in slide-in-from-bottom-6 duration-1000">
      {/* Power Correction Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
         <div className="lg:col-span-2 space-y-8">
            <LatentSignalTimeline data={analysis.evolutionHistory} />
            
            <div className="bg-slate-900/60 border border-slate-800 rounded-3xl p-8">
               <div className="flex items-center gap-2 text-xs font-bold text-slate-500 uppercase tracking-[0.2em] mb-6">
                  <Database size={16} className="text-blue-500" /> Silo Intelligence Capture
               </div>
               <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {analysis.siloIntelligence.map((silo, idx) => (
                    <div key={idx} className="bg-slate-950/40 p-6 rounded-2xl border border-slate-800 hover:border-blue-500/30 transition-all">
                       <h4 className="text-sm font-bold text-slate-100 mb-4 flex items-center gap-2">
                         <div className="w-2 h-2 rounded-full bg-blue-500" />
                         {silo.department}
                       </h4>
                       <div className="space-y-4">
                          <div>
                             <span className="text-[9px] font-bold text-emerald-500/70 uppercase tracking-widest block mb-1">Unique Sightings</span>
                             <ul className="text-[10px] text-slate-400 space-y-1">
                                {silo.uniqueSightings.map((s, i) => <li key={i}>• {s}</li>)}
                             </ul>
                          </div>
                          <div>
                             <span className="text-[9px] font-bold text-rose-500/70 uppercase tracking-widest block mb-1">Shared Blindspots</span>
                             <ul className="text-[10px] text-slate-400 space-y-1">
                                {silo.sharedBlindspots.map((s, i) => <li key={i}>• {s}</li>)}
                             </ul>
                          </div>
                       </div>
                    </div>
                  ))}
               </div>
            </div>
         </div>

         <div className="space-y-8">
            <div className="bg-slate-900/60 border border-slate-800 rounded-3xl p-8 relative overflow-hidden">
               <div className="absolute top-0 right-0 p-4 opacity-10">
                  <Binary size={80} className="text-emerald-500" />
               </div>
               <div className="flex items-center gap-2 text-xs font-bold text-emerald-500 uppercase tracking-[0.2em] mb-6">
                  <Zap size={16} /> Power Correction
               </div>
               <div className="space-y-6">
                  <div className="bg-slate-950/60 p-5 rounded-2xl border border-emerald-500/20">
                     <div className="flex justify-between items-center mb-2">
                        <span className="text-[10px] font-bold text-slate-500 uppercase">Field Amplification</span>
                        <span className="text-xs font-mono text-emerald-400">+{analysis.powerCorrectionSummary.lowPowerAmplification}%</span>
                     </div>
                     <div className="w-full h-1 bg-slate-800 rounded-full overflow-hidden">
                        <div className="h-full bg-emerald-500" style={{ width: `${analysis.powerCorrectionSummary.lowPowerAmplification}%` }} />
                     </div>
                     <p className="text-[9px] text-slate-600 mt-2 font-mono italic">Adjusting weights for field-level signals.</p>
                  </div>

                  <div className="bg-slate-950/60 p-5 rounded-2xl border border-blue-500/20">
                     <div className="flex justify-between items-center mb-2">
                        <span className="text-[10px] font-bold text-slate-500 uppercase">Executive Discount</span>
                        <span className="text-xs font-mono text-blue-400">-{analysis.powerCorrectionSummary.highPowerDiscountRate}%</span>
                     </div>
                     <div className="w-full h-1 bg-slate-800 rounded-full overflow-hidden">
                        <div className="h-full bg-blue-500" style={{ width: `${analysis.powerCorrectionSummary.highPowerDiscountRate}%` }} />
                     </div>
                     <p className="text-[9px] text-slate-600 mt-2 font-mono italic">Reducing echo chamber effect of central authority.</p>
                  </div>

                  <div className="pt-4 border-t border-slate-800">
                     <span className="text-[10px] font-bold text-slate-500 uppercase block mb-3">"What If" Simulation</span>
                     <p className="text-xs text-slate-400 leading-relaxed italic border-l-2 border-slate-800 pl-4">
                        "{analysis.whatIfAnalysis}"
                     </p>
                  </div>
               </div>
            </div>

            <div className="bg-emerald-500/5 border border-emerald-500/20 rounded-3xl p-8">
               <div className="flex items-center gap-3 mb-4">
                  <ShieldCheck size={20} className="text-emerald-500" />
                  <h4 className="text-[10px] font-bold text-emerald-500 uppercase tracking-[0.3em]">Module 2 Compliance</h4>
               </div>
               <p className="text-[10px] text-slate-500 leading-relaxed font-mono">
                  All contradictions preserved. No signals evicted during session. Epistemic justice scoring applied to all incoming buffers.
               </p>
               <button className="flex items-center gap-2 text-[10px] font-bold text-emerald-400 hover:text-emerald-300 transition-colors uppercase tracking-widest mt-6 group">
                  Open Buffer Logs <ArrowRight size={10} className="group-hover:translate-x-1 transition-transform" />
               </button>
            </div>
         </div>
      </div>

      {/* Demo Scenarios Section */}
      {demoScenarios && demoScenarios.length > 0 && (
        <div className="space-y-8 pt-12 border-t border-slate-800">
           <div className="text-center space-y-2">
              <h3 className="text-2xl font-bold text-white tracking-tight">Institutional Learning: Cross-Silo Demo</h3>
              <p className="text-sm text-slate-400 max-w-2xl mx-auto italic">Demonstrating what conventional analysis averages out across organizational departments.</p>
           </div>
           
           <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {demoScenarios.map((cs, idx) => (
                <div key={idx} className="bg-slate-900/40 border border-slate-800 rounded-3xl overflow-hidden hover:border-slate-700 transition-all flex flex-col">
                   <div className="p-6 bg-slate-800/20 border-b border-slate-800 flex justify-between items-center">
                      <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{cs.unit}</span>
                      <Radio size={14} className="text-emerald-500 animate-pulse" />
                   </div>
                   <div className="p-8 space-y-6 flex-1">
                      <h4 className="text-lg font-bold text-white mb-4">{cs.name}</h4>
                      
                      <div className="grid grid-cols-2 gap-4">
                         <div className="space-y-2">
                            <span className="text-[9px] font-bold text-blue-400 uppercase tracking-widest">Conventional Loss</span>
                            <div className="p-3 bg-blue-500/5 border border-blue-500/20 rounded-xl min-h-[80px]">
                               <p className="text-[10px] text-slate-400 italic leading-relaxed">"{cs.conventional_loss}"</p>
                            </div>
                         </div>
                         <div className="space-y-2">
                            <span className="text-[9px] font-bold text-emerald-500 uppercase tracking-widest">PARD-AI Preservation</span>
                            <div className="p-3 bg-emerald-500/5 border border-emerald-500/20 rounded-xl min-h-[80px]">
                               <p className="text-[10px] text-slate-200 font-bold leading-relaxed italic">"{cs.pardai_preservation}"</p>
                            </div>
                         </div>
                      </div>

                      <div className="pt-6 border-t border-slate-800">
                         <LatentSignalTimeline 
                            data={cs.timeline_data} 
                            title="Signal Divergence" 
                            description="Comparing conventional averaging with latent signal amplification."
                         />
                      </div>
                   </div>
                </div>
              ))}
           </div>
        </div>
      )}
    </div>
  );
};

export default Module2Dashboard;
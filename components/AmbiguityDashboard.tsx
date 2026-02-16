
import React from 'react';
import { Tension, UncomfortableQuestion, LatentSignal } from '../types';
import { HelpCircle, AlertOctagon, Users, Split, MessageCircleWarning, Info, ArrowRightLeft, ShieldQuestion } from 'lucide-react';

interface AmbiguityDashboardProps {
  tensions: Tension[];
  questions: UncomfortableQuestion[];
  signals: LatentSignal[];
}

const AmbiguityDashboard: React.FC<AmbiguityDashboardProps> = ({ tensions, questions, signals }) => {
  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-2 duration-500">
      {/* Header Section */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-800 pb-6">
        <div>
          <h2 className="text-2xl font-bold text-slate-100 flex items-center gap-3">
            <HelpCircle className="text-amber-500" />
            Ambiguity Preservation Layer
          </h2>
          <p className="text-sm text-slate-400 mt-1">Surfacing contradictions and minority voices that pattern recognition flattens.</p>
        </div>
        <div className="flex items-center gap-3">
           <div className="bg-amber-500/10 border border-amber-500/20 px-3 py-1.5 rounded-lg flex items-center gap-2">
             <AlertOctagon size={14} className="text-amber-500" />
             <span className="text-[10px] font-bold text-amber-500 uppercase tracking-widest">Efficiency Counter-Measure Active</span>
           </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Structural Tensions */}
        <div className="lg:col-span-2 space-y-6">
          <div className="flex items-center gap-2 text-xs font-bold text-slate-500 uppercase tracking-widest">
            <Split size={14} className="text-blue-400" /> Unresolved Structural Tensions
          </div>
          <div className="grid grid-cols-1 gap-4">
            {tensions.map((tension) => (
              <div key={tension.id} className="bg-slate-900/60 border border-slate-800 rounded-2xl overflow-hidden hover:border-blue-500/30 transition-colors">
                <div className="p-5 border-b border-slate-800 bg-slate-900/40">
                  <h3 className="text-sm font-bold text-slate-100 leading-tight mb-2">{tension.description}</h3>
                  <div className="p-3 bg-blue-500/5 border border-blue-500/20 rounded-lg">
                    <p className="text-xs text-blue-400 font-bold italic">
                      "Primary Tension: {tension.unresolvedQuestion}"
                    </p>
                  </div>
                </div>
                <div className="p-5 grid grid-cols-1 md:grid-cols-3 gap-4 bg-slate-950/20">
                  {Object.entries(tension.stakeholderPerspectives).map(([role, perspective], idx) => (
                    <div key={idx} className="space-y-2">
                      <div className="flex items-center gap-2">
                        <Users size={12} className="text-slate-500" />
                        <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">{role}</span>
                      </div>
                      <p className="text-[11px] text-slate-400 leading-relaxed line-clamp-4">
                        {perspective}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Uncomfortable Questions */}
        <div className="space-y-6">
          <div className="flex items-center gap-2 text-xs font-bold text-slate-500 uppercase tracking-widest">
            <MessageCircleWarning size={14} className="text-rose-400" /> Uncomfortable Questions
          </div>
          <div className="space-y-4">
            {questions.map((q, idx) => (
              <div key={idx} className="bg-rose-500/5 border border-rose-500/20 rounded-2xl p-5 relative overflow-hidden group hover:bg-rose-500/10 transition-colors">
                <div className="absolute -right-2 -bottom-2 opacity-5 group-hover:opacity-10 transition-opacity">
                  <ShieldQuestion size={80} />
                </div>
                <div className="flex justify-between items-start mb-4">
                   <div className={`px-2 py-0.5 rounded text-[8px] font-bold uppercase ${q.urgency === 'HIGH' ? 'bg-rose-500 text-white' : 'bg-slate-700 text-slate-300'}`}>
                     {q.urgency} Urgency
                   </div>
                   <span className="text-[9px] text-slate-500 font-bold uppercase tracking-widest">To: {q.intendedAudience}</span>
                </div>
                <p className="text-sm font-bold text-slate-100 leading-relaxed mb-4">
                  {q.text}
                </p>
                <div className="pt-3 border-t border-rose-500/10 flex items-center gap-2">
                  <span className="text-[9px] text-rose-500/70 font-bold uppercase">Rooted In:</span>
                  <span className="text-[9px] text-slate-400 italic line-clamp-1">{q.sourceTension}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Latent Signals (Minority Voices) */}
      <div className="space-y-4 pt-6 border-t border-slate-800">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-xs font-bold text-slate-500 uppercase tracking-widest">
            <ArrowRightLeft size={14} className="text-emerald-400" /> Minority Voice Persistence
          </div>
          <div className="text-[10px] text-slate-600 font-bold uppercase tracking-widest">
            Signals: {signals.length} Captured
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {signals.filter(s => s.powerPosition === 'LOW').map((signal, idx) => (
            <div key={idx} className="bg-slate-900/40 p-4 rounded-xl border border-slate-800/50 hover:border-emerald-500/20 transition-all group">
              <div className="flex items-center gap-2 mb-3">
                <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 group-hover:animate-ping" />
                <span className="text-[10px] font-bold text-emerald-500 uppercase tracking-widest">{signal.type.replace('_', ' ')}</span>
              </div>
              <p className="text-xs text-slate-300 italic mb-4 line-clamp-3 leading-relaxed">
                "{signal.snippet}"
              </p>
              <div className="flex justify-between items-center mt-auto">
                <span className="text-[10px] font-bold text-slate-500 uppercase">{signal.stakeholderRole}</span>
                <span className="text-[9px] text-slate-600 font-mono">{(signal.confidence * 100).toFixed(0)}% Conf</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Disclaimer Footer */}
      <div className="flex items-center gap-3 p-4 bg-slate-950/50 border border-slate-800 rounded-xl">
        <Info size={16} className="text-slate-600 shrink-0" />
        <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest leading-relaxed">
          The Ambiguity Preservation Layer intentionally refuses to score or resolve tensions. 
          Its function is to prevent algorithmic normalization of power imbalances by maintaining unresolved structural questions.
        </p>
      </div>
    </div>
  );
};

export default AmbiguityDashboard;

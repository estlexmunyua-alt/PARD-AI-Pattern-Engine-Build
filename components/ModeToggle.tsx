
import React from 'react';
import { AnalysisMode } from '../types';
import { Eye, ShieldAlert, Info } from 'lucide-react';

interface ModeToggleProps {
  mode: AnalysisMode;
  onToggle: (mode: AnalysisMode) => void;
}

const ModeToggle: React.FC<ModeToggleProps> = ({ mode, onToggle }) => {
  return (
    <div className="flex flex-col items-center gap-2">
      <div className="bg-slate-900/60 p-1.5 rounded-2xl border border-slate-800 flex items-center gap-1 shadow-inner">
        <button
          onClick={() => onToggle('OBSERVER')}
          className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-widest transition-all ${
            mode === 'OBSERVER'
              ? 'bg-blue-500 text-white shadow-lg shadow-blue-900/20'
              : 'text-slate-500 hover:text-slate-300'
          }`}
        >
          <Eye size={14} />
          Observer
        </button>
        <button
          onClick={() => onToggle('FULL')}
          className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-widest transition-all ${
            mode === 'FULL'
              ? 'bg-rose-600 text-white shadow-lg shadow-rose-900/20'
              : 'text-slate-500 hover:text-slate-300'
          }`}
        >
          <ShieldAlert size={14} />
          Full Mode
        </button>
      </div>
      <div className="flex items-center gap-1.5 text-[9px] text-slate-500 font-bold uppercase tracking-wider">
        <Info size={10} className="text-blue-400" />
        {mode === 'OBSERVER' 
          ? "Diagnostic logic with clinical framing" 
          : "Power-corrective logic with direct flags"}
      </div>
    </div>
  );
};

export default ModeToggle;

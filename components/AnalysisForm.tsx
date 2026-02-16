
import React, { useState } from 'react';
import { Search, Loader2, FileText, Upload } from 'lucide-react';

interface AnalysisFormProps {
  onAnalyze: (text: string) => void;
  isAnalyzing: boolean;
}

const AnalysisForm: React.FC<AnalysisFormProps> = ({ onAnalyze, isAnalyzing }) => {
  const [inputText, setInputText] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (inputText.trim()) {
      onAnalyze(inputText);
    }
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        const text = event.target?.result as string;
        setInputText(text);
      };
      reader.readAsText(file);
    }
  };

  const placeholders = [
    "Paste post-mortems here...",
    "Enter evaluation reports for climate initiatives...",
    "Provide structural governance narratives...",
    "Input project failure analyses..."
  ];

  return (
    <form onSubmit={handleSubmit} className="w-full">
      <div className="bg-slate-800/40 border border-slate-700 rounded-2xl overflow-hidden backdrop-blur-sm">
        <div className="p-4 border-b border-slate-700 flex items-center justify-between bg-slate-800/20">
          <div className="flex items-center gap-2 text-slate-400 text-sm font-medium">
            <FileText size={18} />
            Input Documentation
          </div>
          <label className="flex items-center gap-2 text-xs text-emerald-500 hover:text-emerald-400 cursor-pointer transition-colors px-2 py-1 rounded bg-emerald-500/10 border border-emerald-500/20">
            <Upload size={14} />
            Upload Report
            <input type="file" className="hidden" accept=".txt,.md,.json" onChange={handleFileUpload} />
          </label>
        </div>
        <textarea
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          placeholder={placeholders[0]}
          className="w-full h-48 bg-transparent p-6 text-slate-300 focus:outline-none focus:ring-1 focus:ring-emerald-500/50 resize-none font-mono text-sm leading-relaxed"
          disabled={isAnalyzing}
        />
        <div className="p-4 bg-slate-900/30 flex justify-end items-center gap-4">
          <div className="text-[10px] text-slate-500 uppercase tracking-widest mr-auto">
            Recommended: Include timeline and power structure details
          </div>
          <button
            type="submit"
            disabled={isAnalyzing || !inputText.trim()}
            className="flex items-center gap-2 bg-emerald-600 hover:bg-emerald-500 disabled:opacity-50 disabled:hover:bg-emerald-600 text-white font-bold py-2.5 px-6 rounded-lg transition-all shadow-lg shadow-emerald-900/20"
          >
            {isAnalyzing ? (
              <>
                <Loader2 className="animate-spin" size={18} />
                Decoding Structures...
              </>
            ) : (
              <>
                <Search size={18} />
                Run Pattern Recognition
              </>
            )}
          </button>
        </div>
      </div>
    </form>
  );
};

export default AnalysisForm;

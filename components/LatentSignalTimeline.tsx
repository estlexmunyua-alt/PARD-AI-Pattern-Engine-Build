
import React from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceLine } from 'recharts';
import { SignalTimelinePoint } from '../types';
import { Info, AlertCircle } from 'lucide-react';

interface LatentSignalTimelineProps {
  data: SignalTimelinePoint[];
  title?: string;
  description?: string;
}

const LatentSignalTimeline: React.FC<LatentSignalTimelineProps> = ({ data, title, description }) => {
  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-slate-900 border border-slate-700 p-4 rounded-xl shadow-2xl backdrop-blur-md">
          <p className="text-xs font-bold text-slate-500 uppercase mb-2">Month {label}</p>
          <div className="space-y-2">
            <div className="flex items-center justify-between gap-8">
              <span className="text-[10px] text-slate-400">PARD-AI Signal:</span>
              <span className="text-xs font-bold text-emerald-400">{(payload[0].value * 100).toFixed(0)}%</span>
            </div>
            <div className="flex items-center justify-between gap-8">
              <span className="text-[10px] text-slate-400">Conventional Averaging:</span>
              <span className="text-xs font-bold text-blue-400">{(payload[1].value * 100).toFixed(0)}%</span>
            </div>
            {data[label]?.contradictionFlag && (
              <div className="mt-2 pt-2 border-t border-slate-800 flex items-center gap-2">
                <AlertCircle size={12} className="text-amber-500" />
                <span className="text-[9px] font-bold text-amber-500 uppercase">High Contradiction Node</span>
              </div>
            )}
            {data[label]?.note && (
               <p className="text-[10px] text-slate-500 italic mt-1 max-w-[180px]">"{data[label].note}"</p>
            )}
          </div>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="bg-slate-900/60 border border-slate-800 rounded-3xl p-8 space-y-6">
      <div className="flex items-start justify-between">
        <div>
          <h3 className="text-lg font-bold text-white uppercase tracking-wider flex items-center gap-2">
            {title || "Signal Evolution Timeline"}
          </h3>
          <p className="text-xs text-slate-500 mt-1">{description || "Visualizing the divergence between conventional synthesis and PARD-AI preservation."}</p>
        </div>
        <div className="flex gap-4">
           <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-emerald-500 rounded-full" />
              <span className="text-[10px] text-slate-400 uppercase font-bold">Latent Buffer</span>
           </div>
           <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-blue-500 rounded-full" />
              <span className="text-[10px] text-slate-400 uppercase font-bold">Standard Avg</span>
           </div>
        </div>
      </div>

      <div className="h-64 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
            <defs>
              <linearGradient id="colorLatent" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#10b981" stopOpacity={0.3}/>
                <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
              </linearGradient>
              <linearGradient id="colorConv" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.2}/>
                <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
            <XAxis 
              dataKey="month" 
              stroke="#475569" 
              fontSize={10} 
              tickLine={false} 
              axisLine={false}
              label={{ value: 'Months from Baseline', position: 'insideBottom', offset: -5, fontSize: 9, fill: '#64748b' }}
            />
            <YAxis 
              stroke="#475569" 
              fontSize={10} 
              tickLine={false} 
              axisLine={false}
              tickFormatter={(v) => `${(v * 100).toFixed(0)}%`}
            />
            <Tooltip content={<CustomTooltip />} />
            <Area 
              type="monotone" 
              dataKey="latentSignalStrength" 
              stroke="#10b981" 
              strokeWidth={3}
              fillOpacity={1} 
              fill="url(#colorLatent)" 
              animationDuration={2000}
            />
            <Area 
              type="monotone" 
              dataKey="conventionalAveraging" 
              stroke="#3b82f6" 
              strokeWidth={2}
              strokeDasharray="5 5"
              fillOpacity={1} 
              fill="url(#colorConv)" 
              animationDuration={1500}
            />
            {data.map((p, i) => p.contradictionFlag && (
              <ReferenceLine key={i} x={p.month} stroke="#f59e0b" strokeWidth={1} strokeDasharray="3 3" />
            ))}
          </AreaChart>
        </ResponsiveContainer>
      </div>

      <div className="flex items-center gap-3 p-4 bg-slate-950/50 border border-slate-800 rounded-xl">
        <Info size={16} className="text-slate-600 shrink-0" />
        <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest leading-relaxed">
          The divergence area represents the "Structural Blindspot" of conventional analysis. 
          PARD-AI preserves the signal amplitude by refusing to consolidate contradictory evidence.
        </p>
      </div>
    </div>
  );
};

export default LatentSignalTimeline;

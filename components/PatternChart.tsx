
import React from 'react';
import { ScatterChart, Scatter, XAxis, YAxis, ZAxis, Tooltip, ResponsiveContainer, Cell, LabelList } from 'recharts';
import { Pattern } from '../types';

interface PatternChartProps {
  patterns: Pattern[];
}

const PatternChart: React.FC<PatternChartProps> = ({ patterns }) => {
  const data = patterns.map(p => ({
    name: p.name,
    x: p.confidenceScore * 100,
    y: parseFloat(p.failureRate) || 0,
    z: p.isEmerging ? 50 : 150,
    fill: p.isEmerging ? '#f59e0b' : '#10b981'
  }));

  const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      const p = payload[0].payload;
      return (
        <div className="bg-slate-900 border border-slate-700 p-3 rounded shadow-xl text-xs">
          <p className="font-bold text-slate-100 mb-1">{p.name}</p>
          <p className="text-emerald-400">Confidence: {p.x}%</p>
          <p className="text-rose-400">Estimated Risk: {p.y}%</p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="h-64 w-full bg-slate-800/20 border border-slate-700/50 rounded-xl p-4">
      <div className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-4 flex justify-between">
        <span>Structural Landscape: Risk vs Confidence</span>
        <span className="text-emerald-500">• Established</span>
        <span className="text-amber-500">• Emerging</span>
      </div>
      <ResponsiveContainer width="100%" height="100%">
        <ScatterChart margin={{ top: 20, right: 20, bottom: 20, left: 0 }}>
          <XAxis 
            type="number" 
            dataKey="x" 
            name="Confidence" 
            unit="%" 
            stroke="#475569" 
            fontSize={10} 
            label={{ value: 'Confidence', position: 'insideBottom', offset: -10, fontSize: 10, fill: '#64748b' }}
          />
          <YAxis 
            type="number" 
            dataKey="y" 
            name="Risk" 
            unit="%" 
            stroke="#475569" 
            fontSize={10} 
            label={{ value: 'Failure Risk', angle: -90, position: 'insideLeft', fontSize: 10, fill: '#64748b' }}
          />
          <ZAxis type="number" dataKey="z" range={[50, 200]} />
          <Tooltip content={<CustomTooltip />} />
          <Scatter data={data}>
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={entry.fill} strokeWidth={2} stroke="#1e293b" />
            ))}
          </Scatter>
        </ScatterChart>
      </ResponsiveContainer>
    </div>
  );
};

export default PatternChart;

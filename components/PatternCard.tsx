
import React, { useState } from 'react';
import { Pattern, LensAnalysis } from '../types';
import { 
  AlertTriangle, 
  BarChart3, 
  Clock, 
  ShieldAlert, 
  Zap, 
  ShieldCheck, 
  Search, 
  Users, 
  Eye, 
  Building2, 
  Hammer, 
  MessagesSquare,
  Scale,
  BadgeCheck,
  Heart,
  Globe,
  Ghost,
  Activity,
  Gamepad2,
  Skull,
  ShieldBan,
  Hourglass,
  History,
  Timer
} from 'lucide-react';

interface PatternCardProps {
  pattern: Pattern;
}

type ViewState = 'architecture' | 'validation' | 'epistemic' | 'community' | 'resistance' | 'gaming' | 'time';

const PatternCard: React.FC<PatternCardProps> = ({ pattern }) => {
  const [view, setView] = useState<ViewState>('architecture');

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Validated': return 'text-emerald-400 bg-emerald-500/10 border-emerald-500/30';
      case 'Partially Validated': return 'text-amber-400 bg-amber-500/10 border-amber-500/30';
      default: return 'text-blue-400 bg-blue-500/10 border-blue-500/30';
    }
  };

  const getCommunityStatusColor = (status: string) => {
    switch (status) {
      case 'Aligned': return 'text-emerald-400 bg-emerald-500/10 border-emerald-500/30';
      case 'Partially Aligned': return 'text-amber-400 bg-amber-500/10 border-amber-500/30';
      default: return 'text-rose-400 bg-rose-500/10 border-rose-500/30';
    }
  };

  const getResistanceColor = (score: number) => {
    if (score > 70) return 'text-rose-400 bg-rose-500/10 border-rose-500/30';
    if (score > 40) return 'text-amber-400 bg-amber-500/10 border-amber-500/30';
    return 'text-emerald-400 bg-emerald-500/10 border-emerald-500/30';
  };

  const getUrgencyColor = (urgency: string) => {
    switch (urgency) {
      case 'Critical': return 'text-rose-400 bg-rose-500/10 border-rose-500/30';
      case 'High': return 'text-amber-400 bg-amber-500/10 border-amber-500/30';
      case 'Medium': return 'text-blue-400 bg-blue-500/10 border-blue-500/30';
      default: return 'text-emerald-400 bg-emerald-500/10 border-emerald-500/30';
    }
  };

  const getGamingLevelColor = (level: number) => {
    switch(level) {
      case 3: return 'text-rose-400 bg-rose-500/10 border-rose-500/30';
      case 2: return 'text-amber-400 bg-amber-500/10 border-amber-500/30';
      case 1: return 'text-blue-400 bg-blue-500/10 border-blue-500/30';
      default: return 'text-slate-400 bg-slate-500/10 border-slate-500/30';
    }
  };

  const LensSection = ({ title, icon: Icon, data, color }: { title: string, icon: any, data: LensAnalysis, color: string }) => (
    <div className={`p-4 rounded-lg bg-slate-900/60 border-l-4 ${color}`}>
      <div className="flex items-center gap-2 mb-3">
        <Icon size={16} className="text-slate-100" />
        <h4 className="font-bold text-xs text-slate-100 uppercase tracking-wider">{title}</h4>
      </div>
      <div className="space-y-3">
        <div>
          <span className="text-[10px] text-slate-500 font-bold uppercase block mb-1">Key Elements</span>
          <div className="flex flex-wrap gap-1">
            {data.keyElements.map((el, i) => (
              <span key={i} className="text-[10px] bg-slate-800 text-slate-300 px-2 py-0.5 rounded border border-slate-700">{el}</span>
            ))}
          </div>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <span className="text-[10px] text-emerald-500/70 font-bold uppercase block mb-1">Strengths</span>
            <p className="text-[11px] text-slate-400 leading-tight">{data.strengths}</p>
          </div>
          <div>
            <span className="text-[10px] text-rose-500/70 font-bold uppercase block mb-1">Blind Spots</span>
            <p className="text-[11px] text-slate-400 leading-tight">{data.blindSpots}</p>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="bg-slate-800/50 border border-slate-700 rounded-xl overflow-hidden hover:border-emerald-500/50 transition-all duration-300 group flex flex-col min-h-[580px]">
      {/* Card Header */}
      <div className="p-6 border-b border-slate-700/50">
        <div className="flex justify-between items-start mb-4">
          <div className="flex flex-col">
            <span className="text-xs font-bold uppercase tracking-wider text-emerald-500 mb-1 flex items-center gap-2">
              <Zap size={14} />
              {pattern.patternFamily}
              <span className={`px-2 py-0.5 rounded-full text-[10px] border ${getStatusColor(pattern.validationStatus)}`}>
                {pattern.validationStatus.toUpperCase()}
              </span>
            </span>
            <h3 className="text-xl font-bold text-slate-100 group-hover:text-emerald-400 transition-colors">
              {pattern.name}
            </h3>
          </div>
          <div className="flex flex-col items-end">
            <div className="text-[10px] text-slate-400 mb-1 uppercase tracking-widest font-bold">Confidence</div>
            <div className="flex items-center gap-1">
              <div className="w-16 h-1.5 bg-slate-700 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-emerald-500" 
                  style={{ width: `${pattern.confidenceScore * 100}%` }}
                />
              </div>
              <span className="text-xs font-mono">{(pattern.confidenceScore * 100).toFixed(0)}%</span>
            </div>
          </div>
        </div>
        <p className="text-slate-300 leading-relaxed text-sm h-12 overflow-hidden text-ellipsis line-clamp-2">
          {pattern.structuralConditions}
        </p>
      </div>

      {/* Content Area */}
      <div className="flex-1 p-6 overflow-y-auto max-h-[420px] custom-scrollbar">
        {view === 'architecture' && (
          <div className="animate-in fade-in duration-300 space-y-6">
            <div className="grid grid-cols-2 gap-3">
              <div className="bg-slate-900/40 p-3 rounded-lg border border-slate-700/50">
                <div className="flex items-center gap-2 text-slate-400 text-[10px] mb-1 uppercase tracking-wider">
                  <BarChart3 size={12} />
                  Prevalence
                </div>
                <div className="text-xs font-semibold">{pattern.historicalPrevalence}</div>
              </div>
              <div className="bg-slate-900/40 p-3 rounded-lg border border-slate-700/50">
                <div className="flex items-center gap-2 text-slate-400 text-[10px] mb-1 uppercase tracking-wider">
                  <Clock size={12} />
                  Risk Rate
                </div>
                <div className="text-xs font-semibold text-rose-400">{pattern.failureRate}</div>
              </div>
            </div>
            <div>
              <div className="flex items-center gap-2 text-amber-500 text-[10px] font-bold uppercase tracking-wider mb-3">
                <AlertTriangle size={12} />
                Early Warning Signals
              </div>
              <ul className="space-y-1.5">
                {pattern.earlyWarningSignals.map((signal, idx) => (
                  <li key={idx} className="flex items-start gap-2 text-[11px] text-slate-400 leading-tight">
                    <span className="mt-1.5 w-1 h-1 rounded-full bg-slate-600 flex-shrink-0" />
                    {signal}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}

        {view === 'validation' && (
          <div className="animate-in fade-in slide-in-from-right-2 duration-300 space-y-6">
             <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-blue-400 text-[10px] font-bold uppercase tracking-wider">
                <Users size={12} /> Robustness Context
              </div>
              <span className="text-xs font-mono text-blue-400">{(pattern.robustnessScore * 100).toFixed(0)}% Score</span>
            </div>
            
            <div className="space-y-2">
              {[
                { label: 'Source Diversity', val: pattern.metrics.sourceDiversity },
                { label: 'Consistency', val: pattern.metrics.narrativeConsistency },
                { label: 'Replication', val: pattern.metrics.crossContextReplication }
              ].map(m => (
                <div key={m.label} className="flex items-center justify-between text-[10px]">
                  <span className="text-slate-500">{m.label}</span>
                  <div className="flex items-center gap-2">
                     <div className="w-16 h-1 bg-slate-700 rounded-full overflow-hidden">
                      <div className="h-full bg-blue-500/70" style={{ width: `${m.val * 100}%` }} />
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="pt-4 border-t border-slate-700/50">
               <span className="text-[10px] text-rose-400/70 font-bold uppercase block mb-2">Missing Perspectives</span>
               <ul className="space-y-1.5">
                {pattern.missingPerspectives.map((p, idx) => (
                  <li key={idx} className="flex items-start gap-2 text-[11px] text-slate-400 leading-tight">
                    <span className="mt-1.5 w-1 h-1 rounded-full bg-rose-500/50 flex-shrink-0" />
                    {p}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}

        {view === 'epistemic' && (
          <div className="animate-in fade-in slide-in-from-right-4 duration-300 space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-emerald-400 text-[10px] font-bold uppercase tracking-wider">
                <Scale size={12} /> Epistemic Justice
              </div>
              <span className="text-xs font-mono text-emerald-400">{(pattern.epistemicJusticeScore * 100).toFixed(0)}% Score</span>
            </div>

            <div className="space-y-3">
              <LensSection title="Institutional" icon={Building2} data={pattern.lenses.institutional} color="border-blue-500" />
              <LensSection title="Practitioner" icon={Hammer} data={pattern.lenses.practitioner} color="border-amber-500" />
              <LensSection title="Community" icon={MessagesSquare} data={pattern.lenses.community} color="border-emerald-500" />
              
              {pattern.epistemicJusticeScore < 0.6 && (
                <div className="p-3 rounded bg-rose-500/10 border border-rose-500/20">
                  <span className="text-[10px] text-rose-400 font-bold uppercase block mb-1">Recommendations</span>
                  <ul className="text-[10px] text-slate-400 space-y-1">
                    {pattern.recommendations.map((r, i) => <li key={i}>• {r}</li>)}
                  </ul>
                </div>
              )}
            </div>
          </div>
        )}

        {view === 'community' && (
          <div className="animate-in fade-in slide-in-from-right-4 duration-300 space-y-5">
            <div className="bg-emerald-500/10 border border-emerald-500/30 p-4 rounded-xl relative overflow-hidden">
               <div className="absolute top-0 right-0 p-2 opacity-20">
                  <BadgeCheck size={48} className="text-emerald-500" />
               </div>
               <div className="flex items-center gap-2 text-emerald-400 text-[10px] font-bold uppercase tracking-widest mb-2">
                <Heart size={14} /> Community Integration Certificate
              </div>
              <div className="text-xs text-slate-200 mb-2">
                Verified by <span className="text-emerald-400 font-bold">{pattern.communityValidation.validatorCount}</span> Community Indicators
              </div>
              <div className={`text-[10px] font-bold px-2 py-1 rounded inline-block border ${getCommunityStatusColor(pattern.communityValidation.status)}`}>
                STATUS: {pattern.communityValidation.status.toUpperCase()}
              </div>
            </div>

            <div className="grid grid-cols-3 gap-2">
               {[
                 { label: 'Term Match', val: pattern.communityValidation.alignmentScores.terminologyMatch },
                 { label: 'Priority', val: pattern.communityValidation.alignmentScores.priorityAlignment },
                 { label: 'Power Awareness', val: pattern.communityValidation.alignmentScores.powerAwareness }
               ].map(score => (
                 <div key={score.label} className="bg-slate-900/40 p-2 rounded border border-slate-700/50 text-center">
                    <div className="text-[8px] text-slate-500 uppercase font-bold mb-1">{score.label}</div>
                    <div className="text-xs font-mono text-emerald-400">{(score.val * 100).toFixed(0)}%</div>
                 </div>
               ))}
            </div>

            <div className="space-y-4">
               <div>
                  <span className="text-[10px] text-slate-500 font-bold uppercase block mb-2">Community Insights</span>
                  <div className="space-y-2">
                     <div className="p-2 rounded bg-emerald-500/5 border border-emerald-500/10">
                        <div className="text-[9px] text-emerald-400 font-bold uppercase mb-1">Confirmed</div>
                        <ul className="text-[10px] text-slate-400 space-y-1">
                          {pattern.communityValidation.insights.confirmed.map((item, i) => <li key={i}>• {item}</li>)}
                        </ul>
                     </div>
                     <div className="p-2 rounded bg-amber-500/5 border border-amber-500/10">
                        <div className="text-[9px] text-amber-400 font-bold uppercase mb-1">Challenged</div>
                        <ul className="text-[10px] text-slate-400 space-y-1">
                          {pattern.communityValidation.insights.challenged.map((item, i) => <li key={i}>• {item}</li>)}
                        </ul>
                     </div>
                  </div>
               </div>

               <div className="p-3 rounded bg-slate-900/60 border border-slate-700">
                  <div className="flex items-center gap-2 text-slate-100 text-[10px] font-bold uppercase tracking-wider mb-2">
                    <Globe size={12} className="text-blue-400" /> Cultural Translation
                  </div>
                  <p className="text-[11px] text-slate-400 italic">"{pattern.communityValidation.culturalTranslationNotes}"</p>
               </div>
            </div>
          </div>
        )}

        {view === 'resistance' && (
          <div className="animate-in fade-in slide-in-from-right-4 duration-300 space-y-6">
            <div className="bg-slate-900/60 p-4 rounded-xl border border-slate-700 relative overflow-hidden">
              <div className="absolute top-0 right-0 p-2 opacity-10">
                <Ghost size={40} className="text-rose-400" />
              </div>
              <div className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-1">Target Entity</div>
              <div className="text-sm font-bold text-slate-100 mb-4">{pattern.resistanceAnalysis.organizationName}</div>
              
              <div className="flex items-end justify-between mb-2">
                <div className="flex flex-col">
                  <span className="text-[10px] text-slate-500 font-bold uppercase">Resistance Score</span>
                  <span className={`text-2xl font-mono font-bold ${getResistanceColor(pattern.resistanceAnalysis.score).split(' ')[0]}`}>
                    {pattern.resistanceAnalysis.score.toFixed(0)}
                  </span>
                </div>
                <div className={`px-2 py-1 rounded text-[10px] font-bold border ${getResistanceColor(pattern.resistanceAnalysis.score)}`}>
                  {pattern.resistanceAnalysis.interpretation.toUpperCase()} RESISTANCE
                </div>
              </div>

              <div className="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden">
                <div 
                  className={`h-full ${getResistanceColor(pattern.resistanceAnalysis.score).split(' ')[1].replace('bg-', '')}`} 
                  style={{ width: `${pattern.resistanceAnalysis.score}%` }}
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              {[
                { label: 'Persistence', val: pattern.resistanceAnalysis.metrics.persistence, icon: Activity },
                { label: 'Bias', val: pattern.resistanceAnalysis.metrics.pathwaySelectionBias, icon: ShieldAlert },
                { label: 'Delay', val: pattern.resistanceAnalysis.metrics.delayInflation, icon: Clock },
                { label: 'Theater', val: pattern.resistanceAnalysis.metrics.learningTheater, icon: Eye }
              ].map(metric => (
                <div key={metric.label} className="bg-slate-900/40 p-2 rounded border border-slate-700/50">
                  <div className="flex items-center gap-1.5 text-[8px] text-slate-500 uppercase font-bold mb-1">
                    <metric.icon size={10} /> {metric.label}
                  </div>
                  <div className="text-xs font-mono text-slate-200">{metric.val}%</div>
                </div>
              ))}
            </div>

            <div className="space-y-4">
              <div>
                <span className="text-[10px] text-slate-500 font-bold uppercase block mb-2">Behavioral Evidence</span>
                <ul className="text-[10px] text-slate-400 space-y-1 list-disc pl-4">
                  {pattern.resistanceAnalysis.keyEvidence.map((ev, i) => <li key={i}>{ev}</li>)}
                </ul>
              </div>

              <div className="p-3 rounded bg-rose-500/5 border border-rose-500/10">
                <span className="text-[10px] text-rose-400 font-bold uppercase block mb-1">Recommended Engagement</span>
                <p className="text-[11px] text-slate-300 leading-tight italic">"{pattern.resistanceAnalysis.recommendedApproach}"</p>
              </div>
            </div>
          </div>
        )}

        {view === 'gaming' && (
          <div className="animate-in fade-in slide-in-from-right-4 duration-300 space-y-6">
            <div className={`p-4 rounded-xl border relative overflow-hidden ${getGamingLevelColor(pattern.gamingAnalysis.level)}`}>
              <div className="absolute top-0 right-0 p-2 opacity-10">
                <Gamepad2 size={40} />
              </div>
              <div className="flex items-center gap-2 mb-2">
                <Skull size={18} />
                <span className="text-[10px] font-bold uppercase tracking-[0.2em]">Gaming Detection Alert</span>
              </div>
              <div className="text-sm font-bold mb-1">Level {pattern.gamingAnalysis.level}: {pattern.gamingAnalysis.method}</div>
              <div className="flex items-center gap-2 mt-3">
                 <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border border-current`}>
                   URGENCY: {pattern.gamingAnalysis.urgency}
                 </span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="bg-slate-900/60 p-3 rounded-lg border border-slate-700">
                <div className="text-[8px] text-slate-500 uppercase font-bold mb-1">NRDI Index</div>
                <div className={`text-lg font-mono font-bold ${pattern.gamingAnalysis.metrics.nrdi > 2.0 ? 'text-rose-400' : 'text-emerald-400'}`}>
                  {pattern.gamingAnalysis.metrics.nrdi.toFixed(2)}
                </div>
                <div className="text-[8px] text-slate-600">Narrative vs. Resource Divergence</div>
              </div>
              <div className="bg-slate-900/60 p-3 rounded-lg border border-slate-700">
                <div className="text-[8px] text-slate-500 uppercase font-bold mb-1">PRIR Ratio</div>
                <div className="text-lg font-mono font-bold text-blue-400">
                  {pattern.gamingAnalysis.metrics.prir.toFixed(2)}
                </div>
                <div className="text-[8px] text-slate-600">Power-Risk Initiative Ratio</div>
              </div>
            </div>

            <div className="space-y-4">
              <div>
                <span className="text-[10px] text-slate-500 font-bold uppercase block mb-2">Concrete Evidence</span>
                <ul className="text-[10px] text-slate-400 space-y-1 list-disc pl-4">
                  {pattern.gamingAnalysis.evidence.map((ev, i) => <li key={i}>{ev}</li>)}
                </ul>
              </div>

              <div className="bg-slate-900/60 p-3 rounded-lg border-l-2 border-rose-500/50">
                <span className="text-[10px] text-rose-400/70 font-bold uppercase block mb-1">Structural Risk</span>
                <p className="text-[11px] text-slate-300 leading-tight">{pattern.gamingAnalysis.risk}</p>
              </div>

              <div>
                <span className="text-[10px] text-emerald-500 font-bold uppercase block mb-2">Counter-Measures</span>
                <div className="flex flex-col gap-2">
                  {pattern.gamingAnalysis.counterMeasures.map((cm, i) => (
                    <div key={i} className="flex items-center gap-2 bg-slate-800/50 p-2 rounded text-[10px] text-slate-300">
                      <ShieldBan size={12} className="text-emerald-500" />
                      {cm}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {view === 'time' && (
          <div className="animate-in fade-in slide-in-from-right-4 duration-300 space-y-6">
            <div className={`p-4 rounded-xl border relative overflow-hidden ${getUrgencyColor(pattern.timeAnalysis.urgency)}`}>
               <div className="absolute top-0 right-0 p-2 opacity-10">
                  <Hourglass size={40} />
               </div>
               <div className="flex items-center gap-2 mb-2 text-white/90">
                <Timer size={18} />
                <span className="text-[10px] font-bold uppercase tracking-[0.2em]">Temporal Asymmetry Dashboard</span>
              </div>
              <div className="text-2xl font-mono font-bold text-white mb-1">
                {pattern.timeAnalysis.countdownDays} Days
              </div>
              <p className="text-[10px] font-bold uppercase text-white/70">Until Effective Intervention Window Closes</p>
              <div className={`mt-3 px-2 py-0.5 rounded border border-current text-[10px] font-bold inline-block`}>
                URGENCY: {pattern.timeAnalysis.urgency.toUpperCase()}
              </div>
            </div>

            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <div className="bg-slate-900/60 p-3 rounded-lg border border-slate-700">
                  <div className="text-[8px] text-slate-500 uppercase font-bold mb-1">Time to Harm (TTH)</div>
                  <div className="text-sm font-mono text-slate-200">
                    {pattern.timeAnalysis.timeToHarm.rangeMonths[0]}-{pattern.timeAnalysis.timeToHarm.rangeMonths[1]} months
                  </div>
                  <div className="text-[8px] text-slate-600">Confidence: {pattern.timeAnalysis.timeToHarm.confidence * 100}%</div>
                </div>
                <div className="bg-slate-900/60 p-3 rounded-lg border border-slate-700">
                  <div className="text-[8px] text-slate-500 uppercase font-bold mb-1">Time to Lock-In (TTL)</div>
                  <div className="text-sm font-mono text-slate-200">{pattern.timeAnalysis.timeToLockInMonths} months</div>
                  <div className="text-[8px] text-slate-600">Irreversibility Threshold</div>
                </div>
              </div>

              <div className="bg-slate-900/60 p-3 rounded-lg border border-slate-700">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[10px] text-slate-500 font-bold uppercase">Intervention Window</span>
                  <span className="text-[10px] text-slate-400">{pattern.timeAnalysis.currentStatus.remainingMonths}mo left</span>
                </div>
                <div className="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden flex">
                  <div 
                    className="h-full bg-blue-500" 
                    style={{ width: `${(pattern.timeAnalysis.currentStatus.elapsedMonths / (pattern.timeAnalysis.currentStatus.elapsedMonths + pattern.timeAnalysis.currentStatus.remainingMonths)) * 100}%` }}
                  />
                  <div className="h-full bg-emerald-500 flex-1" />
                </div>
                <div className="flex justify-between mt-1">
                   <span className="text-[8px] text-slate-600 uppercase font-bold">Elapsed ({pattern.timeAnalysis.currentStatus.elapsedMonths}m)</span>
                   <span className="text-[8px] text-emerald-500/70 uppercase font-bold">Action Window</span>
                </div>
              </div>

              <div className="p-3 bg-slate-900/40 rounded border border-slate-700/50">
                <span className="text-[10px] text-slate-500 font-bold uppercase block mb-1">Risk Logic</span>
                <p className="text-[11px] text-slate-300 leading-tight italic">"{pattern.timeAnalysis.reasoning}"</p>
              </div>

              <div className="pt-4 border-t border-slate-700/50">
                 <div className="flex items-center gap-2 text-slate-100 text-[10px] font-bold uppercase tracking-wider mb-3">
                    <History size={12} className="text-blue-400" /> Historical Outcomes
                 </div>
                 <div className="space-y-2">
                    <div className="flex justify-between items-center text-[10px]">
                       <span className="text-slate-500">Success within Window</span>
                       <span className="text-emerald-400 font-bold">{pattern.timeAnalysis.historicalContext.successInWindow}%</span>
                    </div>
                    <div className="flex justify-between items-center text-[10px]">
                       <span className="text-slate-500">Success after Delay</span>
                       <span className="text-rose-400 font-bold">{pattern.timeAnalysis.historicalContext.successAfterDelay}%</span>
                    </div>
                 </div>
                 <div className="mt-4 p-2 bg-rose-500/5 border border-rose-500/10 rounded">
                    <span className="text-[9px] text-rose-400/70 font-bold uppercase block mb-1">Primary Regret Index</span>
                    <p className="text-[10px] text-slate-400 italic">"{pattern.timeAnalysis.historicalContext.commonRegret}"</p>
                 </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Card Tab Footer */}
      <div className="flex border-t border-slate-700 overflow-x-auto no-scrollbar bg-slate-900/20">
        <button 
          onClick={() => setView('architecture')}
          className={`flex-1 min-w-[50px] py-3 text-[10px] font-bold uppercase tracking-wider flex flex-col items-center justify-center gap-1 transition-colors border-r border-slate-700 ${view === 'architecture' ? 'bg-slate-700/50 text-emerald-400' : 'text-slate-500 hover:text-slate-300'}`}
        >
          <Search size={10} /> Arch
        </button>
        <button 
          onClick={() => setView('validation')}
          className={`flex-1 min-w-[50px] py-3 text-[10px] font-bold uppercase tracking-wider flex flex-col items-center justify-center gap-1 transition-colors border-r border-slate-700 ${view === 'validation' ? 'bg-slate-700/50 text-blue-400' : 'text-slate-500 hover:text-slate-300'}`}
        >
          <ShieldAlert size={10} /> Valid
        </button>
        <button 
          onClick={() => setView('epistemic')}
          className={`flex-1 min-w-[50px] py-3 text-[10px] font-bold uppercase tracking-wider flex flex-col items-center justify-center gap-1 transition-colors border-r border-slate-700 ${view === 'epistemic' ? 'bg-slate-700/50 text-emerald-500' : 'text-slate-500 hover:text-slate-300'}`}
        >
          <Eye size={10} /> Lens
        </button>
        <button 
          onClick={() => setView('community')}
          className={`flex-1 min-w-[50px] py-3 text-[10px] font-bold uppercase tracking-wider flex flex-col items-center justify-center gap-1 transition-colors border-r border-slate-700 ${view === 'community' ? 'bg-slate-700/50 text-emerald-500' : 'text-slate-500 hover:text-slate-300'}`}
        >
          <Users size={10} /> Comms
        </button>
        <button 
          onClick={() => setView('resistance')}
          className={`flex-1 min-w-[50px] py-3 text-[10px] font-bold uppercase tracking-wider flex flex-col items-center justify-center gap-1 transition-colors border-r border-slate-700 ${view === 'resistance' ? 'bg-slate-700/50 text-rose-400' : 'text-slate-500 hover:text-slate-300'}`}
        >
          <Ghost size={10} /> Resist
        </button>
        <button 
          onClick={() => setView('gaming')}
          className={`flex-1 min-w-[50px] py-3 text-[10px] font-bold uppercase tracking-wider flex flex-col items-center justify-center gap-1 transition-colors border-r border-slate-700 ${view === 'gaming' ? 'bg-slate-700/50 text-rose-500' : 'text-slate-500 hover:text-slate-300'}`}
        >
          <Gamepad2 size={10} /> Game
        </button>
        <button 
          onClick={() => setView('time')}
          className={`flex-1 min-w-[50px] py-3 text-[10px] font-bold uppercase tracking-wider flex flex-col items-center justify-center gap-1 transition-colors ${view === 'time' ? 'bg-slate-700/50 text-blue-400' : 'text-slate-500 hover:text-slate-300'}`}
        >
          <Clock size={10} /> Time
        </button>
      </div>
    </div>
  );
};

export default PatternCard;

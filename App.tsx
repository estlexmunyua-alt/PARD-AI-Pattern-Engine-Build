
import React, { useState, useEffect } from 'react';
import { AnalysisResult, AnalysisStatus, RequestPriority, AudienceType, AnalysisMode } from './types';
import { analyzeNarrative } from './services/geminiService';
import { breaker } from './services/circuitBreaker';
import { shedder } from './services/loadShedder';
import AnalysisForm from './components/AnalysisForm';
import PatternCard from './components/PatternCard';
import PatternChart from './components/PatternChart';
import TruthDeliveryDashboard from './components/TruthDeliveryDashboard';
import HumanAgencyDashboard from './components/HumanAgencyDashboard';
import SystemRelianceDashboard from './components/SystemRelianceDashboard';
import RegretAnticipationDashboard from './components/RegretAnticipationDashboard';
import SelfAwarenessDashboard from './components/SelfAwarenessDashboard';
import AmbiguityDashboard from './components/AmbiguityDashboard';
import OrchestrationBridge from './components/OrchestrationBridge';
import CommunicationAudienceSelector from './components/CommunicationAudienceSelector';
import ModeToggle from './components/ModeToggle';
import CaseStudyDemo from './components/CaseStudyDemo';
import Module2Dashboard from './components/Module2Dashboard';
import NarrativeGuide from './components/NarrativeGuide';
import { 
  Binary, 
  Database, 
  LayoutDashboard, 
  Settings2, 
  Info, 
  RefreshCw, 
  Layers, 
  Zap, 
  ShieldAlert, 
  Eye, 
  Activity, 
  Gauge, 
  HelpCircle,
  ArrowRight,
  TrendingDown,
  Clock,
  MessageSquare,
  Sparkles,
  ShieldCheck,
  Split,
  Box,
  Waves,
  History,
  BookOpen
} from 'lucide-react';

const App: React.FC = () => {
  const [status, setStatus] = useState<AnalysisStatus>(AnalysisStatus.IDLE);
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [audience, setAudience] = useState<AudienceType>(AudienceType.TECHNICAL);
  const [mode, setMode] = useState<AnalysisMode>('OBSERVER');
  const [activeModule, setActiveModule] = useState<'M1' | 'M2' | 'BRIEF'>('M1');
  const [error, setError] = useState<string | null>(null);
  const [showDemo, setShowDemo] = useState(false);
  const [breakerMetrics, setBreakerMetrics] = useState(breaker.getMetrics());
  const [shedMetrics, setShedMetrics] = useState(shedder.getMetrics());

  useEffect(() => {
    const interval = setInterval(() => {
      setBreakerMetrics(breaker.getMetrics());
      setShedMetrics(shedder.getMetrics());
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const handleAnalysis = async (text: string) => {
    setStatus(AnalysisStatus.ANALYZING);
    setError(null);
    setShowDemo(false);
    try {
      const analysisData = await analyzeNarrative(text, mode);
      setResult(analysisData);
      setStatus(AnalysisStatus.COMPLETED);
    } catch (err: any) {
      console.error(err);
      setError(err.message || 'An unexpected structural error occurred during pattern recognition.');
      setStatus(AnalysisStatus.ERROR);
    }
  };

  const resetAnalysis = () => {
    setResult(null);
    setStatus(AnalysisStatus.IDLE);
    setError(null);
    setShowDemo(false);
  };

  return (
    <div className="min-h-screen flex flex-col font-sans selection:bg-emerald-500/30 text-slate-100">
      <nav className="fixed top-0 left-0 h-full w-20 bg-slate-900 border-r border-slate-800 flex flex-col items-center py-8 gap-10 z-50">
        <div className="text-emerald-500 p-2 bg-emerald-500/10 rounded-xl"><Binary size={32} /></div>
        <div className="flex flex-col gap-6 text-slate-500">
          <button 
            onClick={() => { setShowDemo(false); setActiveModule('M1'); }} 
            className={`p-2 transition-colors rounded-lg group relative ${!showDemo && activeModule === 'M1' ? 'bg-slate-800 text-emerald-400' : 'hover:text-emerald-400'}`}
          >
            <LayoutDashboard size={24} />
            <span className="absolute left-16 bg-slate-800 text-white text-[10px] px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">Module 1 Dashboard</span>
          </button>
          <button 
            onClick={() => { setShowDemo(false); setActiveModule('M2'); }} 
            className={`p-2 transition-colors rounded-lg group relative ${!showDemo && activeModule === 'M2' ? 'bg-slate-800 text-blue-400' : 'hover:text-blue-400'}`}
          >
            <Waves size={24} />
            <span className="absolute left-16 bg-slate-800 text-white text-[10px] px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">Module 2: Latent Signal Buffer</span>
          </button>
          <button 
            onClick={() => { setShowDemo(false); setActiveModule('BRIEF'); }} 
            className={`p-2 transition-colors rounded-lg group relative ${activeModule === 'BRIEF' ? 'bg-slate-800 text-emerald-500' : 'hover:text-emerald-500'}`}
          >
            <BookOpen size={24} />
            <span className="absolute left-16 bg-slate-800 text-white text-[10px] px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">Narrative Brief</span>
          </button>
          <button 
            onClick={() => setShowDemo(true)} 
            className={`p-2 transition-colors rounded-lg group relative ${showDemo ? 'bg-slate-800 text-amber-400' : 'hover:text-amber-400'}`}
          >
            <Box size={24} />
            <span className="absolute left-16 bg-slate-800 text-white text-[10px] px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">Institutional Case Studies</span>
          </button>
          <button className="p-2 hover:text-emerald-400 transition-colors group relative">
            <Layers size={24} />
            <span className="absolute left-16 bg-slate-800 text-white text-[10px] px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">Repository Layer</span>
          </button>
        </div>
        <div className="mt-auto pb-8 text-slate-600"><Info size={24} /></div>
      </nav>

      <main className="flex-1 ml-20 bg-[#0a0f1d] min-h-screen">
        <header className="sticky top-0 z-40 bg-[#0a0f1d]/80 backdrop-blur-md border-b border-slate-800/50 px-10 py-6">
          <div className="flex justify-between items-center max-w-7xl mx-auto">
            <div className="flex items-center gap-8">
              <div>
                <h1 className="text-2xl font-bold text-white tracking-tight flex items-center gap-3">
                  PARD-AI Pattern Engine
                  <span className="text-xs bg-emerald-500/10 text-emerald-500 border border-emerald-500/20 px-2 py-0.5 rounded uppercase tracking-widest font-mono">
                    {activeModule === 'BRIEF' ? 'Methodology' : activeModule === 'M1' ? 'Module 1' : 'Module 2'}
                  </span>
                </h1>
                <p className="text-slate-400 text-sm mt-1">
                  {activeModule === 'BRIEF' ? "External Narrative & Institutional Positioning Guide." : activeModule === 'M1' 
                    ? "Structural Recognition & Multi-Audience Reporting Protocol."
                    : "Latent Signal Buffer: Contradiction Preservation & Silo Intelligence."}
                </p>
              </div>
              <div className="h-10 w-px bg-slate-800" />
              {activeModule !== 'BRIEF' && <ModeToggle mode={mode} onToggle={setMode} />}
            </div>
            
            <div className="flex items-center gap-6">
              <div className="flex flex-col items-end">
                <span className="text-[10px] uppercase text-slate-500 font-bold tracking-widest">Load Shedder</span>
                <span className={`flex items-center gap-2 text-xs font-mono font-bold ${shedMetrics.utilization > 80 ? 'text-amber-500' : 'text-emerald-500'}`}>{shedMetrics.utilization.toFixed(0)}% Util<Gauge size={12} /></span>
              </div>
              <div className="w-px h-8 bg-slate-800" />
              <div className="flex flex-col items-end">
                <span className="text-[10px] uppercase text-slate-500 font-bold tracking-widest">Breaker Status</span>
                <span className={`flex items-center gap-2 text-xs font-mono font-bold ${breakerMetrics.state === 'OPEN' ? 'text-rose-500' : 'text-emerald-500'}`}>{breakerMetrics.state}<Activity size={12} /></span>
              </div>
            </div>
          </div>
        </header>

        <div className="max-w-7xl mx-auto p-10">
          {showDemo ? (
            <CaseStudyDemo />
          ) : activeModule === 'BRIEF' ? (
            <NarrativeGuide />
          ) : (
            <>
              {status === AnalysisStatus.IDLE && (
                <div className="max-w-4xl mx-auto space-y-12 animate-in fade-in slide-in-from-bottom-6 duration-1000">
                  <div className="text-center space-y-4">
                    <h2 className="text-4xl font-bold text-slate-100">
                      {activeModule === 'M1' ? "Decode the Architecture of Failure" : "Preserve the Latent Signal"}
                    </h2>
                    <p className="text-slate-400 max-w-2xl mx-auto text-lg leading-relaxed">
                      {activeModule === 'M1' 
                        ? "PARD-AI Module 1 identifies deterministic failure modes across governance narratives." 
                        : "PARD-AI Module 2 ensures weak signals and contradictions are not averaged out by organizational silos."}
                    </p>
                  </div>
                  <AnalysisForm onAnalyze={handleAnalysis} isAnalyzing={false} />
                  
                  <div className="flex justify-center gap-4">
                    <button 
                      onClick={() => setShowDemo(true)}
                      className="flex items-center gap-2 px-6 py-3 rounded-2xl bg-slate-800/40 border border-slate-700 hover:border-amber-500/50 transition-all group"
                    >
                      <Sparkles size={18} className="text-amber-500" />
                      <span className="text-xs font-bold uppercase tracking-widest">Explore Demo Scenarios</span>
                      <ArrowRight size={14} className="text-slate-500 group-hover:translate-x-1 transition-transform" />
                    </button>
                    <button 
                      onClick={() => setActiveModule(activeModule === 'M1' ? 'M2' : 'M1')}
                      className={`flex items-center gap-2 px-6 py-3 rounded-2xl border transition-all ${activeModule === 'M1' ? 'bg-blue-500/10 border-blue-500/30 text-blue-400' : 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400'}`}
                    >
                      {activeModule === 'M1' ? <Waves size={18} /> : <LayoutDashboard size={18} />}
                      <span className="text-xs font-bold uppercase tracking-widest">Switch to Module {activeModule === 'M1' ? '2' : '1'}</span>
                    </button>
                  </div>
                </div>
              )}

              {status === AnalysisStatus.ANALYZING && (
                <div className="flex flex-col items-center justify-center py-32 space-y-8 max-w-2xl mx-auto text-center font-mono text-sm text-slate-400">
                  <div className="relative">
                    <div className="absolute inset-0 bg-emerald-500/20 blur-3xl rounded-full" />
                    <Binary className="animate-pulse text-emerald-500 relative z-10" size={64} />
                  </div>
                  <div className="space-y-2">
                    <p className="tracking-widest uppercase">ANALYZING IN {mode} MODE...</p>
                    <p className="text-[10px] text-slate-600">ORCHESTRATING {activeModule} LAYER • CALIBRATING CROSS-SILO SIGNALS</p>
                  </div>
                </div>
              )}

              {status === AnalysisStatus.ERROR && (
                <div className="max-w-2xl mx-auto bg-rose-500/10 border border-rose-500/30 p-8 rounded-2xl text-center">
                  <ShieldAlert size={48} className="text-rose-500 mx-auto mb-4" />
                  <p className="text-rose-400 font-bold mb-6">{error}</p>
                  <button onClick={resetAnalysis} className="bg-slate-800 hover:bg-slate-700 text-slate-100 px-6 py-2 rounded-lg border border-slate-700 uppercase font-bold text-xs">Reset Diagnostic</button>
                </div>
              )}

              {status === AnalysisStatus.COMPLETED && result && (
                <div className="space-y-10">
                  <div className="flex items-center justify-between gap-10">
                    <CommunicationAudienceSelector currentAudience={audience} onAudienceChange={setAudience} />
                    <div className="flex gap-2">
                       <button 
                        onClick={() => setActiveModule('M1')}
                        className={`px-4 py-2 rounded-xl text-[10px] font-bold uppercase tracking-widest transition-all ${activeModule === 'M1' ? 'bg-emerald-600 text-white shadow-lg' : 'bg-slate-800 text-slate-500 hover:text-slate-300'}`}
                       >
                         Module 1
                       </button>
                       <button 
                        onClick={() => setActiveModule('M2')}
                        className={`px-4 py-2 rounded-xl text-[10px] font-bold uppercase tracking-widest transition-all ${activeModule === 'M2' ? 'bg-blue-600 text-white shadow-lg' : 'bg-slate-800 text-slate-500 hover:text-slate-300'}`}
                       >
                         Module 2
                       </button>
                    </div>
                  </div>

                  <div className="space-y-12 animate-in fade-in slide-in-from-bottom-4 duration-700">
                    {activeModule === 'M1' ? (
                      <div className="space-y-12">
                        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                          <div className="lg:col-span-2">
                            <div className={`bg-slate-900/60 border rounded-3xl overflow-hidden backdrop-blur-xl transition-all ${mode === 'FULL' ? 'border-rose-500/40 shadow-2xl shadow-rose-900/10' : 'border-slate-800'}`}>
                              <div className={`p-6 bg-slate-800/40 border-b flex items-center justify-between ${mode === 'FULL' ? 'border-rose-500/20' : 'border-slate-800'}`}>
                                <div className="flex items-center gap-3">
                                  <Eye size={20} className={mode === 'FULL' ? 'text-rose-500' : 'text-emerald-500'} />
                                  <h2 className="text-lg font-bold uppercase tracking-[0.2em]">{audience} Perspective ({mode})</h2>
                                </div>
                                <div className={`text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full border transition-all ${mode === 'FULL' ? 'bg-rose-500 text-white border-rose-400' : 'bg-slate-900 text-slate-500 border-slate-800'}`}>
                                  {mode} Synthesis Active
                                </div>
                              </div>

                              <div className="p-8">
                                {audience === AudienceType.TECHNICAL && (
                                  <div className="space-y-8">
                                    <h3 className="text-xs font-bold text-slate-500 uppercase tracking-widest flex items-center gap-2"><Zap size={14} className="text-blue-400" /> Pattern Analysis (Stream 1 Focus)</h3>
                                    <div className="space-y-6">
                                      {result.audienceReports.technical.patterns.map((p, idx) => (
                                        <div key={idx} className={`bg-slate-950/40 p-6 rounded-2xl border transition-colors ${mode === 'FULL' ? 'border-rose-500/20 hover:border-rose-500/40' : 'border-slate-800 hover:border-blue-500/30'}`}>
                                          <div className="flex justify-between items-start mb-4">
                                            <h4 className="text-lg font-bold text-slate-100">{p.name}</h4>
                                            <span className={`text-xs font-mono ${mode === 'FULL' ? 'text-rose-500' : 'text-blue-400'}`}>{(p.confidence * 100).toFixed(0)}% CONF</span>
                                          </div>
                                          <div className="grid grid-cols-2 gap-6 mb-4">
                                            <div>
                                              <span className="text-[10px] text-slate-500 font-bold uppercase block mb-1">Failure Rate</span>
                                              <p className="text-rose-400 font-bold flex items-center gap-2"><TrendingDown size={14} /> {p.failureRate}</p>
                                            </div>
                                            <div>
                                              <span className="text-[10px] text-slate-500 font-bold uppercase block mb-1">Timeline</span>
                                              <p className="text-slate-300 flex items-center gap-2"><Clock size={14} /> {p.timeline}</p>
                                            </div>
                                          </div>
                                          <div className="pt-4 border-t border-slate-800">
                                            <span className="text-[10px] text-amber-500/70 font-bold uppercase block mb-1 flex items-center gap-1.5"><HelpCircle size={10} /> Technical Note (Loss in Translation)</span>
                                            <p className="text-xs text-slate-400 italic">"{p.technicalNote}"</p>
                                          </div>
                                        </div>
                                      ))}
                                    </div>
                                  </div>
                                )}

                                {audience === AudienceType.COMMUNITY && (
                                  <div className="space-y-8">
                                    <h3 className="text-xs font-bold text-slate-500 uppercase tracking-widest flex items-center gap-2"><Split size={14} className="text-emerald-400" /> Key Tensions (Stream 2 Focus)</h3>
                                    <div className="space-y-6">
                                      {result.audienceReports.community.tensions.map((t, idx) => (
                                        <div key={idx} className={`bg-slate-950/40 p-6 rounded-2xl border transition-colors ${mode === 'FULL' ? 'border-rose-500/20' : 'border-slate-800 hover:border-emerald-500/30'}`}>
                                          <h4 className="text-md font-bold text-slate-100 mb-6 border-b border-slate-800 pb-2">{t.description}</h4>
                                          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-6">
                                            <div className="space-y-2">
                                              <span className="text-[10px] text-emerald-400/70 font-bold uppercase tracking-widest flex items-center gap-1.5">Community Perspective</span>
                                              <p className="text-xs text-slate-300 leading-relaxed italic border-l-2 border-emerald-500/20 pl-4">"{t.communityPerspective}"</p>
                                            </div>
                                            <div className="space-y-2">
                                              <span className="text-[10px] text-blue-400/70 font-bold uppercase tracking-widest flex items-center gap-1.5">Institutional Perspective</span>
                                              <p className="text-xs text-slate-300 leading-relaxed italic border-l-2 border-blue-500/20 pl-4">"{t.institutionalPerspective}"</p>
                                            </div>
                                          </div>
                                          <div className="pt-4 border-t border-slate-800 bg-emerald-500/5 -mx-6 px-6 -mb-6 pb-6 rounded-b-2xl">
                                            <span className="text-[10px] text-emerald-500 font-bold uppercase block mb-2 tracking-[0.2em]">Unresolved Context</span>
                                            <p className="text-sm font-bold text-slate-200">{t.unresolved}</p>
                                          </div>
                                        </div>
                                      ))}
                                    </div>
                                  </div>
                                )}

                                {audience === AudienceType.LEADERSHIP && (
                                  <div className="space-y-8">
                                    <h3 className="text-xs font-bold text-slate-500 uppercase tracking-widest flex items-center gap-2"><Sparkles size={14} className="text-amber-400" /> Strategic Synthesis Questions</h3>
                                    <div className="space-y-4">
                                      {result.audienceReports.leadership.strategicQuestions.map((q, idx) => (
                                        <div key={idx} className={`bg-slate-950/40 p-6 rounded-2xl border flex gap-4 transition-colors ${mode === 'FULL' ? 'border-rose-500/20' : 'border-slate-800 hover:border-amber-500/30'}`}>
                                          <MessageSquare className="text-amber-500 shrink-0 mt-1" size={24} />
                                          <p className="text-lg font-medium text-slate-200 italic">"{q}"</p>
                                        </div>
                                      ))}
                                    </div>
                                    <div className="pt-10 border-t border-slate-800">
                                       <div className="bg-slate-800/20 p-6 rounded-2xl border border-slate-800 relative overflow-hidden">
                                          <div className="absolute top-0 right-0 p-4 opacity-10 rotate-12"><Layers size={80} /></div>
                                          <span className="text-[10px] text-slate-500 font-bold uppercase tracking-widest block mb-4">Meta-Awareness Acknowledgment</span>
                                          <p className="text-sm font-mono text-slate-400 leading-relaxed relative z-10">{result.audienceReports.leadership.metaAwareness}</p>
                                       </div>
                                    </div>
                                  </div>
                                )}
                              </div>
                            </div>
                          </div>

                          <div className="space-y-6">
                            <div className={`bg-slate-900/40 border p-8 rounded-3xl sticky top-32 transition-all ${mode === 'FULL' ? 'border-rose-500/20' : 'border-slate-800'}`}>
                              <div className="flex items-center gap-3 mb-6">
                                <ArrowRight size={20} className="text-slate-500" />
                                <h3 className="text-xs font-bold text-slate-400 uppercase tracking-[0.2em]">Cross-Reference</h3>
                              </div>
                              <p className="text-xs text-slate-500 leading-relaxed mb-8 italic">
                                The Dual-Stream Orchestrator has filtered this view to match {audience} needs. 
                                Significant structural context remains in the layers below.
                              </p>
                              
                              <div className="space-y-4">
                                <div className="p-4 bg-slate-950/50 rounded-xl border border-slate-800 flex items-center justify-between group cursor-pointer hover:border-emerald-500/30 transition-all">
                                  <div className="flex flex-col">
                                    <span className="text-[9px] text-slate-600 font-bold uppercase">View Stream 1</span>
                                    <span className="text-[11px] text-slate-300 font-bold">Structural Patterns</span>
                                  </div>
                                  <Zap size={14} className="text-slate-600 group-hover:text-blue-400 transition-colors" />
                                </div>
                                <div className="p-4 bg-slate-950/50 rounded-xl border border-slate-800 flex items-center justify-between group cursor-pointer hover:border-emerald-500/30 transition-all">
                                  <div className="flex flex-col">
                                    <span className="text-[9px] text-slate-600 font-bold uppercase">View Stream 2</span>
                                    <span className="text-[11px] text-slate-300 font-bold">Unresolved Ambiguities</span>
                                  </div>
                                  <HelpCircle size={14} className="text-slate-600 group-hover:text-emerald-400 transition-colors" />
                                </div>
                                <div className="p-4 bg-slate-950/50 rounded-xl border border-slate-800 flex items-center justify-between group cursor-pointer hover:border-emerald-500/30 transition-all">
                                  <div className="flex flex-col">
                                    <span className="text-[9px] text-slate-600 font-bold uppercase">View Synthesis</span>
                                    <span className="text-[11px] text-slate-300 font-bold">Decision Orchestration</span>
                                  </div>
                                  <ShieldCheck size={14} className="text-slate-600 group-hover:text-amber-400 transition-colors" />
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>

                        <div className="pt-12 border-t border-slate-800 space-y-20">
                          {audience === AudienceType.TECHNICAL && (
                            <div className="space-y-12">
                              <div className="flex flex-col lg:flex-row gap-10">
                                <div className="flex-1"><PatternChart patterns={result.patterns} /></div>
                                <div className="lg:w-96 shrink-0"><SystemRelianceDashboard data={result.systemOverReliance} /></div>
                              </div>
                              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                                {result.patterns.map(p => <PatternCard key={p.id} pattern={p} />)}
                              </div>
                            </div>
                          )}

                          {audience === AudienceType.COMMUNITY && (
                            <div className="space-y-12">
                              <AmbiguityDashboard tensions={result.tensions} questions={result.uncomfortableQuestions} signals={result.latentSignals} />
                              <HumanAgencyDashboard data={result.humanAgencyPreservation} />
                            </div>
                          )}

                          {audience === AudienceType.LEADERSHIP && (
                            <div className="space-y-12">
                              {result.orchestration && <OrchestrationBridge data={result.orchestration} />}
                              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                                <SelfAwarenessDashboard data={result.institutionalSelfAwareness} />
                                <RegretAnticipationDashboard data={result.regretAnticipation} />
                              </div>
                              <TruthDeliveryDashboard data={result.truthDelivery} />
                            </div>
                          )}
                        </div>
                      </div>
                    ) : (
                      result.module2 && <Module2Dashboard analysis={result.module2} demoScenarios={result.demoScenariosM2} />
                    )}
                    
                    <div className="flex justify-center pt-20">
                      <button onClick={resetAnalysis} className="flex items-center gap-3 text-slate-600 hover:text-emerald-400 transition-colors uppercase tracking-[0.4em] text-[10px] font-bold">
                        <RefreshCw size={14} /> Reset Engine State
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </>
          )}
        </div>
      </main>

      <footer className="mt-auto py-8 border-t border-slate-800/50 bg-[#0a0f1d] px-10 text-center">
        <p className="text-[10px] text-slate-700 uppercase tracking-[0.2em] font-bold">
          Confidential Structural Diagnostic System • PARD-AI Multi-Module Architecture • © 2025 CGU
        </p>
      </footer>
    </div>
  );
};

export default App;

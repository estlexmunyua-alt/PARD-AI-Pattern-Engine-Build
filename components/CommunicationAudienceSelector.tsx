
import React from 'react';
import { AudienceType } from '../types';
import { UserCog, Users, Landmark, Target, ShieldCheck, HelpCircle } from 'lucide-react';

interface CommunicationAudienceSelectorProps {
  currentAudience: AudienceType;
  onAudienceChange: (audience: AudienceType) => void;
}

const CommunicationAudienceSelector: React.FC<CommunicationAudienceSelectorProps> = ({ currentAudience, onAudienceChange }) => {
  const personas = [
    {
      id: AudienceType.TECHNICAL,
      label: 'Technical Perspective',
      icon: UserCog,
      description: 'Focus on deterministic patterns, structural risks, and failure rates.',
      color: 'text-blue-400',
      bgColor: 'bg-blue-400/10',
      borderColor: 'border-blue-400/20'
    },
    {
      id: AudienceType.COMMUNITY,
      label: 'Community Perspective',
      icon: Users,
      description: 'Focus on qualitative tensions, stakeholder framing, and minority voices.',
      color: 'text-emerald-400',
      bgColor: 'bg-emerald-400/10',
      borderColor: 'border-emerald-400/20'
    },
    {
      id: AudienceType.LEADERSHIP,
      label: 'Leadership Perspective',
      icon: Landmark,
      description: 'Focus on synthesis, meta-acknowledgment, and institutional trajectory.',
      color: 'text-amber-400',
      bgColor: 'bg-amber-400/10',
      borderColor: 'border-amber-400/20'
    }
  ];

  return (
    <div className="flex flex-col md:flex-row gap-4 mb-10 animate-in slide-in-from-top-4 duration-500">
      <div className="flex items-center gap-3 px-4 py-2 bg-slate-800/20 border border-slate-700/50 rounded-xl mr-auto">
        <Target size={16} className="text-slate-500" />
        <span className="text-[10px] font-bold text-slate-500 uppercase tracking-[0.2em]">Audience Filter</span>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3 w-full lg:w-3/4">
        {personas.map((persona) => (
          <button
            key={persona.id}
            onClick={() => onAudienceChange(persona.id)}
            className={`group relative flex flex-col items-start p-4 rounded-2xl border transition-all text-left overflow-hidden ${
              currentAudience === persona.id 
                ? `${persona.bgColor} ${persona.borderColor} border-current ring-1 ring-current/20 shadow-lg` 
                : 'bg-slate-900/40 border-slate-800 hover:border-slate-700 hover:bg-slate-800/30'
            }`}
          >
            <div className={`flex items-center gap-3 mb-2 ${currentAudience === persona.id ? persona.color : 'text-slate-400 group-hover:text-slate-300'}`}>
              <persona.icon size={18} />
              <span className="text-xs font-bold uppercase tracking-wider">{persona.label}</span>
            </div>
            <p className="text-[10px] text-slate-500 leading-tight">
              {persona.description}
            </p>
            
            {currentAudience === persona.id && (
              <div className="absolute top-2 right-2">
                <ShieldCheck size={14} className={persona.color} />
              </div>
            )}
          </button>
        ))}
      </div>
    </div>
  );
};

export default CommunicationAudienceSelector;

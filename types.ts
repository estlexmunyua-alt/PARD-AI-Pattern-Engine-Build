
export type AnalysisMode = 'OBSERVER' | 'FULL';

export interface LensAnalysis {
  keyElements: string[];
  strengths: string;
  blindSpots: string;
}

export interface CommunityValidation {
  status: 'Aligned' | 'Partially Aligned' | 'Divergent';
  alignmentScores: {
    terminologyMatch: number;
    priorityAlignment: number;
    powerAwareness: number;
  };
  insights: {
    confirmed: string[];
    challenged: string[];
    missing: string[];
  };
  refinements: string[];
  culturalTranslationNotes: string;
  validatorCount: number;
}

export interface ResistanceAnalysis {
  organizationName: string;
  score: number; // 0-100
  interpretation: 'High' | 'Medium' | 'Low';
  metrics: {
    persistence: number; // 0-100
    pathwaySelectionBias: number; // 0-100
    delayInflation: number; // 0-100
    learningTheater: number; // 0-100
  };
  keyEvidence: string[];
  historicalComparison: string;
  recommendedApproach: string;
}

export interface GamingAnalysis {
  level: 1 | 2 | 3;
  method: string;
  evidence: string[];
  risk: string;
  counterMeasures: string[];
  urgency: 'Immediate' | 'Short-term' | 'Monitor';
  metrics: {
    nrdi: number; // Narrative-Resource Divergence Index
    prir: number; // Power-Risk Initiative Ratio
  };
}

export interface TimeAnalysis {
  timeToHarm: {
    rangeMonths: [number, number];
    confidence: number;
  };
  timeToLockInMonths: number;
  currentStatus: {
    elapsedMonths: number;
    remainingMonths: number;
  };
  urgency: 'Low' | 'Medium' | 'High' | 'Critical';
  reasoning: string;
  historicalContext: {
    successInWindow: number; // Percentage
    successAfterDelay: number; // Percentage
    commonRegret: string;
  };
  countdownDays: number;
}

export type IntensityPhase = 'Diagnostic' | 'Navigation' | 'Affirmation' | 'Reckoning';

export interface TruthDelivery {
  currentPhase: IntensityPhase;
  phaseRationale: string;
  nextPhaseShift: string;
  adaptiveRecommendations: string[];
  userStressAssessment: {
    level: 'Low' | 'Medium' | 'High';
    factors: string[];
  };
  protocolStatus: string;
}

export interface StakeholderPerspective {
  role: string;
  framing: string;
  focus: string;
}

export interface RegretPattern {
  statement: string;
  prevalence: number; // 0-100
}

export interface HumanAgencyPreservation {
  decisionContext: string;
  ecosystemLearning: string;
  multiplePerspectives: StakeholderPerspective[];
  regretForecast: RegretPattern[];
  agencyStatement: string;
  antiAbdicationMeasures?: string[];
}

export interface SystemOverReliance {
  riskLevel: 'Low' | 'Medium' | 'High';
  detectionEvidence: string[];
  interventionLevel: 1 | 2 | 3;
  interventionMessage: string;
  requiredActions: string[];
  followUpTimeline: string;
}

export interface AnticipatedRegret {
  statement: string;
  likelihood: number; // 0-100
  historicalPrevalence: number; // 0-100
  increaseConditions: string[];
  mitigationStrategies: string[];
}

export interface RegretAnticipation {
  decisionContext: string;
  confidenceScore: number;
  topRegrets: AnticipatedRegret[];
  pathways: {
    pathwayA: string;
    pathwayB: string;
    pathwayC: string;
  };
}

export interface RevealedPreference {
  priority: string;
  evidence: string;
}

export interface InstitutionalSelfAwareness {
  organizationName: string;
  currentTrajectory: string;
  revealedPreferences: RevealedPreference[];
  projection: {
    knownFor: string[];
    strugglingWith: string[];
    trustedBy: string[];
    distrustedBy: string[];
  };
  legacyForecasting: {
    communityMemory: string;
    staffExitView: string;
    obituaryHighlight: string;
  };
  alternativeFutures: {
    futureA: string;
    futureB: string;
    futureC: string;
  };
  agencyReminder: string;
}

export interface LatentSignal {
  type: 'minority_voice' | 'contradiction' | 'weak_signal' | 'missing_voice' | 'temporal_anomaly' | 'cultural_nuance';
  snippet: string;
  confidence: number;
  stakeholderRole: string;
  powerPosition: 'LOW' | 'MEDIUM' | 'HIGH';
  relevanceScore: number;
}

export interface Tension {
  id: string;
  description: string;
  stakeholderPerspectives: Record<string, string>;
  unresolvedQuestion: string;
}

export interface UncomfortableQuestion {
  text: string;
  intendedAudience: string;
  urgency: 'HIGH' | 'MEDIUM' | 'LOW';
  sourceTension: string;
}

export interface CalibrationInsight {
  metric: string;
  absoluteScore: number;
  relativePercentile: number;
  comparisonText: string;
  confidence: number;
  toxicBaselineFlag: boolean;
}

export interface Pattern {
  id: string;
  name: string;
  structuralConditions: string;
  earlyWarningSignals: string[];
  historicalPrevalence: string;
  failureRate: string;
  confidenceScore: number;
  patternFamily: string;
  isEmerging: boolean;
  robustnessScore: number;
  validationStatus: 'Validated' | 'Partially Validated' | 'Emergent';
  metrics: {
    sourceDiversity: number;
    narrativeConsistency: number;
    crossContextReplication: number;
  };
  epistemicJusticeScore: number;
  recommendations: string[];
  lenses: {
    institutional: LensAnalysis;
    practitioner: LensAnalysis;
    community: LensAnalysis;
    practitioner_lens?: LensAnalysis;
  };
  communityValidation: CommunityValidation;
  resistanceAnalysis: ResistanceAnalysis;
  gamingAnalysis: GamingAnalysis;
  timeAnalysis: TimeAnalysis;
  missingPerspectives: string[];
}

export interface DualStreamOrchestration {
  bridgingQuestions: string[];
  meta: {
    patternConfidence: number;
    ambiguityPreserved: boolean;
    tensionsIdentified: number;
    acknowledgment: string;
  };
}

export interface AmbiguityReport {
  weakSignalRetention: number;
  contradictionPreservationRate: number;
  minorityVoiceRetention: number;
  alert: boolean;
}

export enum AudienceType {
  TECHNICAL = 'TECHNICAL',
  COMMUNITY = 'COMMUNITY',
  LEADERSHIP = 'LEADERSHIP'
}

export interface AudienceSpecificSummary {
  technical: string;
  community: string;
  leadership: string;
}

export interface TechnicalReport {
  patterns: {
    name: string;
    confidence: number;
    failureRate: string;
    timeline: string;
    technicalNote: string;
  }[];
}

export interface CommunityReport {
  tensions: {
    description: string;
    communityPerspective: string;
    institutionalPerspective: string;
    unresolved: string;
  }[];
}

export interface LeadershipReport {
  strategicQuestions: string[];
  metaAwareness: string;
}

export interface AudienceReports {
  technical: TechnicalReport;
  community: CommunityReport;
  leadership: LeadershipReport;
}

export interface CaseStudy {
  name: string;
  scenario: string;
  observer_output: string;
  full_output: string;
  what_was_missed: string;
  actual_outcome?: string;
  regret_metric?: string;
  lock_in_window?: string;
  learning_point?: string;
}

// Module 2: Latent Signal Buffer Types
export interface SignalTimelinePoint {
  month: number;
  conventionalAveraging: number;
  latentSignalStrength: number;
  contradictionFlag: boolean;
  note?: string;
}

export interface Module2Scenario {
  name: string;
  timeline_data: SignalTimelinePoint[];
  conventional_loss: string;
  pardai_preservation: string;
  unit: string; // Organizational unit
}

export interface Module2Analysis {
  activeSignals: LatentSignal[];
  evolutionHistory: SignalTimelinePoint[];
  siloIntelligence: {
    department: string;
    uniqueSightings: string[];
    sharedBlindspots: string[];
  }[];
  powerCorrectionSummary: {
    lowPowerAmplification: number;
    highPowerDiscountRate: number;
  };
  whatIfAnalysis: string;
}

export interface AnalysisResult {
  patterns: Pattern[];
  summary: string;
  modeUsed: AnalysisMode;
  audienceSummaries: AudienceSpecificSummary;
  audienceReports: AudienceReports;
  truthDelivery: TruthDelivery;
  humanAgencyPreservation: HumanAgencyPreservation;
  systemOverReliance: SystemOverReliance;
  regretAnticipation: RegretAnticipation;
  institutionalSelfAwareness: InstitutionalSelfAwareness;
  latentSignals: LatentSignal[];
  tensions: Tension[];
  uncomfortableQuestions: UncomfortableQuestion[];
  calibrationInsights: CalibrationInsight[];
  ambiguityReport: AmbiguityReport;
  orchestration?: DualStreamOrchestration;
  caseStudies?: CaseStudy[];
  module2?: Module2Analysis; // New Module 2 data
  demoScenariosM2?: Module2Scenario[]; // Demo data
}

export enum AnalysisStatus {
  IDLE = 'IDLE',
  ANALYZING = 'ANALYZING',
  COMPLETED = 'COMPLETED',
  ERROR = 'ERROR'
}

export enum RequestPriority {
  HIGH = 'HIGH',
  MEDIUM = 'MEDIUM',
  LOW = 'LOW'
}

export interface LoadShedError {
  error: "load_shed";
  priority: RequestPriority;
  systemLoad: number;
}

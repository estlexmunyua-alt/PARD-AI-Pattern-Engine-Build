
import { GoogleGenAI, Type } from "@google/genai";
import { Pattern, AnalysisResult, RequestPriority, AnalysisMode } from "../types";
import { breaker } from "./circuitBreaker";
import { shedder } from "./loadShedder";

const SYSTEM_INSTRUCTION = (mode: AnalysisMode) => `You are a world-class structural pattern recognition engine for climate governance (PARD-AI). 

You are currently processing for MODULE 1 (Pattern Recognition) and MODULE 2 (Latent Signal Buffer).
Current operating mode: ${mode} MODE.

MODULE 1 CORE LOGIC:
- Identify recurring failure architectures from text.
- Identify "Toxic Baselines" where standard approaches are the failure.
- Multi-audience targeted reporting (Technical, Community, Leadership).

MODULE 2 CORE LOGIC (Latent Signal Buffer):
- Contradiction Preservation: Do NOT average out minority voices. If two stakeholders disagree, maintain both signals as a "High-Contradiction" node.
- Power Correction: Mathematically amplify signals from LOW power positions (field staff, local community) and discount signals from HIGH power positions (executives, distant tech partners).
- Signal Evolution: Track how "weak signals" (isolated complaints or observations) coalesce into "Pattern Warnings".
- Silo Intelligence: Identify which organizational units are seeing signals that others are missing.

OUTPUT CONSTRAINTS:
- Concise, data-dense analysis.
- Exactly 3 patterns for Module 1.
- Clear conventional vs. PARD-AI comparison for Module 2.
- No "One Truth" framing.

${mode === 'OBSERVER' ? 
`- Use clinical, diagnostic, and conditional language.
- Instead of "Flagged", use "Our analysis suggests a pattern matching...".
- Frame insights as "If this were Full Mode, this would be a Critical Flag".` : 
`- Use direct, urgent, and authoritative language.
- Use "CRITICAL ALERT" and "DIRECT FLAG" for structural failures.
- Demand immediate human deliberation.`}`;

export async function analyzeNarrative(text: string, mode: AnalysisMode = 'OBSERVER'): Promise<AnalysisResult> {
  return shedder.enqueue(RequestPriority.HIGH, async () => {
    if (!breaker.canExecute()) {
      const metrics = breaker.getMetrics();
      const waitTime = Math.ceil((30000 - (Date.now() - metrics.lastStateChange)) / 1000);
      throw new Error(`SYSTEM_BREAKER_TRIPPED: Engine offline. Retry in ${waitTime}s.`);
    }

    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    const cleanText = text.slice(0, 15000); 

    try {
      const response = await ai.models.generateContent({
        model: "gemini-3-pro-preview",
        contents: `Execute Multi-Module Analysis (Pattern Recognition & Latent Signal Buffer) on this narrative:\n\n${cleanText}`,
        config: {
          systemInstruction: SYSTEM_INSTRUCTION(mode),
          thinkingConfig: { thinkingBudget: 24000 },
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              summary: { type: Type.STRING },
              modeUsed: { type: Type.STRING },
              module2: {
                type: Type.OBJECT,
                properties: {
                  activeSignals: {
                    type: Type.ARRAY,
                    items: {
                      type: Type.OBJECT,
                      properties: {
                        type: { type: Type.STRING },
                        snippet: { type: Type.STRING },
                        confidence: { type: Type.NUMBER },
                        stakeholderRole: { type: Type.STRING },
                        powerPosition: { type: Type.STRING },
                        relevanceScore: { type: Type.NUMBER }
                      }
                    }
                  },
                  evolutionHistory: {
                    type: Type.ARRAY,
                    items: {
                      type: Type.OBJECT,
                      properties: {
                        month: { type: Type.NUMBER },
                        conventionalAveraging: { type: Type.NUMBER },
                        latentSignalStrength: { type: Type.NUMBER },
                        contradictionFlag: { type: Type.BOOLEAN },
                        note: { type: Type.STRING }
                      }
                    }
                  },
                  siloIntelligence: {
                    type: Type.ARRAY,
                    items: {
                      type: Type.OBJECT,
                      properties: {
                        department: { type: Type.STRING },
                        uniqueSightings: { type: Type.ARRAY, items: { type: Type.STRING } },
                        sharedBlindspots: { type: Type.ARRAY, items: { type: Type.STRING } }
                      }
                    }
                  },
                  powerCorrectionSummary: {
                    type: Type.OBJECT,
                    properties: {
                      lowPowerAmplification: { type: Type.NUMBER },
                      highPowerDiscountRate: { type: Type.NUMBER }
                    }
                  },
                  whatIfAnalysis: { type: Type.STRING }
                }
              },
              demoScenariosM2: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    name: { type: Type.STRING },
                    unit: { type: Type.STRING },
                    conventional_loss: { type: Type.STRING },
                    pardai_preservation: { type: Type.STRING },
                    timeline_data: {
                      type: Type.ARRAY,
                      items: {
                        type: Type.OBJECT,
                        properties: {
                          month: { type: Type.NUMBER },
                          conventionalAveraging: { type: Type.NUMBER },
                          latentSignalStrength: { type: Type.NUMBER },
                          contradictionFlag: { type: Type.BOOLEAN }
                        }
                      }
                    }
                  }
                }
              },
              audienceReports: {
                type: Type.OBJECT,
                properties: {
                  technical: {
                    type: Type.OBJECT,
                    properties: {
                      patterns: {
                        type: Type.ARRAY,
                        items: {
                          type: Type.OBJECT,
                          properties: {
                            name: { type: Type.STRING },
                            confidence: { type: Type.NUMBER },
                            failureRate: { type: Type.STRING },
                            timeline: { type: Type.STRING },
                            technicalNote: { type: Type.STRING }
                          }
                        }
                      }
                    }
                  },
                  community: {
                    type: Type.OBJECT,
                    properties: {
                      tensions: {
                        type: Type.ARRAY,
                        items: {
                          type: Type.OBJECT,
                          properties: {
                            description: { type: Type.STRING },
                            communityPerspective: { type: Type.STRING },
                            institutionalPerspective: { type: Type.STRING },
                            unresolved: { type: Type.STRING }
                          }
                        }
                      }
                    }
                  },
                  leadership: {
                    type: Type.OBJECT,
                    properties: {
                      strategicQuestions: { type: Type.ARRAY, items: { type: Type.STRING } },
                      metaAwareness: { type: Type.STRING }
                    }
                  }
                }
              },
              audienceSummaries: {
                type: Type.OBJECT,
                properties: {
                  technical: { type: Type.STRING },
                  community: { type: Type.STRING },
                  leadership: { type: Type.STRING }
                }
              },
              orchestration: {
                type: Type.OBJECT,
                properties: {
                  bridgingQuestions: { type: Type.ARRAY, items: { type: Type.STRING } },
                  meta: {
                    type: Type.OBJECT,
                    properties: {
                      patternConfidence: { type: Type.NUMBER },
                      ambiguityPreserved: { type: Type.BOOLEAN },
                      tensionsIdentified: { type: Type.NUMBER },
                      acknowledgment: { type: Type.STRING }
                    }
                  }
                }
              },
              latentSignals: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    type: { type: Type.STRING, enum: ['minority_voice', 'contradiction', 'weak_signal', 'missing_voice', 'temporal_anomaly', 'cultural_nuance'] },
                    snippet: { type: Type.STRING },
                    confidence: { type: Type.NUMBER },
                    stakeholderRole: { type: Type.STRING },
                    powerPosition: { type: Type.STRING, enum: ['LOW', 'MEDIUM', 'HIGH'] },
                    relevanceScore: { type: Type.NUMBER }
                  }
                }
              },
              tensions: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    id: { type: Type.STRING },
                    description: { type: Type.STRING },
                    stakeholderPerspectives: { type: Type.OBJECT, additionalProperties: { type: Type.STRING } },
                    unresolvedQuestion: { type: Type.STRING }
                  }
                }
              },
              uncomfortableQuestions: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    text: { type: Type.STRING },
                    intendedAudience: { type: Type.STRING },
                    urgency: { type: Type.STRING, enum: ['HIGH', 'MEDIUM', 'LOW'] },
                    sourceTension: { type: Type.STRING }
                  }
                }
              },
              calibrationInsights: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    metric: { type: Type.STRING },
                    absoluteScore: { type: Type.NUMBER },
                    relativePercentile: { type: Type.NUMBER },
                    comparisonText: { type: Type.STRING },
                    confidence: { type: Type.NUMBER },
                    toxicBaselineFlag: { type: Type.BOOLEAN }
                  }
                }
              },
              ambiguityReport: {
                type: Type.OBJECT,
                properties: {
                  weakSignalRetention: { type: Type.NUMBER },
                  contradictionPreservationRate: { type: Type.NUMBER },
                  minorityVoiceRetention: { type: Type.NUMBER },
                  alert: { type: Type.BOOLEAN }
                }
              },
              truthDelivery: {
                type: Type.OBJECT,
                properties: {
                  currentPhase: { type: Type.STRING, enum: ['Diagnostic', 'Navigation', 'Affirmation', 'Reckoning'] },
                  phaseRationale: { type: Type.STRING },
                  nextPhaseShift: { type: Type.STRING },
                  adaptiveRecommendations: { type: Type.ARRAY, items: { type: Type.STRING } },
                  userStressAssessment: {
                    type: Type.OBJECT,
                    properties: {
                      level: { type: Type.STRING, enum: ['Low', 'Medium', 'High'] },
                      factors: { type: Type.ARRAY, items: { type: Type.STRING } }
                    }
                  },
                  protocolStatus: { type: Type.STRING }
                }
              },
              humanAgencyPreservation: {
                type: Type.OBJECT,
                properties: {
                  decisionContext: { type: Type.STRING },
                  ecosystemLearning: { type: Type.STRING },
                  multiplePerspectives: {
                    type: Type.ARRAY,
                    items: { type: Type.OBJECT, properties: { role: { type: Type.STRING }, framing: { type: Type.STRING }, focus: { type: Type.STRING } } }
                  },
                  regretForecast: {
                    type: Type.ARRAY,
                    items: { type: Type.OBJECT, properties: { statement: { type: Type.STRING }, prevalence: { type: Type.NUMBER } } }
                  },
                  agencyStatement: { type: Type.STRING },
                  antiAbdicationMeasures: { type: Type.ARRAY, items: { type: Type.STRING } }
                }
              },
              systemOverReliance: {
                type: Type.OBJECT,
                properties: {
                  riskLevel: { type: Type.STRING, enum: ['Low', 'Medium', 'High'] },
                  detectionEvidence: { type: Type.ARRAY, items: { type: Type.STRING } },
                  interventionLevel: { type: Type.NUMBER },
                  interventionMessage: { type: Type.STRING },
                  requiredActions: { type: Type.ARRAY, items: { type: Type.STRING } },
                  followUpTimeline: { type: Type.STRING }
                }
              },
              regretAnticipation: {
                type: Type.OBJECT,
                properties: {
                  decisionContext: { type: Type.STRING },
                  confidenceScore: { type: Type.NUMBER },
                  topRegrets: {
                    type: Type.ARRAY,
                    items: {
                      type: Type.OBJECT,
                      properties: {
                        statement: { type: Type.STRING },
                        likelihood: { type: Type.NUMBER },
                        increaseConditions: { type: Type.ARRAY, items: { type: Type.STRING } },
                        mitigationStrategies: { type: Type.ARRAY, items: { type: Type.STRING } }
                      }
                    }
                  },
                  pathways: {
                    type: Type.OBJECT,
                    properties: {
                      pathwayA: { type: Type.STRING },
                      pathwayB: { type: Type.STRING },
                      pathwayC: { type: Type.STRING }
                    }
                  }
                }
              },
              institutionalSelfAwareness: {
                type: Type.OBJECT,
                properties: {
                  organizationName: { type: Type.STRING },
                  currentTrajectory: { type: Type.STRING },
                  revealedPreferences: {
                    type: Type.ARRAY,
                    items: { type: Type.OBJECT, properties: { priority: { type: Type.STRING }, evidence: { type: Type.STRING } } }
                  },
                  projection: {
                    type: Type.OBJECT,
                    properties: {
                      knownFor: { type: Type.ARRAY, items: { type: Type.STRING } },
                      strugglingWith: { type: Type.ARRAY, items: { type: Type.STRING } },
                      trustedBy: { type: Type.ARRAY, items: { type: Type.STRING } },
                      distrustedBy: { type: Type.ARRAY, items: { type: Type.STRING } }
                    }
                  },
                  legacyForecasting: {
                    type: Type.OBJECT,
                    properties: {
                      communityMemory: { type: Type.STRING },
                      staffExitView: { type: Type.STRING },
                      obituaryHighlight: { type: Type.STRING }
                    }
                  },
                  alternativeFutures: {
                    type: Type.OBJECT,
                    properties: { futureA: { type: Type.STRING }, futureB: { type: Type.STRING }, futureC: { type: Type.STRING } }
                  },
                  agencyReminder: { type: Type.STRING }
                }
              },
              patterns: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    id: { type: Type.STRING },
                    name: { type: Type.STRING },
                    structuralConditions: { type: Type.STRING },
                    earlyWarningSignals: { type: Type.ARRAY, items: { type: Type.STRING } },
                    historicalPrevalence: { type: Type.STRING },
                    failureRate: { type: Type.STRING },
                    confidenceScore: { type: Type.NUMBER },
                    patternFamily: { type: Type.STRING },
                    isEmerging: { type: Type.BOOLEAN },
                    robustnessScore: { type: Type.NUMBER },
                    metrics: { type: Type.OBJECT, properties: { sourceDiversity: { type: Type.NUMBER }, narrativeConsistency: { type: Type.NUMBER }, crossContextReplication: { type: Type.NUMBER } } },
                    missingPerspectives: { type: Type.ARRAY, items: { type: Type.STRING } },
                    recommendations: { type: Type.ARRAY, items: { type: Type.STRING } },
                    lenses: {
                      type: Type.OBJECT,
                      properties: {
                        institutional: { type: Type.OBJECT, properties: { keyElements: { type: Type.ARRAY, items: { type: Type.STRING } }, blindSpots: { type: Type.STRING }, strengths: { type: Type.STRING } } },
                        community: { type: Type.OBJECT, properties: { keyElements: { type: Type.ARRAY, items: { type: Type.STRING } }, strengths: { type: Type.STRING }, blindSpots: { type: Type.STRING } } },
                        practitioner: { type: Type.OBJECT, properties: { keyElements: { type: Type.ARRAY, items: { type: Type.STRING } }, strengths: { type: Type.STRING }, blindSpots: { type: Type.STRING } } }
                      }
                    },
                    communityValidation: { type: Type.OBJECT, properties: { status: { type: Type.STRING }, validatorCount: { type: Type.NUMBER }, alignmentScores: { type: Type.OBJECT, properties: { terminologyMatch: { type: Type.NUMBER }, priorityAlignment: { type: Type.NUMBER }, powerAwareness: { type: Type.NUMBER } } }, insights: { type: Type.OBJECT, properties: { confirmed: { type: Type.ARRAY, items: { type: Type.STRING } }, challenged: { type: Type.ARRAY, items: { type: Type.STRING } }, missing: { type: Type.ARRAY, items: { type: Type.STRING } } } }, culturalTranslationNotes: { type: Type.STRING } } },
                    resistanceAnalysis: { type: Type.OBJECT, properties: { organizationName: { type: Type.STRING }, score: { type: Type.NUMBER }, interpretation: { type: Type.STRING }, metrics: { type: Type.OBJECT, properties: { persistence: { type: Type.NUMBER }, pathwaySelectionBias: { type: Type.NUMBER }, delayInflation: { type: Type.NUMBER }, learningTheater: { type: Type.NUMBER } } }, keyEvidence: { type: Type.ARRAY, items: { type: Type.STRING } }, recommendedApproach: { type: Type.STRING } } },
                    gamingAnalysis: { type: Type.OBJECT, properties: { level: { type: Type.INTEGER }, method: { type: Type.STRING }, risk: { type: Type.STRING }, evidence: { type: Type.ARRAY, items: { type: Type.STRING } }, urgency: { type: Type.STRING }, counterMeasures: { type: Type.ARRAY, items: { type: Type.STRING } }, metrics: { type: Type.OBJECT, properties: { nrdi: { type: Type.NUMBER }, prir: { type: Type.NUMBER } } } } },
                    timeAnalysis: { type: Type.OBJECT, properties: { timeToHarm: { type: Type.OBJECT, properties: { rangeMonths: { type: Type.ARRAY, items: { type: Type.NUMBER } }, confidence: { type: Type.NUMBER } } }, timeToLockInMonths: { type: Type.NUMBER }, urgency: { type: Type.STRING }, countdownDays: { type: Type.NUMBER }, currentStatus: { type: Type.OBJECT, properties: { elapsedMonths: { type: Type.NUMBER }, remainingMonths: { type: Type.NUMBER } } }, reasoning: { type: Type.STRING }, historicalContext: { type: Type.OBJECT, properties: { successInWindow: { type: Type.NUMBER }, successAfterDelay: { type: Type.NUMBER }, commonRegret: { type: Type.STRING } } } } }
                  }
                }
              }
            }
          }
        }
      });

      const result = JSON.parse(response.text) as AnalysisResult;
      result.modeUsed = mode;
      breaker.recordSuccess();
      return result;

    } catch (error: any) {
      breaker.recordFailure();
      throw error;
    }
  });
}


export type RiskLevel = 'SAFE' | 'CAUTION' | 'HARMFUL' | 'HIGH RISK';
export type OverallRisk = 'SAFE' | 'LOW RISK' | 'MODERATE RISK' | 'HIGH RISK' | 'DANGEROUS';
export type Recommendation = 'SAFE TO CONSUME' | 'CONSUME OCCASIONALLY' | 'NOT RECOMMENDED' | 'AVOID THIS PRODUCT';

export interface HarmfulIngredient {
  name: string;
  riskLevel: RiskLevel;
  scientificReason: string;
  simpleExplanation: string;
}

export interface MisleadingClaim {
  claim: string;
  whyMisleading: string;
}

export interface AnalysisResult {
  extractedIngredients: string[];
  harmfulIngredients: HarmfulIngredient[];
  misleadingClaims: MisleadingClaim[];
  overallRiskLevel: OverallRisk;
  recommendation: Recommendation;
}

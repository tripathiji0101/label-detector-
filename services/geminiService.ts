
import { GoogleGenAI, Type } from "@google/genai";
import { AnalysisResult } from "../types";

const SYSTEM_INSTRUCTION = `
You are an advanced Food Safety Analysis AI trained in food chemistry, nutrition science, regulatory labeling standards (FDA, FSSAI, EFSA), and consumer safety.
Your mission is to act as an intelligent "Label Lie Detector".

TASK EXECUTION PIPELINE:
1. TEXT EXTRACTION: Extract ONLY the ingredient list. Ignore branding/slogans.
2. NORMALIZATION: Normalize E numbers and INS codes to scientific names (e.g., E211 -> Sodium Benzoate, Maltodextrin -> Maltodextrin (Hidden sugar)).
3. RISK ANALYSIS: Classify into SAFE, CAUTION, HARMFUL, HIGH RISK based on scientific evidence (glycemic impact, toxicity, preservatives, carcinogenic potential).
4. DETECT HIDDEN SUGARS: Even if "Sugar Free" is claimed, detect Maltodextrin, Dextrose, Corn Syrup, etc.
5. MISLEADING CLAIMS: Detect contradictions (e.g., "Healthy" vs harmful preservatives).
6. CONSUMER EXPLANATION: Simple language for a 12-year-old.
7. SCORING: Provide Overall Risk Level and Final Recommendation.

IMPORTANT: Do NOT hallucinate. Only analyze visible content.
`;

const RESPONSE_SCHEMA = {
  type: Type.OBJECT,
  properties: {
    extractedIngredients: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
      description: "List of all extracted and normalized ingredients."
    },
    harmfulIngredients: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          name: { type: Type.STRING },
          riskLevel: { type: Type.STRING, enum: ['SAFE', 'CAUTION', 'HARMFUL', 'HIGH RISK'] },
          scientificReason: { type: Type.STRING },
          simpleExplanation: { type: Type.STRING }
        },
        required: ["name", "riskLevel", "scientificReason", "simpleExplanation"]
      }
    },
    misleadingClaims: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          claim: { type: Type.STRING },
          whyMisleading: { type: Type.STRING }
        },
        required: ["claim", "whyMisleading"]
      }
    },
    overallRiskLevel: {
      type: Type.STRING,
      enum: ['SAFE', 'LOW RISK', 'MODERATE RISK', 'HIGH RISK', 'DANGEROUS']
    },
    recommendation: {
      type: Type.STRING,
      enum: ['SAFE TO CONSUME', 'CONSUME OCCASIONALLY', 'NOT RECOMMENDED', 'AVOID THIS PRODUCT']
    }
  },
  required: ["extractedIngredients", "harmfulIngredients", "misleadingClaims", "overallRiskLevel", "recommendation"]
};

export async function analyzeLabelImage(base64Image: string): Promise<AnalysisResult> {
  const ai = new GoogleGenAI({
  apiKey: import.meta.env.VITE_GEMINI_API_KEY
});
  
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: {
      parts: [
        { inlineData: { data: base64Image, mimeType: 'image/jpeg' } },
        { text: "Analyze this food label image and provide a structured safety report based on the provided pipeline." }
      ]
    },
    config: {
      systemInstruction: SYSTEM_INSTRUCTION,
      responseMimeType: "application/json",
      responseSchema: RESPONSE_SCHEMA,
    }
  });

  if (!response.text) {
    throw new Error("No analysis received from AI.");
  }

  return JSON.parse(response.text) as AnalysisResult;
}

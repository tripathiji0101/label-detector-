
import React from 'react';
import { AnalysisResult, RiskLevel, OverallRisk, Recommendation } from '../types';

interface AnalysisReportProps {
  result: AnalysisResult;
  onReset: () => void;
}

const getRiskColor = (level: RiskLevel | OverallRisk) => {
  switch (level) {
    case 'SAFE': return 'bg-emerald-100 text-emerald-800 border-emerald-200';
    case 'LOW RISK': return 'bg-blue-100 text-blue-800 border-blue-200';
    case 'CAUTION': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
    case 'MODERATE RISK': return 'bg-orange-100 text-orange-800 border-orange-200';
    case 'HARMFUL':
    case 'HIGH RISK': return 'bg-red-100 text-red-800 border-red-200';
    case 'DANGEROUS': return 'bg-black text-white border-black';
    default: return 'bg-slate-100 text-slate-800 border-slate-200';
  }
};

const getRecommendationColor = (rec: Recommendation) => {
  switch (rec) {
    case 'SAFE TO CONSUME': return 'text-emerald-600';
    case 'CONSUME OCCASIONALLY': return 'text-yellow-600';
    case 'NOT RECOMMENDED': return 'text-orange-600';
    case 'AVOID THIS PRODUCT': return 'text-red-600';
    default: return 'text-slate-600';
  }
};

const AnalysisReport: React.FC<AnalysisReportProps> = ({ result, onReset }) => {
  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      
      {/* Header Summary */}
      <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-slate-100">
        <div className={`p-6 text-center border-b ${getRiskColor(result.overallRiskLevel)}`}>
          <h2 className="text-sm font-bold uppercase tracking-widest mb-1 opacity-80">Product Safety Score</h2>
          <p className="text-3xl font-black">{result.overallRiskLevel}</p>
        </div>
        <div className="p-8 text-center bg-white">
          <h3 className="text-lg font-bold text-slate-800 mb-2">Final Recommendation:</h3>
          <p className={`text-2xl font-black ${getRecommendationColor(result.recommendation)}`}>
            {result.recommendation}
          </p>
        </div>
      </div>

      {/* Extracted Ingredients */}
      <section className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6">
        <h3 className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-4 border-b pb-2">Extracted Ingredients</h3>
        <div className="flex flex-wrap gap-2">
          {result.extractedIngredients.map((ing, idx) => (
            <span key={idx} className="px-3 py-1 bg-slate-50 border border-slate-200 rounded-full text-sm text-slate-600 font-medium">
              {ing}
            </span>
          ))}
        </div>
      </section>

      {/* Risk Analysis Details */}
      {result.harmfulIngredients.length > 0 && (
        <section className="space-y-4">
          <h3 className="text-sm font-bold text-slate-400 uppercase tracking-wider px-2">Suspicious Ingredients Breakdown</h3>
          <div className="grid gap-4">
            {result.harmfulIngredients.map((ing, idx) => (
              <div key={idx} className="bg-white rounded-2xl p-5 border border-slate-100 shadow-sm relative overflow-hidden">
                <div className={`absolute left-0 top-0 bottom-0 w-1 ${getRiskColor(ing.riskLevel)}`}></div>
                <div className="flex items-start justify-between mb-3">
                  <h4 className="text-lg font-bold text-slate-800">{ing.name}</h4>
                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded uppercase border ${getRiskColor(ing.riskLevel)}`}>
                    {ing.riskLevel}
                  </span>
                </div>
                <div className="space-y-3">
                  <div>
                    <p className="text-[10px] font-bold text-slate-400 uppercase">Scientific Reason</p>
                    <p className="text-sm text-slate-700 leading-relaxed">{ing.scientificReason}</p>
                  </div>
                  <div className="bg-emerald-50/50 rounded-lg p-3 border border-emerald-100/50">
                    <p className="text-[10px] font-bold text-emerald-600 uppercase">Simple Explanation</p>
                    <p className="text-sm text-emerald-800 font-medium italic">"{ing.simpleExplanation}"</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Misleading Claims */}
      {result.misleadingClaims.length > 0 && (
        <section className="bg-red-50 rounded-2xl p-6 border border-red-100">
          <h3 className="text-sm font-bold text-red-600 uppercase tracking-wider mb-4 flex items-center gap-2">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
            </svg>
            Misleading Marketing Detected
          </h3>
          <div className="space-y-4">
            {result.misleadingClaims.map((claim, idx) => (
              <div key={idx} className="bg-white/80 rounded-xl p-4 border border-red-200">
                <p className="text-sm font-bold text-slate-800 mb-1">Claim: "{claim.claim}"</p>
                <p className="text-sm text-red-700 font-medium">Why Misleading: {claim.whyMisleading}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Footer Actions */}
      <div className="flex justify-center pb-12">
        <button
          onClick={onReset}
          className="flex items-center gap-2 px-8 py-3 bg-slate-800 text-white font-bold rounded-xl hover:bg-slate-900 transition-all shadow-lg active:scale-95"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
          </svg>
          Analyze Another Product
        </button>
      </div>
    </div>
  );
};

export default AnalysisReport;

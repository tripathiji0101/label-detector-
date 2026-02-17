
import React, { useState, useCallback } from 'react';
import Header from './components/Header';
import FileUploader from './components/FileUploader';
import AnalysisReport from './components/AnalysisReport';
import { analyzeLabelImage } from './services/geminiService';
import { AnalysisResult } from './types';

const App: React.FC = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<AnalysisResult | null>(null);

  const handleImageSelected = useCallback(async (base64: string) => {
    setIsLoading(true);
    setError(null);
    try {
      const analysis = await analyzeLabelImage(base64);
      setResult(analysis);
    } catch (err) {
      console.error("Analysis failed:", err);
      setError("Failed to analyze image. Please ensure the label is clear and try again.");
    } finally {
      setIsLoading(false);
    }
  }, []);

  const handleReset = () => {
    setResult(null);
    setError(null);
    setIsLoading(false);
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-1 w-full max-w-4xl mx-auto px-4 py-8">
        {!result ? (
          <div className="space-y-12">
            <div className="text-center space-y-4">
              <h2 className="text-4xl md:text-5xl font-black text-slate-900 tracking-tight">
                Stop Being <span className="text-emerald-600">Tricked</span> By Labels.
              </h2>
              <p className="text-lg text-slate-500 max-w-2xl mx-auto">
                Advanced AI analysis to uncover hidden sugars, toxic additives, and misleading claims in your favorite foods.
              </p>
            </div>

            <FileUploader onImageSelected={handleImageSelected} isLoading={isLoading} />

            {isLoading && (
              <div className="flex flex-col items-center gap-6 py-12 animate-pulse">
                <div className="flex gap-2">
                  <div className="w-4 h-4 bg-emerald-600 rounded-full animate-bounce [animation-delay:-0.3s]"></div>
                  <div className="w-4 h-4 bg-emerald-600 rounded-full animate-bounce [animation-delay:-0.15s]"></div>
                  <div className="w-4 h-4 bg-emerald-600 rounded-full animate-bounce"></div>
                </div>
                <div className="text-center space-y-2">
                  <p className="text-xl font-bold text-slate-800">Analyzing Ingredients...</p>
                  <p className="text-sm text-slate-500">Checking for hidden chemicals and misleading claims.</p>
                </div>
              </div>
            )}

            {error && (
              <div className="bg-red-50 border border-red-200 text-red-700 px-6 py-4 rounded-xl flex items-center gap-3">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <p className="font-medium">{error}</p>
              </div>
            )}

            {/* Educational Section */}
            {!isLoading && (
              <div className="grid md:grid-cols-3 gap-6 pt-12">
                {[
                  {
                    title: "Hidden Sugars",
                    desc: "Find Maltodextrin, Dextrose, and High Fructose Corn Syrup disguised as 'natural' components.",
                    icon: "🍬"
                  },
                  {
                    title: "Chemical Audit",
                    desc: "Analyze E-numbers and INS codes for hyperactivity risks, toxicity, and carcinogenic links.",
                    icon: "🧪"
                  },
                  {
                    title: "Claim Verification",
                    desc: "We cross-reference 'Healthy' or 'Organic' marketing against the actual chemical composition.",
                    icon: "⚖️"
                  }
                ].map((feature, i) => (
                  <div key={i} className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
                    <span className="text-3xl block mb-3">{feature.icon}</span>
                    <h4 className="font-bold text-slate-800 mb-2">{feature.title}</h4>
                    <p className="text-sm text-slate-500 leading-relaxed">{feature.desc}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        ) : (
          <AnalysisReport result={result} onReset={handleReset} />
        )}
      </main>

      <footer className="py-8 border-t border-slate-100 text-center bg-white mt-auto">
        <p className="text-sm text-slate-400 font-medium">
          Powered by Gemini 3 Flash • Advanced Nutrition Reasoning Engine
        </p>
        <p className="text-[10px] text-slate-300 mt-1 uppercase tracking-widest px-4">
          Disclaimer: This analysis is for educational purposes and is not medical advice.
        </p>
      </footer>
    </div>
  );
};

export default App;

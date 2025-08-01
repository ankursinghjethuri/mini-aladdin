import React, { useState } from 'react';
import { Header } from './components/Header';
import { DocumentUpload } from './components/DocumentUpload';
import { AnalysisResults } from './components/AnalysisResults';
import { LoadingSpinner } from './components/LoadingSpinner';
import { HeroSection } from './components/HeroSection';
import { StatsSection } from './components/StatsSection';
import { analyzeDocument } from './services/llmService';
import { AnalysisResult } from './types/analysis';

function App() {
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisResult, setAnalysisResult] = useState<AnalysisResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleDocumentSubmit = async (content: string, filename?: string) => {
    setIsAnalyzing(true);
    setError(null);
    setAnalysisResult(null);

    try {
      const result = await analyzeDocument(content, filename);
      setAnalysisResult(result);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Analysis failed');
    } finally {
      setIsAnalyzing(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-blue-950 to-slate-950 relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-blue-900/20 via-slate-900/10 to-transparent"></div>
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-purple-600/10 rounded-full blur-3xl"></div>
      
      <Header />
      
      <main className="relative z-10">
        {!analysisResult && !isAnalyzing && (
          <>
            <HeroSection />
            <StatsSection />
          </>
        )}
        
        <div className="container mx-auto px-6 py-12">
          <div className="max-w-7xl mx-auto">
            {!analysisResult && !isAnalyzing ? (
              <div className="grid lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2">
                  <DocumentUpload 
                    onSubmit={handleDocumentSubmit}
                    isLoading={isAnalyzing}
                  />
                </div>
                <div className="space-y-6">
                  <div className="bg-gradient-to-br from-slate-800/40 to-slate-900/40 backdrop-blur-xl rounded-2xl p-6 border border-slate-700/50">
                    <h3 className="text-xl font-bold text-white mb-4">AI Analysis Features</h3>
                    <div className="space-y-3">
                      <div className="flex items-center space-x-3">
                        <div className="w-2 h-2 bg-emerald-400 rounded-full"></div>
                        <span className="text-slate-300">Revenue & Growth Analysis</span>
                      </div>
                      <div className="flex items-center space-x-3">
                        <div className="w-2 h-2 bg-blue-400 rounded-full"></div>
                        <span className="text-slate-300">Sentiment Detection</span>
                      </div>
                      <div className="flex items-center space-x-3">
                        <div className="w-2 h-2 bg-purple-400 rounded-full"></div>
                        <span className="text-slate-300">Risk Assessment</span>
                      </div>
                      <div className="flex items-center space-x-3">
                        <div className="w-2 h-2 bg-amber-400 rounded-full"></div>
                        <span className="text-slate-300">Forward Guidance</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <div className="grid lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2">
                  {isAnalyzing && <LoadingSpinner />}
                  {analysisResult && <AnalysisResults result={analysisResult} />}
                </div>
                <div className="space-y-6">
                  <button
                    onClick={() => {
                      setAnalysisResult(null);
                      setError(null);
                    }}
                    className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white py-3 px-6 rounded-xl font-semibold transition-all duration-300 transform hover:scale-105"
                  >
                    Analyze New Document
                  </button>
                  
                  {analysisResult && (
                    <div className="bg-gradient-to-br from-slate-800/40 to-slate-900/40 backdrop-blur-xl rounded-2xl p-6 border border-slate-700/50">
                      <h3 className="text-lg font-bold text-white mb-4">Analysis Summary</h3>
                      <div className="space-y-3 text-sm">
                        <div className="flex justify-between">
                          <span className="text-slate-400">Processing Time</span>
                          <span className="text-white">{analysisResult.processingTime}ms</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-slate-400">Metrics Extracted</span>
                          <span className="text-white">{analysisResult.keyMetrics.length}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-slate-400">Insights Generated</span>
                          <span className="text-white">{analysisResult.insights.length}</span>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            )}
            
            {error && (
              <div className="mt-6 bg-gradient-to-r from-red-900/20 to-red-800/20 border border-red-700/50 rounded-xl p-6 backdrop-blur-xl">
                <div className="flex items-center space-x-3">
                  <div className="w-3 h-3 bg-red-400 rounded-full"></div>
                  <p className="text-red-300 font-medium">{error}</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}

export default App;
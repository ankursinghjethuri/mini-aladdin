import React from 'react';
import { Brain, TrendingUp, Shield, Zap, Globe, BarChart3 } from 'lucide-react';

export const HeroSection: React.FC = () => {
  return (
    <section className="relative py-20 px-6">
      <div className="container mx-auto max-w-7xl">
        <div className="text-center mb-16">
          <div className="inline-flex items-center space-x-2 bg-gradient-to-r from-blue-600/20 to-purple-600/20 backdrop-blur-xl rounded-full px-6 py-3 mb-8 border border-blue-500/30">
            <Zap className="h-4 w-4 text-blue-400" />
            <span className="text-blue-300 font-medium">Powered by GPT-4 & Advanced NLP</span>
          </div>
          
          <h1 className="text-6xl md:text-7xl font-bold mb-6">
            <span className="bg-gradient-to-r from-white via-blue-100 to-purple-200 bg-clip-text text-transparent">
              Financial Intelligence
            </span>
            <br />
            <span className="bg-gradient-to-r from-blue-400 via-purple-400 to-emerald-400 bg-clip-text text-transparent">
              Redefined
            </span>
          </h1>
          
          <p className="text-xl md:text-2xl text-slate-300 max-w-4xl mx-auto leading-relaxed mb-12">
            Transform earnings reports into actionable insights with institutional-grade AI analysis. 
            Extract key metrics, sentiment, and strategic intelligence in seconds.
          </p>
          
          <div className="flex flex-wrap justify-center gap-4 mb-16">
            <div className="flex items-center space-x-2 bg-slate-800/30 backdrop-blur-xl rounded-full px-6 py-3 border border-slate-700/50">
              <Brain className="h-5 w-5 text-blue-400" />
              <span className="text-slate-300 font-medium">AI-Powered Analysis</span>
            </div>
            <div className="flex items-center space-x-2 bg-slate-800/30 backdrop-blur-xl rounded-full px-6 py-3 border border-slate-700/50">
              <TrendingUp className="h-5 w-5 text-emerald-400" />
              <span className="text-slate-300 font-medium">Real-time Processing</span>
            </div>
            <div className="flex items-center space-x-2 bg-slate-800/30 backdrop-blur-xl rounded-full px-6 py-3 border border-slate-700/50">
              <Shield className="h-5 w-5 text-purple-400" />
              <span className="text-slate-300 font-medium">Enterprise Security</span>
            </div>
          </div>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          <div className="bg-gradient-to-br from-slate-800/40 to-slate-900/40 backdrop-blur-xl rounded-2xl p-8 border border-slate-700/50 hover:border-blue-500/50 transition-all duration-300 group">
            <div className="w-14 h-14 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
              <BarChart3 className="h-7 w-7 text-white" />
            </div>
            <h3 className="text-2xl font-bold text-white mb-4">Advanced Analytics</h3>
            <p className="text-slate-300 leading-relaxed">
              Extract revenue trends, growth metrics, and financial KPIs with precision using state-of-the-art NLP models.
            </p>
          </div>
          
          <div className="bg-gradient-to-br from-slate-800/40 to-slate-900/40 backdrop-blur-xl rounded-2xl p-8 border border-slate-700/50 hover:border-purple-500/50 transition-all duration-300 group">
            <div className="w-14 h-14 bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
              <Brain className="h-7 w-7 text-white" />
            </div>
            <h3 className="text-2xl font-bold text-white mb-4">Sentiment Analysis</h3>
            <p className="text-slate-300 leading-relaxed">
              Decode management commentary and market sentiment with institutional-grade accuracy and confidence scoring.
            </p>
          </div>
          
          <div className="bg-gradient-to-br from-slate-800/40 to-slate-900/40 backdrop-blur-xl rounded-2xl p-8 border border-slate-700/50 hover:border-emerald-500/50 transition-all duration-300 group">
            <div className="w-14 h-14 bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
              <Globe className="h-7 w-7 text-white" />
            </div>
            <h3 className="text-2xl font-bold text-white mb-4">Multi-Source Integration</h3>
            <p className="text-slate-300 leading-relaxed">
              Process documents from SEC EDGAR, earnings calls, and financial reports with seamless data integration.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
import React from 'react';
import { Brain, Loader2, Zap, BarChart3, TrendingUp } from 'lucide-react';

export const LoadingSpinner: React.FC = () => {
  return (
    <div className="bg-gradient-to-br from-slate-800/40 to-slate-900/40 backdrop-blur-xl rounded-3xl p-12 border border-slate-700/50">
      <div className="text-center">
        {/* Animated Logo */}
        <div className="relative mb-8">
          <div className="w-24 h-24 bg-gradient-to-br from-blue-500 to-purple-600 rounded-3xl flex items-center justify-center mx-auto">
            <Brain className="h-12 w-12 text-white" />
          </div>
          <div className="absolute -top-2 -right-2 w-8 h-8 bg-gradient-to-r from-emerald-400 to-emerald-500 rounded-full flex items-center justify-center animate-pulse">
            <Zap className="h-4 w-4 text-white" />
          </div>
          <Loader2 className="h-6 w-6 text-amber-400 absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 animate-spin" />
        </div>

        <h3 className="text-3xl font-bold text-white mb-3">AI Processing Document</h3>
        <p className="text-slate-300 mb-8 text-lg max-w-md mx-auto">
          Our advanced language model is analyzing your earnings report and extracting key financial intelligence...
        </p>

        {/* Processing Steps */}
        <div className="space-y-4 mb-8">
          <div className="flex items-center justify-center space-x-3 text-emerald-400">
            <div className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse"></div>
            <span className="text-sm font-medium">Document parsing complete</span>
          </div>
          <div className="flex items-center justify-center space-x-3 text-blue-400">
            <div className="w-2 h-2 bg-blue-400 rounded-full animate-pulse" style={{ animationDelay: '0.5s' }}></div>
            <span className="text-sm font-medium">Extracting financial metrics</span>
          </div>
          <div className="flex items-center justify-center space-x-3 text-purple-400">
            <div className="w-2 h-2 bg-purple-400 rounded-full animate-pulse" style={{ animationDelay: '1s' }}></div>
            <span className="text-sm font-medium">Analyzing sentiment patterns</span>
          </div>
          <div className="flex items-center justify-center space-x-3 text-amber-400">
            <div className="w-2 h-2 bg-amber-400 rounded-full animate-pulse" style={{ animationDelay: '1.5s' }}></div>
            <span className="text-sm font-medium">Generating insights</span>
          </div>
        </div>

        {/* Progress Indicators */}
        <div className="grid grid-cols-3 gap-6 max-w-md mx-auto">
          <div className="text-center">
            <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center mx-auto mb-2">
              <BarChart3 className="h-6 w-6 text-white" />
            </div>
            <div className="text-xs text-slate-400">Metrics</div>
          </div>
          <div className="text-center">
            <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl flex items-center justify-center mx-auto mb-2">
              <Brain className="h-6 w-6 text-white" />
            </div>
            <div className="text-xs text-slate-400">Sentiment</div>
          </div>
          <div className="text-center">
            <div className="w-12 h-12 bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-xl flex items-center justify-center mx-auto mb-2">
              <TrendingUp className="h-6 w-6 text-white" />
            </div>
            <div className="text-xs text-slate-400">Insights</div>
          </div>
        </div>

        {/* Animated Progress Bar */}
        <div className="mt-8">
          <div className="w-full bg-slate-800 rounded-full h-2">
            <div className="bg-gradient-to-r from-blue-500 to-purple-500 h-2 rounded-full animate-pulse" style={{ width: '75%' }}></div>
          </div>
          <p className="text-xs text-slate-400 mt-2">Processing... 75% complete</p>
        </div>
      </div>
    </div>
  );
};
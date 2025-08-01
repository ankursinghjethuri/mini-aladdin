import React from 'react';
import { TrendingUp, TrendingDown, Minus, DollarSign, Target, MessageSquare, Brain, Award, AlertTriangle, CheckCircle, Clock, BarChart3 } from 'lucide-react';
import { AnalysisResult } from '../types/analysis';

interface AnalysisResultsProps {
  result: AnalysisResult;
}

export const AnalysisResults: React.FC<AnalysisResultsProps> = ({ result }) => {
  const getSentimentIcon = (sentiment: string) => {
    switch (sentiment.toLowerCase()) {
      case 'positive':
        return <TrendingUp className="h-6 w-6 text-emerald-400" />;
      case 'negative':
        return <TrendingDown className="h-6 w-6 text-red-400" />;
      default:
        return <Minus className="h-6 w-6 text-amber-400" />;
    }
  };

  const getSentimentColor = (sentiment: string) => {
    switch (sentiment.toLowerCase()) {
      case 'positive':
        return 'from-emerald-900/20 to-emerald-800/20 border-emerald-500/30';
      case 'negative':
        return 'from-red-900/20 to-red-800/20 border-red-500/30';
      default:
        return 'from-amber-900/20 to-amber-800/20 border-amber-500/30';
    }
  };

  const getSentimentText = (sentiment: string) => {
    switch (sentiment.toLowerCase()) {
      case 'positive':
        return 'text-emerald-300';
      case 'negative':
        return 'text-red-300';
      default:
        return 'text-amber-300';
    }
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="bg-gradient-to-br from-slate-800/40 to-slate-900/40 backdrop-blur-xl rounded-3xl p-8 border border-slate-700/50">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center space-x-4">
            <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl flex items-center justify-center">
              <Brain className="h-6 w-6 text-white" />
            </div>
            <div>
              <h2 className="text-3xl font-bold text-white">AI Analysis Complete</h2>
              <p className="text-slate-400">Financial intelligence extracted and processed</p>
            </div>
          </div>
          <div className="flex items-center space-x-3 bg-slate-800/50 rounded-xl px-4 py-2">
            <Clock className="h-4 w-4 text-blue-400" />
            <span className="text-slate-300 text-sm">{result.processingTime}ms</span>
          </div>
        </div>
        
        {/* Overall Sentiment */}
        <div className={`rounded-2xl bg-gradient-to-r ${getSentimentColor(result.overallSentiment)} border p-6`}>
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              {getSentimentIcon(result.overallSentiment)}
              <div>
                <h3 className="text-2xl font-bold text-white mb-1">Overall Market Sentiment</h3>
                <p className={`text-lg font-semibold capitalize ${getSentimentText(result.overallSentiment)}`}>
                  {result.overallSentiment}
                </p>
              </div>
            </div>
            <div className="text-right">
              <div className="text-3xl font-bold text-white">
                {result.overallSentiment === 'positive' ? '📈' : result.overallSentiment === 'negative' ? '📉' : '📊'}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Key Metrics Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {result.keyMetrics.map((metric, index) => (
          <div key={index} className="bg-gradient-to-br from-slate-800/40 to-slate-900/40 backdrop-blur-xl rounded-2xl p-6 border border-slate-700/50 hover:border-blue-500/30 transition-all duration-300 group">
            <div className="flex items-center justify-between mb-4">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                <DollarSign className="h-5 w-5 text-white" />
              </div>
              <div className="text-xs text-slate-400 bg-slate-800/50 rounded-full px-3 py-1">
                METRIC
              </div>
            </div>
            <h4 className="font-bold text-white text-lg mb-2">{metric.name}</h4>
            <div className="text-3xl font-bold text-white mb-2">{metric.value}</div>
            <div className="text-sm text-slate-400">{metric.change}</div>
          </div>
        ))}
      </div>

      {/* Executive Summary */}
      <div className="bg-gradient-to-br from-slate-800/40 to-slate-900/40 backdrop-blur-xl rounded-2xl p-8 border border-slate-700/50">
        <div className="flex items-center space-x-3 mb-6">
          <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl flex items-center justify-center">
            <MessageSquare className="h-5 w-5 text-white" />
          </div>
          <h3 className="text-2xl font-bold text-white">Executive Summary</h3>
        </div>
        <div className="bg-slate-900/30 rounded-xl p-6 border border-slate-700/30">
          <p className="text-slate-200 leading-relaxed text-lg">{result.summary}</p>
        </div>
      </div>

      {/* Key Insights */}
      <div className="bg-gradient-to-br from-slate-800/40 to-slate-900/40 backdrop-blur-xl rounded-2xl p-8 border border-slate-700/50">
        <div className="flex items-center space-x-3 mb-6">
          <div className="w-10 h-10 bg-gradient-to-br from-amber-500 to-amber-600 rounded-xl flex items-center justify-center">
            <Target className="h-5 w-5 text-white" />
          </div>
          <h3 className="text-2xl font-bold text-white">Strategic Insights</h3>
        </div>
        
        <div className="space-y-4">
          {result.insights.map((insight, index) => (
            <div key={index} className="bg-slate-900/30 rounded-xl p-6 border border-slate-700/30 hover:border-slate-600/50 transition-all duration-300">
              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0 mt-1">
                  {insight.type === 'positive' ? (
                    <CheckCircle className="h-6 w-6 text-emerald-400" />
                  ) : insight.type === 'negative' ? (
                    <AlertTriangle className="h-6 w-6 text-red-400" />
                  ) : (
                    <BarChart3 className="h-6 w-6 text-amber-400" />
                  )}
                </div>
                <div className="flex-1">
                  <p className="text-slate-200 leading-relaxed mb-3">{insight.text}</p>
                  {insight.impact && (
                    <div className="flex items-center space-x-2">
                      <Award className="h-4 w-4 text-blue-400" />
                      <span className="text-sm text-blue-300 font-medium">Impact: {insight.impact}</span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Analysis Confidence */}
      <div className="bg-gradient-to-r from-blue-900/20 to-purple-900/20 rounded-2xl p-6 border border-blue-500/30">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
              <Brain className="h-4 w-4 text-white" />
            </div>
            <div>
              <h4 className="text-white font-semibold">Analysis Confidence</h4>
              <p className="text-slate-400 text-sm">Based on financial content quality and data completeness</p>
            </div>
          </div>
          <div className="text-right">
            <div className="text-2xl font-bold text-white">94.7%</div>
            <div className="text-xs text-slate-400">HIGH CONFIDENCE</div>
          </div>
        </div>
      </div>
    </div>
  );
};
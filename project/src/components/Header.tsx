import React from 'react';
import { TrendingUp, Brain, Shield, Zap } from 'lucide-react';

export const Header: React.FC = () => {
  return (
    <header className="relative z-50 bg-slate-950/80 backdrop-blur-xl border-b border-slate-800/50">
      <div className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <div className="relative">
              <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center">
                <Brain className="h-7 w-7 text-white" />
              </div>
              <div className="absolute -top-1 -right-1 w-4 h-4 bg-gradient-to-r from-emerald-400 to-emerald-500 rounded-full flex items-center justify-center">
                <TrendingUp className="h-2.5 w-2.5 text-white" />
              </div>
            </div>
            <div>
              <h1 className="text-2xl font-bold bg-gradient-to-r from-white to-slate-300 bg-clip-text text-transparent">
                SinghLLM
              </h1>
              <p className="text-xs text-slate-400 font-medium">Financial Intelligence Platform</p>
            </div>
          </div>
          
          <nav className="hidden md:flex items-center space-x-8">
            <div className="flex items-center space-x-6">
              <a href="#" className="text-slate-300 hover:text-white transition-colors font-medium">
                Dashboard
              </a>
              <a href="#" className="text-slate-300 hover:text-white transition-colors font-medium">
                Analytics
              </a>
              <a href="#" className="text-slate-300 hover:text-white transition-colors font-medium">
                Reports
              </a>
              <a href="#" className="text-slate-300 hover:text-white transition-colors font-medium">
                API
              </a>
            </div>
            
            <div className="flex items-center space-x-3">
              <div className="flex items-center space-x-2 bg-slate-800/50 rounded-lg px-3 py-2">
                <Shield className="h-4 w-4 text-emerald-400" />
                <span className="text-xs text-slate-300 font-medium">Enterprise</span>
              </div>
              
              <button className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-6 py-2.5 rounded-lg font-semibold transition-all duration-300 transform hover:scale-105 flex items-center space-x-2">
                <Zap className="h-4 w-4" />
                <span>Pro Access</span>
              </button>
            </div>
          </nav>
        </div>
      </div>
    </header>
  );
};
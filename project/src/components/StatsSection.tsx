import React from 'react';
import { TrendingUp, Users, FileText, Zap } from 'lucide-react';

export const StatsSection: React.FC = () => {
  const stats = [
    {
      icon: FileText,
      value: '50K+',
      label: 'Documents Analyzed',
      color: 'from-blue-500 to-blue-600'
    },
    {
      icon: Users,
      value: '2.5K+',
      label: 'Financial Analysts',
      color: 'from-purple-500 to-purple-600'
    },
    {
      icon: TrendingUp,
      value: '99.2%',
      label: 'Accuracy Rate',
      color: 'from-emerald-500 to-emerald-600'
    },
    {
      icon: Zap,
      value: '<3s',
      label: 'Average Processing',
      color: 'from-amber-500 to-amber-600'
    }
  ];

  return (
    <section className="py-16 px-6 border-t border-slate-800/50">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-white mb-4">
            Trusted by Leading Financial Institutions
          </h2>
          <p className="text-slate-400 text-lg">
            Processing millions of financial documents with institutional-grade precision
          </p>
        </div>
        
        <div className="grid md:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <div key={index} className="text-center group">
              <div className={`w-16 h-16 bg-gradient-to-br ${stat.color} rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300`}>
                <stat.icon className="h-8 w-8 text-white" />
              </div>
              <div className="text-4xl font-bold text-white mb-2">{stat.value}</div>
              <div className="text-slate-400 font-medium">{stat.label}</div>
            </div>
          ))}
        </div>
        
        <div className="mt-16 text-center">
          <div className="inline-flex items-center space-x-8 bg-slate-800/30 backdrop-blur-xl rounded-2xl px-8 py-6 border border-slate-700/50">
            <div className="text-center">
              <div className="text-2xl font-bold text-white">Fortune 500</div>
              <div className="text-slate-400 text-sm">Companies Trust Us</div>
            </div>
            <div className="w-px h-12 bg-slate-700"></div>
            <div className="text-center">
              <div className="text-2xl font-bold text-white">24/7</div>
              <div className="text-slate-400 text-sm">Enterprise Support</div>
            </div>
            <div className="w-px h-12 bg-slate-700"></div>
            <div className="text-center">
              <div className="text-2xl font-bold text-white">SOC 2</div>
              <div className="text-slate-400 text-sm">Compliant</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
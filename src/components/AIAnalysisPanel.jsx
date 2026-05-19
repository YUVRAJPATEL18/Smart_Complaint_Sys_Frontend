import React from 'react';
import { Sparkles, CheckCircle, AlertTriangle, Building } from 'lucide-react';

const AIAnalysisPanel = ({ analysis }) => {
  if (!analysis) return null;

  const getPriorityStyle = (priority) => {
    switch (priority) {
      case 'High': return 'bg-red-50 text-red-700 border-red-200';
      case 'Medium': return 'bg-amber-50 text-amber-700 border-amber-200';
      case 'Low': return 'bg-emerald-50 text-emerald-700 border-emerald-200';
      default: return 'bg-blue-50 text-blue-700 border-blue-200';
    }
  };

  return (
    <div className="bg-gradient-to-br from-indigo-50 to-blue-50 rounded-xl border border-blue-100 p-6 shadow-sm mb-8 animate-fade-in-up">
      <div className="flex items-center gap-2 mb-4">
        <Sparkles className="text-blue-600" size={24} />
        <h3 className="text-xl font-bold text-slate-800">AI Analysis Complete</h3>
      </div>
      
      <div className="grid md:grid-cols-2 gap-4 mb-6">
        <div className={`p-4 rounded-lg border ${getPriorityStyle(analysis.priority)} flex items-start gap-3`}>
          <AlertTriangle className="mt-0.5 flex-shrink-0" size={20} />
          <div>
            <p className="text-sm font-semibold opacity-80 mb-0.5">Assigned Priority</p>
            <p className="text-lg font-bold">{analysis.priority}</p>
          </div>
        </div>
        
        <div className="p-4 rounded-lg border bg-white border-blue-100 text-slate-700 flex items-start gap-3 shadow-sm">
          <Building className="mt-0.5 flex-shrink-0 text-blue-500" size={20} />
          <div>
            <p className="text-sm font-semibold text-slate-500 mb-0.5">Recommended Department</p>
            <p className="text-lg font-bold text-slate-800">{analysis.department}</p>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-lg p-5 border border-blue-100 shadow-sm mb-4">
        <h4 className="text-sm font-bold text-slate-800 mb-2 uppercase tracking-wider">Issue Summary</h4>
        <p className="text-slate-600 leading-relaxed">{analysis.summary}</p>
      </div>

      <div className="bg-white rounded-lg p-5 border border-emerald-100 shadow-sm relative overflow-hidden">
        <div className="absolute top-0 left-0 w-1 h-full bg-emerald-500"></div>
        <div className="flex gap-3">
          <CheckCircle className="text-emerald-500 flex-shrink-0 mt-1" size={20} />
          <div>
            <h4 className="text-sm font-bold text-slate-800 mb-1">Auto-Response Generated</h4>
            <p className="text-slate-600 italic text-sm">{analysis.autoResponse}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AIAnalysisPanel;

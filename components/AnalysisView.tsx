import React from 'react';
import { AnalysisResult, HealthRiskLevel } from '../types';
import { AlertTriangle, CheckCircle, Info, PhoneCall } from 'lucide-react';

interface AnalysisViewProps {
  result: AnalysisResult;
  onReset: () => void;
}

const AnalysisView: React.FC<AnalysisViewProps> = ({ result, onReset }) => {
  const getRiskColor = (level: HealthRiskLevel) => {
    switch (level) {
      case HealthRiskLevel.EMERGENCY: return 'bg-red-50 border-red-200 text-red-800';
      case HealthRiskLevel.HIGH: return 'bg-orange-50 border-orange-200 text-orange-800';
      case HealthRiskLevel.MODERATE: return 'bg-yellow-50 border-yellow-200 text-yellow-800';
      case HealthRiskLevel.LOW: return 'bg-green-50 border-green-200 text-green-800';
      default: return 'bg-slate-50 border-slate-200 text-slate-800';
    }
  };

  const getRiskIcon = (level: HealthRiskLevel) => {
    if (level === HealthRiskLevel.EMERGENCY) return <PhoneCall className="w-6 h-6 text-red-600 animate-pulse" />;
    if (level === HealthRiskLevel.HIGH) return <AlertTriangle className="w-6 h-6 text-orange-600" />;
    return <Info className="w-6 h-6" />;
  };

  return (
    <div className="animate-fade-in space-y-6">
      {/* Risk Banner */}
      <div className={`p-4 rounded-xl border flex items-start gap-4 ${getRiskColor(result.riskLevel)}`}>
        <div className="mt-1">{getRiskIcon(result.riskLevel)}</div>
        <div>
          <h3 className="font-bold text-lg mb-1">{result.riskLevel} PRIORITY</h3>
          <p className="text-sm opacity-90">{result.summary}</p>
          {result.riskLevel === HealthRiskLevel.EMERGENCY && (
            <div className="mt-3">
              <button className="bg-red-600 text-white px-4 py-2 rounded-lg font-bold shadow-sm hover:bg-red-700 transition-colors w-full sm:w-auto">
                Call Emergency Services (911)
              </button>
            </div>
          )}
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {/* Possible Causes */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
          <h4 className="font-semibold text-slate-900 mb-4 flex items-center gap-2">
            <Info className="w-5 h-5 text-teal-600" />
            Potential Considerations
          </h4>
          <ul className="space-y-2">
            {result.possibleCauses.map((cause, idx) => (
              <li key={idx} className="flex items-start gap-2 text-sm text-slate-700">
                <span className="w-1.5 h-1.5 bg-teal-400 rounded-full mt-2 flex-shrink-0" />
                {cause}
              </li>
            ))}
          </ul>
        </div>

        {/* Suggested Actions */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
          <h4 className="font-semibold text-slate-900 mb-4 flex items-center gap-2">
            <CheckCircle className="w-5 h-5 text-teal-600" />
            Recommended Actions
          </h4>
          <ul className="space-y-3">
            {result.suggestedActions.map((action, idx) => (
              <li key={idx} className="flex items-start gap-3 p-3 bg-slate-50 rounded-lg text-sm text-slate-700">
                 <div className="min-w-[20px] h-5 flex items-center justify-center rounded-full bg-teal-100 text-teal-700 text-xs font-bold">
                   {idx + 1}
                 </div>
                 {action}
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Disclaimer */}
      <div className="p-4 bg-slate-100 rounded-lg text-xs text-slate-500 text-center">
        <p className="font-semibold mb-1">IMPORTANT DISCLAIMER</p>
        <p>{result.disclaimer}</p>
      </div>

      <button 
        onClick={onReset}
        className="w-full py-4 text-center text-teal-600 font-medium hover:bg-teal-50 rounded-xl transition-colors"
      >
        Start New Analysis
      </button>
    </div>
  );
};

export default AnalysisView;
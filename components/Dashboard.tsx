import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from 'recharts';
import { Zap, Moon, Droplets } from 'lucide-react';
import { HealthLog } from '../types';

const MOCK_DATA: HealthLog[] = [
  { date: 'Mon', sleepHours: 6.5, waterIntake: 1.5, stressLevel: 7, symptomSeverity: 4 },
  { date: 'Tue', sleepHours: 7.0, waterIntake: 2.0, stressLevel: 5, symptomSeverity: 3 },
  { date: 'Wed', sleepHours: 5.5, waterIntake: 1.2, stressLevel: 8, symptomSeverity: 6 },
  { date: 'Thu', sleepHours: 8.0, waterIntake: 2.5, stressLevel: 3, symptomSeverity: 2 },
  { date: 'Fri', sleepHours: 7.5, waterIntake: 2.2, stressLevel: 4, symptomSeverity: 2 },
  { date: 'Sat', sleepHours: 8.5, waterIntake: 2.0, stressLevel: 2, symptomSeverity: 1 },
  { date: 'Sun', sleepHours: 7.0, waterIntake: 1.8, stressLevel: 4, symptomSeverity: 2 },
];

const Dashboard: React.FC = () => {
  return (
    <div className="space-y-6 animate-fade-in">
      <div className="grid md:grid-cols-3 gap-4">
        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm flex items-center gap-4">
          <div className="bg-indigo-100 p-3 rounded-lg text-indigo-600">
            <Moon className="w-6 h-6" />
          </div>
          <div>
            <p className="text-sm text-slate-500">Avg Sleep</p>
            <p className="text-2xl font-bold text-slate-900">7.2 <span className="text-sm font-normal text-slate-400">hrs</span></p>
          </div>
        </div>
        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm flex items-center gap-4">
          <div className="bg-cyan-100 p-3 rounded-lg text-cyan-600">
            <Droplets className="w-6 h-6" />
          </div>
          <div>
            <p className="text-sm text-slate-500">Avg Hydration</p>
            <p className="text-2xl font-bold text-slate-900">1.9 <span className="text-sm font-normal text-slate-400">L</span></p>
          </div>
        </div>
        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm flex items-center gap-4">
          <div className="bg-rose-100 p-3 rounded-lg text-rose-600">
            <Zap className="w-6 h-6" />
          </div>
          <div>
            <p className="text-sm text-slate-500">Stress Trend</p>
            <p className="text-2xl font-bold text-slate-900">Low</p>
          </div>
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Symptom Severity vs Sleep */}
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
          <h3 className="text-lg font-bold text-slate-900 mb-6">Symptom Severity & Sleep</h3>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={MOCK_DATA}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                <XAxis dataKey="date" axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} />
                <Tooltip 
                  contentStyle={{borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'}}
                />
                <Line type="monotone" dataKey="symptomSeverity" name="Symptom Severity (1-10)" stroke="#f43f5e" strokeWidth={3} dot={{r: 4}} activeDot={{r: 6}} />
                <Line type="monotone" dataKey="sleepHours" name="Sleep (Hrs)" stroke="#6366f1" strokeWidth={3} dot={{r: 4}} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Wellness Score */}
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
          <h3 className="text-lg font-bold text-slate-900 mb-6">Weekly Wellness Score</h3>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={MOCK_DATA}>
                <defs>
                  <linearGradient id="colorStress" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#14b8a6" stopOpacity={0.2}/>
                    <stop offset="95%" stopColor="#14b8a6" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                <XAxis dataKey="date" axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} domain={[0, 10]} />
                <Tooltip contentStyle={{borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'}} />
                <Area type="monotone" dataKey="stressLevel" name="Wellness Index" stroke="#14b8a6" fillOpacity={1} fill="url(#colorStress)" strokeWidth={3} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="bg-blue-50 p-6 rounded-xl border border-blue-100">
        <h4 className="font-bold text-blue-900 mb-2">AI Pattern Insight</h4>
        <p className="text-blue-800 text-sm leading-relaxed">
          Based on your logs, your symptom severity tends to spike on days following less than 6 hours of sleep. 
          Prioritizing sleep hygiene on Tuesday nights might help reduce Wednesday flare-ups.
        </p>
      </div>
    </div>
  );
};

export default Dashboard;
import React from 'react';
import { Activity, MessageSquare, Camera, LayoutDashboard, ShieldAlert } from 'lucide-react';
import { TabView } from '../types';

interface LayoutProps {
  currentTab: TabView;
  onTabChange: (tab: TabView) => void;
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ currentTab, onTabChange, children }) => {
  const navItems = [
    { id: TabView.DASHBOARD, label: 'Dashboard', icon: LayoutDashboard },
    { id: TabView.SYMPTOMS, label: 'Symptom Check', icon: Activity },
    { id: TabView.VISUAL_CHECK, label: 'Visual Check', icon: Camera },
    { id: TabView.CHAT, label: 'Health Assistant', icon: MessageSquare },
  ];

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans text-slate-900">
      {/* Header */}
      <header className="bg-white shadow-sm sticky top-0 z-10 border-b border-slate-200">
        <div className="max-w-5xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="bg-teal-600 p-2 rounded-lg">
              <Activity className="w-6 h-6 text-white" />
            </div>
            <h1 className="text-xl font-bold bg-gradient-to-r from-teal-700 to-teal-500 bg-clip-text text-transparent">
              HealthCompass
            </h1>
          </div>
          <div className="hidden md:flex text-xs text-slate-500 items-center gap-1 bg-amber-50 px-3 py-1 rounded-full border border-amber-100">
            <ShieldAlert className="w-3 h-3 text-amber-500" />
            <span>AI outputs are for informational purposes only. Not a diagnosis.</span>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-5xl w-full mx-auto px-4 py-6 mb-20 md:mb-6">
        {children}
      </main>

      {/* Bottom Navigation (Mobile) / Side Nav could be implemented for Desktop but Bottom is mobile-first friendly */}
      <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-slate-200 px-6 py-3 md:hidden z-20">
        <div className="flex justify-between items-center">
          {navItems.map((item) => {
            const isActive = currentTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => onTabChange(item.id)}
                className={`flex flex-col items-center gap-1 transition-colors ${
                  isActive ? 'text-teal-600' : 'text-slate-400 hover:text-slate-600'
                }`}
              >
                <item.icon className={`w-6 h-6 ${isActive ? 'fill-current' : ''}`} />
                <span className="text-[10px] font-medium">{item.label}</span>
              </button>
            );
          })}
        </div>
      </nav>

      {/* Desktop Navigation (Simple Tabs) */}
      <div className="hidden md:flex justify-center gap-4 pb-8">
        {navItems.map((item) => {
           const isActive = currentTab === item.id;
           return (
            <button
              key={item.id}
              onClick={() => onTabChange(item.id)}
              className={`flex items-center gap-2 px-6 py-3 rounded-full font-medium transition-all ${
                isActive 
                  ? 'bg-teal-600 text-white shadow-md' 
                  : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'
              }`}
            >
              <item.icon className="w-5 h-5" />
              {item.label}
            </button>
           )
        })}
      </div>
    </div>
  );
};

export default Layout;
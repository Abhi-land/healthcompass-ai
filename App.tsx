import React, { useState } from 'react';
import Layout from './components/Layout';
import SymptomChecker from './components/SymptomChecker';
import VisualHealthCheck from './components/VisualHealthCheck';
import Dashboard from './components/Dashboard';
import ChatAssistant from './components/ChatAssistant';
import { TabView } from './types';

const App: React.FC = () => {
  const [currentTab, setCurrentTab] = useState<TabView>(TabView.DASHBOARD);

  const renderContent = () => {
    switch (currentTab) {
      case TabView.SYMPTOMS:
        return <SymptomChecker />;
      case TabView.VISUAL_CHECK:
        return <VisualHealthCheck />;
      case TabView.CHAT:
        return <ChatAssistant />;
      case TabView.DASHBOARD:
      default:
        return <Dashboard />;
    }
  };

  return (
    <Layout currentTab={currentTab} onTabChange={setCurrentTab}>
      <div className="animate-fade-in">
        {renderContent()}
      </div>
    </Layout>
  );
};

export default App;
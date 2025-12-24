import React , { useState } from 'react';
import { LoginPage } from './components/LoginPage.jsx';
import { Sidebar } from './components/Sidebar.jsx';
import { Dashboard } from './components/Dashboard.jsx';
import { SymptomAnalyzer } from './components/SymptomAnalyzer.jsx';
import { ReportUpload } from './components/ReportUpload.jsx';
import { DoctorChat } from './components/DoctorChat.jsx';
import { Settings } from './components/Settings.jsx';

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [currentPage, setCurrentPage] = useState('dashboard');

  const handleLogin = () => {
    setIsLoggedIn(true);
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'dashboard':
        return <Dashboard />;
      case 'symptom-analyzer':
        return <SymptomAnalyzer />;
      case 'reports':
        return <ReportUpload />;
      case 'chat':
        return <DoctorChat />;
      case 'settings':
        return <Settings />;
      default:
        return <Dashboard />;
    }
  };

  if (!isLoggedIn) {
    return <LoginPage onLogin={handleLogin} />;
  }

  return (
    <div className="flex h-screen bg-gray-50">
      <Sidebar currentPage={currentPage} onNavigate={setCurrentPage} />
      {renderPage()}
    </div>
  );
}



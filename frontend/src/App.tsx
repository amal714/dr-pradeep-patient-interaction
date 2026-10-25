import React, { useState } from 'react';
import { AuthProvider, useAuth } from './context/AuthContext';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { Home } from './pages/Home';
import { Centers } from './pages/Centers';
import { PatientAuth } from './pages/PatientAuth';
import { PatientDashboard } from './pages/PatientDashboard';
import { DoctorAdmin } from './pages/DoctorAdmin';

const MainContent: React.FC = () => {
  const [activeTab, setActiveTab] = useState<string>('home');
  const { user, isPatient } = useAuth();

  const handlePatientAuthSuccess = () => {
    setActiveTab('patient');
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      <Navbar activeTab={activeTab} setActiveTab={setActiveTab} />

      <main className="flex-1">
        {activeTab === 'home' && <Home setActiveTab={setActiveTab} />}
        {activeTab === 'centers' && <Centers />}
        {activeTab === 'patient' && (
          user && isPatient ? (
            <PatientDashboard />
          ) : (
            <PatientAuth onAuthSuccess={handlePatientAuthSuccess} />
          )
        )}
        {activeTab === 'doctor' && <DoctorAdmin />}
      </main>

      <Footer setActiveTab={setActiveTab} />
    </div>
  );
};

export default function App() {
  return (
    <AuthProvider>
      <MainContent />
    </AuthProvider>
  );
}

import React, { useState } from 'react';
import { AuthProvider, useAuth } from './context/AuthContext';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { Home } from './pages/Home';
import { Centers } from './pages/Centers';
import { ClearConcerns } from './pages/ClearConcerns';
import { PatientAuth } from './pages/PatientAuth';
import { PatientDashboard } from './pages/PatientDashboard';
import { DoctorAdmin } from './pages/DoctorAdmin';

const MainContent: React.FC = () => {
  const [activeTab, setActiveTab] = useState<string>('home');
  const [escalatedSubject, setEscalatedSubject] = useState<string>('');
  const [escalatedDescription, setEscalatedDescription] = useState<string>('');
  const { user, isPatient } = useAuth();

  const handlePatientAuthSuccess = () => {
    setActiveTab('patient');
  };

  const handleEscalateToDoctor = (subject: string, description: string) => {
    setEscalatedSubject(subject);
    setEscalatedDescription(description);
    setActiveTab('patient');
  };

  return (
    <div className="min-h-screen flex flex-col bg-forest-950 text-slate-100 selection:bg-emerald-400 selection:text-slate-950">
      <Navbar activeTab={activeTab} setActiveTab={setActiveTab} />

      <main className="flex-1">
        {activeTab === 'home' && <Home setActiveTab={setActiveTab} />}
        {activeTab === 'centers' && <Centers />}
        {activeTab === 'concerns' && (
          <ClearConcerns
            setActiveTab={setActiveTab}
            onEscalateToDoctor={handleEscalateToDoctor}
          />
        )}
        {activeTab === 'patient' && (
          user && isPatient ? (
            <PatientDashboard
              initialSubject={escalatedSubject}
              initialDescription={escalatedDescription}
              onSwitchToAi={() => setActiveTab('concerns')}
            />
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

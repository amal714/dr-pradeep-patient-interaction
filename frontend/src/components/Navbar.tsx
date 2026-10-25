import React from 'react';
import { Stethoscope, User, ShieldCheck, LogOut, PhoneCall } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

interface Props {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

export const Navbar: React.FC<Props> = ({ activeTab, setActiveTab }) => {
  const { user, logout, isDoctor, isPatient } = useAuth();

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-slate-200 shadow-sm">
      {/* Top emergency strip */}
      <div className="bg-slate-900 text-slate-200 text-xs py-1.5 px-4">
        <div className="max-w-7xl mx-auto flex flex-wrap justify-between items-center gap-2">
          <div className="flex items-center space-x-2">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
            <span>Dr. Pradeep V.R. | Consultant Nephrologist (Kidney Specialist)</span>
          </div>
          <div className="flex items-center space-x-4">
            <span className="hidden sm:inline text-slate-400">Primary Center: Aster MIMS Kannur</span>
            <a
              href="tel:+914976621000"
              className="flex items-center space-x-1 text-teal-400 hover:text-teal-300 font-medium transition"
            >
              <PhoneCall className="w-3.5 h-3.5" />
              <span>Aster MIMS: +91 497 662 1000</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main navigation */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16 sm:h-20">
          {/* Logo / Doctor Identity */}
          <div
            onClick={() => setActiveTab('home')}
            className="flex items-center space-x-3 cursor-pointer group"
          >
            <div className="w-11 h-11 rounded-2xl bg-gradient-to-tr from-teal-600 to-cyan-500 flex items-center justify-center text-white shadow-md shadow-teal-500/20 group-hover:scale-105 transition transform">
              <Stethoscope className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <h1 className="text-xl font-bold text-slate-900 tracking-tight leading-none group-hover:text-teal-600 transition">
                  Dr. Pradeep V.R.
                </h1>
                <span className="text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 bg-teal-50 text-teal-700 border border-teal-200 rounded-full">
                  Nephrology
                </span>
              </div>
              <p className="text-xs text-slate-500 mt-1 font-medium">
                MBBS, MD, DM (Nephrology) • Alumnus Govt Medical College
              </p>
            </div>
          </div>

          {/* Nav Links */}
          <nav className="hidden md:flex items-center space-x-1 sm:space-x-2">
            <button
              onClick={() => setActiveTab('home')}
              className={`px-3 py-2 rounded-lg text-sm font-medium transition ${
                activeTab === 'home'
                  ? 'text-teal-700 bg-teal-50 font-semibold'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
              }`}
            >
              Doctor Profile
            </button>
            <button
              onClick={() => setActiveTab('centers')}
              className={`px-3 py-2 rounded-lg text-sm font-medium transition ${
                activeTab === 'centers'
                  ? 'text-teal-700 bg-teal-50 font-semibold'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
              }`}
            >
              Consultation Centers
            </button>

            {/* Patient Portal Link */}
            <button
              onClick={() => setActiveTab('patient')}
              className={`px-3 py-2 rounded-lg text-sm font-medium transition flex items-center space-x-1.5 ${
                activeTab === 'patient'
                  ? 'text-teal-700 bg-teal-50 font-semibold'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
              }`}
            >
              <User className="w-4 h-4 text-teal-600" />
              <span>{user && isPatient ? 'My Inquiries' : 'Patient Portal'}</span>
            </button>

            {/* Doctor Admin Link */}
            <button
              onClick={() => setActiveTab('doctor')}
              className={`px-3 py-2 rounded-lg text-sm font-medium transition flex items-center space-x-1.5 ${
                activeTab === 'doctor'
                  ? 'text-indigo-700 bg-indigo-50 font-semibold'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
              }`}
            >
              <ShieldCheck className="w-4 h-4 text-indigo-600" />
              <span>Doctor's Portal</span>
            </button>
          </nav>

          {/* User state / Action CTA */}
          <div className="flex items-center space-x-3">
            {user ? (
              <div className="flex items-center space-x-2 sm:space-x-3 bg-slate-50 border border-slate-200 px-3 py-1.5 rounded-xl">
                <div className="text-right hidden sm:block">
                  <p className="text-xs font-semibold text-slate-800 leading-tight">{user.name}</p>
                  <p className="text-[10px] text-slate-500">
                    {isDoctor ? 'Doctor Admin' : `Patient • ${user.mobileNumber}`}
                  </p>
                </div>
                <button
                  onClick={logout}
                  title="Logout"
                  className="p-1.5 text-slate-500 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition"
                >
                  <LogOut className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <button
                onClick={() => setActiveTab('patient')}
                className="bg-teal-600 hover:bg-teal-700 text-white text-xs sm:text-sm font-semibold px-4 py-2 sm:px-5 sm:py-2.5 rounded-xl shadow-md shadow-teal-600/20 hover:shadow-lg transition"
              >
                Patient Interaction
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Mobile Nav row */}
      <div className="md:hidden border-t border-slate-200 bg-slate-50 px-3 py-2 flex justify-around text-xs">
        <button
          onClick={() => setActiveTab('home')}
          className={`py-1 px-2 rounded-md ${activeTab === 'home' ? 'font-bold text-teal-700 bg-white shadow-xs' : 'text-slate-600'}`}
        >
          Profile
        </button>
        <button
          onClick={() => setActiveTab('centers')}
          className={`py-1 px-2 rounded-md ${activeTab === 'centers' ? 'font-bold text-teal-700 bg-white shadow-xs' : 'text-slate-600'}`}
        >
          Centers
        </button>
        <button
          onClick={() => setActiveTab('patient')}
          className={`py-1 px-2 rounded-md ${activeTab === 'patient' ? 'font-bold text-teal-700 bg-white shadow-xs' : 'text-slate-600'}`}
        >
          Patient
        </button>
        <button
          onClick={() => setActiveTab('doctor')}
          className={`py-1 px-2 rounded-md ${activeTab === 'doctor' ? 'font-bold text-indigo-700 bg-white shadow-xs' : 'text-slate-600'}`}
        >
          Doctor
        </button>
      </div>
    </header>
  );
};

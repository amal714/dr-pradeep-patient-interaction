import React from 'react';
import { User, ShieldCheck, LogOut, PhoneCall, Sparkles, Stethoscope, MapPin, MessageSquare } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

interface Props {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

export const Navbar: React.FC<Props> = ({ activeTab, setActiveTab }) => {
  const { user, logout, isDoctor, isPatient } = useAuth();

  return (
    <>
      {/* Top Header */}
      <header className="sticky top-0 z-40 bg-forest-950/95 backdrop-blur-xl border-b border-emerald-900/50 shadow-xl shadow-forest-950/40">
        
        {/* Top clinical status strip (Desktop & Tablet) */}
        <div className="hidden sm:block bg-[#02110a] text-slate-300 text-xs py-1.5 px-4 border-b border-emerald-950">
          <div className="max-w-7xl mx-auto flex flex-wrap justify-between items-center gap-2">
            <div className="flex items-center space-x-2">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
              <span className="text-emerald-200/90 font-medium">
                Dr. Pradeep V.R. | Consultant Nephrologist &amp; Kidney Specialist
              </span>
              <span className="hidden lg:inline text-emerald-400/40">•</span>
              <span className="hidden lg:inline text-slate-400 text-[11px]">Govt Medical College Calicut (MBBS, MD, DM)</span>
            </div>
            <div className="flex items-center space-x-4">
              <span className="text-slate-400 text-[11px]">Primary Centre: Aster MIMS Kannur</span>
              <a
                href="tel:+914976621000"
                className="flex items-center space-x-1.5 text-emerald-300 hover:text-emerald-200 font-semibold transition bg-emerald-950/60 border border-emerald-800/40 px-2.5 py-0.5 rounded-full text-[11px]"
              >
                <PhoneCall className="w-3 h-3 text-emerald-400" />
                <span>+91 497 662 1000</span>
              </a>
            </div>
          </div>
        </div>

        {/* Main navigation container */}
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16 sm:h-20">
            
            {/* Logo / Doctor Identity with Doctor's Photo */}
            <div
              onClick={() => setActiveTab('home')}
              className="flex items-center space-x-3 cursor-pointer group select-none py-1"
            >
              {/* Doctor Avatar with Emerald Glow Ring */}
              <div className="relative shrink-0">
                <div className="w-11 h-11 sm:w-13 sm:h-13 rounded-full overflow-hidden border-2 border-emerald-400 shadow-md shadow-emerald-500/25 group-hover:scale-105 group-hover:border-emerald-300 transition duration-300 bg-forest-900">
                  <img
                    src="/dr-pradeep.jpg"
                    alt="Dr. Pradeep V.R."
                    className="w-full h-full object-cover object-top"
                  />
                </div>
                <span className="absolute bottom-0 right-0 w-3 h-3 rounded-full bg-emerald-400 border-2 border-forest-950" title="Online Portal Active"></span>
              </div>

              <div>
                <div className="flex items-center space-x-2">
                  <h1 className="text-base sm:text-xl font-extrabold text-white tracking-tight leading-none group-hover:text-emerald-300 transition">
                    Dr. Pradeep V.R.
                  </h1>
                  <span className="text-[9px] sm:text-[10px] font-bold uppercase tracking-wider px-1.5 py-0.5 bg-emerald-950 border border-emerald-500/40 text-emerald-300 rounded-full">
                    DM Nephrology
                  </span>
                </div>
                <p className="text-[10px] sm:text-xs text-emerald-200/70 mt-0.5 sm:mt-1 font-medium truncate max-w-[200px] sm:max-w-none">
                  Aster MIMS Kannur • GMC Calicut Alumnus
                </p>
              </div>
            </div>

            {/* Nav Links Desktop */}
            <nav className="hidden md:flex items-center space-x-1 sm:space-x-2">
              <button
                onClick={() => setActiveTab('home')}
                className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold transition ${
                  activeTab === 'home'
                    ? 'text-white bg-emerald-600/30 border border-emerald-500/40 shadow-sm shadow-emerald-500/20'
                    : 'text-slate-300 hover:text-white hover:bg-forest-900/60'
                }`}
              >
                Doctor Profile
              </button>

              <button
                onClick={() => setActiveTab('centers')}
                className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold transition ${
                  activeTab === 'centers'
                    ? 'text-white bg-emerald-600/30 border border-emerald-500/40 shadow-sm shadow-emerald-500/20'
                    : 'text-slate-300 hover:text-white hover:bg-forest-900/60'
                }`}
              >
                Consultation Centers
              </button>

              {/* Clear Your Concerns AI Link */}
              <button
                onClick={() => setActiveTab('concerns')}
                className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold transition flex items-center space-x-1.5 ${
                  activeTab === 'concerns'
                    ? 'text-white bg-emerald-600/30 border border-emerald-500/40 shadow-sm shadow-emerald-500/20'
                    : 'text-emerald-300 hover:text-white hover:bg-forest-900/60'
                }`}
              >
                <Sparkles className="w-4 h-4 text-emerald-400 animate-pulse" />
                <span>Clear Concerns (AI)</span>
              </button>

              {/* Patient Portal Link */}
              <button
                onClick={() => setActiveTab('patient')}
                className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold transition flex items-center space-x-1.5 ${
                  activeTab === 'patient'
                    ? 'text-white bg-emerald-600/30 border border-emerald-500/40 shadow-sm shadow-emerald-500/20'
                    : 'text-slate-300 hover:text-white hover:bg-forest-900/60'
                }`}
              >
                <User className="w-4 h-4 text-emerald-400" />
                <span>{user && isPatient ? 'My Inquiries' : 'Patient Portal'}</span>
              </button>

              {/* Doctor Admin Link */}
              <button
                onClick={() => setActiveTab('doctor')}
                className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold transition flex items-center space-x-1.5 ${
                  activeTab === 'doctor'
                    ? 'text-amber-200 bg-amber-500/20 border border-amber-500/40'
                    : 'text-slate-400 hover:text-amber-300 hover:bg-forest-900/60'
                }`}
              >
                <ShieldCheck className="w-4 h-4 text-amber-400" />
                <span>Doctor Portal</span>
              </button>
            </nav>

            {/* Mobile quick actions & desktop CTA */}
            <div className="flex items-center space-x-2 sm:space-x-3">
              {/* Mobile 1-Tap Emergency Call button */}
              <a
                href="tel:+914976621000"
                className="md:hidden flex items-center space-x-1 bg-forest-900/90 border border-emerald-500/30 text-emerald-300 px-2.5 py-1.5 rounded-xl text-xs font-semibold"
                title="Call Aster MIMS"
              >
                <PhoneCall className="w-3.5 h-3.5 text-emerald-400" />
                <span className="text-[11px]">Call</span>
              </a>

              {user ? (
                <div className="flex items-center space-x-2 bg-forest-900/90 border border-emerald-500/30 px-2.5 py-1.5 rounded-xl shadow-md">
                  <div className="text-right hidden sm:block">
                    <p className="text-xs font-bold text-white leading-tight">{user.name}</p>
                    <p className="text-[10px] text-emerald-300 font-mono">
                      {isDoctor ? 'Doctor Admin' : `Patient • ${user.mobileNumber}`}
                    </p>
                  </div>
                  <button
                    onClick={logout}
                    title="Logout"
                    className="p-1.5 text-slate-400 hover:text-rose-400 hover:bg-rose-950/40 rounded-lg transition"
                  >
                    <LogOut className="w-4 h-4" />
                  </button>
                </div>
              ) : (
                <button
                  onClick={() => setActiveTab('patient')}
                  className="bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-slate-950 font-extrabold text-xs sm:text-sm px-3 py-1.5 sm:px-5 sm:py-2.5 rounded-xl shadow-md shadow-emerald-500/25 transition"
                >
                  <span className="hidden sm:inline">Patient Interaction</span>
                  <span className="sm:hidden">Consult</span>
                </button>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* Fixed Bottom Navigation Bar for Mobile Browsers (Gold Standard UX) */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 z-50 bg-forest-950/98 backdrop-blur-2xl border-t border-emerald-900/70 shadow-[0_-8px_25px_rgba(2,19,12,0.8)] pb-safe">
        <div className="grid grid-cols-5 items-center h-16 px-1">
          
          {/* Doctor Profile Tab */}
          <button
            onClick={() => setActiveTab('home')}
            className={`flex flex-col items-center justify-center py-1 transition ${
              activeTab === 'home' ? 'text-emerald-400 font-bold' : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <div className={`p-1 rounded-xl transition ${activeTab === 'home' ? 'bg-emerald-500/20' : ''}`}>
              <Stethoscope className="w-5 h-5" />
            </div>
            <span className="text-[10px] mt-0.5">Doctor</span>
          </button>

          {/* Centers Tab */}
          <button
            onClick={() => setActiveTab('centers')}
            className={`flex flex-col items-center justify-center py-1 transition ${
              activeTab === 'centers' ? 'text-emerald-400 font-bold' : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <div className={`p-1 rounded-xl transition ${activeTab === 'centers' ? 'bg-emerald-500/20' : ''}`}>
              <MapPin className="w-5 h-5" />
            </div>
            <span className="text-[10px] mt-0.5">Centers</span>
          </button>

          {/* AI Clear Concerns Center Highlight Pill */}
          <button
            onClick={() => setActiveTab('concerns')}
            className="flex flex-col items-center justify-center -mt-4 py-1 group"
          >
            <div className={`w-12 h-12 rounded-2xl flex items-center justify-center shadow-lg transition transform group-active:scale-95 ${
              activeTab === 'concerns'
                ? 'bg-gradient-to-tr from-emerald-400 to-teal-300 text-slate-950 shadow-emerald-500/40 ring-2 ring-emerald-300'
                : 'bg-emerald-500 text-slate-950 shadow-emerald-500/30'
            }`}>
              <Sparkles className="w-6 h-6 animate-pulse" />
            </div>
            <span className={`text-[10px] font-bold mt-1 ${activeTab === 'concerns' ? 'text-emerald-300' : 'text-emerald-400'}`}>
              AI Care
            </span>
          </button>

          {/* Patient Portal Tab */}
          <button
            onClick={() => setActiveTab('patient')}
            className={`flex flex-col items-center justify-center py-1 transition ${
              activeTab === 'patient' ? 'text-emerald-400 font-bold' : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <div className={`p-1 rounded-xl transition ${activeTab === 'patient' ? 'bg-emerald-500/20' : ''}`}>
              <MessageSquare className="w-5 h-5" />
            </div>
            <span className="text-[10px] mt-0.5">{user && isPatient ? 'Inquiries' : 'Patient'}</span>
          </button>

          {/* 1-Tap Dial Aster MIMS Tab */}
          <a
            href="tel:+914976621000"
            className="flex flex-col items-center justify-center py-1 text-slate-400 hover:text-emerald-300 transition"
          >
            <div className="p-1 rounded-xl bg-forest-900/80 border border-emerald-500/30 text-emerald-400">
              <PhoneCall className="w-5 h-5" />
            </div>
            <span className="text-[10px] mt-0.5 text-emerald-300 font-medium">Call Desk</span>
          </a>

        </div>
      </nav>
    </>
  );
};

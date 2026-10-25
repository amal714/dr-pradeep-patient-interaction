import React from 'react';
import { Stethoscope, ShieldAlert, Award } from 'lucide-react';

interface Props {
  setActiveTab: (tab: string) => void;
}

export const Footer: React.FC<Props> = ({ setActiveTab }) => {
  return (
    <footer className="bg-slate-900 text-slate-300 pt-16 pb-12 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          {/* Brand & Bio */}
          <div className="md:col-span-2 space-y-4">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-xl bg-teal-500 flex items-center justify-center text-white shadow-lg">
                <Stethoscope className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-white tracking-tight">Dr. Pradeep V.R.</h3>
                <p className="text-xs text-teal-400 font-medium">Consultant Nephrologist (Kidney Specialist)</p>
              </div>
            </div>
            <p className="text-sm text-slate-400 leading-relaxed max-w-lg">
              Dedicated nephrology specialist providing evidence-based kidney care, dialysis management,
              and patient interaction services across Kannur and Thalassery, Kerala.
            </p>
            <div className="flex items-center space-x-2 text-xs text-slate-400 bg-slate-800/80 p-3 rounded-xl border border-slate-700/60 w-fit">
              <Award className="w-4 h-4 text-amber-400 shrink-0" />
              <span>Alumnus of Government Medical College for MBBS, MD &amp; DM (Nephrology)</span>
            </div>
            <div className="pt-2">
              <a
                href="https://www.facebook.com/pradeep.vr.77/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center space-x-2 text-sm text-slate-300 hover:text-white bg-slate-800 hover:bg-teal-600 px-4 py-2 rounded-xl transition"
              >
                <svg className="w-4 h-4 text-blue-400 fill-current" viewBox="0 0 24 24">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                </svg>
                <span>Connect on Facebook</span>
              </a>
            </div>
          </div>

          {/* Practice Centers */}
          <div>
            <h4 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">
              Consultation Centers
            </h4>
            <ul className="space-y-2.5 text-sm text-slate-400">
              <li>
                <a
                  href="https://www.asterhospitals.in/doctors/aster-mims-kannur/dr-pradeep-v-r"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-teal-400 transition"
                >
                  Aster MIMS Kannur (Primary)
                </a>
              </li>
              <li>
                <a
                  href="https://hnchospitals.com/doctors/dr-pradeep-v-r/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-teal-400 transition"
                >
                  HNC Hospitals (Weekly)
                </a>
              </li>
              <li>
                <a
                  href="http://www.telymedicalcentre.in"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-teal-400 transition"
                >
                  Tely Medical Centre, Thalassery
                </a>
              </li>
              <li>
                <span className="text-slate-400">Prabha Poly Clinic, Koothuparamba</span>
              </li>
            </ul>
          </div>

          {/* Quick Links & Notice */}
          <div>
            <h4 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">
              Patient Services
            </h4>
            <ul className="space-y-2.5 text-sm text-slate-400 mb-6">
              <li>
                <button onClick={() => setActiveTab('patient')} className="hover:text-teal-400 transition text-left">
                  Patient Registration Portal
                </button>
              </li>
              <li>
                <button onClick={() => setActiveTab('patient')} className="hover:text-teal-400 transition text-left">
                  Submit Health Inquiries
                </button>
              </li>
              <li>
                <button onClick={() => setActiveTab('centers')} className="hover:text-teal-400 transition text-left">
                  Center Timings &amp; Phone Numbers
                </button>
              </li>
              <li>
                <button onClick={() => setActiveTab('doctor')} className="hover:text-teal-400 transition text-left">
                  Doctor / Admin Portal
                </button>
              </li>
            </ul>

            {/* Emergency alert */}
            <div className="p-3 rounded-xl bg-slate-800/80 border border-slate-700 text-xs text-slate-400 flex items-start space-x-2">
              <ShieldAlert className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
              <p>For medical emergencies, please visit the emergency department of Aster MIMS Kannur or call hospital casualty directly.</p>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-slate-800 flex flex-col sm:flex-row justify-between items-center text-xs text-slate-500 gap-4">
          <p>© {new Date().getFullYear()} Dr. Pradeep V.R. - Consultant Nephrologist. All rights reserved.</p>
          <p>Carefully engineered for patient interaction and clinical follow-up.</p>
        </div>
      </div>
    </footer>
  );
};

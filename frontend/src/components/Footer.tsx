import React from 'react';
import { ShieldAlert, Award, PhoneCall, ExternalLink } from 'lucide-react';

interface Props {
  setActiveTab: (tab: string) => void;
}

export const Footer: React.FC<Props> = ({ setActiveTab }) => {
  return (
    <footer className="bg-[#02110a] text-slate-300 pt-16 pb-12 border-t border-emerald-900/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          
          {/* Brand & Doctor Bio with Photo */}
          <div className="md:col-span-2 space-y-4">
            <div className="flex items-center space-x-3.5">
              <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-emerald-400 shadow-md shadow-emerald-500/20 bg-forest-900 shrink-0">
                <img
                  src="/dr-pradeep.jpg"
                  alt="Dr. Pradeep V.R."
                  className="w-full h-full object-cover object-top"
                />
              </div>
              <div>
                <h3 className="text-lg font-extrabold text-white tracking-tight">Dr. Pradeep V.R.</h3>
                <p className="text-xs text-emerald-300 font-medium">Consultant Nephrologist (Kidney Specialist)</p>
                <p className="text-[11px] text-slate-400">MBBS, MD, DM (Nephrology) • Aster MIMS Kannur</p>
              </div>
            </div>

            <p className="text-sm text-slate-400 leading-relaxed max-w-lg">
              Dedicated nephrology specialist providing evidence-based kidney care, dialysis management,
              and direct patient interaction services across Kannur and Thalassery, Kerala.
            </p>

            <div className="flex items-center space-x-2 text-xs text-emerald-300 bg-forest-950/80 p-3 rounded-2xl border border-emerald-500/25 w-fit">
              <Award className="w-4 h-4 text-amber-400 shrink-0" />
              <span>Govt Medical College Calicut for MBBS, MD &amp; DM (Nephrology)</span>
            </div>

            <div className="pt-2 flex flex-wrap gap-2.5">
              <a
                href="https://www.facebook.com/pradeep.vr.77/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center space-x-2 text-xs font-semibold text-slate-200 hover:text-white bg-forest-900 hover:bg-emerald-600 hover:text-slate-950 px-4 py-2.5 rounded-xl border border-emerald-500/25 transition shadow-sm"
              >
                <svg className="w-4 h-4 text-sky-400 fill-current" viewBox="0 0 24 24">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                </svg>
                <span>Connect on Facebook</span>
              </a>

              <a
                href="tel:+914976621000"
                className="inline-flex items-center space-x-2 text-xs font-semibold text-emerald-300 bg-emerald-950/70 hover:bg-emerald-900 px-4 py-2.5 rounded-xl border border-emerald-500/30 transition"
              >
                <PhoneCall className="w-3.5 h-3.5 text-emerald-400" />
                <span>+91 497 662 1000</span>
              </a>
            </div>
          </div>

          {/* Practice Centers */}
          <div>
            <h4 className="text-xs font-bold text-white uppercase tracking-wider mb-4 font-mono text-emerald-400">
              Consultation Centers
            </h4>
            <ul className="space-y-2.5 text-sm text-slate-300">
              <li>
                <a
                  href="https://www.asterhospitals.in/doctors/aster-mims-kannur/dr-pradeep-v-r"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-emerald-300 transition flex items-center space-x-1"
                >
                  <span>Aster MIMS Kannur (Primary)</span>
                  <ExternalLink className="w-3 h-3 opacity-60" />
                </a>
              </li>
              <li>
                <a
                  href="https://hnchospitals.com/doctors/dr-pradeep-v-r/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-emerald-300 transition flex items-center space-x-1"
                >
                  <span>HNC Hospitals (Weekly)</span>
                  <ExternalLink className="w-3 h-3 opacity-60" />
                </a>
              </li>
              <li>
                <a
                  href="http://www.telymedicalcentre.in"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-emerald-300 transition flex items-center space-x-1"
                >
                  <span>Tely Medical Centre, Thalassery</span>
                  <ExternalLink className="w-3 h-3 opacity-60" />
                </a>
              </li>
              <li>
                <span className="text-slate-400">Prabha Poly Clinic, Koothuparamba</span>
              </li>
            </ul>
          </div>

          {/* Quick Links & Patient Action */}
          <div>
            <h4 className="text-xs font-bold text-white uppercase tracking-wider mb-4 font-mono text-emerald-400">
              Patient Services
            </h4>
            <ul className="space-y-2.5 text-sm text-slate-300 mb-6">
              <li>
                <button
                  onClick={() => setActiveTab('concerns')}
                  className="hover:text-emerald-300 text-emerald-400 font-semibold transition text-left flex items-center space-x-1.5"
                >
                  <span>Clear Your Concerns (AI)</span>
                </button>
              </li>
              <li>
                <button
                  onClick={() => setActiveTab('patient')}
                  className="hover:text-emerald-300 transition text-left"
                >
                  Patient Query Portal
                </button>
              </li>
              <li>
                <button
                  onClick={() => setActiveTab('centers')}
                  className="hover:text-emerald-300 transition text-left"
                >
                  Check OPD Timings
                </button>
              </li>
              <li>
                <button
                  onClick={() => setActiveTab('doctor')}
                  className="text-xs text-amber-300/80 hover:text-amber-200 transition text-left"
                >
                  Doctor Admin Login
                </button>
              </li>
            </ul>
          </div>

        </div>

        {/* Emergency Disclaimer */}
        <div className="mt-12 pt-8 border-t border-emerald-950 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-slate-400">
          <div className="flex items-center space-x-2">
            <ShieldAlert className="w-4 h-4 text-amber-400 shrink-0" />
            <p>
              <strong className="text-slate-300">Medical Notice:</strong> This clinical interaction portal is intended for non-emergency nephrology follow-up and clinical communication. In emergencies (severe shortness of breath, acute chest pain, anuria), visit the nearest emergency department immediately.
            </p>
          </div>
          <p className="text-slate-500 shrink-0">
            &copy; {new Date().getFullYear()} Dr. Pradeep V.R. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

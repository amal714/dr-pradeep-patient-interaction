import React from 'react';
import { CenterCard } from '../components/CenterCard';
import type { CenterInfo } from '../types';
import { PhoneCall, AlertCircle, CalendarCheck } from 'lucide-react';

export const Centers: React.FC = () => {
  const centers: CenterInfo[] = [
    {
      name: "Aster MIMS Kannur",
      tag: "PRIMARY CENTRE",
      address: "Chala East, Kannur, Kerala - 670621",
      phoneNumbers: ["+91 497 662 1000", "+91 497 282 5555"],
      email: "info.mimsknr@asterhospital.com",
      websiteUrl: "https://www.asterhospitals.in/doctors/aster-mims-kannur/dr-pradeep-v-r",
      appointmentUrl: "https://www.asterhospitals.in/doctors/aster-mims-kannur/dr-pradeep-v-r",
      timingNote: "Daily Consultations, Dialysis Unit & ICU Care",
      googleMapsQuery: "Aster MIMS Kannur Chala East"
    },
    {
      name: "HNC Hospitals",
      tag: "ONCE OR TWICE A WEEK",
      address: "Mattannur / Kuthuparamba Road, Kannur District, Kerala",
      phoneNumbers: ["+91 490 247 0000", "+91 490 247 1111"],
      email: "info@hnchospitals.com",
      websiteUrl: "https://hnchospitals.com/doctors/dr-pradeep-v-r/",
      appointmentUrl: "https://hnchospitals.com/doctors/dr-pradeep-v-r/",
      timingNote: "Visiting Consultant Schedule (Weekly)",
      googleMapsQuery: "HNC Hospitals Mattannur Kannur"
    },
    {
      name: "Tely Medical Centre Ltd",
      tag: "CLINIC CENTRE",
      address: "Thiruvangad, Thalassery - 670103, Kannur District, Kerala",
      phoneNumbers: ["+91 490 2342658", "+91 490 2341944", "+91 490 2328900"],
      email: "telymedltd@yahoo.com",
      websiteUrl: "http://www.telymedicalcentre.in",
      appointmentUrl: "http://www.telymedicalcentre.in",
      timingNote: "Specialist Outpatient Clinic by Appointment",
      googleMapsQuery: "Tely Medical Centre Ltd Thiruvangad Thalassery"
    },
    {
      name: "Prabha Poly Clinic",
      tag: "CLINIC CENTRE",
      address: "Thalassery Mysore Road, Koothuparamba, Kerala - 670643",
      phoneNumbers: ["+91 490 236 1234"],
      email: "prabhapolyclinic@gmail.com",
      timingNote: "Evening Outpatient Consultations by Prior Booking",
      googleMapsQuery: "Prabha Poly Clinic Koothuparamba"
    }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-8 sm:space-y-12 pb-28 sm:pb-16">
      
      {/* Header with Doctor Badge */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <div className="inline-flex items-center space-x-2 bg-emerald-500/15 border border-emerald-400/30 text-emerald-300 px-4 py-1.5 rounded-full text-xs font-semibold backdrop-blur-md">
          <CalendarCheck className="w-3.5 h-3.5 text-emerald-400" />
          <span>Consultation Locations &amp; Hospital Affiliations</span>
        </div>
        
        <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
          Clinical Centers &amp; Timings
        </h1>
        
        <p className="text-emerald-100/80 text-sm sm:text-base leading-relaxed">
          Dr. Pradeep V.R. is available for clinical outpatient consultations, kidney disease evaluation, dialysis management, and renal check-ups across Kannur and Thalassery.
        </p>

        {/* Doctor Micro Profile Pill */}
        <div className="inline-flex items-center space-x-3 bg-forest-900/80 border border-emerald-500/25 p-2 pr-4 rounded-full shadow-lg">
          <img
            src="/dr-pradeep.jpg"
            alt="Dr. Pradeep V.R."
            className="w-9 h-9 rounded-full object-cover object-top border border-emerald-400"
          />
          <div className="text-left text-xs">
            <span className="font-bold text-white block">Dr. Pradeep V.R.</span>
            <span className="text-[11px] text-emerald-300 font-mono">MBBS, MD, DM (Nephrology)</span>
          </div>
        </div>
      </div>

      {/* Centers Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {centers.map((c, i) => (
          <CenterCard key={i} center={c} />
        ))}
      </div>

      {/* Appointment tips */}
      <div className="bg-gradient-to-r from-forest-950 via-forest-900 to-forest-950 rounded-3xl p-6 sm:p-8 border border-emerald-500/30 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 shadow-xl backdrop-blur-xl">
        <div className="flex items-start space-x-4 max-w-2xl">
          <div className="w-10 h-10 rounded-2xl bg-emerald-500/20 border border-emerald-400/30 text-emerald-400 flex items-center justify-center shrink-0 mt-0.5">
            <AlertCircle className="w-5 h-5" />
          </div>
          <div className="text-xs sm:text-sm text-slate-300 leading-relaxed">
            <p className="font-bold text-white text-base">Visiting For The First Time?</p>
            <p className="mt-1 text-emerald-100/70">
              Please carry your previous medical files, Serum Creatinine / Blood Urea reports, Urine Routine tests,
              and a list of all current blood pressure and diabetic medications for a thorough clinical assessment.
            </p>
          </div>
        </div>
        <a
          href="tel:+914976621000"
          className="shrink-0 inline-flex items-center space-x-2 bg-gradient-to-r from-emerald-500 to-teal-400 hover:from-emerald-400 hover:to-teal-300 text-slate-950 font-extrabold text-xs sm:text-sm px-6 py-3.5 rounded-2xl transition shadow-lg shadow-emerald-500/25"
        >
          <PhoneCall className="w-4 h-4" />
          <span>Call Desk (+91 497 662 1000)</span>
        </a>
      </div>
    </div>
  );
};

import React from 'react';
import { CenterCard } from '../components/CenterCard';
import type { CenterInfo } from '../types';
import { PhoneCall, AlertCircle } from 'lucide-react';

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
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
      <div className="text-center max-w-3xl mx-auto space-y-3">
        <span className="text-xs font-bold uppercase tracking-wider text-teal-700 bg-teal-50 px-3 py-1 rounded-full border border-teal-200">
          Practice Directory
        </span>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
          Consultation Centers &amp; Timings
        </h1>
        <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
          Dr. Pradeep V.R. is available for clinical consultations, kidney check-ups, and dialysis guidance
          at multiple premier centers across North Kerala.
        </p>
      </div>

      {/* Centers Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {centers.map((c, i) => (
          <CenterCard key={i} center={c} />
        ))}
      </div>

      {/* Appointment tips */}
      <div className="bg-slate-100 rounded-2xl p-6 sm:p-8 border border-slate-200 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
        <div className="flex items-start space-x-3 max-w-2xl">
          <AlertCircle className="w-5 h-5 text-teal-600 shrink-0 mt-0.5" />
          <div className="text-xs sm:text-sm text-slate-700 leading-relaxed">
            <p className="font-semibold text-slate-900">Visiting For The First Time?</p>
            <p className="mt-0.5 text-slate-600">
              Please carry your previous medical records, Serum Creatinine / Blood Urea reports, Urine Routine tests,
              and a list of all current blood pressure and diabetic medications for a thorough assessment.
            </p>
          </div>
        </div>
        <a
          href="tel:+914976621000"
          className="shrink-0 inline-flex items-center space-x-2 bg-teal-600 hover:bg-teal-700 text-white font-semibold text-xs sm:text-sm px-5 py-3 rounded-xl transition shadow-sm"
        >
          <PhoneCall className="w-4 h-4" />
          <span>Call Primary Desk (+91 497 662 1000)</span>
        </a>
      </div>
    </div>
  );
};

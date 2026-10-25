import React from 'react';
import {
  Activity,
  Award,
  CheckCircle2,
  ArrowRight,
  Shield,
  MessageSquare,
  Sparkles,
  MapPin
} from 'lucide-react';
import { CenterCard } from '../components/CenterCard';
import type { CenterInfo } from '../types';

interface Props {
  setActiveTab: (tab: string) => void;
}

export const Home: React.FC<Props> = ({ setActiveTab }) => {
  const centers: CenterInfo[] = [
    {
      name: "Aster MIMS Kannur",
      tag: "PRIMARY CENTRE",
      address: "Chala East, Kannur, Kerala - 670621",
      phoneNumbers: ["+91 497 662 1000", "+91 497 282 5555"],
      email: "info.mimsknr@asterhospital.com",
      websiteUrl: "https://www.asterhospitals.in/doctors/aster-mims-kannur/dr-pradeep-v-r",
      timingNote: "Daily Consultations & Renal Inpatient Care",
      googleMapsQuery: "Aster MIMS Kannur"
    },
    {
      name: "HNC Hospitals",
      tag: "ONCE OR TWICE A WEEK",
      address: "Mattannur / Kuthuparamba Road, Kannur District, Kerala",
      phoneNumbers: ["+91 490 247 0000", "+91 490 247 1111"],
      email: "info@hnchospitals.com",
      websiteUrl: "https://hnchospitals.com/doctors/dr-pradeep-v-r/",
      timingNote: "Visiting Nephrologist (Weekly Schedule)",
      googleMapsQuery: "HNC Hospitals Mattannur"
    },
    {
      name: "Tely Medical Centre Ltd",
      tag: "CLINIC CENTRE",
      address: "Thiruvangad, Thalassery - 670103, Kannur District, Kerala",
      phoneNumbers: ["+91 490 2342658", "+91 490 2341944", "+91 490 2328900"],
      email: "telymedltd@yahoo.com",
      websiteUrl: "http://www.telymedicalcentre.in",
      timingNote: "Specialist OPD by Prior Appointment",
      googleMapsQuery: "Tely Medical Centre Ltd Thalassery"
    },
    {
      name: "Prabha Poly Clinic",
      tag: "CLINIC CENTRE",
      address: "Thalassery Mysore Road, Koothuparamba, Kerala - 670643",
      phoneNumbers: ["+91 490 236 1234"],
      email: "prabhapolyclinic@gmail.com",
      timingNote: "Evening Consultations",
      googleMapsQuery: "Prabha Poly Clinic Koothuparamba"
    }
  ];

  const specialties = [
    {
      title: "Chronic Kidney Disease (CKD)",
      desc: "Comprehensive staging, dietary guidance, progression retard strategies, and patient education."
    },
    {
      title: "Glomerular & Proteinuria Diseases",
      desc: "Diagnosis and modern management of Nephrotic syndrome, Lupus nephritis, and glomerulonephritis."
    },
    {
      title: "Dialysis Supervision",
      desc: "Advanced Hemodialysis prescription, vascular access monitoring, and peritoneal dialysis care."
    },
    {
      title: "Critical Care Nephrology",
      desc: "Management of acute kidney injury (AKI), ICU electrolyte disorders, and continuous renal replacement."
    },
    {
      title: "Hypertension & Diabetic Kidney Care",
      desc: "Tight BP control, prevention of diabetic microvascular damage, and organ preservation."
    },
    {
      title: "Second Opinions & Online Follow-up",
      desc: "Reviewing creatinine values, urine reports, and providing clinical guidance for long-term health."
    }
  ];

  return (
    <div className="space-y-20 pb-20">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-teal-900 via-slate-900 to-slate-950 text-white pt-16 pb-24 px-4 sm:px-6 lg:px-8">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,rgba(20,184,166,0.15),transparent_60%)]"></div>
        <div className="relative max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Hero text */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center space-x-2 bg-teal-500/10 border border-teal-500/30 text-teal-300 px-3.5 py-1.5 rounded-full text-xs font-semibold backdrop-blur-sm">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Consultant Nephrologist • Kidney Specialist</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-tight">
              Compassionate Kidney Care &amp; Direct Patient Interaction
            </h1>

            <p className="text-lg text-slate-300 leading-relaxed max-w-2xl">
              Welcome to the direct clinical interaction portal of <strong className="text-white font-semibold">Dr. Pradeep V.R.</strong> 
              Submit your kidney health queries, symptom details, and receive professional medical advice directly from the doctor.
            </p>

            {/* Doctor Credentials Pill */}
            <div className="p-4 bg-slate-800/80 border border-slate-700/80 rounded-2xl backdrop-blur-sm space-y-2">
              <div className="flex items-center space-x-2 text-teal-400 font-semibold text-sm">
                <Award className="w-4 h-4" />
                <span>Premier Medical Credentials</span>
              </div>
              <p className="text-xs sm:text-sm text-slate-300">
                <strong className="text-white">MBBS • MD (General Medicine) • DM (Nephrology)</strong>
              </p>
              <p className="text-xs text-amber-300/90 font-medium">
                ★ Govt Medical College Calicut for all 3 degrees (MBBS, MD, DM)
              </p>
            </div>

            {/* CTAs */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                onClick={() => setActiveTab('patient')}
                className="bg-teal-500 hover:bg-teal-400 text-slate-950 font-bold px-6 py-3.5 rounded-xl shadow-lg shadow-teal-500/25 hover:shadow-teal-500/40 transition transform hover:-translate-y-0.5 flex items-center space-x-2 text-sm"
              >
                <MessageSquare className="w-4 h-4" />
                <span>Start Patient Consultation</span>
                <ArrowRight className="w-4 h-4 ml-1" />
              </button>

              <button
                onClick={() => setActiveTab('centers')}
                className="bg-slate-800 hover:bg-slate-700 text-white font-semibold px-6 py-3.5 rounded-xl border border-slate-700 transition flex items-center space-x-2 text-sm"
              >
                <MapPin className="w-4 h-4 text-teal-400" />
                <span>View Practice Centers</span>
              </button>

              <a
                href="https://www.facebook.com/pradeep.vr.77/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-slate-400 hover:text-white p-3.5 rounded-xl bg-slate-800/50 hover:bg-slate-800 border border-slate-700/60 transition"
                title="Dr. Pradeep's Facebook Profile"
              >
                <svg className="w-5 h-5 text-blue-400 fill-current" viewBox="0 0 24 24">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                </svg>
              </a>
            </div>
          </div>

          {/* Hero Card / Practice Highlights */}
          <div className="lg:col-span-5">
            <div className="bg-slate-800/90 border border-slate-700 rounded-3xl p-6 sm:p-8 backdrop-blur-md shadow-2xl relative">
              <div className="space-y-4">
                <div className="flex items-center space-x-3 pb-4 border-b border-slate-700">
                  <div className="w-12 h-12 rounded-2xl bg-teal-500/20 text-teal-400 flex items-center justify-center font-bold text-xl">
                    VR
                  </div>
                  <div>
                    <h3 className="font-bold text-white text-lg">Dr. Pradeep V.R.</h3>
                    <p className="text-xs text-teal-400">Consultant Nephrologist</p>
                    <p className="text-[11px] text-slate-400">Kannur &amp; Thalassery, Kerala</p>
                  </div>
                </div>

                <div className="space-y-3 pt-2 text-xs text-slate-300">
                  <div className="flex items-start space-x-3 p-3 rounded-xl bg-slate-900/60 border border-slate-700/50">
                    <CheckCircle2 className="w-4 h-4 text-teal-400 shrink-0 mt-0.5" />
                    <div>
                      <p className="font-semibold text-white">Primary Centre: Aster MIMS Kannur</p>
                      <p className="text-slate-400 mt-0.5">Comprehensive in-patient, intensive care &amp; dialysis unit</p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-3 p-3 rounded-xl bg-slate-900/60 border border-slate-700/50">
                    <CheckCircle2 className="w-4 h-4 text-sky-400 shrink-0 mt-0.5" />
                    <div>
                      <p className="font-semibold text-white">HNC Hospitals (Weekly Schedule)</p>
                      <p className="text-slate-400 mt-0.5">Outpatient consultation once or twice a week</p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-3 p-3 rounded-xl bg-slate-900/60 border border-slate-700/50">
                    <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                    <div>
                      <p className="font-semibold text-white">Tely Medical Centre &amp; Prabha Poly Clinic</p>
                      <p className="text-slate-400 mt-0.5">Dedicated clinic consultations in Thalassery &amp; Koothuparamba</p>
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-700/70 flex items-center justify-between text-xs text-slate-400">
                  <span>Online Query Response Portal</span>
                  <span className="text-teal-400 font-medium">Active &amp; Secure</span>
                </div>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* About & Medical Training Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-3xl border border-slate-200 p-8 sm:p-12 shadow-sm grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-8 space-y-4">
            <span className="text-xs font-bold uppercase tracking-wider text-teal-700 bg-teal-50 px-3 py-1 rounded-full border border-teal-200">
              Doctor Background &amp; Training
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900">
              Comprehensive Training at Govt Medical College Calicut
            </h2>
            <p className="text-slate-600 leading-relaxed text-sm sm:text-base">
              Dr. Pradeep V.R. completed all three of his medical degrees —
              <strong className="text-slate-900"> MBBS, MD (General Medicine), and DM (Nephrology)</strong> — at 
              <strong className="text-slate-900"> Government Medical College Calicut</strong>.
              This rigorous tenure at North Kerala's premier tertiary care institution equipped him with deep expertise in managing complex renal diseases, hemodialysis, and emergency nephrology care.
            </p>
            <p className="text-slate-600 leading-relaxed text-sm sm:text-base">
              He is committed to guiding patients with transparent, evidence-based recommendations, ensuring that each patient and family understands their kidney condition and treatment pathways.
            </p>
          </div>

          <div className="lg:col-span-4 bg-slate-50 border border-slate-200 rounded-2xl p-6 space-y-4">
            <div className="flex items-center space-x-3">
              <Shield className="w-8 h-8 text-teal-600" />
              <div>
                <h4 className="font-bold text-slate-900 text-sm">Govt Medical College Calicut</h4>
                <p className="text-xs text-slate-500">All 3 Degrees</p>
              </div>
            </div>
            <ul className="text-xs text-slate-700 space-y-2.5 font-medium">
              <li className="flex items-center space-x-2">
                <CheckCircle2 className="w-4 h-4 text-teal-600 shrink-0" />
                <span>MBBS — Govt Medical College Calicut</span>
              </li>
              <li className="flex items-center space-x-2">
                <CheckCircle2 className="w-4 h-4 text-teal-600 shrink-0" />
                <span>MD General Medicine — Govt Medical College Calicut</span>
              </li>
              <li className="flex items-center space-x-2">
                <CheckCircle2 className="w-4 h-4 text-teal-600 shrink-0" />
                <span>DM Nephrology — Govt Medical College Calicut</span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* Specialties Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12 space-y-2">
          <span className="text-xs font-bold uppercase tracking-wider text-teal-700 bg-teal-50 px-3 py-1 rounded-full border border-teal-200">
            Clinical Care Areas
          </span>
          <h2 className="text-3xl font-bold text-slate-900">Nephrology &amp; Kidney Care Services</h2>
          <p className="text-sm text-slate-600">
            Dedicated care pathways for early detection, prevention, and advanced treatment of kidney ailments.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {specialties.map((item, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl border border-slate-200 p-6 hover:border-teal-300 hover:shadow-md transition"
            >
              <div className="w-10 h-10 rounded-xl bg-teal-50 text-teal-700 flex items-center justify-center mb-4">
                <Activity className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-bold text-slate-900 mb-2">{item.title}</h3>
              <p className="text-xs text-slate-600 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Consultation Centers Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-10 gap-4">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-teal-700 bg-teal-50 px-3 py-1 rounded-full border border-teal-200">
              Consultation Schedule
            </span>
            <h2 className="text-3xl font-bold text-slate-900 mt-2">Where Dr. Pradeep Practices</h2>
            <p className="text-sm text-slate-600 mt-1">
              Serving patients across Kannur, Thalassery, Koothuparamba, and Mattannur.
            </p>
          </div>
          <button
            onClick={() => setActiveTab('centers')}
            className="text-sm font-semibold text-teal-700 hover:text-teal-800 inline-flex items-center space-x-1"
          >
            <span>View All Center Details</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {centers.map((center, idx) => (
            <CenterCard key={idx} center={center} />
          ))}
        </div>
      </section>

      {/* How Patient Interaction Works */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-br from-slate-900 to-teal-950 rounded-3xl p-8 sm:p-12 text-white">
          <div className="max-w-2xl mb-10 space-y-2">
            <span className="text-xs font-bold uppercase tracking-wider text-teal-300 bg-teal-900/50 px-3 py-1 rounded-full border border-teal-700">
              How It Works
            </span>
            <h2 className="text-3xl font-bold">3 Simple Steps for Patient Interaction</h2>
            <p className="text-sm text-slate-300">
              Get clinical guidance directly from Dr. Pradeep V.R. without waiting in crowded queues.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm space-y-3">
              <div className="w-10 h-10 rounded-full bg-teal-500 text-slate-950 font-extrabold flex items-center justify-center text-lg">
                1
              </div>
              <h3 className="font-bold text-lg">Quick Registration</h3>
              <p className="text-xs text-slate-300 leading-relaxed">
                Register using your mobile number, age, place, and password. Confirm password twice and keep it safe!
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm space-y-3">
              <div className="w-10 h-10 rounded-full bg-teal-500 text-slate-950 font-extrabold flex items-center justify-center text-lg">
                2
              </div>
              <h3 className="font-bold text-lg">Explain Your Concern</h3>
              <p className="text-xs text-slate-300 leading-relaxed">
                Type out your symptoms, medical history, creatinine values, or medication questions via text.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm space-y-3">
              <div className="w-10 h-10 rounded-full bg-teal-500 text-slate-950 font-extrabold flex items-center justify-center text-lg">
                3
              </div>
              <h3 className="font-bold text-lg">Doctor Reviews &amp; Responds</h3>
              <p className="text-xs text-slate-300 leading-relaxed">
                Dr. Pradeep reviews your query in the clinical portal and provides written medical guidance.
              </p>
            </div>
          </div>

          <div className="mt-10 pt-8 border-t border-white/10 flex flex-wrap justify-between items-center gap-4">
            <p className="text-xs text-slate-400">
              * Note: Please remember your login password. Contact clinic admin if reset assistance is needed.
            </p>
            <button
              onClick={() => setActiveTab('patient')}
              className="bg-teal-400 hover:bg-teal-300 text-slate-950 font-bold px-6 py-3 rounded-xl transition text-sm flex items-center space-x-2"
            >
              <span>Go to Patient Portal</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

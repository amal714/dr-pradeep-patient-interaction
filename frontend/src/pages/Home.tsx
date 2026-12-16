import React from 'react';
import {
  Activity,
  Award,
  CheckCircle2,
  ArrowRight,
  Shield,
  MessageSquare,
  Sparkles,
  HeartPulse,
  GraduationCap,
  Stethoscope,
  Microscope,
  PhoneCall
} from 'lucide-react';
import { CenterCard } from '../components/CenterCard';
import { KidneyArt } from '../components/KidneyArt';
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
      timingNote: "Daily Consultations, Dialysis Unit & ICU Care",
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
      desc: "Comprehensive staging, dietary guidance, progression-delaying pharmacology, and long-term renal preservation.",
      icon: Activity
    },
    {
      title: "Glomerular & Proteinuria Diseases",
      desc: "Accurate diagnosis and targeted management of Nephrotic syndrome, Lupus nephritis, and glomerulonephritis.",
      icon: Microscope
    },
    {
      title: "Hemodialysis & Peritoneal Dialysis",
      desc: "Advanced dialysis prescriptions, vascular access monitoring (AV Fistula), fluid kinetics, and home PD care.",
      icon: HeartPulse
    },
    {
      title: "Critical Care Nephrology & AKI",
      desc: "Urgent management of Acute Kidney Injury, severe electrolyte disorders (hyperkalemia), and continuous CRRT in ICU.",
      icon: Shield
    },
    {
      title: "Resistant Hypertension & Diabetic Nephropathy",
      desc: "Renoprotective blood pressure titration, prevention of diabetic microvascular decline, and urinary microalbumin checks.",
      icon: Stethoscope
    },
    {
      title: "Direct Online Follow-up & Lab Reviews",
      desc: "Continuous review of serum creatinine, urea, eGFR trends, and patient-specific medical advice between visits.",
      icon: MessageSquare
    }
  ];

  return (
    <div className="space-y-12 sm:space-y-20 pb-28 md:pb-24">
      
      {/* Hero Section - Mobile First Layout */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#021810] via-forest-900 to-forest-950 text-white pt-6 sm:pt-12 pb-12 sm:pb-20 px-4 sm:px-6 lg:px-8 border-b border-emerald-900/40">
        
        {/* Ambient Kidney Art Watermark */}
        <KidneyArt
          variant="ambient-background"
          className="absolute -right-20 -top-20 w-[600px] h-[550px] pointer-events-none opacity-15"
        />

        {/* Radial ambient glow */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none"></div>

        <div className="relative max-w-7xl mx-auto flex flex-col lg:grid lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          
          {/* Hero text */}
          <div className="w-full lg:col-span-7 space-y-5 sm:space-y-6 order-2 lg:order-1">
            <div className="inline-flex items-center space-x-2 bg-emerald-500/15 border border-emerald-400/30 text-emerald-300 px-3.5 py-1.5 rounded-full text-xs font-semibold backdrop-blur-md shadow-sm">
              <Sparkles className="w-3.5 h-3.5 text-emerald-400" />
              <span>Consultant Nephrologist • Kidney Specialist</span>
            </div>

            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.18] sm:leading-[1.15]">
              Compassionate <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-teal-300 to-emerald-200">Kidney Care</span> &amp; Direct Patient Interaction
            </h1>

            <p className="text-sm sm:text-lg text-emerald-100/80 leading-relaxed max-w-2xl">
              Welcome to the direct clinical interaction portal of <strong className="text-white font-semibold">Dr. Pradeep V.R.</strong> 
              Submit your kidney queries, symptom reports, and creatinine values for direct, verified clinical advice.
            </p>

            {/* Doctor Credentials & GMC Calicut Badge */}
            <div className="p-4 sm:p-5 bg-forest-950/80 border border-emerald-500/30 rounded-2xl backdrop-blur-md shadow-lg space-y-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2 text-emerald-300 font-bold text-xs sm:text-sm">
                  <Award className="w-4 h-4 text-amber-400 shrink-0" />
                  <span>Triple-Degree Calicut Medical College</span>
                </div>
                <span className="text-[9px] sm:text-[10px] uppercase font-mono tracking-wider px-2 py-0.5 rounded-md bg-amber-500/15 border border-amber-500/30 text-amber-300 font-bold">
                  MBBS • MD • DM
                </span>
              </div>
              <p className="text-xs sm:text-sm text-slate-200">
                <strong className="text-white font-semibold">MBBS • MD (General Medicine) • DM (Nephrology)</strong>
              </p>
              <p className="text-[11px] sm:text-xs text-amber-300/90 font-medium flex items-center space-x-1.5">
                <GraduationCap className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                <span>All 3 Degrees from Government Medical College Calicut</span>
              </p>
            </div>

            {/* CTAs - Mobile Thumb-Optimized (Full width on small screens) */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-2">
              <button
                onClick={() => setActiveTab('concerns')}
                className="w-full sm:w-auto bg-gradient-to-r from-emerald-400 to-teal-400 hover:from-emerald-300 hover:to-teal-300 text-slate-950 font-extrabold px-6 py-4 sm:py-3.5 rounded-2xl shadow-lg shadow-emerald-500/25 hover:shadow-emerald-500/40 transition transform active:scale-98 flex items-center justify-center space-x-2 text-sm min-h-[48px]"
              >
                <Sparkles className="w-4 h-4 text-slate-950" />
                <span>Clear Your Concerns (AI)</span>
                <ArrowRight className="w-4 h-4 ml-1" />
              </button>

              <button
                onClick={() => setActiveTab('patient')}
                className="w-full sm:w-auto bg-forest-900 hover:bg-forest-850 text-white font-bold px-6 py-4 sm:py-3.5 rounded-2xl border border-emerald-500/40 hover:border-emerald-400 transition flex items-center justify-center space-x-2 text-sm shadow-md min-h-[48px]"
              >
                <MessageSquare className="w-4 h-4 text-emerald-400" />
                <span>Patient Portal</span>
              </button>

              <a
                href="tel:+914976621000"
                className="w-full sm:w-auto bg-forest-950 hover:bg-forest-900 text-emerald-300 hover:text-white font-semibold px-5 py-4 sm:py-3.5 rounded-2xl border border-emerald-800/80 transition flex items-center justify-center space-x-2 text-sm min-h-[48px]"
              >
                <PhoneCall className="w-4 h-4 text-emerald-400" />
                <span>Call Aster MIMS Desk</span>
              </a>
            </div>
          </div>

          {/* Hero Spotlight: Doctor's Photo Showcase - 100% CLEAR & UNOBSTRUCTED */}
          <div className="w-full max-w-md mx-auto lg:max-w-none lg:col-span-5 order-1 lg:order-2">
            <div className="relative group">
              {/* Outer Ambient Glow Ring */}
              <div className="absolute -inset-1.5 bg-gradient-to-tr from-emerald-500/40 via-teal-400/30 to-emerald-600/40 rounded-3xl blur-xl opacity-75 group-hover:opacity-100 transition duration-700"></div>

              {/* Main Container Card */}
              <div className="relative rounded-3xl bg-forest-900/90 border border-emerald-400/40 p-4 sm:p-5 shadow-2xl backdrop-blur-xl">
                
                {/* Doctor Portrait Frame - Pure, Clean, Zero Obscuring Overlays */}
                <div className="relative rounded-2xl overflow-hidden border border-emerald-500/30 shadow-xl bg-forest-950 aspect-[4/5] sm:aspect-square">
                  <img
                    src="/dr-pradeep.jpg"
                    alt="Dr. Pradeep V.R. - Consultant Nephrologist"
                    className="w-full h-full object-cover object-top transition duration-700 group-hover:scale-102"
                  />

                  {/* Tiny sleek pill in sky corner only - completely safe from face */}
                  <div className="absolute top-2.5 left-2.5 bg-forest-950/90 border border-emerald-400/40 backdrop-blur-md px-3 py-1 rounded-full flex items-center space-x-1.5 text-xs text-white shadow-md">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                    <span className="font-semibold text-[11px]">Direct Patient Interaction</span>
                  </div>
                </div>

                {/* Doctor Identity & Affiliations - Cleanly BELOW Photo, Nothing Obscuring Chin or Stethoscope */}
                <div className="mt-3.5 p-3.5 sm:p-4 rounded-2xl bg-forest-950/90 border border-emerald-500/25 space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <div>
                      <h3 className="font-extrabold text-white text-lg sm:text-xl leading-tight">Dr. Pradeep V.R.</h3>
                      <p className="text-xs text-emerald-300 font-semibold mt-0.5">Consultant Nephrologist (Kidney Specialist)</p>
                    </div>
                    <span className="text-[10px] font-mono uppercase bg-emerald-500/20 text-emerald-300 border border-emerald-400/40 px-2.5 py-1 rounded-lg shrink-0 font-bold">
                      Aster MIMS
                    </span>
                  </div>

                  <div className="pt-2 border-t border-emerald-900/50 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-300">
                    <span className="text-amber-300 font-medium text-[11px] sm:text-xs">
                      ★ Govt Medical College Calicut Alumnus
                    </span>
                    <span className="text-emerald-400 font-mono text-[11px]">
                      MBBS • MD • DM
                    </span>
                  </div>
                </div>

                {/* Sub-card: Mini Renal Badge */}
                <div className="mt-3 pt-3 border-t border-emerald-900/50">
                  <KidneyArt variant="hero-badge" />
                </div>

                {/* Practice Footprint Strip - Touch friendly */}
                <div className="mt-3 grid grid-cols-2 gap-2 text-[11px] text-slate-300">
                  <div className="flex items-center space-x-1.5 p-2 rounded-xl bg-forest-950/60 border border-emerald-500/15">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                    <span className="truncate">Aster MIMS Kannur</span>
                  </div>
                  <div className="flex items-center space-x-1.5 p-2 rounded-xl bg-forest-950/60 border border-emerald-500/15">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                    <span className="truncate">HNC Hospitals</span>
                  </div>
                  <div className="flex items-center space-x-1.5 p-2 rounded-xl bg-forest-950/60 border border-emerald-500/15">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                    <span className="truncate">Tely Medical Centre</span>
                  </div>
                  <div className="flex items-center space-x-1.5 p-2 rounded-xl bg-forest-950/60 border border-emerald-500/15">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                    <span className="truncate">Prabha Poly Clinic</span>
                  </div>
                </div>

              </div>
            </div>
          </div>

        </div>
      </section>

      {/* Classy Interactive Kidney Anatomy Showcase */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <KidneyArt variant="showcase" interactive={true} />
      </section>

      {/* About Dr. Pradeep & Medical Training Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-br from-forest-900/90 via-forest-950 to-slate-950 rounded-3xl border border-emerald-500/30 p-6 sm:p-12 shadow-2xl backdrop-blur-xl grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          {/* Doctor Portrait in About - Clear & Unobstructed */}
          <div className="lg:col-span-4 flex flex-col items-center sm:items-start space-y-3">
            <div className="relative w-48 h-56 sm:w-56 sm:h-64 rounded-3xl overflow-hidden border-2 border-emerald-400 shadow-xl shadow-emerald-950/60 bg-forest-950">
              <img
                src="/dr-pradeep.jpg"
                alt="Dr. Pradeep V.R. - Calicut Medical College Nephrologist"
                className="w-full h-full object-cover object-top"
              />
            </div>

            <div className="w-full text-center sm:text-left space-y-1">
              <span className="text-xs font-bold text-amber-400 uppercase tracking-wider font-mono">
                Triple Calicut GMC Alumnus
              </span>
              <p className="text-xs text-slate-300">
                15+ years of dedicated clinical nephrology, dialysis care, and critical renal medicine.
              </p>
            </div>
          </div>

          <div className="lg:col-span-8 space-y-4">
            <span className="text-xs font-bold uppercase tracking-wider text-emerald-300 bg-emerald-500/15 px-3.5 py-1.5 rounded-full border border-emerald-400/30">
              Doctor Background &amp; Rigorous Academic Training
            </span>
            
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              Unmatched Clinical Heritage at Govt Medical College Calicut
            </h2>

            <p className="text-slate-300 leading-relaxed text-sm sm:text-base">
              Dr. Pradeep V.R. achieved all three of his landmark medical degrees —
              <strong className="text-white"> MBBS, MD (General Medicine), and DM (Nephrology)</strong> — at the renowned 
              <strong className="text-white"> Government Medical College Calicut</strong>.
              This premier government tertiary hospital serves millions across North Kerala, providing rigorous exposure to complex glomerulonephritis, severe Acute Kidney Injury, peritoneal &amp; hemodialysis, and renal critical care.
            </p>

            <p className="text-slate-300 leading-relaxed text-sm sm:text-base">
              Known for his approachable demeanour and clinical precision, Dr. Pradeep believes in transparent doctor-patient communication. Patients can track their kidney health metrics, understand their creatinine &amp; eGFR trajectories, and receive direct clinical guidance without fear.
            </p>

            {/* Academic Credentials Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-3">
              <div className="p-3.5 rounded-2xl bg-forest-950/80 border border-emerald-500/25">
                <span className="text-[10px] uppercase font-bold text-emerald-400 font-mono">Undergraduate</span>
                <p className="font-bold text-white text-sm">MBBS</p>
                <p className="text-xs text-slate-400">Govt Medical College Calicut</p>
              </div>

              <div className="p-3.5 rounded-2xl bg-forest-950/80 border border-emerald-500/25">
                <span className="text-[10px] uppercase font-bold text-emerald-400 font-mono">Postgraduate</span>
                <p className="font-bold text-white text-sm">MD (General Medicine)</p>
                <p className="text-xs text-slate-400">Govt Medical College Calicut</p>
              </div>

              <div className="p-3.5 rounded-2xl bg-forest-950/80 border border-amber-500/30">
                <span className="text-[10px] uppercase font-bold text-amber-400 font-mono">Super-Specialty</span>
                <p className="font-bold text-amber-200 text-sm">DM (Nephrology)</p>
                <p className="text-xs text-slate-400">Govt Medical College Calicut</p>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* Specialties Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-8 sm:mb-12 space-y-2">
          <span className="text-xs font-bold uppercase tracking-wider text-emerald-300 bg-emerald-500/15 px-3.5 py-1.5 rounded-full border border-emerald-400/30">
            Clinical Care Areas
          </span>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight">Nephrology &amp; Kidney Care Services</h2>
          <p className="text-xs sm:text-sm text-slate-300">
            Dedicated care pathways for early detection, prevention, and advanced treatment of kidney ailments.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {specialties.map((item, index) => {
            const Icon = item.icon;
            return (
              <div
                key={index}
                className="bg-forest-900/75 border border-emerald-500/20 hover:border-emerald-400/50 rounded-3xl p-5 sm:p-7 transition-all duration-300 hover:-translate-y-1 shadow-lg shadow-forest-950/40 backdrop-blur-xl group"
              >
                <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-2xl bg-emerald-500/20 border border-emerald-400/30 text-emerald-300 flex items-center justify-center mb-4 group-hover:scale-105 group-hover:bg-emerald-500 group-hover:text-slate-950 transition duration-300">
                  <Icon className="w-5 h-5 sm:w-6 sm:h-6" />
                </div>
                <h3 className="text-base sm:text-lg font-bold text-white mb-1.5 sm:mb-2 group-hover:text-emerald-300 transition">{item.title}</h3>
                <p className="text-xs text-slate-300 leading-relaxed">{item.desc}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Featured AI Section: Clear Your Concerns */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-r from-forest-950 via-forest-900 to-emerald-950 rounded-3xl p-6 sm:p-12 text-white shadow-2xl relative overflow-hidden border border-emerald-500/30 backdrop-blur-xl">
          <div className="absolute right-0 top-0 w-96 h-96 bg-emerald-500/15 rounded-full blur-3xl pointer-events-none"></div>
          
          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-center">
            <div className="lg:col-span-8 space-y-4">
              <div className="inline-flex items-center space-x-2 bg-emerald-500/20 text-emerald-300 border border-emerald-400/30 px-3.5 py-1.5 rounded-full text-xs font-semibold backdrop-blur-sm">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Immediate Guidance • Powered by Google Gemini</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
                Clear Your Concerns Instantly
              </h2>
              <p className="text-xs sm:text-sm text-slate-200 leading-relaxed max-w-2xl">
                Have immediate questions about high creatinine levels, urine protein reports, fluid retention, dialysis care, or renal diets? Get instant, medically informed answers tailored to Dr. Pradeep V.R.'s nephrology practice, 24/7.
              </p>
              
              <div className="flex flex-wrap gap-2 pt-2">
                <span className="text-xs bg-forest-950/80 px-3 py-1.5 rounded-xl border border-emerald-500/30 text-emerald-200">
                  ✓ Serum Creatinine &amp; eGFR guidance
                </span>
                <span className="text-xs bg-forest-950/80 px-3 py-1.5 rounded-xl border border-emerald-500/30 text-emerald-200">
                  ✓ Low Potassium &amp; Renal Diet Tips
                </span>
                <span className="text-xs bg-forest-950/80 px-3 py-1.5 rounded-xl border border-emerald-500/30 text-emerald-200">
                  ✓ Dialysis Precautions &amp; Fistula Care
                </span>
              </div>
            </div>

            <div className="lg:col-span-4 flex flex-col justify-center items-stretch lg:items-end gap-3 pt-2 lg:pt-0">
              <button
                onClick={() => setActiveTab('concerns')}
                className="w-full bg-gradient-to-r from-emerald-400 to-teal-300 hover:from-emerald-300 hover:to-teal-200 text-slate-950 font-extrabold px-6 py-4 rounded-2xl shadow-lg shadow-emerald-500/30 transition transform active:scale-98 flex items-center justify-center space-x-2 text-sm min-h-[48px]"
              >
                <Sparkles className="w-4 h-4 text-slate-950" />
                <span>Open "Clear Your Concerns"</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <p className="text-[11px] text-emerald-300/70 text-center lg:text-right font-medium">
                Free for all patients &amp; visitors. No waiting time.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Consultation Centers Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end mb-8 gap-4">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-emerald-300 bg-emerald-500/15 px-3.5 py-1.5 rounded-full border border-emerald-400/30">
              Consultation Schedule
            </span>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-white mt-2 tracking-tight">Where Dr. Pradeep Practices</h2>
            <p className="text-xs sm:text-sm text-slate-300 mt-1">
              Serving patients across Kannur, Thalassery, Koothuparamba, and Mattannur.
            </p>
          </div>
          <button
            onClick={() => setActiveTab('centers')}
            className="w-full sm:w-auto text-xs sm:text-sm font-bold text-emerald-300 hover:text-emerald-200 inline-flex items-center justify-center space-x-1.5 bg-forest-900/80 px-4 py-2.5 rounded-xl border border-emerald-500/30 transition min-h-[44px]"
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
        <div className="bg-gradient-to-br from-forest-950 via-forest-900 to-[#021810] rounded-3xl p-6 sm:p-12 text-white border border-emerald-500/30 shadow-2xl backdrop-blur-xl">
          <div className="max-w-2xl mb-8 space-y-2">
            <span className="text-xs font-bold uppercase tracking-wider text-emerald-300 bg-emerald-500/15 px-3.5 py-1.5 rounded-full border border-emerald-400/30">
              How It Works
            </span>
            <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight">3 Simple Steps for Patient Interaction</h2>
            <p className="text-xs sm:text-sm text-slate-300">
              Get clinical guidance directly from Dr. Pradeep V.R. without waiting in crowded queues.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
            <div className="p-5 sm:p-6 rounded-2xl bg-forest-950/80 border border-emerald-500/20 backdrop-blur-md space-y-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-emerald-400 to-teal-300 text-slate-950 font-extrabold flex items-center justify-center text-lg shadow-md shadow-emerald-500/20">
                1
              </div>
              <h3 className="font-bold text-base sm:text-lg text-white">Quick Registration</h3>
              <p className="text-xs text-slate-300 leading-relaxed">
                Register with your mobile number, age, place, and password. Confirm password twice and keep it safe!
              </p>
            </div>

            <div className="p-5 sm:p-6 rounded-2xl bg-forest-950/80 border border-emerald-500/20 backdrop-blur-md space-y-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-emerald-400 to-teal-300 text-slate-950 font-extrabold flex items-center justify-center text-lg shadow-md shadow-emerald-500/20">
                2
              </div>
              <h3 className="font-bold text-base sm:text-lg text-white">Explain Your Concern</h3>
              <p className="text-xs text-slate-300 leading-relaxed">
                Type out your symptoms, medical history, creatinine values, or medication questions directly.
              </p>
            </div>

            <div className="p-5 sm:p-6 rounded-2xl bg-forest-950/80 border border-emerald-500/20 backdrop-blur-md space-y-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-emerald-400 to-teal-300 text-slate-950 font-extrabold flex items-center justify-center text-lg shadow-md shadow-emerald-500/20">
                3
              </div>
              <h3 className="font-bold text-base sm:text-lg text-white">Doctor Reviews &amp; Responds</h3>
              <p className="text-xs text-slate-300 leading-relaxed">
                Dr. Pradeep reviews your query in the clinical portal and provides written medical guidance.
              </p>
            </div>
          </div>

          <div className="mt-8 pt-6 border-t border-emerald-900/50 flex flex-col sm:flex-row justify-between items-stretch sm:items-center gap-4">
            <p className="text-xs text-slate-400 text-center sm:text-left">
              * Note: Please remember your login password. Contact clinic admin if reset assistance is needed.
            </p>
            <button
              onClick={() => setActiveTab('patient')}
              className="w-full sm:w-auto bg-emerald-400 hover:bg-emerald-300 text-slate-950 font-extrabold px-6 py-3.5 rounded-2xl transition text-sm flex items-center justify-center space-x-2 shadow-lg shadow-emerald-500/20 min-h-[48px]"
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

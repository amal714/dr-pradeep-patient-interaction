import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';
import type { PatientQuery, ApiResponse } from '../types';
import {
  Send,
  Clock,
  CheckCircle2,
  RefreshCw,
  FileText,
  Stethoscope,
  Calendar,
  MapPin,
  Pill,
  History,
  Sparkles
} from 'lucide-react';

interface Props {
  initialSubject?: string;
  initialDescription?: string;
  onSwitchToAi?: () => void;
}

export const PatientDashboard: React.FC<Props> = ({
  initialSubject = '',
  initialDescription = '',
  onSwitchToAi
}) => {
  const { user } = useAuth();
  const [queries, setQueries] = useState<PatientQuery[]>([]);
  const [loading, setLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  // Form states
  const [subject, setSubject] = useState(initialSubject);
  const [description, setDescription] = useState(initialDescription);
  const [symptomsDuration, setSymptomsDuration] = useState('');
  const [currentMedications, setCurrentMedications] = useState('');

  useEffect(() => {
    if (initialSubject) setSubject(initialSubject);
    if (initialDescription) setDescription(initialDescription);
  }, [initialSubject, initialDescription]);

  const fetchQueries = async () => {
    try {
      setLoading(true);
      const res = await api.get<ApiResponse<PatientQuery[]>>('/queries/my');
      if (res.data.success && res.data.data) {
        setQueries(res.data.data);
      }
    } catch (err: any) {
      console.error('Error fetching queries:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchQueries();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSuccess(null);
    setIsSubmitting(true);

    try {
      const res = await api.post<ApiResponse<PatientQuery>>('/queries', {
        subject: subject.trim(),
        description: description.trim(),
        symptomsDuration: symptomsDuration.trim() || undefined,
        currentMedications: currentMedications.trim() || undefined,
      });

      if (res.data.success) {
        setSuccess('Your medical inquiry has been submitted directly to Dr. Pradeep V.R. Please check back for his clinical guidance.');
        setSubject('');
        setDescription('');
        setSymptomsDuration('');
        setCurrentMedications('');
        fetchQueries();
      }
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to submit inquiry. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-3 sm:px-6 lg:px-8 py-6 sm:py-10 space-y-6 sm:space-y-10 pb-28 sm:pb-16">
      
      {/* Patient Profile Header */}
      <div className="bg-gradient-to-r from-forest-950 via-forest-900 to-emerald-950 rounded-3xl p-6 sm:p-8 text-white shadow-2xl border border-emerald-500/30 flex flex-col md:flex-row justify-between items-start md:items-center gap-6 backdrop-blur-xl">
        <div className="flex items-center space-x-4">
          <div className="w-14 h-14 rounded-2xl bg-emerald-500/20 text-emerald-300 border border-emerald-400/30 flex items-center justify-center font-bold text-2xl shadow-md shadow-emerald-500/20">
            {user?.name ? user.name.charAt(0).toUpperCase() : 'P'}
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <h1 className="text-2xl font-extrabold tracking-tight text-white">{user?.name}</h1>
              <span className="text-[10px] uppercase font-bold px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-400/40">
                Registered Patient
              </span>
            </div>
            <div className="flex flex-wrap items-center gap-3 text-xs text-emerald-200/80 mt-1">
              <span>Mobile: {user?.mobileNumber}</span>
              {user?.age && <span>• Age: {user.age} yrs</span>}
              {user?.gender && <span>• {user.gender}</span>}
              {user?.place && (
                <span className="flex items-center space-x-1">
                  <MapPin className="w-3 h-3 text-emerald-400" />
                  <span>{user.place}</span>
                </span>
              )}
            </div>
          </div>
        </div>

        <div className="flex items-center space-x-3">
          {/* Doctor Presence Badge */}
          <div className="hidden sm:flex items-center space-x-2.5 bg-forest-950/80 border border-emerald-500/25 px-3 py-1.5 rounded-2xl">
            <img
              src="/dr-pradeep.jpg"
              alt="Dr. Pradeep V.R."
              className="w-8 h-8 rounded-full object-cover object-top border border-emerald-400"
            />
            <div className="text-left text-xs">
              <span className="text-white font-bold block leading-tight">Dr. Pradeep V.R.</span>
              <span className="text-[10px] text-emerald-300">Consultant Reviewer</span>
            </div>
          </div>

          <button
            onClick={fetchQueries}
            disabled={loading}
            className="inline-flex items-center space-x-2 text-xs font-bold bg-forest-950/90 hover:bg-forest-850 px-4 py-2.5 rounded-xl border border-emerald-500/30 transition text-emerald-200"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
            <span>Refresh</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Column: Form to submit inquiry */}
        <div className="lg:col-span-5 space-y-6">
          {onSwitchToAi && (
            <div className="bg-gradient-to-r from-forest-900 to-forest-950 border border-emerald-500/30 rounded-2xl p-4 flex items-center justify-between gap-3 shadow-lg">
              <div className="flex items-center space-x-3">
                <div className="p-2 rounded-xl bg-emerald-500 text-slate-950 shadow-md">
                  <Sparkles className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-white">Have a Quick Kidney Question?</h4>
                  <p className="text-[11px] text-emerald-200/70">Use "Clear Your Concerns" for instant AI guidance.</p>
                </div>
              </div>
              <button
                type="button"
                onClick={onSwitchToAi}
                className="bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs font-bold px-3 py-1.5 rounded-lg transition shrink-0 shadow-sm"
              >
                Clear Concerns
              </button>
            </div>
          )}

          <div className="bg-forest-900/85 rounded-3xl border border-emerald-500/25 p-6 sm:p-7 shadow-2xl backdrop-blur-xl">
            <div className="flex items-center space-x-3 mb-5 pb-4 border-b border-emerald-900/50">
              <div className="p-2.5 bg-emerald-500/20 text-emerald-300 rounded-2xl border border-emerald-400/30">
                <FileText className="w-5 h-5 text-emerald-400" />
              </div>
              <div>
                <h2 className="text-lg font-bold text-white">Explain Your Health Issue</h2>
                <p className="text-xs text-emerald-200/70">Dr. Pradeep V.R. will review and respond</p>
              </div>
            </div>

            {error && (
              <div className="p-3.5 rounded-2xl bg-rose-950/80 border border-rose-500/50 text-rose-200 text-xs mb-4">
                {error}
              </div>
            )}
            {success && (
              <div className="p-3.5 rounded-2xl bg-emerald-950/80 border border-emerald-500/50 text-emerald-200 text-xs mb-4 flex items-start space-x-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <span>{success}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-emerald-300 uppercase tracking-wider mb-1.5 font-mono">
                  Subject / Main Complaint *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Swelling in feet, elevated Creatinine 1.5, burning urination"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-forest-950/90 border border-emerald-500/30 rounded-2xl text-sm text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-400 transition"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-emerald-300 uppercase tracking-wider mb-1.5 font-mono">
                  Detailed Medical Issue / Symptoms *
                </label>
                <textarea
                  required
                  rows={5}
                  placeholder="Describe what you are feeling, recent lab findings, previous hospital visits, or questions for Dr. Pradeep..."
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-forest-950/90 border border-emerald-500/30 rounded-2xl text-sm text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-400 transition"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-emerald-300 uppercase tracking-wider mb-1.5 font-mono">
                  Symptoms Duration (Optional)
                </label>
                <div className="relative">
                  <History className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                  <input
                    type="text"
                    placeholder="e.g. Last 5 days, 2 months"
                    value={symptomsDuration}
                    onChange={(e) => setSymptomsDuration(e.target.value)}
                    className="w-full pl-9 pr-3.5 py-2.5 bg-forest-950/90 border border-emerald-500/30 rounded-2xl text-xs sm:text-sm text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-400 transition"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-emerald-300 uppercase tracking-wider mb-1.5 font-mono">
                  Current Medications &amp; BP Tablets (Optional)
                </label>
                <div className="relative">
                  <Pill className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                  <input
                    type="text"
                    placeholder="e.g. Telmisartan 40mg, Amlodipine 5mg, Insulin"
                    value={currentMedications}
                    onChange={(e) => setCurrentMedications(e.target.value)}
                    className="w-full pl-9 pr-3.5 py-2.5 bg-forest-950/90 border border-emerald-500/30 rounded-2xl text-xs sm:text-sm text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-400 transition"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full mt-2 bg-gradient-to-r from-emerald-500 to-teal-400 hover:from-emerald-400 hover:to-teal-300 text-slate-950 font-extrabold py-3.5 px-4 rounded-2xl shadow-lg shadow-emerald-500/25 hover:shadow-emerald-500/40 transition flex items-center justify-center space-x-2 text-sm disabled:opacity-50"
              >
                <Send className="w-4 h-4" />
                <span>{isSubmitting ? 'Sending to Doctor...' : 'Submit Issue to Dr. Pradeep'}</span>
              </button>
            </form>
          </div>
        </div>

        {/* Right Column: List of queries and responses */}
        <div className="lg:col-span-7 space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold text-white flex items-center space-x-2">
              <Stethoscope className="w-5 h-5 text-emerald-400" />
              <span>Consultation History &amp; Advice</span>
            </h2>
            <span className="text-xs font-bold px-3 py-1 bg-forest-900 text-emerald-300 rounded-full border border-emerald-500/30">
              {queries.length} {queries.length === 1 ? 'Inquiry' : 'Inquiries'}
            </span>
          </div>

          {loading && queries.length === 0 ? (
            <div className="bg-forest-900/80 rounded-3xl border border-emerald-500/25 p-12 text-center text-slate-300 text-sm">
              <RefreshCw className="w-6 h-6 animate-spin mx-auto mb-3 text-emerald-400" />
              <span>Loading consultation history...</span>
            </div>
          ) : queries.length === 0 ? (
            <div className="bg-forest-900/80 rounded-3xl border border-emerald-500/25 p-12 text-center space-y-3 shadow-xl">
              <div className="w-12 h-12 rounded-2xl bg-emerald-500/20 text-emerald-300 border border-emerald-400/30 flex items-center justify-center mx-auto">
                <FileText className="w-6 h-6 text-emerald-400" />
              </div>
              <h3 className="font-bold text-white text-base">No Inquiries Submitted Yet</h3>
              <p className="text-xs text-slate-300 max-w-sm mx-auto leading-relaxed">
                Use the form on the left to explain any kidney problems, urine changes, or blood pressure concerns.
                Dr. Pradeep V.R. will review your issue and advise you here.
              </p>
            </div>
          ) : (
            <div className="space-y-6">
              {queries.map((q) => {
                const isAnswered = q.status === 'ANSWERED';
                return (
                  <div
                    key={q.id}
                    className="bg-forest-900/80 rounded-3xl border border-emerald-500/25 overflow-hidden shadow-xl transition hover:border-emerald-400/40 backdrop-blur-xl"
                  >
                    {/* Query header */}
                    <div className="p-6 border-b border-emerald-900/50 bg-forest-950/60">
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                        <span
                          className={`inline-flex items-center space-x-1.5 text-[11px] font-bold uppercase tracking-wider px-3 py-1 rounded-full border ${
                            isAnswered
                              ? 'bg-emerald-500/20 text-emerald-300 border-emerald-400/50'
                              : 'bg-amber-500/20 text-amber-300 border-amber-400/50'
                          }`}
                        >
                          {isAnswered ? (
                            <>
                              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                              <span>Doctor Responded</span>
                            </>
                          ) : (
                            <>
                              <Clock className="w-3.5 h-3.5 text-amber-400" />
                              <span>Awaiting Doctor's Review</span>
                            </>
                          )}
                        </span>
                        <div className="flex items-center space-x-1 text-xs text-slate-400">
                          <Calendar className="w-3.5 h-3.5" />
                          <span>{new Date(q.createdAt).toLocaleDateString()} at {new Date(q.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                        </div>
                      </div>

                      <h3 className="text-lg font-bold text-white">{q.subject}</h3>
                      <p className="text-sm text-slate-200 mt-2 whitespace-pre-wrap leading-relaxed">
                        {q.description}
                      </p>

                      {/* Supplementary details */}
                      {(q.symptomsDuration || q.currentMedications) && (
                        <div className="mt-4 pt-3 border-t border-emerald-900/50 flex flex-wrap gap-4 text-xs text-slate-300">
                          {q.symptomsDuration && (
                            <div>
                              <span className="font-semibold text-emerald-300">Duration: </span>
                              <span>{q.symptomsDuration}</span>
                            </div>
                          )}
                          {q.currentMedications && (
                            <div>
                              <span className="font-semibold text-emerald-300">Current Meds: </span>
                              <span>{q.currentMedications}</span>
                            </div>
                          )}
                        </div>
                      )}
                    </div>

                    {/* Doctor Responses with Doctor Photo */}
                    {isAnswered && q.responses && q.responses.length > 0 ? (
                      <div className="p-6 bg-forest-950/90 space-y-4">
                        <div className="flex items-center space-x-3">
                          <img
                            src="/dr-pradeep.jpg"
                            alt="Dr. Pradeep V.R."
                            className="w-10 h-10 rounded-full object-cover object-top border-2 border-emerald-400 shadow-md"
                          />
                          <div>
                            <span className="text-white font-bold text-sm block">Dr. Pradeep V.R.'s Clinical Advice:</span>
                            <span className="text-[11px] text-emerald-300 font-mono">Consultant Nephrologist • Aster MIMS Kannur</span>
                          </div>
                        </div>

                        {q.responses.map((resp) => (
                          <div
                            key={resp.id}
                            className="bg-forest-900/90 rounded-2xl p-5 border border-emerald-500/30 shadow-lg space-y-2.5"
                          >
                            <p className="text-sm text-slate-100 leading-relaxed whitespace-pre-wrap font-medium">
                              {resp.responseMessage}
                            </p>
                            <div className="flex items-center justify-between text-[11px] text-slate-400 pt-2 border-t border-emerald-900/60">
                              <span className="font-semibold text-emerald-300">
                                {resp.doctorName || 'Dr. Pradeep V.R.'} (MBBS, MD, DM Nephrology)
                              </span>
                              <span>{new Date(resp.createdAt).toLocaleDateString()} {new Date(resp.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                            </div>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <div className="p-5 bg-amber-950/40 text-xs text-amber-200 flex items-center space-x-2 border-t border-amber-900/30">
                        <Clock className="w-4 h-4 text-amber-400 shrink-0" />
                        <span>
                          Your query is queued in Dr. Pradeep's clinical triage. You will see his response here once reviewed.
                        </span>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

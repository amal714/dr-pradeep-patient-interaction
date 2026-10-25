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
  History
} from 'lucide-react';

export const PatientDashboard: React.FC = () => {
  const { user } = useAuth();
  const [queries, setQueries] = useState<PatientQuery[]>([]);
  const [loading, setLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  // Form states
  const [subject, setSubject] = useState('');
  const [description, setDescription] = useState('');
  const [symptomsDuration, setSymptomsDuration] = useState('');
  const [currentMedications, setCurrentMedications] = useState('');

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
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      {/* Patient Profile Header */}
      <div className="bg-gradient-to-r from-teal-800 to-slate-900 rounded-3xl p-6 sm:p-8 text-white shadow-lg flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div className="flex items-center space-x-4">
          <div className="w-14 h-14 rounded-2xl bg-teal-500/20 text-teal-300 border border-teal-400/30 flex items-center justify-center font-bold text-2xl">
            {user?.name ? user.name.charAt(0).toUpperCase() : 'P'}
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <h1 className="text-2xl font-bold tracking-tight">{user?.name}</h1>
              <span className="text-[10px] uppercase font-bold px-2 py-0.5 rounded-full bg-teal-500/30 text-teal-200 border border-teal-400/30">
                Registered Patient
              </span>
            </div>
            <div className="flex flex-wrap items-center gap-3 text-xs text-slate-300 mt-1">
              <span>Mobile: {user?.mobileNumber}</span>
              {user?.age && <span>• Age: {user.age} yrs</span>}
              {user?.gender && <span>• {user.gender}</span>}
              {user?.place && (
                <span className="flex items-center space-x-1">
                  <MapPin className="w-3 h-3 text-teal-400" />
                  <span>{user.place}</span>
                </span>
              )}
            </div>
          </div>
        </div>

        <button
          onClick={fetchQueries}
          disabled={loading}
          className="inline-flex items-center space-x-2 text-xs font-semibold bg-white/10 hover:bg-white/20 px-4 py-2.5 rounded-xl border border-white/20 transition text-white self-end md:self-auto"
        >
          <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
          <span>Refresh Updates</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Column: Form to submit inquiry */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-7 shadow-sm">
            <div className="flex items-center space-x-2.5 mb-5 pb-4 border-b border-slate-100">
              <div className="p-2 bg-teal-50 text-teal-700 rounded-xl">
                <FileText className="w-5 h-5" />
              </div>
              <div>
                <h2 className="text-lg font-bold text-slate-900">Explain Your Health Issue</h2>
                <p className="text-xs text-slate-500">Dr. Pradeep V.R. will review and respond</p>
              </div>
            </div>

            {error && (
              <div className="p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs mb-4">
                {error}
              </div>
            )}
            {success && (
              <div className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs mb-4 flex items-start space-x-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <span>{success}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                  Subject / Main Complaint *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Swelling in feet, elevated Creatinine 1.5, burning urination"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-teal-500 focus:bg-white transition"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                  Detailed Medical Issue / Symptoms *
                </label>
                <textarea
                  required
                  rows={5}
                  placeholder="Describe what you are feeling, recent lab findings, previous hospital visits, or questions for Dr. Pradeep..."
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-teal-500 focus:bg-white transition"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                  Symptoms Duration (Optional)
                </label>
                <div className="relative">
                  <History className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                  <input
                    type="text"
                    placeholder="e.g. Last 5 days, 2 months"
                    value={symptomsDuration}
                    onChange={(e) => setSymptomsDuration(e.target.value)}
                    className="w-full pl-9 pr-3.5 py-2 bg-slate-50 border border-slate-300 rounded-xl text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-teal-500 focus:bg-white transition"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                  Current Medications &amp; BP Tablets (Optional)
                </label>
                <div className="relative">
                  <Pill className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                  <input
                    type="text"
                    placeholder="e.g. Telmisartan 40mg, Amlodipine 5mg, Insulin"
                    value={currentMedications}
                    onChange={(e) => setCurrentMedications(e.target.value)}
                    className="w-full pl-9 pr-3.5 py-2 bg-slate-50 border border-slate-300 rounded-xl text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-teal-500 focus:bg-white transition"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full mt-2 bg-teal-600 hover:bg-teal-700 text-white font-bold py-3 px-4 rounded-xl shadow-md shadow-teal-600/20 hover:shadow-lg transition flex items-center justify-center space-x-2 text-sm disabled:opacity-50"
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
            <h2 className="text-xl font-bold text-slate-900 flex items-center space-x-2">
              <Stethoscope className="w-5 h-5 text-teal-600" />
              <span>Consultation History &amp; Advice</span>
            </h2>
            <span className="text-xs font-semibold px-2.5 py-1 bg-slate-100 text-slate-700 rounded-full border border-slate-200">
              {queries.length} {queries.length === 1 ? 'Inquiry' : 'Inquiries'}
            </span>
          </div>

          {loading && queries.length === 0 ? (
            <div className="bg-white rounded-3xl border border-slate-200 p-12 text-center text-slate-500 text-sm">
              <RefreshCw className="w-6 h-6 animate-spin mx-auto mb-3 text-teal-600" />
              <span>Loading consultation history...</span>
            </div>
          ) : queries.length === 0 ? (
            <div className="bg-white rounded-3xl border border-slate-200 p-12 text-center space-y-3 shadow-xs">
              <div className="w-12 h-12 rounded-full bg-teal-50 text-teal-600 flex items-center justify-center mx-auto">
                <FileText className="w-6 h-6" />
              </div>
              <h3 className="font-bold text-slate-800 text-base">No Inquiries Submitted Yet</h3>
              <p className="text-xs text-slate-500 max-w-sm mx-auto">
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
                    className="bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-sm transition hover:shadow-md"
                  >
                    {/* Query header */}
                    <div className="p-6 border-b border-slate-100 bg-slate-50/50">
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                        <span
                          className={`inline-flex items-center space-x-1.5 text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full border ${
                            isAnswered
                              ? 'bg-emerald-50 text-emerald-800 border-emerald-300'
                              : 'bg-amber-50 text-amber-800 border-amber-300'
                          }`}
                        >
                          {isAnswered ? (
                            <>
                              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                              <span>Doctor Responded</span>
                            </>
                          ) : (
                            <>
                              <Clock className="w-3.5 h-3.5 text-amber-600" />
                              <span>Awaiting Doctor's Review</span>
                            </>
                          )}
                        </span>
                        <div className="flex items-center space-x-1 text-xs text-slate-400">
                          <Calendar className="w-3.5 h-3.5" />
                          <span>{new Date(q.createdAt).toLocaleDateString()} at {new Date(q.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                        </div>
                      </div>

                      <h3 className="text-lg font-bold text-slate-900">{q.subject}</h3>
                      <p className="text-sm text-slate-700 mt-2 whitespace-pre-wrap leading-relaxed">
                        {q.description}
                      </p>

                      {/* Supplementary details */}
                      {(q.symptomsDuration || q.currentMedications) && (
                        <div className="mt-4 pt-3 border-t border-slate-200/60 flex flex-wrap gap-4 text-xs text-slate-600">
                          {q.symptomsDuration && (
                            <div>
                              <span className="font-semibold text-slate-700">Duration: </span>
                              <span>{q.symptomsDuration}</span>
                            </div>
                          )}
                          {q.currentMedications && (
                            <div>
                              <span className="font-semibold text-slate-700">Current Meds: </span>
                              <span>{q.currentMedications}</span>
                            </div>
                          )}
                        </div>
                      )}
                    </div>

                    {/* Doctor Responses */}
                    {isAnswered && q.responses && q.responses.length > 0 ? (
                      <div className="p-6 bg-gradient-to-br from-teal-50/70 to-emerald-50/50 space-y-4">
                        <div className="flex items-center space-x-2 text-teal-900 font-bold text-sm">
                          <Stethoscope className="w-4 h-4 text-teal-700" />
                          <span>Dr. Pradeep V.R.'s Clinical Advice:</span>
                        </div>
                        {q.responses.map((resp) => (
                          <div
                            key={resp.id}
                            className="bg-white rounded-2xl p-5 border border-teal-200/80 shadow-xs space-y-2.5"
                          >
                            <p className="text-sm text-slate-800 leading-relaxed whitespace-pre-wrap font-medium">
                              {resp.responseMessage}
                            </p>
                            <div className="flex items-center justify-between text-[11px] text-slate-500 pt-2 border-t border-slate-100">
                              <span className="font-semibold text-teal-800">
                                {resp.doctorName || 'Dr. Pradeep V.R.'} (Consultant Nephrologist)
                              </span>
                              <span>{new Date(resp.createdAt).toLocaleDateString()} {new Date(resp.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                            </div>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <div className="p-5 bg-amber-50/40 text-xs text-amber-800 flex items-center space-x-2">
                        <Clock className="w-4 h-4 text-amber-600 shrink-0" />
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

import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';
import type { PatientQuery, DoctorStats, ApiResponse } from '../types';
import {
  Lock,
  Phone,
  Users,
  Clock,
  CheckCircle2,
  FileQuestion,
  Search,
  RefreshCw,
  Send,
  X,
  KeyRound,
  MapPin
} from 'lucide-react';

export const DoctorAdmin: React.FC = () => {
  const { user, login, isDoctor } = useAuth();

  // Admin login states
  const [adminPhone, setAdminPhone] = useState('1111111111');
  const [adminPassword, setAdminPassword] = useState('password');
  const [loginError, setLoginError] = useState<string | null>(null);
  const [isLoggingIn, setIsLoggingIn] = useState(false);

  // Dashboard states
  const [queries, setQueries] = useState<PatientQuery[]>([]);
  const [stats, setStats] = useState<DoctorStats | null>(null);
  const [statusFilter, setStatusFilter] = useState<'ALL' | 'PENDING' | 'ANSWERED'>('ALL');
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(false);

  // Respond Modal states
  const [selectedQuery, setSelectedQuery] = useState<PatientQuery | null>(null);
  const [responseMessage, setResponseMessage] = useState('');
  const [isSendingReply, setIsSendingReply] = useState(false);
  const [replyError, setReplyError] = useState<string | null>(null);

  // Admin Password Reset Modal states
  const [showResetModal, setShowResetModal] = useState(false);
  const [resetMobile, setResetMobile] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [resetMsg, setResetMsg] = useState<{ type: 'success' | 'error'; text: string } | null>(null);
  const [isResetting, setIsResetting] = useState(false);

  const fetchDoctorData = async () => {
    if (!isDoctor) return;
    try {
      setLoading(true);
      const [queriesRes, statsRes] = await Promise.all([
        api.get<ApiResponse<PatientQuery[]>>(
          statusFilter === 'ALL' ? '/doctor/queries' : `/doctor/queries?status=${statusFilter}`
        ),
        api.get<ApiResponse<DoctorStats>>('/doctor/stats'),
      ]);

      if (queriesRes.data.success && queriesRes.data.data) {
        setQueries(queriesRes.data.data);
      }
      if (statsRes.data.success && statsRes.data.data) {
        setStats(statsRes.data.data);
      }
    } catch (err) {
      console.error('Error fetching doctor admin data:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (isDoctor) {
      fetchDoctorData();
    }
  }, [isDoctor, statusFilter]);

  const handleAdminLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError(null);
    setIsLoggingIn(true);
    try {
      const res = await login(adminPhone.trim(), adminPassword);
      if (res.role !== 'ROLE_DOCTOR_ADMIN') {
        throw new Error('Access denied. This account does not possess Doctor Administrator privileges.');
      }
    } catch (err: any) {
      setLoginError(err.response?.data?.message || err.message || 'Login failed. Please verify doctor admin credentials.');
    } finally {
      setIsLoggingIn(false);
    }
  };

  const handleSendResponse = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedQuery) return;
    setReplyError(null);
    setIsSendingReply(true);

    try {
      const res = await api.post<ApiResponse<any>>(`/doctor/queries/${selectedQuery.id}/respond`, {
        responseMessage: responseMessage.trim(),
      });

      if (res.data.success) {
        setSelectedQuery(null);
        setResponseMessage('');
        fetchDoctorData();
      }
    } catch (err: any) {
      setReplyError(err.response?.data?.message || 'Failed to send response. Please try again.');
    } finally {
      setIsSendingReply(false);
    }
  };

  const handleResetPassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setResetMsg(null);
    setIsResetting(true);

    try {
      const res = await api.post<ApiResponse<any>>('/doctor/reset-patient-password', {
        patientMobile: resetMobile.trim(),
        newPassword: newPassword.trim(),
      });
      if (res.data.success) {
        setResetMsg({
          type: 'success',
          text: `Password for patient ${resetMobile} successfully updated to: ${newPassword}`,
        });
        setResetMobile('');
        setNewPassword('');
      }
    } catch (err: any) {
      setResetMsg({
        type: 'error',
        text: err.response?.data?.message || 'Failed to reset patient password.',
      });
    } finally {
      setIsResetting(false);
    }
  };

  // If not logged in as doctor, show Doctor Admin login
  if (!isDoctor) {
    return (
      <div className="max-w-md mx-auto px-4 py-16">
        <div className="bg-forest-900/85 rounded-3xl border border-emerald-500/30 shadow-2xl p-8 space-y-6 backdrop-blur-xl">
          <div className="text-center space-y-3">
            <div className="w-20 h-20 rounded-full overflow-hidden border-2 border-emerald-400 mx-auto shadow-lg shadow-emerald-500/25 bg-forest-950">
              <img
                src="/dr-pradeep.jpg"
                alt="Dr. Pradeep V.R."
                className="w-full h-full object-cover object-top"
              />
            </div>
            <div>
              <h1 className="text-2xl font-extrabold text-white tracking-tight">Doctor Admin Portal</h1>
              <p className="text-xs text-emerald-300 font-medium mt-0.5">
                Restricted Clinical Access for Dr. Pradeep V.R.
              </p>
            </div>
          </div>

          <div className="p-3 bg-forest-950/80 border border-emerald-500/20 rounded-2xl text-xs text-emerald-200">
            <p className="font-bold text-white mb-1">Doctor Admin Default Credentials:</p>
            <p>Mobile: <strong className="font-mono text-emerald-300">1111111111</strong></p>
            <p>Password: <strong className="font-mono text-emerald-300">password</strong></p>
          </div>

          {loginError && (
            <div className="p-3.5 rounded-2xl bg-rose-950/80 border border-rose-500/50 text-rose-200 text-xs">
              {loginError}
            </div>
          )}

          <form onSubmit={handleAdminLogin} className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-emerald-300 uppercase tracking-wider mb-1.5 font-mono">
                Admin Mobile / ID
              </label>
              <div className="relative">
                <Phone className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
                <input
                  type="text"
                  required
                  value={adminPhone}
                  onChange={(e) => setAdminPhone(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 bg-forest-950/90 border border-emerald-500/30 rounded-2xl text-sm text-white focus:outline-none focus:ring-2 focus:ring-emerald-400 transition"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-emerald-300 uppercase tracking-wider mb-1.5 font-mono">
                Admin Password
              </label>
              <div className="relative">
                <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
                <input
                  type="password"
                  required
                  value={adminPassword}
                  onChange={(e) => setAdminPassword(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 bg-forest-950/90 border border-emerald-500/30 rounded-2xl text-sm text-white focus:outline-none focus:ring-2 focus:ring-emerald-400 transition"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={isLoggingIn}
              className="w-full bg-gradient-to-r from-emerald-500 to-teal-400 hover:from-emerald-400 hover:to-teal-300 text-slate-950 font-extrabold py-3 px-4 rounded-2xl shadow-lg shadow-emerald-500/25 transition text-sm disabled:opacity-50"
            >
              {isLoggingIn ? 'Authenticating...' : 'Sign In as Doctor Admin'}
            </button>
          </form>
        </div>
      </div>
    );
  }

  // Filter queries based on search query
  const filteredQueries = queries.filter((q) => {
    const s = searchQuery.toLowerCase();
    return (
      q.patientName?.toLowerCase().includes(s) ||
      q.patientMobile?.includes(s) ||
      q.patientPlace?.toLowerCase().includes(s) ||
      q.subject?.toLowerCase().includes(s) ||
      q.description?.toLowerCase().includes(s)
    );
  });

  return (
    <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-6 sm:py-10 space-y-6 sm:space-y-8 pb-28 sm:pb-16">
      {/* Header with Doctor Photo & Admin actions */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-forest-900/85 p-6 sm:p-8 rounded-3xl border border-emerald-500/30 shadow-2xl backdrop-blur-xl">
        <div className="flex items-center space-x-4">
          <div className="w-14 h-14 rounded-full overflow-hidden border-2 border-emerald-400 shadow-md shadow-emerald-500/20 shrink-0 bg-forest-950">
            <img
              src="/dr-pradeep.jpg"
              alt="Dr. Pradeep V.R."
              className="w-full h-full object-cover object-top"
            />
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                Clinical Triage &amp; Inquiry Portal
              </h1>
              <span className="text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 bg-amber-500/20 text-amber-300 rounded-full border border-amber-500/40">
                Doctor Admin
              </span>
            </div>
            <p className="text-xs sm:text-sm text-emerald-200/80 mt-1">
              Logged in as <strong className="text-white">{user?.name || 'Dr. Pradeep V.R.'}</strong> • Review and respond to patient inquiries
            </p>
          </div>
        </div>

        <div className="flex items-center space-x-3 w-full sm:w-auto">
          <button
            onClick={() => setShowResetModal(true)}
            className="flex-1 sm:flex-initial inline-flex items-center justify-center space-x-2 text-xs font-bold bg-forest-950 hover:bg-forest-850 text-emerald-200 px-4 py-2.5 rounded-xl border border-emerald-500/30 transition shadow-sm"
          >
            <KeyRound className="w-3.5 h-3.5 text-emerald-400" />
            <span>Reset Patient Password</span>
          </button>
          <button
            onClick={fetchDoctorData}
            disabled={loading}
            className="p-2.5 bg-forest-950 hover:bg-forest-850 text-emerald-300 rounded-xl border border-emerald-500/30 transition shadow-sm"
            title="Refresh list"
          >
            <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
          </button>
        </div>
      </div>

      {/* Metrics Row */}
      {stats && (
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          <div className="bg-forest-900/80 p-6 rounded-3xl border border-emerald-500/25 shadow-xl space-y-2 backdrop-blur-xl">
            <div className="flex items-center justify-between text-emerald-300 text-xs font-bold uppercase tracking-wider font-mono">
              <span>Total Patients</span>
              <Users className="w-4 h-4 text-emerald-400" />
            </div>
            <p className="text-3xl font-black text-white">{stats.totalPatients}</p>
          </div>

          <div className="bg-forest-900/80 p-6 rounded-3xl border border-amber-500/30 shadow-xl space-y-2 backdrop-blur-xl">
            <div className="flex items-center justify-between text-amber-300 text-xs font-bold uppercase tracking-wider font-mono">
              <span>Pending Inquiries</span>
              <Clock className="w-4 h-4 text-amber-400" />
            </div>
            <p className="text-3xl font-black text-amber-200">{stats.pendingQueries}</p>
          </div>

          <div className="bg-forest-900/80 p-6 rounded-3xl border border-emerald-500/40 shadow-xl space-y-2 backdrop-blur-xl">
            <div className="flex items-center justify-between text-emerald-300 text-xs font-bold uppercase tracking-wider font-mono">
              <span>Answered Inquiries</span>
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
            </div>
            <p className="text-3xl font-black text-emerald-300">{stats.answeredQueries}</p>
          </div>

          <div className="bg-forest-900/80 p-6 rounded-3xl border border-emerald-500/25 shadow-xl space-y-2 backdrop-blur-xl">
            <div className="flex items-center justify-between text-emerald-300 text-xs font-bold uppercase tracking-wider font-mono">
              <span>Total Inquiries</span>
              <FileQuestion className="w-4 h-4 text-emerald-400" />
            </div>
            <p className="text-3xl font-black text-white">{stats.totalQueries}</p>
          </div>
        </div>
      )}

      {/* Filters and Search toolbar */}
      <div className="flex flex-col sm:flex-row justify-between items-stretch sm:items-center gap-4 bg-forest-900/80 p-4 rounded-3xl border border-emerald-500/25 shadow-xl backdrop-blur-xl">
        {/* Status Pills */}
        <div className="flex p-1 bg-forest-950 rounded-2xl gap-1 border border-emerald-500/20">
          {(['ALL', 'PENDING', 'ANSWERED'] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setStatusFilter(tab)}
              className={`px-4 py-2 text-xs font-bold rounded-xl transition ${
                statusFilter === tab
                  ? 'bg-emerald-500 text-slate-950 shadow-md shadow-emerald-500/20'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              {tab === 'ALL' ? 'All Inquiries' : tab === 'PENDING' ? 'Pending Review' : 'Answered'}
            </button>
          ))}
        </div>

        {/* Search Input */}
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
          <input
            type="text"
            placeholder="Search by patient name, mobile, place, or issue..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 bg-forest-950/90 border border-emerald-500/30 rounded-2xl text-xs sm:text-sm text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-400 transition"
          />
        </div>
      </div>

      {/* Queries Table / List */}
      <div className="bg-forest-900/80 rounded-3xl border border-emerald-500/25 shadow-2xl overflow-hidden backdrop-blur-xl">
        {loading && filteredQueries.length === 0 ? (
          <div className="p-16 text-center text-slate-300 text-sm">
            <RefreshCw className="w-6 h-6 animate-spin mx-auto mb-3 text-emerald-400" />
            <span>Loading inquiries...</span>
          </div>
        ) : filteredQueries.length === 0 ? (
          <div className="p-16 text-center text-slate-300 text-sm">
            <p className="font-bold text-white text-base">No patient inquiries match your selection</p>
            <p className="text-xs text-emerald-200/60 mt-1">Try changing the status filter or search keyword.</p>
          </div>
        ) : (
          <div className="divide-y divide-emerald-900/40">
            {filteredQueries.map((q) => {
              const isAnswered = q.status === 'ANSWERED';
              return (
                <div
                  key={q.id}
                  className="p-6 hover:bg-forest-950/40 transition flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6"
                >
                  {/* Left: Patient info & query snippet */}
                  <div className="space-y-2 max-w-3xl">
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className={`text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full border ${
                          isAnswered
                            ? 'bg-emerald-500/20 text-emerald-300 border-emerald-400/50'
                            : 'bg-amber-500/20 text-amber-300 border-amber-400/50'
                        }`}
                      >
                        {isAnswered ? 'Answered' : 'Pending Review'}
                      </span>
                      <span className="text-xs font-bold text-white">{q.patientName}</span>
                      <span className="text-xs text-emerald-300/80 font-mono">({q.patientMobile})</span>
                      {q.patientAge && <span className="text-xs text-slate-300">• {q.patientAge} yrs</span>}
                      {q.patientPlace && (
                        <span className="text-xs text-slate-300 flex items-center space-x-1">
                          <MapPin className="w-3 h-3 text-emerald-400" />
                          <span>{q.patientPlace}</span>
                        </span>
                      )}
                      <span className="text-xs text-slate-400">
                        • {new Date(q.createdAt).toLocaleDateString()}
                      </span>
                    </div>

                    <h3 className="text-base font-bold text-white">{q.subject}</h3>
                    <p className="text-xs text-slate-300 line-clamp-2 leading-relaxed">
                      {q.description}
                    </p>

                    {(q.symptomsDuration || q.currentMedications) && (
                      <div className="flex flex-wrap gap-3 text-[11px] text-slate-400 pt-1">
                        {q.symptomsDuration && <span>Duration: <strong className="text-slate-200">{q.symptomsDuration}</strong></span>}
                        {q.currentMedications && <span>Meds: <strong className="text-slate-200">{q.currentMedications}</strong></span>}
                      </div>
                    )}
                  </div>

                  {/* Right: Action */}
                  <div className="shrink-0 flex items-center space-x-3 w-full lg:w-auto justify-end">
                    <button
                      onClick={() => {
                        setSelectedQuery(q);
                        setResponseMessage('');
                        setReplyError(null);
                      }}
                      className={`text-xs font-bold px-4 py-2.5 rounded-xl transition flex items-center space-x-1.5 ${
                        isAnswered
                          ? 'bg-forest-950 hover:bg-forest-850 text-emerald-200 border border-emerald-500/30'
                          : 'bg-gradient-to-r from-emerald-500 to-teal-400 hover:from-emerald-400 hover:to-teal-300 text-slate-950 shadow-md shadow-emerald-500/20'
                      }`}
                    >
                      <span>{isAnswered ? 'View / Add Advice' : 'Review & Respond'}</span>
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* MODAL: Review & Respond */}
      {selectedQuery && (
        <div className="fixed inset-0 z-50 bg-forest-950/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-forest-900 rounded-3xl max-w-2xl w-full border border-emerald-500/30 shadow-2xl max-h-[90vh] overflow-y-auto p-6 sm:p-8 space-y-6">
            <div className="flex items-center justify-between pb-4 border-b border-emerald-900/50">
              <div className="flex items-center space-x-2">
                <span className="text-xs font-bold uppercase tracking-wider text-emerald-300 bg-emerald-500/20 px-3 py-1 rounded-full border border-emerald-400/40 font-mono">
                  Patient Consultation Note
                </span>
              </div>
              <button
                onClick={() => setSelectedQuery(null)}
                className="p-1 text-slate-400 hover:text-white rounded-lg"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Patient Demographic Card */}
            <div className="p-4 bg-forest-950/80 rounded-2xl border border-emerald-500/25 grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
              <div>
                <span className="text-slate-400 block font-medium">Patient</span>
                <span className="font-bold text-white">{selectedQuery.patientName}</span>
              </div>
              <div>
                <span className="text-slate-400 block font-medium">Mobile</span>
                <span className="font-bold font-mono text-emerald-300">{selectedQuery.patientMobile}</span>
              </div>
              <div>
                <span className="text-slate-400 block font-medium">Age &amp; Gender</span>
                <span className="font-bold text-white">
                  {selectedQuery.patientAge ? `${selectedQuery.patientAge} yrs` : 'N/A'}, {selectedQuery.patientGender || 'N/A'}
                </span>
              </div>
              <div>
                <span className="text-slate-400 block font-medium">Place</span>
                <span className="font-bold text-white">{selectedQuery.patientPlace || 'N/A'}</span>
              </div>
            </div>

            {/* Query details */}
            <div className="space-y-3">
              <h3 className="text-base font-bold text-white">
                Subject: {selectedQuery.subject}
              </h3>
              <div className="p-4 bg-forest-950/80 border border-emerald-500/25 rounded-2xl text-xs sm:text-sm text-slate-200 leading-relaxed whitespace-pre-wrap">
                {selectedQuery.description}
              </div>
              {(selectedQuery.symptomsDuration || selectedQuery.currentMedications) && (
                <div className="p-3 bg-forest-950/90 rounded-2xl border border-emerald-500/20 text-xs text-slate-300 space-y-1">
                  {selectedQuery.symptomsDuration && (
                    <p><strong className="text-emerald-300">Duration:</strong> {selectedQuery.symptomsDuration}</p>
                  )}
                  {selectedQuery.currentMedications && (
                    <p><strong className="text-emerald-300">Current Medications:</strong> {selectedQuery.currentMedications}</p>
                  )}
                </div>
              )}
            </div>

            {/* Previous responses if any */}
            {selectedQuery.responses && selectedQuery.responses.length > 0 && (
              <div className="space-y-3 pt-2">
                <h4 className="text-xs font-bold uppercase tracking-wider text-emerald-400 font-mono">
                  Previously Sent Advice:
                </h4>
                {selectedQuery.responses.map((r) => (
                  <div key={r.id} className="p-3.5 bg-forest-950/90 border border-emerald-500/30 rounded-2xl text-xs text-slate-200 space-y-1">
                    <p className="whitespace-pre-wrap">{r.responseMessage}</p>
                    <p className="text-[10px] text-emerald-400 text-right">
                      {new Date(r.createdAt).toLocaleString()}
                    </p>
                  </div>
                ))}
              </div>
            )}

            {/* Reply Composer Form */}
            <form onSubmit={handleSendResponse} className="space-y-4 pt-2 border-t border-emerald-900/50">
              <div>
                <label className="block text-xs font-bold text-emerald-300 uppercase tracking-wider mb-1.5 font-mono">
                  Type Your Clinical Advice / Instructions *
                </label>
                <textarea
                  required
                  rows={4}
                  placeholder="e.g. Please repeat Serum Creatinine and Urine Routine in 1 week. Continue Telmisartan 40mg. Avoid NSAID pain killers like Ibuprofen. Schedule physical visit at Aster MIMS Kannur or HNC on Tuesday."
                  value={responseMessage}
                  onChange={(e) => setResponseMessage(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-forest-950/90 border border-emerald-500/30 rounded-2xl text-sm text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-400 transition"
                />
              </div>

              {replyError && (
                <div className="p-3 rounded-2xl bg-rose-950/80 border border-rose-500/50 text-rose-200 text-xs">
                  {replyError}
                </div>
              )}

              <div className="flex items-center justify-end space-x-3">
                <button
                  type="button"
                  onClick={() => setSelectedQuery(null)}
                  className="px-4 py-2.5 rounded-xl text-xs font-semibold text-slate-300 hover:text-white transition"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isSendingReply}
                  className="bg-gradient-to-r from-emerald-500 to-teal-400 hover:from-emerald-400 hover:to-teal-300 text-slate-950 font-bold py-2.5 px-5 rounded-2xl shadow-lg transition text-xs flex items-center space-x-2 disabled:opacity-50"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>{isSendingReply ? 'Sending...' : 'Send Clinical Advice'}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL: Admin Password Reset */}
      {showResetModal && (
        <div className="fixed inset-0 z-50 bg-forest-950/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-forest-900 rounded-3xl max-w-md w-full border border-emerald-500/30 shadow-2xl p-6 sm:p-8 space-y-6">
            <div className="flex items-center justify-between pb-4 border-b border-emerald-900/50">
              <div className="flex items-center space-x-2">
                <KeyRound className="w-5 h-5 text-emerald-400" />
                <h3 className="text-base font-bold text-white">Admin Password Reset</h3>
              </div>
              <button
                onClick={() => {
                  setShowResetModal(false);
                  setResetMsg(null);
                }}
                className="p-1 text-slate-400 hover:text-white rounded-lg"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <p className="text-xs text-slate-300 leading-relaxed">
              When a patient forgets their password and contacts clinic admin, you can assign them a new password here.
            </p>

            {resetMsg && (
              <div
                className={`p-3.5 rounded-2xl text-xs ${
                  resetMsg.type === 'success'
                    ? 'bg-emerald-950/80 border border-emerald-500/50 text-emerald-200'
                    : 'bg-rose-950/80 border border-rose-500/50 text-rose-200'
                }`}
              >
                {resetMsg.text}
              </div>
            )}

            <form onSubmit={handleResetPassword} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-emerald-300 uppercase tracking-wider mb-1.5 font-mono">
                  Patient Mobile Number (10 Digits) *
                </label>
                <input
                  type="tel"
                  required
                  placeholder="e.g. 9847123456"
                  maxLength={10}
                  value={resetMobile}
                  onChange={(e) => setResetMobile(e.target.value.replace(/\D/g, ''))}
                  className="w-full px-3.5 py-2.5 bg-forest-950/90 border border-emerald-500/30 rounded-2xl text-sm text-white focus:outline-none focus:ring-2 focus:ring-emerald-400 transition"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-emerald-300 uppercase tracking-wider mb-1.5 font-mono">
                  New Password *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. clinic2026"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-forest-950/90 border border-emerald-500/30 rounded-2xl text-sm text-white focus:outline-none focus:ring-2 focus:ring-emerald-400 transition"
                />
              </div>

              <div className="flex items-center justify-end space-x-3 pt-2">
                <button
                  type="button"
                  onClick={() => setShowResetModal(false)}
                  className="px-4 py-2.5 rounded-xl text-xs font-semibold text-slate-300 hover:text-white transition"
                >
                  Close
                </button>
                <button
                  type="submit"
                  disabled={isResetting}
                  className="bg-gradient-to-r from-emerald-500 to-teal-400 hover:from-emerald-400 hover:to-teal-300 text-slate-950 font-bold py-2.5 px-5 rounded-2xl shadow-md transition text-xs disabled:opacity-50"
                >
                  {isResetting ? 'Updating...' : 'Set New Password'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

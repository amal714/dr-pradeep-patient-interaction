import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';
import type { PatientQuery, DoctorStats, ApiResponse } from '../types';
import {
  ShieldCheck,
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
      const res = await api.post<ApiResponse<PatientQuery>>(
        `/doctor/queries/${selectedQuery.id}/respond`,
        { responseMessage: responseMessage.trim() }
      );
      if (res.data.success) {
        setSelectedQuery(null);
        setResponseMessage('');
        fetchDoctorData();
      }
    } catch (err: any) {
      setReplyError(err.response?.data?.message || 'Failed to send response.');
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
        <div className="bg-white rounded-3xl border border-slate-200 shadow-xl p-8 space-y-6">
          <div className="text-center space-y-2">
            <div className="w-14 h-14 rounded-2xl bg-indigo-50 text-indigo-700 flex items-center justify-center mx-auto shadow-inner">
              <ShieldCheck className="w-7 h-7" />
            </div>
            <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Doctor Admin Portal</h1>
            <p className="text-xs text-slate-500">
              Restricted clinical access for Dr. Pradeep V.R.
            </p>
          </div>

          <div className="p-3 bg-indigo-50 border border-indigo-200 rounded-xl text-xs text-indigo-800">
            <p className="font-semibold">Doctor Admin Credentials:</p>
            <p className="mt-0.5">Mobile: <strong className="font-mono">1111111111</strong></p>
            <p>Password: <strong className="font-mono">password</strong></p>
          </div>

          {loginError && (
            <div className="p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs">
              {loginError}
            </div>
          )}

          <form onSubmit={handleAdminLogin} className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                Admin Mobile / ID
              </label>
              <div className="relative">
                <Phone className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
                <input
                  type="text"
                  required
                  value={adminPhone}
                  onChange={(e) => setAdminPhone(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:bg-white transition"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                Admin Password
              </label>
              <div className="relative">
                <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
                <input
                  type="password"
                  required
                  value={adminPassword}
                  onChange={(e) => setAdminPassword(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:bg-white transition"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={isLoggingIn}
              className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 px-4 rounded-xl shadow-md shadow-indigo-600/20 hover:shadow-lg transition text-sm disabled:opacity-50"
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
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Header with Admin actions */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-sm">
        <div>
          <div className="flex items-center space-x-2">
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
              Clinical Triage &amp; Inquiry Portal
            </h1>
            <span className="text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 bg-indigo-100 text-indigo-800 rounded-full border border-indigo-200">
              Doctor Admin
            </span>
          </div>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Logged in as <strong>{user?.name || 'Dr. Pradeep V.R.'}</strong> • Review and respond to patient inquiries
          </p>
        </div>

        <div className="flex items-center space-x-3 w-full sm:w-auto">
          <button
            onClick={() => setShowResetModal(true)}
            className="flex-1 sm:flex-initial inline-flex items-center justify-center space-x-2 text-xs font-semibold bg-slate-100 hover:bg-slate-200 text-slate-800 px-4 py-2.5 rounded-xl border border-slate-300 transition"
          >
            <KeyRound className="w-3.5 h-3.5 text-indigo-600" />
            <span>Reset Patient Password</span>
          </button>
          <button
            onClick={fetchDoctorData}
            disabled={loading}
            className="p-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl border border-slate-300 transition"
            title="Refresh list"
          >
            <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
          </button>
        </div>
      </div>

      {/* Metrics Row */}
      {stats && (
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-2">
            <div className="flex items-center justify-between text-slate-500 text-xs font-semibold uppercase tracking-wider">
              <span>Total Patients</span>
              <Users className="w-4 h-4 text-teal-600" />
            </div>
            <p className="text-3xl font-black text-slate-900">{stats.totalPatients}</p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-amber-200 bg-amber-50/30 shadow-xs space-y-2">
            <div className="flex items-center justify-between text-amber-800 text-xs font-semibold uppercase tracking-wider">
              <span>Pending Inquiries</span>
              <Clock className="w-4 h-4 text-amber-600" />
            </div>
            <p className="text-3xl font-black text-amber-900">{stats.pendingQueries}</p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-emerald-200 bg-emerald-50/30 shadow-xs space-y-2">
            <div className="flex items-center justify-between text-emerald-800 text-xs font-semibold uppercase tracking-wider">
              <span>Answered Inquiries</span>
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
            </div>
            <p className="text-3xl font-black text-emerald-900">{stats.answeredQueries}</p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-2">
            <div className="flex items-center justify-between text-slate-500 text-xs font-semibold uppercase tracking-wider">
              <span>Total Inquiries</span>
              <FileQuestion className="w-4 h-4 text-indigo-600" />
            </div>
            <p className="text-3xl font-black text-slate-900">{stats.totalQueries}</p>
          </div>
        </div>
      )}

      {/* Filters and Search toolbar */}
      <div className="flex flex-col sm:flex-row justify-between items-stretch sm:items-center gap-4 bg-white p-4 rounded-2xl border border-slate-200 shadow-xs">
        {/* Status Pills */}
        <div className="flex p-1 bg-slate-100 rounded-xl gap-1">
          {(['ALL', 'PENDING', 'ANSWERED'] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setStatusFilter(tab)}
              className={`px-4 py-1.5 text-xs font-bold rounded-lg transition ${
                statusFilter === tab
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {tab === 'ALL' ? 'All Inquiries' : tab === 'PENDING' ? 'Pending Review' : 'Answered'}
            </button>
          ))}
        </div>

        {/* Search Input */}
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
          <input
            type="text"
            placeholder="Search by patient name, mobile, place, or issue..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-4 py-2 bg-slate-50 border border-slate-300 rounded-xl text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:bg-white transition"
          />
        </div>
      </div>

      {/* Queries Table / List */}
      <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
        {loading && filteredQueries.length === 0 ? (
          <div className="p-16 text-center text-slate-500 text-sm">
            <RefreshCw className="w-6 h-6 animate-spin mx-auto mb-3 text-indigo-600" />
            <span>Loading inquiries...</span>
          </div>
        ) : filteredQueries.length === 0 ? (
          <div className="p-16 text-center text-slate-500 text-sm">
            <p className="font-semibold text-slate-700">No patient inquiries match your selection</p>
            <p className="text-xs text-slate-400 mt-1">Try changing the status filter or search keyword.</p>
          </div>
        ) : (
          <div className="divide-y divide-slate-100">
            {filteredQueries.map((q) => {
              const isAnswered = q.status === 'ANSWERED';
              return (
                <div
                  key={q.id}
                  className="p-6 hover:bg-slate-50/80 transition flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6"
                >
                  {/* Left: Patient info & query snippet */}
                  <div className="space-y-2 max-w-3xl">
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full border ${
                          isAnswered
                            ? 'bg-emerald-50 text-emerald-800 border-emerald-300'
                            : 'bg-amber-50 text-amber-800 border-amber-300'
                        }`}
                      >
                        {isAnswered ? 'Answered' : 'Pending Review'}
                      </span>
                      <span className="text-xs font-semibold text-slate-900">{q.patientName}</span>
                      <span className="text-xs text-slate-500 font-mono">({q.patientMobile})</span>
                      {q.patientAge && <span className="text-xs text-slate-500">• {q.patientAge} yrs</span>}
                      {q.patientPlace && (
                        <span className="text-xs text-slate-500 flex items-center space-x-1">
                          <MapPin className="w-3 h-3 text-slate-400" />
                          <span>{q.patientPlace}</span>
                        </span>
                      )}
                      <span className="text-xs text-slate-400">
                        • {new Date(q.createdAt).toLocaleDateString()}
                      </span>
                    </div>

                    <h3 className="text-base font-bold text-slate-900">{q.subject}</h3>
                    <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed">
                      {q.description}
                    </p>

                    {(q.symptomsDuration || q.currentMedications) && (
                      <div className="flex flex-wrap gap-3 text-[11px] text-slate-500 pt-1">
                        {q.symptomsDuration && <span>Duration: <strong className="text-slate-700">{q.symptomsDuration}</strong></span>}
                        {q.currentMedications && <span>Meds: <strong className="text-slate-700">{q.currentMedications}</strong></span>}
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
                          ? 'bg-slate-100 hover:bg-slate-200 text-slate-800 border border-slate-300'
                          : 'bg-indigo-600 hover:bg-indigo-700 text-white shadow-md shadow-indigo-600/20'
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
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-2xl w-full border border-slate-200 shadow-2xl max-h-[90vh] overflow-y-auto p-6 sm:p-8 space-y-6">
            <div className="flex items-center justify-between pb-4 border-b border-slate-200">
              <div className="flex items-center space-x-2">
                <span className="text-xs font-bold uppercase tracking-wider text-indigo-700 bg-indigo-50 px-3 py-1 rounded-full border border-indigo-200">
                  Patient Consultation Note
                </span>
              </div>
              <button
                onClick={() => setSelectedQuery(null)}
                className="p-1 text-slate-400 hover:text-slate-600 rounded-lg"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Patient Demographic Card */}
            <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
              <div>
                <span className="text-slate-400 block font-medium">Patient</span>
                <span className="font-bold text-slate-900">{selectedQuery.patientName}</span>
              </div>
              <div>
                <span className="text-slate-400 block font-medium">Mobile</span>
                <span className="font-bold font-mono text-slate-900">{selectedQuery.patientMobile}</span>
              </div>
              <div>
                <span className="text-slate-400 block font-medium">Age &amp; Gender</span>
                <span className="font-bold text-slate-900">
                  {selectedQuery.patientAge ? `${selectedQuery.patientAge} yrs` : 'N/A'}, {selectedQuery.patientGender || 'N/A'}
                </span>
              </div>
              <div>
                <span className="text-slate-400 block font-medium">Place</span>
                <span className="font-bold text-slate-900">{selectedQuery.patientPlace || 'N/A'}</span>
              </div>
            </div>

            {/* Query details */}
            <div className="space-y-3">
              <h3 className="text-base font-bold text-slate-900">
                Subject: {selectedQuery.subject}
              </h3>
              <div className="p-4 bg-slate-50 border border-slate-200 rounded-2xl text-xs sm:text-sm text-slate-800 leading-relaxed whitespace-pre-wrap">
                {selectedQuery.description}
              </div>
              {(selectedQuery.symptomsDuration || selectedQuery.currentMedications) && (
                <div className="p-3 bg-slate-100 rounded-xl text-xs text-slate-600 space-y-1">
                  {selectedQuery.symptomsDuration && (
                    <p><strong className="text-slate-800">Duration:</strong> {selectedQuery.symptomsDuration}</p>
                  )}
                  {selectedQuery.currentMedications && (
                    <p><strong className="text-slate-800">Current Medications:</strong> {selectedQuery.currentMedications}</p>
                  )}
                </div>
              )}
            </div>

            {/* Previous responses if any */}
            {selectedQuery.responses && selectedQuery.responses.length > 0 && (
              <div className="space-y-3 pt-2">
                <h4 className="text-xs font-bold uppercase tracking-wider text-teal-800">
                  Previously Sent Advice:
                </h4>
                {selectedQuery.responses.map((r) => (
                  <div key={r.id} className="p-3.5 bg-teal-50 border border-teal-200 rounded-xl text-xs text-teal-950 space-y-1">
                    <p className="whitespace-pre-wrap">{r.responseMessage}</p>
                    <p className="text-[10px] text-teal-700 text-right">
                      {new Date(r.createdAt).toLocaleString()}
                    </p>
                  </div>
                ))}
              </div>
            )}

            {/* Reply Composer Form */}
            <form onSubmit={handleSendResponse} className="space-y-4 pt-2 border-t border-slate-200">
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                  Type Your Clinical Advice / Instructions *
                </label>
                <textarea
                  required
                  rows={4}
                  placeholder="e.g. Please repeat Serum Creatinine and Urine Routine in 1 week. Continue Telmisartan 40mg. Avoid NSAID pain killers like Ibuprofen. Schedule physical visit at Aster MIMS Kannur or HNC on Tuesday."
                  value={responseMessage}
                  onChange={(e) => setResponseMessage(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:bg-white transition"
                />
              </div>

              {replyError && (
                <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs">
                  {replyError}
                </div>
              )}

              <div className="flex items-center justify-end space-x-3">
                <button
                  type="button"
                  onClick={() => setSelectedQuery(null)}
                  className="px-4 py-2.5 rounded-xl text-xs font-semibold text-slate-600 hover:bg-slate-100 transition"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isSendingReply}
                  className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-2.5 px-5 rounded-xl shadow-md transition text-xs flex items-center space-x-2 disabled:opacity-50"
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
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-md w-full border border-slate-200 shadow-2xl p-6 sm:p-8 space-y-6">
            <div className="flex items-center justify-between pb-4 border-b border-slate-200">
              <div className="flex items-center space-x-2">
                <KeyRound className="w-5 h-5 text-indigo-600" />
                <h3 className="text-base font-bold text-slate-900">Admin Password Reset</h3>
              </div>
              <button
                onClick={() => {
                  setShowResetModal(false);
                  setResetMsg(null);
                }}
                className="p-1 text-slate-400 hover:text-slate-600 rounded-lg"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <p className="text-xs text-slate-600 leading-relaxed">
              When a patient forgets their password and calls the clinic, you can assign them a new temporary password here.
            </p>

            {resetMsg && (
              <div
                className={`p-3.5 rounded-xl text-xs ${
                  resetMsg.type === 'success'
                    ? 'bg-emerald-50 border border-emerald-200 text-emerald-800'
                    : 'bg-rose-50 border border-rose-200 text-rose-700'
                }`}
              >
                {resetMsg.text}
              </div>
            )}

            <form onSubmit={handleResetPassword} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                  Patient Mobile Number (10 Digits) *
                </label>
                <input
                  type="tel"
                  required
                  placeholder="e.g. 9847123456"
                  maxLength={10}
                  value={resetMobile}
                  onChange={(e) => setResetMobile(e.target.value.replace(/\D/g, ''))}
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:bg-white transition"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                  New Password *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. clinic2026"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:bg-white transition"
                />
              </div>

              <div className="flex items-center justify-end space-x-3 pt-2">
                <button
                  type="button"
                  onClick={() => setShowResetModal(false)}
                  className="px-4 py-2.5 rounded-xl text-xs font-semibold text-slate-600 hover:bg-slate-100 transition"
                >
                  Close
                </button>
                <button
                  type="submit"
                  disabled={isResetting}
                  className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-2.5 px-5 rounded-xl shadow-md transition text-xs disabled:opacity-50"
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

import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { PasswordWarningAlert } from '../components/PasswordWarningAlert';
import { User, Phone, Lock, MapPin, Calendar, ArrowRight, ShieldCheck, CheckCircle } from 'lucide-react';

interface Props {
  onAuthSuccess: () => void;
}

export const PatientAuth: React.FC<Props> = ({ onAuthSuccess }) => {
  const { login, register } = useAuth();
  const [mode, setMode] = useState<'login' | 'register'>('login');
  const [error, setError] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Login form state
  const [loginMobile, setLoginMobile] = useState('');
  const [loginPassword, setLoginPassword] = useState('');

  // Register form state
  const [name, setName] = useState('');
  const [regMobile, setRegMobile] = useState('');
  const [age, setAge] = useState<number | ''>('');
  const [place, setPlace] = useState('');
  const [gender, setGender] = useState('Male');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setIsSubmitting(true);
    try {
      await login(loginMobile.trim(), loginPassword);
      onAuthSuccess();
    } catch (err: any) {
      setError(err.response?.data?.message || err.message || 'Login failed. Please verify your mobile and password.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSuccessMsg(null);

    if (password !== confirmPassword) {
      setError('Passwords do not match. Please enter the identical password in both fields.');
      return;
    }

    if (!regMobile.match(/^[0-9]{10}$/)) {
      setError('Please enter a valid 10-digit mobile number.');
      return;
    }

    if (password.length < 6) {
      setError('Password must be at least 6 characters long.');
      return;
    }

    setIsSubmitting(true);
    try {
      await register({
        name: name.trim(),
        mobileNumber: regMobile.trim(),
        password,
        confirmPassword,
        age: age ? Number(age) : undefined,
        place: place.trim(),
        gender,
      });
      setSuccessMsg('Registration successful! Opening patient consultation dashboard...');
      setTimeout(() => {
        onAuthSuccess();
      }, 1000);
    } catch (err: any) {
      setError(err.response?.data?.message || err.message || 'Registration failed. Please check your details.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto px-4 py-8 sm:py-12 pb-28 sm:pb-16">
      {/* Header with Doctor Micro-Badge */}
      <div className="text-center mb-8 space-y-3">
        <div className="inline-flex items-center space-x-2 bg-emerald-500/15 border border-emerald-400/30 text-emerald-300 px-3.5 py-1.5 rounded-full text-xs font-semibold backdrop-blur-md">
          <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
          <span>Direct Patient Interaction Portal</span>
        </div>

        <div className="flex items-center justify-center space-x-3 pt-1">
          <img
            src="/dr-pradeep.jpg"
            alt="Dr. Pradeep V.R."
            className="w-12 h-12 rounded-full object-cover object-top border-2 border-emerald-400 shadow-md shadow-emerald-500/20"
          />
          <div className="text-left">
            <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight leading-none">
              Dr. Pradeep V.R.
            </h1>
            <p className="text-xs text-emerald-300 font-medium mt-1">Consultant Nephrologist • Aster MIMS Kannur</p>
          </div>
        </div>

        <p className="text-sm text-slate-300 max-w-lg mx-auto">
          {mode === 'login'
            ? 'Sign in using your mobile number and password to view doctor advice or submit new clinical queries.'
            : 'Register your details once to initiate interaction and submit health queries.'}
        </p>
      </div>

      {/* Main card */}
      <div className="bg-forest-900/85 rounded-3xl border border-emerald-500/30 shadow-2xl overflow-hidden backdrop-blur-xl">
        {/* Toggle tabs */}
        <div className="flex border-b border-emerald-900/50 bg-forest-950/70 p-1.5">
          <button
            type="button"
            onClick={() => {
              setMode('login');
              setError(null);
            }}
            className={`flex-1 py-3 text-xs sm:text-sm font-bold rounded-2xl transition ${
              mode === 'login'
                ? 'bg-emerald-500 text-slate-950 shadow-md shadow-emerald-500/20'
                : 'text-slate-300 hover:text-white'
            }`}
          >
            Existing Patient Login
          </button>
          <button
            type="button"
            onClick={() => {
              setMode('register');
              setError(null);
            }}
            className={`flex-1 py-3 text-xs sm:text-sm font-bold rounded-2xl transition ${
              mode === 'register'
                ? 'bg-emerald-500 text-slate-950 shadow-md shadow-emerald-500/20'
                : 'text-slate-300 hover:text-white'
            }`}
          >
            New Patient Registration
          </button>
        </div>

        <div className="p-6 sm:p-8 space-y-6">
          {/* Important Password Notification Alert */}
          <PasswordWarningAlert />

          {/* Feedback messages */}
          {error && (
            <div className="p-4 rounded-2xl bg-rose-950/80 border border-rose-500/50 text-rose-200 text-sm">
              {error}
            </div>
          )}
          {successMsg && (
            <div className="p-4 rounded-2xl bg-emerald-950/80 border border-emerald-500/50 text-emerald-200 text-sm flex items-center space-x-2">
              <CheckCircle className="w-5 h-5 text-emerald-400 shrink-0" />
              <span>{successMsg}</span>
            </div>
          )}

          {/* LOGIN FORM */}
          {mode === 'login' ? (
            <form onSubmit={handleLogin} className="space-y-5">
              <div>
                <label className="block text-xs font-bold text-emerald-300 uppercase tracking-wider mb-1.5 font-mono">
                  Mobile Number (10 Digits)
                </label>
                <div className="relative">
                  <Phone className="w-5 h-5 text-slate-400 absolute left-3.5 top-3.5" />
                  <input
                    type="tel"
                    required
                    placeholder="e.g. 9847000000"
                    maxLength={10}
                    value={loginMobile}
                    onChange={(e) => setLoginMobile(e.target.value.replace(/\D/g, ''))}
                    className="w-full pl-11 pr-4 py-3 bg-forest-950/90 border border-emerald-500/30 rounded-2xl text-sm text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-400 transition"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-emerald-300 uppercase tracking-wider mb-1.5 font-mono">
                  Password
                </label>
                <div className="relative">
                  <Lock className="w-5 h-5 text-slate-400 absolute left-3.5 top-3.5" />
                  <input
                    type="password"
                    required
                    placeholder="Enter your password"
                    value={loginPassword}
                    onChange={(e) => setLoginPassword(e.target.value)}
                    className="w-full pl-11 pr-4 py-3 bg-forest-950/90 border border-emerald-500/30 rounded-2xl text-sm text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-400 transition"
                  />
                </div>
                <p className="text-[11px] text-slate-400 mt-1.5">
                  Forgot password? Please contact the clinic administration or Dr. Pradeep's desk to reset.
                </p>
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-gradient-to-r from-emerald-500 to-teal-400 hover:from-emerald-400 hover:to-teal-300 text-slate-950 font-extrabold py-3.5 px-4 rounded-2xl shadow-lg shadow-emerald-500/25 hover:shadow-emerald-500/40 transition flex items-center justify-center space-x-2 text-sm disabled:opacity-50"
              >
                <span>{isSubmitting ? 'Signing In...' : 'Sign In to Patient Portal'}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          ) : (
            /* REGISTRATION FORM */
            <form onSubmit={handleRegister} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-emerald-300 uppercase tracking-wider mb-1.5 font-mono">
                  Patient Full Name *
                </label>
                <div className="relative">
                  <User className="w-5 h-5 text-slate-400 absolute left-3.5 top-3.5" />
                  <input
                    type="text"
                    required
                    placeholder="Full name as in hospital records"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full pl-11 pr-4 py-3 bg-forest-950/90 border border-emerald-500/30 rounded-2xl text-sm text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-400 transition"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-emerald-300 uppercase tracking-wider mb-1.5 font-mono">
                    Mobile Number * (For Login)
                  </label>
                  <div className="relative">
                    <Phone className="w-5 h-5 text-slate-400 absolute left-3.5 top-3.5" />
                    <input
                      type="tel"
                      required
                      placeholder="10 digit mobile"
                      maxLength={10}
                      value={regMobile}
                      onChange={(e) => setRegMobile(e.target.value.replace(/\D/g, ''))}
                      className="w-full pl-11 pr-4 py-3 bg-forest-950/90 border border-emerald-500/30 rounded-2xl text-sm text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-400 transition"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-emerald-300 uppercase tracking-wider mb-1.5 font-mono">
                    Age *
                  </label>
                  <div className="relative">
                    <Calendar className="w-5 h-5 text-slate-400 absolute left-3.5 top-3.5" />
                    <input
                      type="number"
                      required
                      min={1}
                      max={120}
                      placeholder="Age in years"
                      value={age}
                      onChange={(e) => setAge(e.target.value === '' ? '' : Number(e.target.value))}
                      className="w-full pl-11 pr-4 py-3 bg-forest-950/90 border border-emerald-500/30 rounded-2xl text-sm text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-400 transition"
                    />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-emerald-300 uppercase tracking-wider mb-1.5 font-mono">
                    Place / Native City *
                  </label>
                  <div className="relative">
                    <MapPin className="w-5 h-5 text-slate-400 absolute left-3.5 top-3.5" />
                    <input
                      type="text"
                      required
                      placeholder="e.g. Kannur, Thalassery"
                      value={place}
                      onChange={(e) => setPlace(e.target.value)}
                      className="w-full pl-11 pr-4 py-3 bg-forest-950/90 border border-emerald-500/30 rounded-2xl text-sm text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-400 transition"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-emerald-300 uppercase tracking-wider mb-1.5 font-mono">
                    Gender
                  </label>
                  <select
                    value={gender}
                    onChange={(e) => setGender(e.target.value)}
                    className="w-full px-4 py-3 bg-forest-950/90 border border-emerald-500/30 rounded-2xl text-sm text-white focus:outline-none focus:ring-2 focus:ring-emerald-400 transition"
                  >
                    <option value="Male" className="bg-forest-950 text-white">Male</option>
                    <option value="Female" className="bg-forest-950 text-white">Female</option>
                    <option value="Other" className="bg-forest-950 text-white">Other</option>
                  </select>
                </div>
              </div>

              {/* Password Setting & Confirmation */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-emerald-900/50">
                <div>
                  <label className="block text-xs font-bold text-emerald-300 uppercase tracking-wider mb-1.5 font-mono">
                    Set Password *
                  </label>
                  <div className="relative">
                    <Lock className="w-5 h-5 text-slate-400 absolute left-3.5 top-3.5" />
                    <input
                      type="password"
                      required
                      placeholder="Minimum 6 characters"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="w-full pl-11 pr-4 py-3 bg-forest-950/90 border border-emerald-500/30 rounded-2xl text-sm text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-400 transition"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-emerald-300 uppercase tracking-wider mb-1.5 font-mono">
                    Confirm Password Twice *
                  </label>
                  <div className="relative">
                    <Lock className="w-5 h-5 text-slate-400 absolute left-3.5 top-3.5" />
                    <input
                      type="password"
                      required
                      placeholder="Repeat exact password"
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      className="w-full pl-11 pr-4 py-3 bg-forest-950/90 border border-emerald-500/30 rounded-2xl text-sm text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-400 transition"
                    />
                  </div>
                </div>
              </div>

              <div className="pt-3">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-gradient-to-r from-emerald-500 to-teal-400 hover:from-emerald-400 hover:to-teal-300 text-slate-950 font-extrabold py-3.5 px-4 rounded-2xl shadow-lg shadow-emerald-500/25 hover:shadow-emerald-500/40 transition flex items-center justify-center space-x-2 text-sm disabled:opacity-50"
                >
                  <ShieldCheck className="w-4 h-4" />
                  <span>{isSubmitting ? 'Registering...' : 'Complete Registration & Set Password'}</span>
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

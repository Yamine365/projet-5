import React, { useState, useEffect } from 'react';
import { 
  ArrowRight, 
  Lock, 
  Mail,
  Eye,
  EyeOff,
  ShieldCheck,
  Zap,
  Fingerprint
} from 'lucide-react';

interface LoginProps {
  onLogin: (role: 'ADMIN' | 'USER') => void;
}

const Login: React.FC<LoginProps> = ({ onLogin }) => {
  const [isRegisterMode, setIsRegisterMode] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const [isAdminDetected, setIsAdminDetected] = useState(false);

  // Détection du rôle admin
  useEffect(() => {
    const isEmailAdmin =
      email.toLowerCase().includes('admin') ||
      email.toLowerCase().endsWith('@grouperif.com');

    setIsAdminDetected(isEmailAdmin);

    if (isEmailAdmin && isRegisterMode) {
      setIsRegisterMode(false);
    }
  }, [email, isRegisterMode]);

const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();
  setIsSubmitting(true);

  if (isRegisterMode && password !== confirmPassword) {
    alert('Passwords do not match');
    setIsSubmitting(false);
    return;
  }

  const url = isRegisterMode
    ? 'http://localhost:5000/api/register'
    : 'http://localhost:5000/api/login';

  try {
    const res = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password })
    });

    const data = await res.json();
    if (!res.ok) throw new Error(data.message || 'Error');

    if (isRegisterMode) {
      // ✅ Registration successful
      alert('Account created successfully! Please login.');
      setIsRegisterMode(false);  // Retour à la page Login
      setPassword('');
      setConfirmPassword('');
      return;
    }

    // Login
    localStorage.setItem('token', data.token);
    onLogin(data.role);

  } catch (err: any) {
    alert(err.message);
  } finally {
    setIsSubmitting(false);
  }
};


  return (
    <div className="min-h-screen bg-[#02040a] flex items-center justify-center p-6 relative overflow-hidden font-inter">
      <div className="w-full max-w-[460px] z-10">

        {/* LOGO */}
        <div className="text-center mb-12">
          <div className="w-20 h-20 mx-auto bg-black rounded-3xl flex items-center justify-center mb-6">
            <span className="text-white text-5xl font-black italic">R</span>
          </div>
          <h1 className="text-4xl font-black text-white mb-2">RIF STAGES</h1>
          <p className="text-slate-500 text-xs font-bold uppercase tracking-[0.4em]">
            Group Excellence Lab
          </p>
        </div>

        {/* CONTAINER */}
        <div className="bg-white/[0.02] backdrop-blur-2xl border border-white/[0.08] rounded-[48px] p-10">

          {/* SWITCH */}
          <div className="flex p-1.5 bg-black/40 rounded-2xl mb-10 relative">
            <div
              className={`absolute top-1.5 bottom-1.5 left-1.5 w-[calc(50%-6px)] bg-blue-600 rounded-xl transition-all ${
                isRegisterMode ? 'translate-x-full' : ''
              }`}
            />
            <button
              onClick={() => setIsRegisterMode(false)}
              className="relative flex-1 py-3 text-xs font-bold text-white"
            >
              Log In
            </button>
            <button
              onClick={() => setIsRegisterMode(true)}
              disabled={isAdminDetected}
              className="relative flex-1 py-3 text-xs font-bold text-white disabled:opacity-30"
            >
              Sign Up
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">

            {/* EMAIL */}
            <div className="relative">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
              <input
                type="email"
                value={email}
                onChange={e => setEmail(e.target.value)}
                placeholder="Email Address"
                className="w-full pl-12 pr-4 py-4 bg-black/20 text-white rounded-2xl outline-none"
                required
              />
              {isAdminDetected && (
                <ShieldCheck className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-blue-400" />
              )}
            </div>

            {/* PASSWORD */}
            <div className="relative">
              <Fingerprint className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
              <input
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={e => setPassword(e.target.value)}
                placeholder="Password"
                className="w-full pl-12 pr-12 py-4 bg-black/20 text-white rounded-2xl outline-none"
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-500"
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>

            {/* CONFIRM PASSWORD */}
            {isRegisterMode && (
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                <input
                  type="password"
                  value={confirmPassword}
                  onChange={e => setConfirmPassword(e.target.value)}
                  placeholder="Confirm Password"
                  className="w-full pl-12 pr-4 py-4 bg-black/20 text-white rounded-2xl outline-none"
                  required
                />
              </div>
            )}

            {/* SUBMIT */}
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-blue-600 hover:bg-blue-500 text-white py-4 rounded-2xl font-bold mt-6"
            >
              {isSubmitting
                ? 'Connecting...'
                : isRegisterMode
                ? 'Create Account'
                : 'Login'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Login;

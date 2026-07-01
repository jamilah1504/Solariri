import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  Sprout, 
  ArrowLeft, 
  Lock, 
  Mail, 
  Eye, 
  EyeOff, 
  ArrowRight,
  UserCheck
} from 'lucide-react';

interface LoginPageProps {
  onNavigate: (page: 'landing' | 'register' | 'dashboard') => void;
  onLoginSuccess: (user: { name: string; email: string }) => void;
}

export default function LoginPage({ onNavigate, onLoginSuccess }: LoginPageProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleUseDemo = () => {
    setEmail('alya@solarirri.com');
    setPassword('petanicabai');
    setError('');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) {
      setError('Silakan lengkapi semua kolom!');
      return;
    }

    setIsSubmitting(true);
    
    // Simulate API delay
    setTimeout(() => {
      setIsSubmitting(false);
      
      // If it's the demo account
      if (email === 'alya@solarirri.com' && password === 'petanicabai') {
        onLoginSuccess({
          name: 'Alya',
          email: 'alya@solarirri.com'
        });
      } else {
        // Support arbitrary login for frictionless UX
        const displayName = email.split('@')[0];
        const formattedName = displayName.charAt(0).toUpperCase() + displayName.slice(1);
        onLoginSuccess({
          name: formattedName || 'Petani Hebat',
          email: email
        });
      }
    }, 800);
  };

  return (
    <div className="min-h-screen bg-natural-bg text-natural-text font-sans flex flex-col items-center justify-center p-6 selection:bg-natural-green selection:text-white" id="login-page-container">
      {/* Back button */}
      <div className="absolute top-6 left-6">
        <button
          onClick={() => onNavigate('landing')}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-natural-border bg-white text-slate-600 text-xs font-semibold hover:bg-slate-50 transition cursor-pointer"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          Kembali ke Beranda
        </button>
      </div>

      <div className="w-full max-w-md space-y-6">
        {/* Brand Header */}
        <div className="text-center space-y-2">
          <div className="inline-flex items-center justify-center bg-natural-green p-3 rounded-2xl text-white shadow-md shadow-natural-green/15 mx-auto">
            <Sprout className="w-6 h-6 text-natural-green-light" />
          </div>
          <h2 className="font-display font-black text-2xl text-natural-green-dark tracking-wide">
            Masuk ke SOLARIRRI
          </h2>
          <p className="text-xs text-slate-500 max-w-xs mx-auto">
            Gunakan akun petani Anda untuk memantau dan mengendalikan irigasi solar lahan cabai.
          </p>
        </div>

        {/* Card Form */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="bg-white rounded-3xl border border-natural-border p-6 md:p-8 shadow-xl space-y-6"
        >
          <form onSubmit={handleSubmit} className="space-y-4">
            {error && (
              <div className="p-3 rounded-xl bg-[#FDF1EA] border border-[#E45C10]/20 text-[#853609] text-xs font-semibold text-center">
                {error}
              </div>
            )}

            <div className="space-y-1.5">
              <label htmlFor="login-email" className="text-xs font-bold text-slate-700 block font-display">
                Alamat Email
              </label>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                  <Mail className="w-4 h-4" />
                </span>
                <input
                  id="login-email"
                  type="email"
                  placeholder="name@example.com"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    setError('');
                  }}
                  className="w-full text-xs pl-9 pr-3 py-3 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-natural-green focus:border-transparent font-mono bg-slate-50/50"
                  required
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <div className="flex justify-between items-center">
                <label htmlFor="login-password" className="text-xs font-bold text-slate-700 block font-display">
                  Kata Sandi
                </label>
                <button
                  type="button"
                  onClick={() => alert("Simulasi Lupa Sandi: Silakan gunakan akun Demo di bawah untuk masuk instan.")}
                  className="text-[10px] font-bold text-[#E45C10] hover:underline"
                >
                  Lupa sandi?
                </button>
              </div>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                  <Lock className="w-4 h-4" />
                </span>
                <input
                  id="login-password"
                  type={showPassword ? 'text' : 'password'}
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    setError('');
                  }}
                  className="w-full text-xs pl-9 pr-10 py-3 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-natural-green focus:border-transparent font-mono bg-slate-50/50"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute inset-y-0 right-0 pr-3 flex items-center text-slate-400 hover:text-slate-600 cursor-pointer"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full py-3.5 px-4 bg-natural-green hover:bg-natural-green-dark text-white text-xs font-extrabold rounded-xl shadow-md transition flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
            >
              {isSubmitting ? (
                <>
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  <span>Memverifikasi Sandi...</span>
                </>
              ) : (
                <>
                  <span>Masuk Sekarang</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </form>

          {/* Quick Demo Assist Button */}
          <div className="pt-4 border-t border-natural-border flex flex-col items-center gap-3">
            <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider font-mono">Pilihan Cepat Penguji</span>
            <button
              onClick={handleUseDemo}
              className="w-full py-2.5 px-4 bg-natural-green-light border border-natural-green/20 text-natural-green hover:bg-natural-green hover:text-white rounded-xl text-xs font-extrabold transition flex items-center justify-center gap-2 cursor-pointer"
            >
              <UserCheck className="w-4 h-4" />
              Gunakan Akun Demo (Alya)
            </button>
          </div>
        </motion.div>

        {/* Switch to Register footer action */}
        <p className="text-center text-xs text-slate-500">
          Belum memiliki akun?{' '}
          <button
            onClick={() => onNavigate('register')}
            className="font-bold text-natural-green hover:underline cursor-pointer"
          >
            Daftar Baru di Sini
          </button>
        </p>
      </div>
    </div>
  );
}

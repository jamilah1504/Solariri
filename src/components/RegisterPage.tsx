import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  Sprout, 
  ArrowLeft, 
  User, 
  Mail, 
  Lock, 
  MapPin, 
  Briefcase,
  ArrowRight,
  Eye,
  EyeOff
} from 'lucide-react';

interface RegisterPageProps {
  onNavigate: (page: 'landing' | 'login' | 'dashboard') => void;
  onRegisterSuccess: (user: { name: string; email: string; fieldName?: string; role?: string }) => void;
}

export default function RegisterPage({ onNavigate, onRegisterSuccess }: RegisterPageProps) {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [fieldName, setFieldName] = useState('Lahan Cabai Merah (Zona Barat)');
  const [role, setRole] = useState('Petani Utama');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName || !email || !password) {
      setError('Silakan isi seluruh informasi penting!');
      return;
    }

    if (password.length < 6) {
      setError('Kata sandi minimal harus 6 karakter demi keamanan!');
      return;
    }

    setIsSubmitting(true);

    // Simulate database registration delay
    setTimeout(() => {
      setIsSubmitting(false);
      onRegisterSuccess({
        name: fullName,
        email: email,
        fieldName: fieldName,
        role: role
      });
    }, 900);
  };

  return (
    <div className="min-h-screen bg-natural-bg text-natural-text font-sans flex flex-col items-center justify-center p-6 selection:bg-natural-green selection:text-white" id="register-page-container">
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

      <div className="w-full max-w-lg space-y-6">
        {/* Header Title */}
        <div className="text-center space-y-2">
          <div className="inline-flex items-center justify-center bg-natural-green p-3 rounded-2xl text-white shadow-md shadow-natural-green/15 mx-auto">
            <Sprout className="w-6 h-6 text-natural-green-light" />
          </div>
          <h2 className="font-display font-black text-2xl text-natural-green-dark tracking-wide">
            Daftar Akun Petani Baru
          </h2>
          <p className="text-xs text-slate-500 max-w-sm mx-auto">
            Dapatkan akun SOLARIRRI pribadi untuk mengelola irigasi pintar berbasis IoT untuk lahan produktif Anda.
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

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Full Name */}
              <div className="space-y-1.5">
                <label htmlFor="reg-name" className="text-xs font-bold text-slate-700 block font-display">
                  Nama Lengkap
                </label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                    <User className="w-4 h-4" />
                  </span>
                  <input
                    id="reg-name"
                    type="text"
                    placeholder="Nama Anda"
                    value={fullName}
                    onChange={(e) => {
                      setFullName(e.target.value);
                      setError('');
                    }}
                    className="w-full text-xs pl-9 pr-3 py-3 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-natural-green focus:border-transparent bg-slate-50/50"
                    required
                  />
                </div>
              </div>

              {/* Email Address */}
              <div className="space-y-1.5">
                <label htmlFor="reg-email" className="text-xs font-bold text-slate-700 block font-display">
                  Alamat Email
                </label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                    <Mail className="w-4 h-4" />
                  </span>
                  <input
                    id="reg-email"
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
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Password */}
              <div className="space-y-1.5">
                <label htmlFor="reg-password" className="text-xs font-bold text-slate-700 block font-display">
                  Kata Sandi (Min. 6 Karakter)
                </label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                    <Lock className="w-4 h-4" />
                  </span>
                  <input
                    id="reg-password"
                    type={showPassword ? 'text' : 'password'}
                    placeholder="Sandi Rahasia"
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

              {/* Role in Farm */}
              <div className="space-y-1.5">
                <label htmlFor="reg-role" className="text-xs font-bold text-slate-700 block font-display">
                  Peran Lapangan
                </label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                    <Briefcase className="w-4 h-4" />
                  </span>
                  <select
                    id="reg-role"
                    value={role}
                    onChange={(e) => setRole(e.target.value)}
                    className="w-full text-xs pl-9 pr-3 py-3 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-natural-green focus:border-transparent bg-slate-50/50 cursor-pointer"
                  >
                    <option value="Petani Utama">Petani Utama / Pengelola</option>
                    <option value="Pengawas Lapangan">Pengawas Lapangan / Operator</option>
                    <option value="Insinyur Sistem IoT">Insinyur Sistem IoT</option>
                    <option value="Penyuluh Pertanian">Penyuluh Pertanian</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Farm Location Selection */}
            <div className="space-y-1.5">
              <label htmlFor="reg-field" className="text-xs font-bold text-slate-700 block font-display">
                Lahan Utama yang Dimonitor
              </label>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                  <MapPin className="w-4 h-4 animate-bounce text-[#E45C10]" />
                </span>
                <select
                  id="reg-field"
                  value={fieldName}
                  onChange={(e) => setFieldName(e.target.value)}
                  className="w-full text-xs pl-9 pr-3 py-3 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-natural-green focus:border-transparent bg-slate-50/50 cursor-pointer"
                >
                  <option value="Lahan Cabai Merah (Zona Barat)">Lahan Cabai Merah (Zona Barat)</option>
                  <option value="Lahan Cabai Rawit (Zona Timur)">Lahan Cabai Rawit (Zona Timur)</option>
                  <option value="Satelit Pembibitan (Zona Utara)">Satelit Pembibitan (Zona Utara)</option>
                </select>
              </div>
            </div>

            {/* Submit Register Button */}
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full py-3.5 px-4 bg-natural-green hover:bg-natural-green-dark text-white text-xs font-extrabold rounded-xl shadow-md transition flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
            >
              {isSubmitting ? (
                <>
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  <span>Membuat Akun Baru...</span>
                </>
              ) : (
                <>
                  <span>Daftar Akun Baru</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </form>
        </motion.div>

        {/* Switch to Login footer action */}
        <p className="text-center text-xs text-slate-500">
          Sudah memiliki akun?{' '}
          <button
            onClick={() => onNavigate('login')}
            className="font-bold text-natural-green hover:underline cursor-pointer"
          >
            Masuk ke Akun Anda
          </button>
        </p>
      </div>
    </div>
  );
}

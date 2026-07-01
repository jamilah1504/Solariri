import React from 'react';
import { motion } from 'motion/react';
import { 
  Sprout, 
  Zap, 
  Wifi, 
  ShieldCheck, 
  ArrowRight, 
  TrendingUp, 
  Gauge, 
  Lock,
  BatteryCharging,
  Droplets,
  CloudSun
} from 'lucide-react';

interface LandingPageProps {
  onNavigate: (page: 'login' | 'register' | 'dashboard') => void;
  isAuthenticated: boolean;
  currentUser: { name: string; email: string } | null;
  onLogout: () => void;
}

export default function LandingPage({ onNavigate, isAuthenticated, currentUser, onLogout }: LandingPageProps) {
  return (
    <div className="min-h-screen bg-natural-bg text-natural-text font-sans flex flex-col selection:bg-natural-green selection:text-white" id="landing-page-container">
      {/* Top Header / Navigation Bar */}
      <header className="sticky top-0 z-40 bg-natural-bg/95 backdrop-blur border-b border-natural-border px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className="bg-natural-green p-2 rounded-xl text-white shadow-sm shadow-natural-green/20">
            <Sprout className="w-5 h-5 text-natural-green-light" />
          </div>
          <div>
            <span className="font-display font-extrabold text-lg tracking-wider text-natural-green-dark">SOLARIRRI</span>
            <span className="hidden sm:inline-block ml-2 text-[10px] font-bold font-mono px-2 py-0.5 bg-natural-green-light border border-natural-green/10 text-natural-green rounded-full">v2.1.0</span>
          </div>
        </div>

        <nav className="flex items-center gap-3">
          {isAuthenticated && currentUser ? (
            <div className="flex items-center gap-4">
              <span className="text-xs text-slate-500 hidden md:inline">
                Halo, <span className="font-bold text-natural-green-dark">{currentUser.name}</span>
              </span>
              <button
                onClick={() => onNavigate('dashboard')}
                className="px-4 py-2 text-xs font-bold rounded-xl bg-natural-green hover:bg-natural-green-dark text-white shadow-md transition flex items-center gap-1.5"
              >
                Ke Dashboard
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
              <button
                onClick={onLogout}
                className="text-xs text-slate-400 hover:text-brand-danger transition font-medium"
              >
                Keluar
              </button>
            </div>
          ) : (
            <>
              <button
                onClick={() => onNavigate('login')}
                className="px-4 py-2 text-xs font-semibold hover:text-natural-green transition text-slate-600"
              >
                Masuk
              </button>
              <button
                onClick={() => onNavigate('register')}
                className="px-4.5 py-2 text-xs font-bold rounded-xl bg-natural-green hover:bg-natural-green-dark text-white shadow-md shadow-natural-green/10 transition"
              >
                Daftar Akun
              </button>
            </>
          )}
        </nav>
      </header>

      {/* Hero Section */}
      <section className="relative flex-1 flex flex-col justify-center w-full py-12 md:py-20 overflow-hidden border-b border-natural-border/30">
        {/* Background Image of Chili Plant (Lahan Tanaman Cabai) - High visibility with soft overlay */}
        <div className="absolute inset-0 z-0 select-none pointer-events-none">
          <img 
            src="https://images.unsplash.com/photo-1592417817098-8f3d6eb19675?auto=format&fit=crop&w=1920&q=80" 
            alt="Lahan Cabai Merah" 
            className="w-full h-full object-cover opacity-[0.55] filter saturate-150 contrast-100 brightness-[1.02]"
            referrerPolicy="no-referrer"
          />
          {/* Soft gradients to balance chili photo visibility with absolute text readability */}
          <div className="absolute inset-0 bg-gradient-to-r from-natural-bg/95 via-natural-bg/80 to-natural-bg/35 md:from-natural-bg/95 md:via-natural-bg/85 md:to-natural-bg/30" />
          <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-natural-bg to-transparent" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-6 text-left">
          <motion.div 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-3 py-1 bg-natural-green-light border border-natural-green/20 rounded-full text-xs font-semibold text-natural-green font-mono"
          >
            <CloudSun className="w-3.5 h-3.5 text-natural-green animate-spin-slow" />
            Energi Surya & Sistem Irigasi Presisi
          </motion.div>

          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-display font-black text-4xl sm:text-5xl md:text-6xl text-natural-green-dark leading-tight tracking-tight"
          >
            Irigasi Pintar Mandiri <br />
            <span className="text-[#E45C10]">Hasil Panen Maksimal</span>
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-slate-800 text-base md:text-lg leading-relaxed max-w-xl font-medium"
          >
            SOLARIRRI adalah platform precision agriculture bertenaga energi surya pintar (Solar Power) untuk membantu petani meningkatkan efisiensi air dan produktivitas tanaman cabai merah. 
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-wrap items-center gap-4 pt-2"
          >
            <button
              onClick={() => onNavigate(isAuthenticated ? 'dashboard' : 'login')}
              className="px-6 py-3.5 rounded-xl bg-natural-green hover:bg-natural-green-dark text-white text-sm font-bold shadow-lg shadow-natural-green/25 transition flex items-center gap-2 group cursor-pointer"
            >
              Mulai Monitoring Lahan
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
            <button
              onClick={() => onNavigate('register')}
              className="px-6 py-3.5 rounded-xl bg-natural-sidebar border border-natural-border text-natural-green-dark text-sm font-bold hover:bg-white transition cursor-pointer"
            >
              Daftar Petani Baru
            </button>
          </motion.div>

          {/* Core Agricultural Statistics */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="grid grid-cols-3 gap-6 pt-8 border-t border-natural-border/60"
          >
            <div>
              <p className="font-display font-black text-2xl md:text-3xl text-natural-green">120+</p>
              <p className="text-[10px] md:text-xs text-slate-700 font-bold uppercase tracking-wider mt-1">Petani Aktif</p>
            </div>
            <div>
              <p className="font-display font-black text-2xl md:text-3xl text-[#E45C10]">98%</p>
              <p className="text-[10px] md:text-xs text-slate-700 font-bold uppercase tracking-wider mt-1">Sistem Uptime</p>
            </div>
            <div>
              <p className="font-display font-black text-2xl md:text-3xl text-natural-green-dark">12.5k L</p>
              <p className="text-[10px] md:text-xs text-slate-700 font-bold uppercase tracking-wider mt-1">Air Dihemat</p>
            </div>
          </motion.div>
        </div>

        {/* Hero Column with Real Chili Image & IoT Mockup Card */}
        <div className="lg:col-span-5 w-full space-y-6">
          {/* Dedicated Live Camera View displaying the Chili Photo clearly */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="bg-white rounded-3xl border border-natural-border overflow-hidden shadow-lg"
          >
            {/* Camera Header */}
            <div className="px-4 py-2.5 bg-natural-green-dark text-white flex items-center justify-between text-xs font-semibold">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 bg-rose-500 rounded-full animate-ping" />
                <span className="font-mono text-[10px] uppercase tracking-wider">LIVE CAM • NODE #01 (LAHAN BARAT)</span>
              </div>
              <span className="text-[9px] font-mono bg-white/20 px-2 py-0.5 rounded">1080p HD</span>
            </div>

            {/* Crisp Vibrant Chili Photo */}
            <div className="relative aspect-video w-full overflow-hidden bg-slate-900 group">
              <img 
                src="https://images.unsplash.com/photo-1592417817098-8f3d6eb19675?auto=format&fit=crop&w=800&q=80"
                alt="Kondisi Tanaman Cabai Merah"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                referrerPolicy="no-referrer"
              />
              {/* Overlay with real-time status overlay */}
              <div className="absolute bottom-3 left-3 bg-black/75 backdrop-blur-md px-3 py-1.5 rounded-xl border border-white/10 text-[9px] text-white font-mono space-y-0.5">
                <p>Varietas: Cabai Merah Besar (CMB)</p>
                <p>Status: Fase Berbuah (Sehat)</p>
              </div>
            </div>
          </motion.div>

          {/* Hero Interactive UI Mockup Card */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.25 }}
            className="bg-white rounded-3xl border border-natural-border p-6 shadow-xl relative overflow-hidden"
          >
            {/* Header of mock card */}
            <div className="flex items-center justify-between border-b border-natural-border pb-4 mb-4">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-[#E45C10]" />
                <span className="w-2.5 h-2.5 rounded-full bg-[#F2B635]" />
                <span className="w-2.5 h-2.5 rounded-full bg-natural-green" />
              </div>
              <div className="text-[10px] font-mono text-slate-400 bg-natural-bg px-2.5 py-0.5 rounded-full">
                Satelit Node #01 Telemetri
              </div>
            </div>

            {/* Quick telemetry mock row */}
            <div className="space-y-4">
              <div className="bg-natural-green-light border border-natural-green/10 rounded-2xl p-4 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-xl bg-natural-green text-white">
                    <Droplets className="w-5 h-5 text-natural-green-light" />
                  </div>
                  <div>
                    <p className="text-[10px] text-slate-500 font-bold uppercase tracking-wide font-mono">Kelembaban Tanah</p>
                    <p className="text-xl font-bold font-mono text-natural-green-dark">68.5% RH</p>
                  </div>
                </div>
                <span className="text-[10px] font-bold text-natural-green bg-white border border-natural-green/25 px-2 py-0.5 rounded-full uppercase tracking-wider font-mono">AMAN</span>
              </div>

              {/* Solar card mockup */}
              <div className="grid grid-cols-2 gap-3">
                <div className="bg-slate-50 border border-slate-100 rounded-2xl p-3">
                  <div className="flex items-center gap-1.5 text-slate-400 mb-1">
                    <BatteryCharging className="w-3.5 h-3.5 text-natural-green" />
                    <span className="text-[10px] font-bold font-mono uppercase tracking-wider">Daya Baterai</span>
                  </div>
                  <p className="text-lg font-bold font-mono text-slate-700">85%</p>
                  <p className="text-[9px] text-slate-400 font-mono">LiFePO4 12V 4S</p>
                </div>
                <div className="bg-slate-50 border border-slate-100 rounded-2xl p-3">
                  <div className="flex items-center gap-1.5 text-slate-400 mb-1">
                    <Zap className="w-3.5 h-3.5 text-[#F2B635]" />
                    <span className="text-[10px] font-bold font-mono uppercase tracking-wider">Solar Panel</span>
                  </div>
                  <p className="text-lg font-bold font-mono text-slate-700">125.4 W</p>
                  <p className="text-[9px] text-[#F2B635] font-bold font-mono">Charging Aktif</p>
                </div>
              </div>

              {/* Pump widget mockup */}
              <div className="border border-natural-border rounded-2xl p-4 space-y-3">
                <div className="flex justify-between items-center text-xs">
                  <span className="font-bold text-slate-700 font-display">Pompa Irigasi Cabai</span>
                  <span className="px-2 py-0.5 bg-slate-100 text-slate-500 font-mono font-bold text-[9px] rounded-md uppercase">STANDBY</span>
                </div>
                <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                  <div className="h-full bg-natural-green w-3/4 rounded-full" />
                </div>
                <div className="flex justify-between text-[9px] text-slate-400 font-mono">
                  <span>Target: 60%</span>
                  <span>Aktual Rata-rata: 68.8%</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
        </div>
      </section>

      {/* Feature Bento Grid */}
      <section className="bg-[#ECE2CE]/35 border-y border-natural-border py-16 px-6">
        <div className="max-w-7xl mx-auto space-y-12">
          <div className="text-center space-y-3 max-w-2xl mx-auto">
            <h2 className="font-display font-black text-2xl md:text-3xl text-natural-green-dark tracking-tight">
              Fitur Utama Rekayasa Teknologi Terintegrasi
            </h2>
            <p className="text-slate-600 text-sm">
              Sistem kami dirancang tangguh di lapangan untuk memonitor, menghemat, dan mengamankan fase generatif tanaman cabai merah Anda.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-white p-6 rounded-2xl border border-natural-border shadow-sm hover:shadow-md transition">
              <div className="w-10 h-10 rounded-xl bg-natural-green-light flex items-center justify-center text-natural-green mb-4">
                <Droplets className="w-5 h-5" />
              </div>
              <h3 className="text-sm font-bold text-natural-green-dark mb-1.5 font-display">Irigasi Otomatis Presisi</h3>
              <p className="text-xs text-slate-500 leading-relaxed">
                Menyalakan pompa otomatis berdasarkan ambang batas kelembaban tanah untuk menghemat air dan menghindari genangan berlebih.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-natural-border shadow-sm hover:shadow-md transition">
              <div className="w-10 h-10 rounded-xl bg-natural-green-light flex items-center justify-center text-natural-green mb-4">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <h3 className="text-sm font-bold text-natural-green-dark mb-1.5 font-display">Sistem Voting Dual-Sensor</h3>
              <p className="text-xs text-slate-500 leading-relaxed">
                Algoritma ESP32 menguji validitas pembacaan sensor tanah ganda secara real-time guna menangkal drift atau malfungsi.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-natural-border shadow-sm hover:shadow-md transition">
              <div className="w-10 h-10 rounded-xl bg-[#FEF5DF] flex items-center justify-center text-[#B8850F] mb-4">
                <BatteryCharging className="w-5 h-5" />
              </div>
              <h3 className="text-sm font-bold text-natural-green-dark mb-1.5 font-display">MPPT Smart Solar Charger</h3>
              <p className="text-xs text-slate-500 leading-relaxed">
                Manajemen pengisian daya surya dinamis dengan proteksi overcurrent & pengaman baterai LiFePO4 agar sistem tetap mandiri.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-natural-border shadow-sm hover:shadow-md transition">
              <div className="w-10 h-10 rounded-xl bg-[#FDF1EA] flex items-center justify-center text-[#E45C10] mb-4">
                <Wifi className="w-5 h-5" />
              </div>
              <h3 className="text-sm font-bold text-natural-green-dark mb-1.5 font-display">Koneksi LoRa Mesh</h3>
              <p className="text-xs text-slate-500 leading-relaxed">
                Protokol komunikasi tangguh nirkabel jarak jauh berdaya rendah, menjangkau lahan di pedalaman tanpa bergantung seluler/WiFi.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer Section */}
      <footer className="bg-natural-green-dark text-white py-10 px-6 mt-auto">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6 border-b border-white/10 pb-6 mb-6">
          <div className="flex items-center gap-2">
            <div className="bg-white/10 p-1.5 rounded-lg text-white">
              <Sprout className="w-4 h-4 text-natural-green-light" />
            </div>
            <span className="font-display font-bold text-sm tracking-widest text-natural-green-light">SOLARIRRI SYSTEM</span>
          </div>
          <p className="text-xs text-white/60 font-mono">
            Sistem Irigasi Cerdas & Rekayasa Presisi Pertanian Cabai Merah Indonesia
          </p>
        </div>
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between text-[11px] text-white/45">
          <p>© 2026 SOLARIRRI. Dikembangkan untuk Lahan Petani Cabai Unggul.</p>
          <div className="flex gap-4 mt-2 sm:mt-0 font-mono">
            <span>RTC UTC +7:00</span>
            <span>LoRa RSSI STABLE</span>
          </div>
        </div>
      </footer>
    </div>
  );
}

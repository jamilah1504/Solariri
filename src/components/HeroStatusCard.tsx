import React from 'react';
import { ShieldCheck, AlertTriangle, AlertOctagon, CornerDownRight, Sprout, TrendingUp, HelpCircle } from 'lucide-react';
import { SystemStatus } from '../types';

interface HeroStatusCardProps {
  status: SystemStatus;
  statusMessage: string;
  field: string;
  moistureAvg: number;
  batterySoc: number;
}

export default function HeroStatusCard({ status, statusMessage, field, moistureAvg, batterySoc }: HeroStatusCardProps) {
  
  const statusConfig = {
    safe: {
      bg: 'bg-natural-green-light border-natural-green/20 text-natural-green-dark',
      darkBg: 'bg-natural-green',
      darkText: 'text-natural-green-light',
      accentBg: 'bg-natural-green-light/85 border border-natural-green/10',
      badge: 'bg-natural-green text-white',
      title: 'Status Lahan: AMAN',
      icon: ShieldCheck,
      ring: 'ring-natural-green/10',
      recommendation: 'Kondisi air tanah optimal untuk pertumbuhan buah cabai merah. Lakukan monitoring rutin dan pertahankan mode irigasi otomatis.',
      chiliStage: 'Fase Generatif (Pembungaan & Pembuahan)'
    },
    warning: {
      bg: 'bg-[#FEF9EC] border-[#F2B635]/20 text-[#85600A]',
      darkBg: 'bg-[#F2B635]',
      darkText: 'text-[#FEF9EC]',
      accentBg: 'bg-[#FEF5DF] border border-[#F2B635]/10',
      badge: 'bg-[#F2B635] text-white',
      title: 'Status Lahan: PERLU PERHATIAN',
      icon: AlertTriangle,
      ring: 'ring-[#F2B635]/10',
      recommendation: 'Kelembaban tanah mulai mendekati batas kritis atau cadangan daya baterai solar berkurang. Periksa sensor jika nilai menyimpang.',
      chiliStage: 'Pantau kelembaban mikro di sekitar perakaran'
    },
    danger: {
      bg: 'bg-[#FDF1EA] border-[#E45C10]/20 text-[#853609]',
      darkBg: 'bg-[#E45C10]',
      darkText: 'text-[#FDF1EA]',
      accentBg: 'bg-[#FCDFD1] border border-[#E45C10]/10',
      badge: 'bg-[#E45C10] text-white',
      title: 'Status Lahan: WASPADA / EMERGENCY',
      icon: AlertOctagon,
      ring: 'ring-[#E45C10]/10',
      recommendation: 'Kelembaban kritis (< 45%) terdeteksi atau kebocoran arus pompa! Aktifkan pompa manual darurat segera atau periksa pasokan solar.',
      chiliStage: 'Suhu ekstrem / tanah terlalu kering terdeteksi!'
    }
  }[status];

  const IconComponent = statusConfig.icon;

  return (
    <div
      id="hero-status-card"
      className={`relative overflow-hidden rounded-2xl border p-6 transition-all duration-300 shadow-md ${statusConfig.bg} ${statusConfig.ring} ring-4`}
    >
      {/* Absolute Decorative Eco Circle */}
      <div className="absolute -right-12 -top-12 w-48 h-48 rounded-full bg-white/20 blur-xl pointer-events-none" />

      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 relative z-10">
        
        {/* Left column: Status Icon and Descriptions */}
        <div className="flex items-start gap-4">
          <div className={`p-4 rounded-xl shrink-0 ${statusConfig.accentBg} text-current shadow-inner`}>
            <IconComponent className="w-8 h-8 animate-pulse-slow" />
          </div>
          
          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <span className={`text-[10px] font-bold font-mono tracking-widest px-2.5 py-0.5 rounded-full uppercase ${statusConfig.badge}`}>
                {status}
              </span>
              <span className="text-xs text-slate-500 font-mono font-medium">
                Satelit ID: ESP32-MAC-A001
              </span>
            </div>
            
            <h2 className="font-display font-extrabold text-2xl tracking-tight mt-1">
              {statusConfig.title}
            </h2>
            
            <p className="text-xs font-sans mt-1.5 text-slate-600 leading-relaxed font-medium">
              {statusMessage}
            </p>

            <div className="flex items-center gap-2 mt-4 text-[11px] text-slate-500 bg-white/65 px-3 py-1.5 rounded-lg border border-natural-border w-fit">
              <Sprout className="w-3.5 h-3.5 text-natural-green" />
              <span className="font-semibold text-slate-700">Fase Tanaman Cabai:</span>
              <span className="font-mono text-slate-600">{statusConfig.chiliStage}</span>
            </div>
          </div>
        </div>

        {/* Right column: Interactive statistics / Quick Recommendations */}
        <div className="bg-white/80 backdrop-blur-sm border border-natural-border rounded-xl p-4 lg:w-96 shrink-0 flex flex-col justify-between shadow-sm">
          <div className="flex items-start gap-2.5">
            <CornerDownRight className="w-4 h-4 text-natural-green shrink-0 mt-0.5" />
            <div>
              <h4 className="text-xs font-bold text-slate-800 font-display">Rekomendasi Presisi SOLARIRRI</h4>
              <p className="text-[11px] text-slate-500 leading-relaxed mt-1 font-sans">
                {statusConfig.recommendation}
              </p>
            </div>
          </div>
          
          <div className="h-px bg-natural-border my-3" />
          
          <div className="grid grid-cols-2 gap-2 text-center">
            <div className="bg-natural-bg/50 p-2 rounded-lg border border-natural-border">
              <p className="text-[10px] text-slate-400 font-sans">Kelembaban Tanah</p>
              <p className="text-sm font-bold font-mono text-slate-700">{moistureAvg.toFixed(1)}%</p>
            </div>
            <div className="bg-slate-50/50 p-2 rounded-lg border border-natural-border">
              <p className="text-[10px] text-slate-400 font-sans">Level Baterai</p>
              <p className="text-sm font-bold font-mono text-slate-700">{batterySoc}%</p>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}

import React, { useState } from 'react';
import {
  Droplet,
  Thermometer,
  Zap,
  CloudSun,
  ShieldCheck,
  AlertTriangle,
  Sun,
  Battery,
  CloudRain,
  ChevronRight,
  Info
} from 'lucide-react';
import { FieldTelemetry } from '../types';

interface TelemetryGridProps {
  telemetry: FieldTelemetry;
}

export default function TelemetryGrid({ telemetry }: TelemetryGridProps) {
  const [activeCardDetails, setActiveCardDetails] = useState<string | null>(null);

  // Voting Status styling helper
  const votingColors = {
    Valid: 'text-natural-green bg-natural-green-light border-natural-green/20',
    Mismatch: 'text-[#B8850F] bg-[#FEF9EC] border-[#F2B635]/20',
    Degraded: 'text-[#E45C10] bg-[#FDF1EA] border-[#E45C10]/20',
  }[telemetry.votingStatus];

  // Battery MPPT Charging styling helper
  const mpptColors = {
    Charging: 'text-natural-green bg-natural-green-light border-natural-green/20 animate-pulse',
    Idle: 'text-slate-500 bg-slate-100 border-slate-200',
    Trickle: 'text-teal-600 bg-teal-50 border-teal-100',
  }[telemetry.mpptStatus];

  // Card list definition
  const cards = [
    {
      id: 'moisture',
      title: 'Kelembaban Tanah',
      value: `${((telemetry.soilMoisture1 + telemetry.soilMoisture2) / 2).toFixed(1)}%`,
      subtext: `Dual-Sensor Voting: ${telemetry.votingStatus}`,
      icon: Droplet,
      iconColor: 'text-sky-500 bg-sky-50',
      bgColor: 'hover:border-sky-300',
      details: (
        <div className="mt-3 pt-3 border-t border-natural-border text-xs text-slate-500 space-y-1.5 font-mono">
          <div className="flex justify-between">
            <span>Sensor #1 (Titik Barat):</span>
            <span className="font-bold text-slate-700">{telemetry.soilMoisture1.toFixed(1)}%</span>
          </div>
          <div className="flex justify-between">
            <span>Sensor #2 (Titik Timur):</span>
            <span className="font-bold text-slate-700">{telemetry.soilMoisture2.toFixed(1)}%</span>
          </div>
          <div className="flex justify-between items-center">
            <span>Selisih Sensor (Drift):</span>
            <span className={`font-bold ${Math.abs(telemetry.soilMoisture1 - telemetry.soilMoisture2) > 10 ? 'text-[#F2B635]' : 'text-slate-600'}`}>
              {Math.abs(telemetry.soilMoisture1 - telemetry.soilMoisture2).toFixed(1)}%
            </span>
          </div>
        </div>
      )
    },
    {
      id: 'microclimate',
      title: 'Mikroklimat DHT22',
      value: `${telemetry.airTemp.toFixed(1)}°C / ${telemetry.airHumidity.toFixed(0)}% RH`,
      subtext: `Evapotranspirasi Aktual: optimal`,
      icon: Thermometer,
      iconColor: 'text-[#B8850F] bg-[#FEF9EC]',
      bgColor: 'hover:border-[#F2B635]/30',
      details: (
        <div className="mt-3 pt-3 border-t border-natural-border text-xs text-slate-500 space-y-1.5 font-mono">
          <div className="flex justify-between">
            <span>Suhu Udara:</span>
            <span className="font-bold text-slate-700">{telemetry.airTemp.toFixed(1)} °C</span>
          </div>
          <div className="flex justify-between">
            <span>Kelembaban Relatif:</span>
            <span className="font-bold text-slate-700">{telemetry.airHumidity.toFixed(1)}% RH</span>
          </div>
          <div className="flex justify-between">
            <span>VPD (Vapor Pressure):</span>
            <span className="font-bold text-slate-600">1.82 kPa (Normal)</span>
          </div>
        </div>
      )
    },
    {
      id: 'energy',
      title: 'Daya & Energi INA219',
      value: `${telemetry.batterySoc}%`,
      subtext: `${telemetry.mpptStatus} via Solar Panel`,
      icon: Zap,
      iconColor: 'text-natural-green bg-natural-green-light',
      bgColor: 'hover:border-natural-green/30',
      details: (
        <div className="mt-3 pt-3 border-t border-natural-border text-xs text-slate-500 space-y-1.5 font-mono">
          <div className="flex justify-between">
            <span>LiFePO4 Tegangan:</span>
            <span className="font-bold text-slate-700">13.2 V (4S Balancer)</span>
          </div>
          <div className="flex justify-between">
            <span>Arus Panel Surya:</span>
            <span className="font-bold text-natural-green">+{telemetry.solarPower.toFixed(1)} W</span>
          </div>
          <div className="flex justify-between">
            <span>Beban Aktuator Pompa:</span>
            <span className="font-bold text-slate-700">{telemetry.pumpPower.toFixed(1)} W</span>
          </div>
          <div className="flex justify-between">
            <span>Arus INA219:</span>
            <span className="font-bold text-slate-600">{telemetry.ina219Current} mA</span>
          </div>
        </div>
      )
    },
    {
      id: 'weather',
      title: 'Detektor Cuaca',
      value: telemetry.weatherStatus,
      subtext: telemetry.rainDetected ? 'Hujan Terdeteksi' : 'Cerah (No Rain)',
      icon: CloudSun,
      iconColor: 'text-indigo-500 bg-indigo-50',
      bgColor: 'hover:border-indigo-300',
      details: (
        <div className="mt-3 pt-3 border-t border-natural-border text-xs text-slate-500 space-y-1.5 font-mono">
          <div className="flex justify-between">
            <span>Sensor Air Hujan (ADC):</span>
            <span className="font-bold text-slate-700">{telemetry.rainDetected ? '312 (Basah)' : '4095 (Kering)'}</span>
          </div>
          <div className="flex justify-between">
            <span>Intensitas Sinar Solar:</span>
            <span className="font-bold text-slate-700">{telemetry.weatherStatus === 'Cerah' ? '850 W/m²' : '150 W/m²'}</span>
          </div>
          <div className="flex justify-between">
            <span>Status Tutupan Awan:</span>
            <span className="font-bold text-slate-600">{telemetry.weatherStatus === 'Berawan' ? 'Tinggi' : 'Rendah'}</span>
          </div>
        </div>
      )
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5" id="telemetry-grid">
      {cards.map((card) => {
        const Icon = card.icon;
        const isExpanded = activeCardDetails === card.id;
        
        return (
          <div
            key={card.id}
            id={`telemetry-card-${card.id}`}
            onClick={() => setActiveCardDetails(isExpanded ? null : card.id)}
            className={`bg-white rounded-2xl border border-natural-border p-5 shadow-sm hover:shadow-md transition-all duration-300 cursor-pointer flex flex-col relative overflow-hidden group ${card.bgColor} ${
              isExpanded ? 'ring-2 ring-natural-green/20 border-natural-green/40' : ''
            }`}
          >
            {/* Soft decorative background glow */}
            <div className="absolute right-0 top-0 w-16 h-16 bg-slate-50 rounded-bl-full opacity-60 group-hover:scale-125 transition-transform" />

            <div className="flex items-center justify-between mb-4 relative z-10">
              <div className="flex items-center gap-2.5">
                <div className={`p-2.5 rounded-xl ${card.iconColor} text-current shadow-inner`}>
                  <Icon className="w-5 h-5" />
                </div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 font-display">
                  {card.title}
                </span>
              </div>
              
              <button 
                className="text-slate-300 group-hover:text-slate-500 transition-colors"
                title="Tampilkan Detail Sensor"
              >
                <Info className="w-4 h-4" />
              </button>
            </div>

            <div className="mt-1 relative z-10">
              <div className="font-display font-black text-2xl lg:text-3xl tracking-tight text-slate-800 flex items-baseline gap-1">
                {card.value}
              </div>
              
              {/* Dynamic Sub-Badge styling based on metrics */}
              <div className="mt-2.5 flex items-center gap-1.5">
                {card.id === 'moisture' && (
                  <span className={`text-[10px] font-bold font-mono px-2 py-0.5 rounded-full border ${votingColors}`}>
                    {card.subtext}
                  </span>
                )}
                {card.id === 'energy' && (
                  <span className={`text-[10px] font-bold font-mono px-2 py-0.5 rounded-full border ${mpptColors}`}>
                    {card.subtext}
                  </span>
                )}
                {card.id !== 'moisture' && card.id !== 'energy' && (
                  <span className="text-[10px] font-medium font-sans text-slate-500 bg-slate-50 border border-slate-100 px-2 py-0.5 rounded-full">
                    {card.subtext}
                  </span>
                )}
              </div>
            </div>

            {/* Micro details panel toggles smoothly */}
            {isExpanded && (
              <div className="animate-in fade-in slide-in-from-top-1 duration-200">
                {card.details}
              </div>
            )}

            <div className="mt-auto pt-3 flex items-center justify-between text-[10px] text-slate-400 border-t border-natural-border mt-3 font-mono">
              <span>Satelit Node 01</span>
              <span className="flex items-center text-natural-green font-bold">
                RSSI -62 dBm
              </span>
            </div>
          </div>
        );
      })}
    </div>
  );
}

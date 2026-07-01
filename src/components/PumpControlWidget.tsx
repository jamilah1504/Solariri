import React, { useState, useEffect } from 'react';
import {
  Activity,
  Play,
  Square,
  Droplet,
  Settings,
  ShieldCheck,
  AlertTriangle,
  Clock,
  Gauge,
  Sliders,
  ChevronRight
} from 'lucide-react';

interface PumpControlWidgetProps {
  pumpOn: boolean;
  setPumpOn: (on: boolean) => void;
  pumpDurationMinutes: number;
  setPumpDurationMinutes: (minutes: number) => void;
  waterFlowRate: number; // L/min
  totalWaterDischarged: number; // Liters
  isOvercurrentTrip: boolean;
  setIsOvercurrentTrip: (trip: boolean) => void;
  ina219Current: number; // mA
  onTriggerLog: (message: string, type: 'info' | 'warning' | 'danger' | 'success') => void;
}

export default function PumpControlWidget({
  pumpOn,
  setPumpOn,
  pumpDurationMinutes,
  setPumpDurationMinutes,
  waterFlowRate,
  totalWaterDischarged,
  isOvercurrentTrip,
  setIsOvercurrentTrip,
  ina219Current,
  onTriggerLog
}: PumpControlWidgetProps) {
  
  const [selectedDuration, setSelectedDuration] = useState<number>(45);
  const [remainingSeconds, setRemainingSeconds] = useState<number>(45 * 60);
  const [controlMode, setControlMode] = useState<'manual' | 'auto'>('manual');
  const [moistureThreshold, setMoistureThreshold] = useState<number>(60);
  const [simulatedCurrentLimit, setSimulatedCurrentLimit] = useState<number>(800); // mA current limit

  // Synchronize timer countdown when pump is active
  useEffect(() => {
    let interval: NodeJS.Timeout | null = null;
    
    if (pumpOn && !isOvercurrentTrip) {
      interval = setInterval(() => {
        setRemainingSeconds((prev) => {
          if (prev <= 1) {
            setPumpOn(false);
            onTriggerLog('Irigasi terjadwal selesai otomatis. Pompa dimatikan.', 'success');
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    } else {
      if (interval) clearInterval(interval);
    }

    return () => {
      if (interval) clearInterval(interval);
    };
  }, [pumpOn, isOvercurrentTrip]);

  // Adjust remaining time when Selected Duration changes
  useEffect(() => {
    setRemainingSeconds(selectedDuration * 60);
    setPumpDurationMinutes(selectedDuration);
  }, [selectedDuration]);

  // Watch for simulated current exceeding the safety limit
  useEffect(() => {
    if (pumpOn && ina219Current > simulatedCurrentLimit) {
      setIsOvercurrentTrip(true);
      setPumpOn(false);
      onTriggerLog(
        `POMPA TRIP: Arus aktuator (${ina219Current} mA) melebihi batas aman (${simulatedCurrentLimit} mA). Kemungkinan sumbatan pipa!`,
        'danger'
      );
    }
  }, [ina219Current, simulatedCurrentLimit, pumpOn]);

  const handleTogglePump = () => {
    if (isOvercurrentTrip) {
      alert("Sistem terblokir akibat Overcurrent Trip. Reset proteksi arus terlebih dahulu!");
      return;
    }

    const nextState = !pumpOn;
    setPumpOn(nextState);
    
    if (nextState) {
      setRemainingSeconds(selectedDuration * 60);
      onTriggerLog(`Pompa diaktifkan manual selama ${selectedDuration} menit. Arus normal terdeteksi.`, 'info');
    } else {
      onTriggerLog('Pompa dinonaktifkan secara manual oleh pengguna.', 'warning');
    }
  };

  const handleResetTrip = () => {
    setIsOvercurrentTrip(false);
    onTriggerLog('Proteksi arus INA219 direset manual. Jalur aktuator dibersihkan.', 'success');
  };

  // Convert seconds remaining to display format
  const formatTimeRemaining = () => {
    const hours = Math.floor(remainingSeconds / 3600);
    const mins = Math.floor((remainingSeconds % 3600) / 60);
    const secs = remainingSeconds % 60;
    
    if (hours > 0) {
      return `${hours}j ${mins}m ${secs}d`;
    }
    return `${mins} menit ${secs} detik tersisa`;
  };

  const timerPercentage = (remainingSeconds / (selectedDuration * 60)) * 100;

  return (
    <div className="bg-white rounded-2xl border border-natural-border p-6 shadow-sm flex flex-col justify-between" id="pump-control-widget">
      
      {/* Header section */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6 pb-4 border-b border-natural-border">
        <div>
          <h3 className="font-display font-black text-lg text-slate-800 flex items-center gap-2">
            <Activity className="w-5 h-5 text-natural-green" />
            <span>Kontrol Manual Jarak Jauh (SOLARIRRI Web)</span>
          </h3>
          <p className="text-xs text-slate-400 mt-0.5">
            Gunakan panel ini untuk menyalakan katup solenoid air dan dinamo pompa DC 12V dari jarak jauh.
          </p>
        </div>

        {/* Operating Mode Select */}
        <div className="flex bg-natural-bg/50 p-1 rounded-xl self-start border border-natural-border/60">
          <button
            onClick={() => setControlMode('manual')}
            className={`px-3 py-1 text-xs font-semibold rounded-lg transition-all ${
              controlMode === 'manual'
                ? 'bg-white text-slate-800 shadow-sm'
                : 'text-slate-400 hover:text-slate-600'
            }`}
          >
            Manual Override
          </button>
          <button
            onClick={() => setControlMode('auto')}
            className={`px-3 py-1 text-xs font-semibold rounded-lg transition-all ${
              controlMode === 'auto'
                ? 'bg-white text-slate-800 shadow-sm'
                : 'text-slate-400 hover:text-slate-600'
            }`}
          >
            Auto Smart Mode
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        
        {/* Left Column (lg:col-span-5): Switch & Live Timer */}
        <div className="lg:col-span-5 flex flex-col items-center justify-center bg-natural-bg/40 rounded-2xl p-6 border border-natural-border">
          
          {/* Active Timer Display */}
          <div className="relative flex items-center justify-center w-40 h-40 mb-5">
            {/* Background Circle */}
            <svg className="absolute w-full h-full transform -rotate-90">
              <circle
                cx="80"
                cy="80"
                r="70"
                className="stroke-slate-200"
                strokeWidth="8"
                fill="transparent"
              />
              <circle
                cx="80"
                cy="80"
                r="70"
                className={`transition-all duration-1000 ${
                  pumpOn ? 'stroke-natural-green' : 'stroke-slate-300'
                }`}
                strokeWidth="8"
                fill="transparent"
                strokeDasharray={2 * Math.PI * 70}
                strokeDashoffset={2 * Math.PI * 70 * (1 - (pumpOn ? timerPercentage / 100 : 0))}
                strokeLinecap="round"
              />
            </svg>
            
            {/* Center Text */}
            <div className="text-center z-10 p-2">
              <Clock className={`w-6 h-6 mx-auto mb-1 ${pumpOn ? 'text-natural-green animate-spin-slow' : 'text-slate-400'}`} />
              <p className="text-[10px] uppercase font-bold tracking-widest text-slate-400 font-display">Pompa Irigasi</p>
              <p className="text-sm font-extrabold font-mono text-slate-700 mt-0.5">
                {pumpOn ? 'AKTIF' : 'MATI'}
              </p>
            </div>
          </div>

          {/* Toggle Switch */}
          <button
            id="pump-toggle-switch"
            onClick={handleTogglePump}
            className={`w-full py-3.5 px-6 rounded-xl font-display font-bold text-sm tracking-wide transition-all shadow-md flex items-center justify-center gap-2 ${
              isOvercurrentTrip
                ? 'bg-[#FDF1EA] text-[#853609] border border-[#E45C10]/20 cursor-not-allowed'
                : pumpOn
                ? 'bg-[#E45C10] hover:bg-[#C24E0E] text-white shadow-md'
                : 'bg-natural-green hover:bg-natural-green-dark text-white shadow-md'
            }`}
          >
            {pumpOn ? (
              <>
                <Square className="w-4 h-4 fill-white" />
                <span>MATIKAN POMPA SEKARANG</span>
              </>
            ) : (
              <>
                <Play className="w-4 h-4 fill-white" />
                <span>AKTIFKAN POMPA SEKARANG</span>
              </>
            )}
          </button>
        </div>

        {/* Right Column (lg:col-span-7): Parameter Tuning & Safety */}
        <div className="lg:col-span-7 space-y-4">
          
          {/* Duration Selector & Auto parameters */}
          {controlMode === 'manual' ? (
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-wider block font-display">
                Pilih Durasi Aliran Air (Menit):
              </label>
              <div className="grid grid-cols-5 gap-2">
                {[5, 15, 30, 45, 60].map((mins) => (
                  <button
                    key={mins}
                    onClick={() => {
                      if (!pumpOn) setSelectedDuration(mins);
                    }}
                    disabled={pumpOn}
                    className={`py-2 rounded-xl text-xs font-mono font-bold border transition ${
                      selectedDuration === mins
                        ? 'bg-natural-green text-white border-natural-green shadow-sm'
                        : 'bg-white hover:bg-natural-bg text-slate-600 border-natural-border disabled:opacity-50'
                    }`}
                  >
                    {mins}m
                  </button>
                ))}
              </div>
              
              {pumpOn && (
                <p className="text-xs text-natural-green font-mono font-semibold animate-pulse mt-2 flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5" />
                  <span>Pompa aktif: {formatTimeRemaining()}</span>
                </p>
              )}
            </div>
          ) : (
            <div className="bg-natural-green-light/50 p-4 rounded-2xl border border-natural-green/20 space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-xs font-bold text-natural-green-dark font-display">Target Kelembaban Tanah:</span>
                <span className="text-xs font-bold font-mono text-natural-green bg-white px-2 py-0.5 rounded border border-natural-green/20">
                  &lt; {moistureThreshold}% RH
                </span>
              </div>
              
              <input
                type="range"
                min="35"
                max="85"
                value={moistureThreshold}
                onChange={(e) => setMoistureThreshold(Number(e.target.value))}
                className="w-full accent-natural-green h-1 bg-natural-green-light rounded-lg appearance-none cursor-pointer"
              />
              <p className="text-[10px] text-slate-500 leading-normal">
                Sistem otomatis menyalakan pompa selama 15 menit jika nilai rata-rata sensor kelembaban di bawah ambang batas ini.
              </p>
            </div>
          )}

          {/* Flow Telemetry Metrics */}
          <div className="grid grid-cols-2 gap-3">
            <div className="bg-natural-bg/40 p-3 rounded-xl border border-natural-border font-mono text-xs">
              <span className="text-slate-400 text-[10px] block font-sans">Laju Aliran (Flow Rate)</span>
              <div className="flex items-center gap-1.5 mt-1">
                <Gauge className="w-4 h-4 text-natural-green" />
                <span className="font-bold text-slate-700">
                  {pumpOn ? waterFlowRate.toFixed(1) : '0.0'} L/min
                </span>
              </div>
            </div>
            
            <div className="bg-natural-bg/40 p-3 rounded-xl border border-natural-border font-mono text-xs">
              <span className="text-slate-400 text-[10px] block font-sans">Total Air Dialirkan</span>
              <div className="flex items-center gap-1.5 mt-1">
                <Droplet className="w-4 h-4 text-sky-500" />
                <span className="font-bold text-slate-700">
                  {totalWaterDischarged.toFixed(1)} Liter
                </span>
              </div>
            </div>
          </div>

          {/* Safety Protection indicator */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block font-display">
                Batas Pengaman Beban Arus:
              </span>
              <span className="text-xs font-bold font-mono text-slate-600">
                {simulatedCurrentLimit} mA
              </span>
            </div>

            <input
              type="range"
              min="400"
              max="1500"
              step="50"
              value={simulatedCurrentLimit}
              onChange={(e) => setSimulatedCurrentLimit(Number(e.target.value))}
              disabled={pumpOn}
              className="w-full accent-[#F2B635] h-1 bg-[#FEF5DF] rounded-lg appearance-none cursor-pointer disabled:opacity-50"
            />
            
            {/* Safety Indicator Text requested: "Proteksi Aktuator Aktif (INA219 Arus Normal)" */}
            <div className="flex items-center justify-between pt-1">
              {isOvercurrentTrip ? (
                <div className="flex items-center gap-1.5 text-xs text-[#E45C10] bg-[#FDF1EA] px-3 py-2 rounded-xl border border-[#E45C10]/20 w-full">
                  <AlertTriangle className="w-4 h-4 animate-bounce" />
                  <span className="font-semibold flex-1">
                    Proteksi Trip! Overcurrent terdeteksi pada dinamo.
                  </span>
                  <button
                    onClick={handleResetTrip}
                    className="bg-[#E45C10] hover:bg-[#C24E0E] text-white text-[10px] font-bold px-2 py-1 rounded"
                  >
                    RESET TRIP
                  </button>
                </div>
              ) : (
                <div className="flex items-center gap-1.5 text-xs text-natural-green-dark bg-natural-green-light px-3 py-1.5 rounded-xl border border-natural-green/20 w-full font-sans">
                  <ShieldCheck className="w-4 h-4 text-natural-green" />
                  <span className="font-medium">
                    Proteksi Aktuator Aktif (INA219 Arus Normal)
                  </span>
                </div>
              )}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}

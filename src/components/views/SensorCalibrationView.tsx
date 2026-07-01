import React, { useState } from 'react';
import { Sliders, RefreshCw, AlertTriangle, ShieldCheck, HelpCircle, Compass, CheckCircle } from 'lucide-react';
import { FieldTelemetry } from '../../types';

interface SensorCalibrationViewProps {
  telemetry: FieldTelemetry;
  setTelemetry: React.Dispatch<React.SetStateAction<FieldTelemetry>>;
  onTriggerLog: (message: string, type: 'info' | 'warning' | 'danger' | 'success') => void;
  isDriftSimulated: boolean;
  setIsDriftSimulated: (drift: boolean) => void;
}

export default function SensorCalibrationView({
  telemetry,
  setTelemetry,
  onTriggerLog,
  isDriftSimulated,
  setIsDriftSimulated
}: SensorCalibrationViewProps) {
  
  const [selectedSensor, setSelectedSensor] = useState<'sensor1' | 'sensor2'>('sensor1');
  const [dryAdc1, setDryAdc1] = useState(4095);
  const [wetAdc1, setWetAdc1] = useState(1450);
  const [dryAdc2, setDryAdc2] = useState(4095);
  const [wetAdc2, setWetAdc2] = useState(1520);
  
  const [calibrationOffset, setCalibrationOffset] = useState<number>(0);

  const activeDryAdc = selectedSensor === 'sensor1' ? dryAdc1 : dryAdc2;
  const activeWetAdc = selectedSensor === 'sensor1' ? wetAdc1 : wetAdc2;

  const currentRawAdc = selectedSensor === 'sensor1'
    ? Math.round(4095 - (telemetry.soilMoisture1 / 100) * (4095 - wetAdc1))
    : Math.round(4095 - (telemetry.soilMoisture2 / 100) * (4095 - wetAdc2));

  const handleCalibrateDry = () => {
    if (selectedSensor === 'sensor1') {
      setDryAdc1(currentRawAdc);
    } else {
      setDryAdc2(currentRawAdc);
    }
    onTriggerLog(
      `Kalibrasi Sensor: Titik Kering (Dry Reference 0%) untuk ${selectedSensor === 'sensor1' ? 'Sensor 1' : 'Sensor 2'} ditetapkan pada ADC ${currentRawAdc}.`,
      'success'
    );
  };

  const handleCalibrateWet = () => {
    if (selectedSensor === 'sensor1') {
      setWetAdc1(currentRawAdc);
    } else {
      setWetAdc2(currentRawAdc);
    }
    onTriggerLog(
      `Kalibrasi Sensor: Titik Jenuh Air (Wet Reference 100%) untuk ${selectedSensor === 'sensor1' ? 'Sensor 1' : 'Sensor 2'} ditetapkan pada ADC ${currentRawAdc}.`,
      'success'
    );
  };

  const handleToggleDrift = () => {
    const nextState = !isDriftSimulated;
    setIsDriftSimulated(nextState);
    
    if (nextState) {
      setTelemetry(prev => ({
        ...prev,
        soilMoisture2: prev.soilMoisture1 - 22.4, // create artificial drift gap
        votingStatus: 'Mismatch'
      }));
      onTriggerLog(
        `SIMULASI DRIFT: Sensor #2 disabotase dengan penumpukan karat tanah! Selisih sensor > 20% terdeteksi, Voting status dirubah ke 'Mismatch'.`,
        'danger'
      );
    } else {
      setTelemetry(prev => ({
        ...prev,
        soilMoisture2: prev.soilMoisture1 + 1.2, // return close alignment
        votingStatus: 'Valid'
      }));
      onTriggerLog(
        `Kalibrasi Dipulihkan: Selisih antar sensor normal kembali. Voting status kembali 'Valid'.`,
        'success'
      );
    }
  };

  return (
    <div className="space-y-6" id="sensor-calibration-view">
      
      {/* Overview Intro Banner */}
      <div className="bg-white rounded-2xl border border-natural-border p-5 shadow-sm">
        <h4 className="font-display font-extrabold text-base text-slate-800 flex items-center gap-2">
          <Compass className="w-5 h-5 text-natural-green" />
          <span>Kalibrasi Sensor Kelembaban Kapasitif v2.0</span>
        </h4>
        <p className="text-xs text-slate-400 mt-1 leading-relaxed">
          Sensor kelembaban tanah kapasitif membutuhkan kalibrasi berkala agar terhindar dari bias mineralisasi pupuk atau oksidasi probe logam.
          Gunakan panel di bawah untuk melakukan pemetaan nilai tegangan Analog-to-Digital Converter (ADC) 12-Bit ke persentase kelembaban cabai.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left column (col-span-7) Calibration tools */}
        <div className="lg:col-span-7 bg-white rounded-2xl border border-natural-border p-5 shadow-sm space-y-4">
          <div className="flex items-center justify-between border-b border-slate-50 pb-3">
            <span className="text-xs font-bold text-slate-800 uppercase tracking-wider font-display">
              Pilih Node Sensor Fisik:
            </span>

            <div className="flex bg-natural-bg/50 p-1 rounded-xl border border-natural-border/60">
              <button
                onClick={() => setSelectedSensor('sensor1')}
                className={`px-3 py-1 text-xs font-bold rounded-lg transition ${
                  selectedSensor === 'sensor1' ? 'bg-white text-slate-800 shadow-sm' : 'text-slate-400'
                }`}
              >
                Sensor #1 (Barat)
              </button>
              <button
                onClick={() => setSelectedSensor('sensor2')}
                className={`px-3 py-1 text-xs font-bold rounded-lg transition ${
                  selectedSensor === 'sensor2' ? 'bg-white text-slate-800 shadow-sm' : 'text-slate-400'
                }`}
              >
                Sensor #2 (Timur)
              </button>
            </div>
          </div>

          {/* Current Live ADC Visual */}
          <div className="bg-natural-sidebar text-white p-5 rounded-xl border border-natural-sidebar-active/30 space-y-3 font-mono">
            <div className="flex justify-between items-center text-xs text-natural-sidebar-text/70">
              <span>LIVE OUTPUT ADC (12-bit)</span>
              <span className="flex items-center gap-1.5 text-natural-green animate-pulse text-[10px] font-bold">
                <span className="w-1.5 h-1.5 bg-natural-green rounded-full" />
                STREAMING
              </span>
            </div>

            <div className="flex items-baseline gap-2 justify-center py-4">
              <span className="text-4xl font-black text-white">{currentRawAdc}</span>
              <span className="text-natural-sidebar-text/50 text-sm">/ 4095 ADC</span>
            </div>

            {/* progress indicator */}
            <div className="h-2 w-full bg-natural-sidebar-active/50 rounded-full overflow-hidden">
              <div 
                className="h-full bg-natural-green" 
                style={{ width: `${(currentRawAdc / 4095) * 100}%` }} 
              />
            </div>

            <div className="flex justify-between text-[10px] text-slate-500 pt-1">
              <span>Basah (100%): {activeWetAdc}</span>
              <span>Kering (0%): {activeDryAdc}</span>
            </div>
          </div>

          {/* Calibration buttons */}
          <div className="grid grid-cols-2 gap-3">
            <button
              onClick={handleCalibrateDry}
              className="py-3 bg-natural-bg/40 hover:bg-natural-border/60 text-slate-700 border border-natural-border rounded-xl text-xs font-bold transition font-display flex flex-col items-center justify-center gap-1"
            >
              <span className="text-[10px] text-slate-400 font-mono">Dry Reference</span>
              <span>Set Kering (0%)</span>
            </button>
            
            <button
              onClick={handleCalibrateWet}
              className="py-3 bg-natural-bg/40 hover:bg-natural-border/60 text-slate-700 border border-natural-border rounded-xl text-xs font-bold transition font-display flex flex-col items-center justify-center gap-1"
            >
              <span className="text-[10px] text-slate-400 font-mono">Wet Reference</span>
              <span>Set Basah (100%)</span>
            </button>
          </div>
        </div>

        {/* Right column (col-span-5) Mismatch generator & helpers */}
        <div className="lg:col-span-5 bg-white rounded-2xl border border-natural-border p-5 shadow-sm space-y-4">
          <div>
            <h4 className="font-display font-extrabold text-base text-slate-800 flex items-center gap-2">
              <span>Pengujian Kegagalan Sensor</span>
            </h4>
            <p className="text-xs text-slate-400 mt-0.5">
              Uji ketangguhan algoritma Dual-Sensor Voting dalam menolak anomali pembacaan tanah yang rusak.
            </p>
          </div>

          <div className={`p-4 rounded-xl border transition-all ${
            isDriftSimulated 
              ? 'border-[#E45C10]/20 bg-[#FDF1EA] text-[#853609]' 
              : 'border-natural-border bg-natural-bg/40 text-slate-600'
          }`}>
            <div className="flex items-start gap-3">
              <AlertTriangle className={`w-5 h-5 shrink-0 mt-0.5 ${isDriftSimulated ? 'text-[#E45C10]' : 'text-slate-400'}`} />
              <div className="space-y-1">
                <h5 className="text-xs font-bold">Simulasikan Penyimpangan Sensor (Sensor Drift)</h5>
                <p className="text-[11px] text-slate-400 leading-relaxed">
                  Saat diaktifkan, Sensor #2 akan membaca 22% lebih kering daripada Sensor #1 untuk mensimulasikan penumpukan residu atau kelonggaran posisi probe.
                </p>
              </div>
            </div>

            <div className="mt-4 flex justify-end">
              <button
                id="sensor-drift-toggle"
                onClick={handleToggleDrift}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition flex items-center gap-1 ${
                  isDriftSimulated
                    ? 'bg-[#E45C10] hover:bg-[#C24E0E] text-white shadow-md shadow-orange-950/10'
                    : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-50'
                }`}
              >
                <RefreshCw className={`w-3.5 h-3.5 ${isDriftSimulated ? 'animate-spin' : ''}`} />
                <span>{isDriftSimulated ? 'Hentikan Simulasi Drift' : 'Simulasikan Drift'}</span>
              </button>
            </div>
          </div>

          <div className="h-px bg-slate-100" />

          {/* Precision voting description */}
          <div className="space-y-2">
            <span className="text-[11px] font-bold text-slate-400 uppercase tracking-widest font-mono">
              Fungsi Voting SOLARIRRI:
            </span>
            <p className="text-[11px] text-slate-500 leading-relaxed font-sans">
              Algoritma voting internal membandingkan delta (|Sensor1 - Sensor2|).
              Jika selisih &lt; 15%, sistem menetapkan status <strong>Valid</strong> dan mengambil rata-rata murni.
              Jika selisih &gt; 15%, status menjadi <strong>Mismatch</strong> dan notifikasi disebarkan ke Telegram.
            </p>
          </div>
        </div>

      </div>
    </div>
  );
}

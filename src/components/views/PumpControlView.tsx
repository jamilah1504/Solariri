import React, { useState } from 'react';
import { Activity, Clock, Sliders, ShieldAlert, Cpu, Calendar, Power, RefreshCw, Gauge } from 'lucide-react';
import PumpControlWidget from '../PumpControlWidget';

interface PumpControlViewProps {
  pumpOn: boolean;
  setPumpOn: (on: boolean) => void;
  pumpDurationMinutes: number;
  setPumpDurationMinutes: (minutes: number) => void;
  waterFlowRate: number;
  totalWaterDischarged: number;
  isOvercurrentTrip: boolean;
  setIsOvercurrentTrip: (trip: boolean) => void;
  ina219Current: number;
  onTriggerLog: (message: string, type: 'info' | 'warning' | 'danger' | 'success') => void;
}

export default function PumpControlView({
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
}: PumpControlViewProps) {
  
  const [schedules, setSchedules] = useState([
    { id: 1, name: 'Penyiraman Pagi', time: '06:30', duration: 30, active: true, days: 'Sen, Sel, Rab, Kam, Jum, Sab, Min' },
    { id: 2, name: 'Siklus Dingin Siang', time: '13:00', duration: 15, active: false, days: 'Sen, Rab, Jum' },
    { id: 3, name: 'Penyiraman Sore', time: '17:00', duration: 25, active: true, days: 'Sen, Sel, Rab, Kam, Jum, Sab, Min' },
  ]);

  const [solenoidCoilTemp, setSolenoidCoilTemp] = useState(28.5); // °C
  const [solenoidResistance, setSolenoidResistance] = useState(12.2); // Ohms

  const handleToggleSchedule = (id: number) => {
    setSchedules(prev => prev.map(s => {
      if (s.id === id) {
        const nextState = !s.active;
        onTriggerLog(`Jadwal otomatis '${s.name}' ${nextState ? 'diaktifkan' : 'dinonaktifkan'}.`, nextState ? 'success' : 'warning');
        return { ...s, active: nextState };
      }
      return s;
    }));
  };

  return (
    <div className="space-y-6" id="pump-control-view">
      
      {/* Primary Pump Widget */}
      <PumpControlWidget
        pumpOn={pumpOn}
        setPumpOn={setPumpOn}
        pumpDurationMinutes={pumpDurationMinutes}
        setPumpDurationMinutes={setPumpDurationMinutes}
        waterFlowRate={waterFlowRate}
        totalWaterDischarged={totalWaterDischarged}
        isOvercurrentTrip={isOvercurrentTrip}
        setIsOvercurrentTrip={setIsOvercurrentTrip}
        ina219Current={ina219Current}
        onTriggerLog={onTriggerLog}
      />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Scheduler Dashboard */}
        <div className="bg-white rounded-2xl border border-natural-border p-5 shadow-sm space-y-4">
          <div>
            <h4 className="font-display font-extrabold text-base text-slate-800 flex items-center gap-2">
              <Calendar className="w-5 h-5 text-natural-green" />
              <span>Jadwal Penyiraman Otomatis (RTC Sync)</span>
            </h4>
            <p className="text-xs text-slate-400 mt-0.5">
              Katup solenoid akan terbuka secara berkala pada jam tertentu jika kelembaban tanah di bawah ambang batas.
            </p>
          </div>

          <div className="space-y-3">
            {schedules.map((sched) => (
              <div
                key={sched.id}
                className={`p-4 rounded-xl border transition-all ${
                  sched.active
                    ? 'border-natural-green/20 bg-natural-green-light/10'
                    : 'border-natural-border bg-natural-bg/40 opacity-60'
                }`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className={`p-2 rounded-lg ${sched.active ? 'bg-natural-green text-white' : 'bg-slate-200 text-slate-500'}`}>
                      <Clock className="w-4 h-4" />
                    </div>
                    <div>
                      <h5 className="text-xs font-bold text-slate-800">{sched.name}</h5>
                      <p className="text-[10px] text-slate-400 font-mono mt-0.5">{sched.days}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-4">
                    <div className="text-right font-mono">
                      <p className="text-sm font-bold text-slate-700">{sched.time}</p>
                      <p className="text-[9px] text-slate-400">{sched.duration} menit</p>
                    </div>

                    {/* Toggle Button */}
                    <button
                      onClick={() => handleToggleSchedule(sched.id)}
                      className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${
                        sched.active ? 'bg-natural-green' : 'bg-slate-200'
                      }`}
                    >
                      <span
                        className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out ${
                          sched.active ? 'translate-x-5' : 'translate-x-0'
                        }`}
                      />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Solenoid & Actuator Diagnostic Bench */}
        <div className="bg-white rounded-2xl border border-natural-border p-5 shadow-sm space-y-4">
          <div>
            <h4 className="font-display font-extrabold text-base text-slate-800 flex items-center gap-2">
              <Cpu className="w-5 h-5 text-natural-green" />
              <span>Solenoid Valve Diagnostic Bench</span>
            </h4>
            <p className="text-xs text-slate-400 mt-0.5">
              Pemeriksaan impedansi dinamis dan termal kumparan induksi katup 12V DC.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="bg-natural-bg/40 p-4 rounded-xl border border-natural-border space-y-1">
              <p className="text-[10px] text-slate-400 font-sans">Solenoid Coil Temp</p>
              <p className="text-xl font-bold font-mono text-slate-800">
                {(pumpOn ? solenoidCoilTemp + 4.2 : solenoidCoilTemp).toFixed(1)} °C
              </p>
              <p className="text-[9px] text-natural-green font-sans font-bold">Kategori: Optimal (Batas 85°C)</p>
            </div>

            <div className="bg-natural-bg/40 p-4 rounded-xl border border-natural-border space-y-1">
              <p className="text-[10px] text-slate-400 font-sans">Coil Impedance</p>
              <p className="text-xl font-bold font-mono text-slate-800">
                {(isOvercurrentTrip ? solenoidResistance / 3 : solenoidResistance).toFixed(1)} Ω
              </p>
              <p className="text-[9px] text-slate-500 font-sans font-bold">Resistansi normal dinamo</p>
            </div>
          </div>

          <div className="bg-natural-bg/40 p-3.5 rounded-xl border border-natural-border text-xs text-slate-500 font-mono space-y-2">
            <div className="flex justify-between">
              <span>Dynamic Voltage Drop:</span>
              <span className="font-bold text-slate-700">{pumpOn ? '0.45 V' : '0.00 V'}</span>
            </div>
            <div className="flex justify-between">
              <span>Pulse Width Mod (PWM):</span>
              <span className="font-bold text-slate-700">{pumpOn ? '255 (Full On)' : '0 (Off)'}</span>
            </div>
            <div className="flex justify-between">
              <span>Solenoid Relay Status:</span>
              <span className={`font-bold ${pumpOn ? 'text-natural-green' : 'text-slate-400'}`}>
                {pumpOn ? 'Energized (On)' : 'De-energized (Off)'}
              </span>
            </div>
          </div>

          <div className="flex gap-2">
            <button
              onClick={() => {
                alert("Self-test solenoid dimulai... Hambatan kumparan 12.2 Ohm (Normal). Voltase pemicu 12.04 V.");
                onTriggerLog("Sistem diagnostik: Memulai self-test solenoid. Hasil: NORMAL.", "success");
              }}
              className="w-full py-2.5 bg-natural-bg hover:bg-natural-border/60 text-slate-700 rounded-xl text-xs font-semibold font-display transition flex items-center justify-center gap-1.5 border border-natural-border/30"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span>Mulai Diagnostik Mandiri</span>
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}

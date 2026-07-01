import React, { useState } from 'react';
import { Zap, Battery, Sun, Cpu, Sliders, ShieldCheck, HelpCircle, Activity, Play } from 'lucide-react';
import { FieldTelemetry } from '../../types';

interface EnergyMonitoringViewProps {
  telemetry: FieldTelemetry;
  onTriggerLog: (message: string, type: 'info' | 'warning' | 'danger' | 'success') => void;
}

export default function EnergyMonitoringView({ telemetry, onTriggerLog }: EnergyMonitoringViewProps) {
  
  const [batteryTemp, setBatteryTemp] = useState(26.8); // °C
  const [chargingCutoff, setChargingCutoff] = useState(14.4); // V max cutoff
  const [isCellBalanceActive, setIsCellBalanceActive] = useState(true);

  // Simulated 4S LiFePO4 cell voltages adding up to total battery block
  const cell1 = 3.305 + (telemetry.batterySoc - 85) * 0.003;
  const cell2 = 3.298 + (telemetry.batterySoc - 85) * 0.003;
  const cell3 = 3.301 + (telemetry.batterySoc - 85) * 0.003;
  const cell4 = 3.304 + (telemetry.batterySoc - 85) * 0.003;

  const totalVoltage = cell1 + cell2 + cell3 + cell4;

  const handleToggleBalancing = () => {
    setIsCellBalanceActive(!isCellBalanceActive);
    onTriggerLog(
      `Penyetelan Balancer Baterai: Mode penyeimbang sel otomatis ${!isCellBalanceActive ? 'AKTIF' : 'NONAKTIF'}.`,
      !isCellBalanceActive ? 'success' : 'warning'
    );
  };

  return (
    <div className="space-y-6" id="energy-monitoring-view">
      
      {/* Upper overview summary cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        
        {/* Solar Panel Power Card */}
        <div className="bg-white rounded-2xl border border-natural-border p-5 shadow-sm flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="bg-[#FEF5DF] p-3 rounded-xl text-[#B8850F]">
              <Sun className="w-6 h-6 animate-spin-slow" />
            </div>
            <div>
              <p className="text-xs text-slate-400 font-sans">Panel Surya Input</p>
              <p className="text-xl font-bold font-mono text-slate-800">{telemetry.solarPower.toFixed(1)} W</p>
              <p className="text-[10px] text-natural-green font-bold uppercase tracking-wider mt-0.5 font-mono">
                {telemetry.solarPower > 0 ? 'MPPT Charging' : 'Idle'}
              </p>
            </div>
          </div>
          <div className="text-right">
            <span className="text-[10px] font-mono text-[#B8850F] bg-[#FEF9EC] px-1.5 py-0.5 rounded border border-[#F2B635]/20">
              18V 100WP
            </span>
          </div>
        </div>

        {/* Battery SOC Card */}
        <div className="bg-white rounded-2xl border border-natural-border p-5 shadow-sm flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="bg-natural-green-light p-3 rounded-xl text-natural-green">
              <Battery className="w-6 h-6" />
            </div>
            <div>
              <p className="text-xs text-slate-400 font-sans">Cadangan Baterai LiFePO4</p>
              <p className="text-xl font-bold font-mono text-slate-800">{telemetry.batterySoc}%</p>
              <p className="text-[10px] text-slate-500 mt-0.5 font-mono">{totalVoltage.toFixed(2)} V Block</p>
            </div>
          </div>
          <div className="text-right">
            <span className="text-[10px] font-mono text-natural-green bg-natural-green-light px-1.5 py-0.5 rounded border border-natural-green/20">
              4S 12Ah
            </span>
          </div>
        </div>

        {/* Load Consumption Card */}
        <div className="bg-white rounded-2xl border border-natural-border p-5 shadow-sm flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="bg-[#FDF1EA] p-3 rounded-xl text-[#E45C10]">
              <Zap className="w-6 h-6" />
            </div>
            <div>
              <p className="text-xs text-slate-400 font-sans">Beban Pompa & Sistem</p>
              <p className="text-xl font-bold font-mono text-slate-800">
                {(telemetry.pumpPower + 2.4).toFixed(1)} W
              </p>
              <p className="text-[10px] text-[#E45C10] font-bold mt-0.5 font-mono">
                {telemetry.pumpPower > 0 ? 'POMPA RUNNING' : 'SYSTEM STANDBY'}
              </p>
            </div>
          </div>
          <div className="text-right">
            <span className="text-[10px] font-mono text-[#E45C10] bg-[#FDF1EA] px-1.5 py-0.5 rounded border border-[#E45C10]/20">
              INA219
            </span>
          </div>
        </div>

      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left column (lg:col-span-7): Battery balancer status */}
        <div className="lg:col-span-7 bg-white rounded-2xl border border-natural-border p-5 shadow-sm space-y-4">
          <div className="flex items-center justify-between flex-wrap gap-2">
            <div>
              <h4 className="font-display font-extrabold text-base text-slate-800 flex items-center gap-2">
                <Battery className="w-5 h-5 text-natural-green" />
                <span>LiFePO4 Cell Balancer Matrix (4S configuration)</span>
              </h4>
              <p className="text-xs text-slate-400 mt-0.5">
                Pemantauan voltase sel individu guna mencegah over-charge dan over-discharge pada baterai lithium besi fosfat.
              </p>
            </div>

            <button
              onClick={handleToggleBalancing}
              className={`px-3 py-1 text-xs font-semibold rounded-lg transition border ${
                isCellBalanceActive
                  ? 'bg-natural-green-light text-natural-green border-natural-green/20'
                  : 'bg-natural-bg/40 text-slate-500 border-natural-border'
              }`}
            >
              {isCellBalanceActive ? 'Auto Balancing ON' : 'Balancer OFF'}
            </button>
          </div>

          {/* Cell block grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {[
              { label: 'Sel #1', volt: cell1, status: 'Balanced' },
              { label: 'Sel #2', volt: cell2, status: 'Balanced' },
              { label: 'Sel #3', volt: cell3, status: 'Balanced' },
              { label: 'Sel #4', volt: cell4, status: 'Balanced' },
            ].map((cell, idx) => (
              <div key={idx} className="bg-natural-bg/40 p-3.5 rounded-xl border border-natural-border space-y-2">
                <div className="flex justify-between items-center text-[10px] font-bold text-slate-400">
                  <span>{cell.label}</span>
                  <span className="text-natural-green font-mono">OK</span>
                </div>
                <p className="text-lg font-black font-mono text-slate-800">{cell.volt.toFixed(3)}V</p>
                
                {/* Visual bar graph */}
                <div className="h-1.5 w-full bg-natural-bg rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-natural-green" 
                    style={{ width: `${((cell.volt - 2.8) / (3.6 - 2.8)) * 100}%` }} 
                  />
                </div>
              </div>
            ))}
          </div>

          <div className="bg-natural-bg/40 p-4 rounded-xl border border-natural-border text-xs text-slate-500 space-y-2 font-mono">
            <div className="flex justify-between">
              <span>Standard Deviation Sel (Drift):</span>
              <span className="font-bold text-natural-green">0.007 V (Optimal)</span>
            </div>
            <div className="flex justify-between">
              <span>Suhu Battery Pack:</span>
              <span className="font-bold text-slate-700">{batteryTemp.toFixed(1)} °C</span>
            </div>
            <div className="flex justify-between">
              <span>Total Siklus Pengisian (Cycle Count):</span>
              <span className="font-bold text-slate-700">142 Cycles</span>
            </div>
          </div>
        </div>

        {/* Right column (lg:col-span-5): MPPT Tracking controller config */}
        <div className="lg:col-span-5 bg-white rounded-2xl border border-natural-border p-5 shadow-sm space-y-4">
          <div>
            <h4 className="font-display font-extrabold text-base text-slate-800 flex items-center gap-2">
              <Cpu className="w-5 h-5 text-natural-green" />
              <span>Smart MPPT Charging Parameters</span>
            </h4>
            <p className="text-xs text-slate-400 mt-0.5">
              Optimalkan konversi daya solar panel menggunakan penjejak titik daya maksimum (MPPT).
            </p>
          </div>

          {/* Slider threshold voltage */}
          <div className="space-y-2">
            <div className="flex justify-between text-xs">
              <span className="font-semibold text-slate-500 font-sans">Batas Atas Proteksi Pengisian:</span>
              <span className="font-mono font-bold text-slate-700">{chargingCutoff.toFixed(1)} V</span>
            </div>
            <input
              type="range"
              min="13.8"
              max="14.8"
              step="0.1"
              value={chargingCutoff}
              onChange={(e) => setChargingCutoff(Number(e.target.value))}
              className="w-full h-1 bg-[#FEF5DF] rounded-lg appearance-none cursor-pointer accent-[#F2B635]"
            />
            <p className="text-[10px] text-slate-400">
              Menghentikan pengisian panel surya jika tegangan total 4 sel mencapai {chargingCutoff.toFixed(1)}V untuk memperpanjang usia LiFePO4.
            </p>
          </div>

          <div className="h-px bg-slate-100" />

          {/* Tracking diagnostic status */}
          <div className="space-y-2 text-xs">
            <span className="font-semibold text-slate-500 font-sans uppercase tracking-wider text-[10px] block">
              Status Operasional Penjejak:
            </span>

            <div className="space-y-2">
              <div className="flex items-center justify-between p-2.5 bg-natural-bg/40 rounded-lg border border-natural-border font-mono text-[11px]">
                <span className="text-slate-500">MPPT Duty Cycle:</span>
                <span className="font-bold text-slate-800">{telemetry.solarPower > 0 ? '78.5%' : '0.0%'}</span>
              </div>
              
              <div className="flex items-center justify-between p-2.5 bg-natural-bg/40 rounded-lg border border-natural-border font-mono text-[11px]">
                <span className="text-slate-500">Solar Panel Voltage (Voc):</span>
                <span className="font-bold text-slate-800">{telemetry.solarPower > 0 ? '19.4 V' : '1.2 V'}</span>
              </div>

              <div className="flex items-center justify-between p-2.5 bg-natural-bg/40 rounded-lg border border-natural-border font-mono text-[11px]">
                <span className="text-slate-500">MPPT Algorithm:</span>
                <span className="font-bold text-natural-green">Perturb & Observe (P&O)</span>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}

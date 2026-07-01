import React, { useState } from 'react';
import { Settings, Save, Send, ShieldAlert, Cpu, HelpCircle, Sliders, CheckCircle } from 'lucide-react';

interface SettingsViewProps {
  onTriggerLog: (message: string, type: 'info' | 'warning' | 'danger' | 'success', channel?: 'System' | 'Telegram' | 'SMS') => void;
  simulationInterval: number;
  setSimulationInterval: (interval: number) => void;
  isSimulationActive: boolean;
  setIsSimulationActive: (active: boolean) => void;
}

export default function SettingsView({
  onTriggerLog,
  simulationInterval,
  setSimulationInterval,
  isSimulationActive,
  setIsSimulationActive
}: SettingsViewProps) {
  
  const [telegramToken, setTelegramToken] = useState('625940381:AAF_jNqX...');
  const [telegramChatId, setTelegramChatId] = useState('-10018593402');
  const [latitude, setLatitude] = useState('-7.2504'); // Java, Indonesia (Chili farm zone)
  const [longitude, setLongitude] = useState('112.7508');
  
  const [notifyOnDry, setNotifyOnDry] = useState(true);
  const [notifyOnLowBattery, setNotifyOnLowBattery] = useState(true);
  const [notifyOnSolenoidTrip, setNotifyOnSolenoidTrip] = useState(true);

  const handleSaveSettings = (e: React.FormEvent) => {
    e.preventDefault();
    onTriggerLog('Sistem: Konfigurasi baru berhasil disimpan ke EEPROM ESP32.', 'success');
    alert("Semua konfigurasi berhasil disimpan ke sistem local storage & EEPROM!");
  };

  const handleTestTelegram = () => {
    onTriggerLog(
      'Telegram Test: Halo Pak Alya! Sistem web SOLARIRRI terkoneksi dengan sukses ke API Bot Telegram.',
      'success',
      'Telegram'
    );
    alert("Pesan uji coba terkirim! Periksa panel notifikasi bell atau log.");
  };

  return (
    <div className="space-y-6" id="settings-view">
      
      <form onSubmit={handleSaveSettings} className="space-y-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          
          {/* Left Column (col-span-7) Settings forms */}
          <div className="lg:col-span-7 bg-white rounded-2xl border border-natural-border p-5 shadow-sm space-y-5">
            <div className="flex items-center gap-2 border-b border-slate-50 pb-3">
              <Settings className="w-5 h-5 text-natural-green" />
              <h4 className="font-display font-extrabold text-base text-slate-800">
                Konfigurasi Parameter SOLARIRRI
              </h4>
            </div>

            {/* Telegram details */}
            <div className="space-y-3">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest font-mono block">
                Integrasi Bot Notifikasi Telegram (Telegram Gateway)
              </span>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="block text-xs font-semibold text-slate-500">Telegram Bot API Token</label>
                  <input
                    type="password"
                    value={telegramToken}
                    onChange={(e) => setTelegramToken(e.target.value)}
                    className="w-full text-xs p-2 bg-natural-bg/40 border border-natural-border rounded-lg focus:outline-none focus:ring-1 focus:ring-natural-green font-mono"
                  />
                </div>

                <div className="space-y-1">
                  <label className="block text-xs font-semibold text-slate-500">Target Chat / Group ID</label>
                  <input
                    type="text"
                    value={telegramChatId}
                    onChange={(e) => setTelegramChatId(e.target.value)}
                    className="w-full text-xs p-2 bg-natural-bg/40 border border-natural-border rounded-lg focus:outline-none focus:ring-1 focus:ring-natural-green font-mono"
                  />
                </div>
              </div>

              <div className="flex justify-end">
                <button
                  type="button"
                  id="test-telegram-btn"
                  onClick={handleTestTelegram}
                  className="px-3 py-1.5 rounded-lg border border-indigo-200 bg-indigo-50 hover:bg-indigo-100 text-indigo-800 text-[11px] font-semibold transition flex items-center gap-1.5"
                >
                  <Send className="w-3 h-3" />
                  <span>Kirim Pesan Tes Telegram</span>
                </button>
              </div>
            </div>

            <div className="h-px bg-slate-100" />

            {/* Geographic positioning */}
            <div className="space-y-3">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest font-mono block">
                Posisi Koordinat Lahan (Evapotranspirasi Albedo)
              </span>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="block text-xs font-semibold text-slate-500">Garis Lintang (Latitude)</label>
                  <input
                    type="text"
                    value={latitude}
                    onChange={(e) => setLatitude(e.target.value)}
                    className="w-full text-xs p-2 bg-natural-bg/40 border border-natural-border rounded-lg focus:outline-none focus:ring-1 focus:ring-natural-green font-mono"
                  />
                </div>

                <div className="space-y-1">
                  <label className="block text-xs font-semibold text-slate-500">Garis Bujur (Longitude)</label>
                  <input
                    type="text"
                    value={longitude}
                    onChange={(e) => setLongitude(e.target.value)}
                    className="w-full text-xs p-2 bg-natural-bg/40 border border-natural-border rounded-lg focus:outline-none focus:ring-1 focus:ring-natural-green font-mono"
                  />
                </div>
              </div>
            </div>

            <div className="h-px bg-slate-100" />

            {/* Notification triggers checkbox */}
            <div className="space-y-3">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest font-mono block">
                Pemicu Notifikasi Telegram Otomatis
              </span>

              <div className="space-y-2">
                <label className="flex items-center gap-2.5 text-xs text-slate-600 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={notifyOnDry}
                    onChange={(e) => setNotifyOnDry(e.target.checked)}
                    className="accent-natural-green rounded"
                  />
                  <span>Kirim peringatan jika kelembaban di bawah 45% (Tanah Kering)</span>
                </label>

                <label className="flex items-center gap-2.5 text-xs text-slate-600 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={notifyOnLowBattery}
                    onChange={(e) => setNotifyOnLowBattery(e.target.checked)}
                    className="accent-natural-green rounded"
                  />
                  <span>Kirim peringatan jika kapasitas baterai LiFePO4 &lt; 20%</span>
                </label>

                <label className="flex items-center gap-2.5 text-xs text-slate-600 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={notifyOnSolenoidTrip}
                    onChange={(e) => setNotifyOnSolenoidTrip(e.target.checked)}
                    className="accent-natural-green rounded"
                  />
                  <span>Kirim peringatan jika terdeteksi overcurrent trip pada katup solenoid</span>
                </label>
              </div>
            </div>

            <div className="flex justify-end pt-3">
              <button
                type="submit"
                id="save-settings-btn"
                className="px-5 py-2.5 rounded-xl bg-natural-green hover:bg-natural-green-dark text-white font-display font-bold text-xs shadow-md shadow-natural-sidebar-active/10 flex items-center gap-2 transition"
              >
                <Save className="w-4 h-4" />
                <span>Simpan Konfigurasi</span>
              </button>
            </div>
          </div>

          {/* Right Column (col-span-5) Simulator Core Tuning */}
          <div className="lg:col-span-5 bg-white rounded-2xl border border-natural-border p-5 shadow-sm space-y-4">
            <div className="flex items-center gap-2 border-b border-slate-50 pb-3">
              <Cpu className="w-5 h-5 text-[#F2B635]" />
              <h4 className="font-display font-extrabold text-base text-slate-800">
                Core Simulation Engine
              </h4>
            </div>

            <p className="text-xs text-slate-400 leading-relaxed">
              Sesuaikan laju penyimpangan sensor dalam simulator guna meninjau performa antarmuka grafis (UI) serta grafik tren secara real-time.
            </p>

            <div className="p-4 rounded-xl bg-natural-bg/40 border border-natural-border space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-slate-600">Simulasi Fluktuasi Aktif</span>
                
                <button
                  type="button"
                  onClick={() => {
                    setIsSimulationActive(!isSimulationActive);
                    onTriggerLog(`Simulator: Fluktuasi nilai sensor ${!isSimulationActive ? 'DIPUTAR' : 'DIJEDA'}.`, !isSimulationActive ? 'success' : 'warning');
                  }}
                  className={`px-3 py-1 rounded-lg text-xs font-bold transition border ${
                    isSimulationActive
                      ? 'bg-natural-green-light text-natural-green border-natural-green/20'
                      : 'bg-slate-200 text-slate-600 border-slate-300'
                  }`}
                >
                  {isSimulationActive ? 'Running' : 'Paused'}
                </button>
              </div>

              <div className="space-y-2">
                <div className="flex justify-between text-xs font-mono text-slate-500">
                  <span>Frekuensi Refresh:</span>
                  <span className="font-bold text-slate-800">Setiap {simulationInterval} detik</span>
                </div>
                <input
                  type="range"
                  min="2"
                  max="15"
                  step="1"
                  value={simulationInterval}
                  onChange={(e) => setSimulationInterval(Number(e.target.value))}
                  className="w-full h-1 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-natural-green"
                />
              </div>
            </div>

            <div className="bg-natural-bg/40 p-4 rounded-xl border border-natural-border space-y-2">
              <h5 className="text-xs font-bold text-slate-700">Modul Jaringan LoRa Mesh</h5>
              <div className="grid grid-cols-2 gap-2 text-[11px] font-mono text-slate-500">
                <div>Gateway RSSI:</div>
                <div className="font-bold text-natural-green text-right">-62 dBm (Sangat Baik)</div>
                <div>Node Packet Success:</div>
                <div className="font-bold text-slate-700 text-right">99.82%</div>
                <div>Frekuensi Radio:</div>
                <div className="font-bold text-slate-700 text-right">915.0 MHz (ISM)</div>
              </div>
            </div>
          </div>

        </div>
      </form>
    </div>
  );
}

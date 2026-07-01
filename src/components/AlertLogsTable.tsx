import React, { useState } from 'react';
import {
  FileText,
  Search,
  Filter,
  Send,
  AlertTriangle,
  Info,
  CheckCircle,
  AlertCircle,
  PlusCircle,
  RefreshCw,
  Trash2
} from 'lucide-react';
import { SystemLog } from '../types';

interface AlertLogsTableProps {
  logs: SystemLog[];
  onTriggerLog: (message: string, type: 'info' | 'warning' | 'danger' | 'success', channel?: 'System' | 'Telegram' | 'SMS') => void;
  onClearLogs: () => void;
}

export default function AlertLogsTable({ logs, onTriggerLog, onClearLogs }: AlertLogsTableProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [filterType, setFilterType] = useState<string>('all');
  const [filterChannel, setFilterChannel] = useState<string>('all');

  // Simulated alerts presets for testing the Telegram integration
  const alertPresets = [
    {
      msg: 'Node ESP32-MAC-A001: Masalah Tanah Kering (25%) - Notifikasi dikirim ke Telegram',
      type: 'danger' as const,
      chan: 'Telegram' as const
    },
    {
      msg: 'Koneksi Gateway LoRa berhasil dipulihkan dengan kekuatan sinyal RSSI -58 dBm.',
      type: 'success' as const,
      chan: 'System' as const
    },
    {
      msg: 'Suhu baterai LiFePO4 terdeteksi 38.5°C - Kategori aman namun mendekati ambang batas penguapan.',
      type: 'warning' as const,
      chan: 'System' as const
    },
    {
      msg: 'Irigasi mikro dimulai otomatis untuk menjaga kelembaban agar tidak jatuh di bawah 55%.',
      type: 'info' as const,
      chan: 'Telegram' as const
    },
    {
      msg: 'Peringatan Curah Hujan Tinggi: Katup solenoid otomatis menghentikan penyiraman.',
      type: 'warning' as const,
      chan: 'Telegram' as const
    },
  ];

  const handleSimulatePresetAlert = () => {
    const randomIndex = Math.floor(Math.random() * alertPresets.length);
    const preset = alertPresets[randomIndex];
    onTriggerLog(preset.msg, preset.type, preset.chan);
  };

  // Filter logs based on search query, type, and channel
  const filteredLogs = logs.filter((log) => {
    const matchesSearch = log.message.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          log.node.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesType = filterType === 'all' || log.type === filterType;
    const matchesChannel = filterChannel === 'all' || log.channel === filterChannel;
    
    return matchesSearch && matchesType && matchesChannel;
  });

  const badgeStyles = {
    info: 'bg-blue-50 text-blue-700 border-blue-100',
    success: 'bg-natural-green-light text-natural-green border-natural-green/20',
    warning: 'bg-[#FEF9EC] text-[#B8850F] border-[#F2B635]/30',
    danger: 'bg-[#FDF1EA] text-[#E45C10] border-[#E45C10]/30',
  };

  const iconComponents = {
    info: <Info className="w-3.5 h-3.5 text-blue-500" />,
    success: <CheckCircle className="w-3.5 h-3.5 text-natural-green" />,
    warning: <AlertTriangle className="w-3.5 h-3.5 text-[#B8850F]" />,
    danger: <AlertCircle className="w-3.5 h-3.5 text-[#E45C10]" />,
  };

  return (
    <div className="bg-white rounded-2xl border border-natural-border p-5 shadow-sm" id="alert-logs-section">
      
      {/* Upper header action area */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-5">
        <div>
          <h3 className="font-display font-black text-lg text-slate-800 flex items-center gap-2">
            <FileText className="w-5 h-5 text-natural-green" />
            <span>Riwayat Log Sistem & Notifikasi Telegram</span>
          </h3>
          <p className="text-xs text-slate-400 mt-0.5">
            Berikut adalah catatan aktivitas mikrokontroler ESP32, detektor kegagalan sensor, dan pesan Telegram terkirim.
          </p>
        </div>

        {/* Simulator & Clear triggers */}
        <div className="flex flex-wrap items-center gap-2">
          <button
            id="simulate-alert-btn"
            onClick={handleSimulatePresetAlert}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-[#F2B635]/30 bg-[#FEF9EC] hover:bg-[#FEF5DF] text-[#B8850F] text-xs font-semibold transition"
            title="Klik untuk menyimulasikan notifikasi lapangan masuk dari ESP32"
          >
            <PlusCircle className="w-3.5 h-3.5 text-[#B8850F]" />
            <span>Simulasi Event IoT</span>
          </button>
          
          <button
            id="clear-logs-btn"
            onClick={onClearLogs}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-natural-border hover:bg-natural-bg text-slate-500 hover:text-slate-700 text-xs font-medium transition"
          >
            <Trash2 className="w-3.5 h-3.5" />
            <span>Clear Logs</span>
          </button>
        </div>
      </div>

      {/* Filter and Search Bar row */}
      <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 mb-4">
        {/* Search */}
        <div className="sm:col-span-6 relative">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
          <input
            type="text"
            placeholder="Cari pesan log atau kode node..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full text-xs pl-9 pr-4 py-2.5 bg-natural-bg/40 border border-natural-border rounded-xl focus:outline-none focus:ring-1 focus:ring-natural-green font-sans text-slate-700 placeholder-slate-400"
          />
        </div>

        {/* Severity Filter */}
        <div className="sm:col-span-3">
          <select
            value={filterType}
            onChange={(e) => setFilterType(e.target.value)}
            className="w-full text-xs px-3 py-2.5 bg-natural-bg/40 border border-natural-border rounded-xl focus:outline-none focus:ring-1 focus:ring-natural-green text-slate-600 font-sans"
          >
            <option value="all">Semua Keparahan (All)</option>
            <option value="success">Success / Aman</option>
            <option value="info">Info / Sistem</option>
            <option value="warning">Warning / Perhatian</option>
            <option value="danger">Danger / Bahaya</option>
          </select>
        </div>

        {/* Channel Filter */}
        <div className="sm:col-span-3">
          <select
            value={filterChannel}
            onChange={(e) => setFilterChannel(e.target.value)}
            className="w-full text-xs px-3 py-2.5 bg-natural-bg/40 border border-natural-border rounded-xl focus:outline-none focus:ring-1 focus:ring-natural-green text-slate-600 font-sans"
          >
            <option value="all">Semua Saluran (All Channels)</option>
            <option value="System">System Gateway</option>
            <option value="Telegram">Telegram Bot</option>
            <option value="SMS">SMS Relay</option>
          </select>
        </div>
      </div>

      {/* Table view */}
      <div className="overflow-x-auto border border-natural-border rounded-xl">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-natural-bg/40 text-[10px] font-bold text-slate-400 uppercase tracking-wider font-display border-b border-natural-border">
              <th className="px-4 py-3">Waktu</th>
              <th className="px-4 py-3">Sumber Node</th>
              <th className="px-4 py-3">Tingkat</th>
              <th className="px-4 py-3">Saluran</th>
              <th className="px-4 py-3">Pesan Log</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-natural-border text-xs">
            {filteredLogs.length === 0 ? (
              <tr>
                <td colSpan={5} className="text-center py-8 text-slate-400">
                  Tidak ditemukan catatan log yang sesuai dengan filter pencarian.
                </td>
              </tr>
            ) : (
              filteredLogs.map((log) => (
                <tr key={log.id} className="hover:bg-natural-bg/20 transition duration-150">
                  <td className="px-4 py-3.5 font-mono text-slate-400 whitespace-nowrap">
                    {log.timestamp}
                  </td>
                  <td className="px-4 py-3.5 font-mono font-bold text-slate-600 whitespace-nowrap">
                    {log.node}
                  </td>
                  <td className="px-4 py-3.5 whitespace-nowrap">
                    <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full border text-[10px] font-bold uppercase ${badgeStyles[log.type]}`}>
                      {iconComponents[log.type]}
                      <span>{log.type}</span>
                    </span>
                  </td>
                  <td className="px-4 py-3.5 whitespace-nowrap">
                    <span className={`inline-flex items-center gap-1 text-[10px] font-semibold font-mono ${
                      log.channel === 'Telegram' ? 'text-indigo-600' : 'text-slate-500'
                    }`}>
                      {log.channel === 'Telegram' && <Send className="w-2.5 h-2.5" />}
                      {log.channel}
                    </span>
                  </td>
                  <td className="px-4 py-3.5 text-slate-600 max-w-lg leading-relaxed font-sans">
                    {log.message}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      <div className="mt-3 flex items-center justify-between text-[10px] text-slate-400 font-mono">
        <span>Menampilkan {filteredLogs.length} dari {logs.length} catatan total</span>
        <span>Gateway ID: SLRI-MESH-GW01</span>
      </div>
    </div>
  );
}

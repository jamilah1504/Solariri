import React, { useState } from 'react';
import { FileText, Search, Filter, Calendar, BarChart2, Download, Droplet, Clock, Percent, FileCheck } from 'lucide-react';
import { SystemLog } from '../../types';
import AlertLogsTable from '../AlertLogsTable';

interface IrrigationLogsViewProps {
  logs: SystemLog[];
  onTriggerLog: (message: string, type: 'info' | 'warning' | 'danger' | 'success', channel?: 'System' | 'Telegram' | 'SMS') => void;
  onClearLogs: () => void;
  totalWaterDischarged: number;
}

export default function IrrigationLogsView({
  logs,
  onTriggerLog,
  onClearLogs,
  totalWaterDischarged
}: IrrigationLogsViewProps) {
  
  const [selectedRange, setSelectedRange] = useState('7d');

  // Calculate stats
  const totalRuntimes = logs.filter(l => l.message.includes('aktif') || l.message.includes('dimulai')).length * 45; // simulated minutes
  const telegramAlertsCount = logs.filter(l => l.channel === 'Telegram').length;

  return (
    <div className="space-y-6" id="irrigation-logs-view">
      
      {/* Overview Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
        <div className="bg-white rounded-2xl border border-natural-border p-5 shadow-sm flex items-center gap-4">
          <div className="bg-natural-green-light p-3 rounded-xl text-natural-green">
            <Droplet className="w-6 h-6" />
          </div>
          <div>
            <p className="text-xs text-slate-400 font-sans">Akumulasi Debit Air</p>
            <p className="text-xl font-bold font-mono text-slate-800">{(totalWaterDischarged + 1250.4).toFixed(1)} L</p>
            <p className="text-[10px] text-natural-green font-mono font-bold mt-0.5">Siklus Cabai Fase 3</p>
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-natural-border p-5 shadow-sm flex items-center gap-4">
          <div className="bg-sky-50 p-3 rounded-xl text-sky-600">
            <Clock className="w-6 h-6" />
          </div>
          <div>
            <p className="text-xs text-slate-400 font-sans">Total Waktu Pompa</p>
            <p className="text-xl font-bold font-mono text-slate-800">{totalRuntimes + 540} Menit</p>
            <p className="text-[10px] text-slate-400 font-sans mt-0.5">Rata-rata 1.2 jam / hari</p>
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-natural-border p-5 shadow-sm flex items-center gap-4">
          <div className="bg-indigo-50 p-3 rounded-xl text-indigo-600">
            <Percent className="w-6 h-6" />
          </div>
          <div>
            <p className="text-xs text-slate-400 font-sans">Efisiensi Hemat Air</p>
            <p className="text-xl font-bold font-mono text-slate-800">38.4% Save</p>
            <p className="text-[10px] text-indigo-600 font-sans font-bold mt-0.5">v.s Sprinkler Tradisional</p>
          </div>
        </div>
      </div>

      {/* Advanced Filter Header */}
      <div className="bg-white rounded-2xl border border-natural-border p-4 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <Calendar className="w-5 h-5 text-slate-400" />
          <span className="text-xs font-semibold text-slate-600 font-sans">
            Rentang Laporan Historis:
          </span>
          <div className="flex bg-natural-bg/50 p-1 rounded-xl border border-natural-border/60">
            {['24h', '7d', '30d', 'all'].map((range) => (
              <button
                key={range}
                onClick={() => setSelectedRange(range)}
                className={`px-3 py-1 text-xs font-bold rounded-lg transition ${
                  selectedRange === range
                    ? 'bg-white text-slate-800 shadow-sm'
                    : 'text-slate-400 hover:text-slate-600'
                }`}
              >
                {range === '24h' ? '24 Jam' : range === '7d' ? '7 Hari' : range === '30d' ? '30 Hari' : 'Semua'}
              </button>
            ))}
          </div>
        </div>

        <button
          onClick={() => {
            alert("Laporan audit irigasi berhasil diekspor sebagai CSV!");
            onTriggerLog("Pengguna mengunduh berkas rekapitulasi irigasi 'SOLARIRRI_Report_June2026.csv'.", "info");
          }}
          className="flex items-center gap-2 bg-natural-green hover:bg-natural-green-dark text-white font-display font-bold text-xs px-4 py-2 rounded-xl transition shadow-md shadow-natural-sidebar-active/10 self-stretch sm:self-auto"
        >
          <Download className="w-3.5 h-3.5" />
          <span>Ekspor Rekap CSV</span>
        </button>
      </div>

      {/* Primary Log Table */}
      <AlertLogsTable logs={logs} onTriggerLog={onTriggerLog} onClearLogs={onClearLogs} />
    </div>
  );
}

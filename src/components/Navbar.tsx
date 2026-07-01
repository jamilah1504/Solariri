import React, { useState } from 'react';
import {
  Bell,
  User,
  Wifi,
  WifiOff,
  ChevronDown,
  Calendar,
  Settings,
  LogOut,
  MapPin,
  Check
} from 'lucide-react';
import { SystemLog } from '../types';

interface NavbarProps {
  currentField: string;
  setCurrentField: (field: string) => void;
  fields: string[];
  isOnline: boolean;
  setIsOnline: (online: boolean) => void;
  simulatedTime: string;
  setSimulatedTime: (time: string) => void;
  isCustomTimeActive: boolean;
  setIsCustomTimeActive: (active: boolean) => void;
  recentLogs: SystemLog[];
  onClearLogs: () => void;
  currentUser?: { name: string; email: string; role?: string } | null;
  onLogout?: () => void;
}

export default function Navbar({
  currentField,
  setCurrentField,
  fields,
  isOnline,
  setIsOnline,
  simulatedTime,
  setSimulatedTime,
  isCustomTimeActive,
  setIsCustomTimeActive,
  recentLogs,
  onClearLogs,
  currentUser,
  onLogout
}: NavbarProps) {
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const [showNotificationMenu, setShowNotificationMenu] = useState(false);
  const [showTimePicker, setShowTimePicker] = useState(false);

  const getInitials = (name: string) => {
    const parts = name.trim().split(/\s+/);
    if (parts.length === 0) return 'US';
    if (parts.length === 1) return parts[0].substring(0, 2).toUpperCase();
    return (parts[0][0] + (parts[1] ? parts[1][0] : '')).toUpperCase().substring(0, 2);
  };

  const userName = currentUser?.name || 'Alya';
  const userEmail = currentUser?.email || 'alyamaraatunjamilah@gmail.com';
  const userRole = currentUser?.role || 'Petani Cabai';
  const userInitials = getInitials(userName);

  // Filter logs of warning or danger for notification panel
  const alertLogs = recentLogs.filter(log => log.type === 'danger' || log.type === 'warning');

  // Format visual time for display
  const displayTime = new Date(simulatedTime).toLocaleTimeString('id-ID', {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
  });

  const displayDate = new Date(simulatedTime).toLocaleDateString('id-ID', {
    weekday: 'short',
    year: 'numeric',
    month: 'short',
    day: 'numeric'
  });

  return (
    <header className="bg-white border-b border-natural-border px-6 py-4 flex items-center justify-between relative z-10" id="solarirri-navbar">
      {/* Left side: Breadcrumb & Field Selector */}
      <div className="flex items-center gap-4">
        <div>
          <div className="flex items-center gap-1.5 text-xs text-slate-400 font-medium font-sans">
            <span>Sistem Presisi</span>
            <span>&gt;</span>
            <span className="text-slate-600 font-medium">Overview</span>
          </div>
          
          <div className="flex items-center gap-2 mt-1">
            <MapPin className="w-4 h-4 text-natural-green" />
            <select
              id="field-selector"
              value={currentField}
              onChange={(e) => setCurrentField(e.target.value)}
              className="font-display font-bold text-lg text-slate-800 bg-transparent border-none focus:outline-none focus:ring-0 pr-6 cursor-pointer hover:text-natural-green transition-colors"
            >
              {fields.map((field) => (
                <option key={field} value={field} className="text-slate-800 text-sm font-sans font-normal">
                  {field}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Right side: Controls & User Info */}
      <div className="flex items-center gap-4">
        
        {/* Date Time Status & Simulated RTC Picker */}
        <div className="relative">
          <button
            id="rtc-picker-btn"
            onClick={() => setShowTimePicker(!showTimePicker)}
            className={`flex items-center gap-2 px-3 py-1.5 rounded-xl border text-xs font-medium font-mono transition-all ${
              isCustomTimeActive
                ? 'bg-[#FEF9EC] border-[#F2B635]/20 text-[#85600A]'
                : 'bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100'
            }`}
            title="Klik untuk mengubah atau mensimulasikan waktu RTC"
          >
            <Calendar className={`w-3.5 h-3.5 ${isCustomTimeActive ? 'text-[#F2B635]' : 'text-slate-400'}`} />
            <span>{displayDate} - {displayTime}</span>
            {isCustomTimeActive && (
              <span className="w-1.5 h-1.5 rounded-full bg-[#F2B635] animate-pulse" />
            )}
          </button>

          {showTimePicker && (
            <div className="absolute right-0 mt-2 w-80 bg-white rounded-2xl shadow-xl border border-slate-100 p-4 z-50 animate-in fade-in slide-in-from-top-2 duration-150">
              <h4 className="text-xs font-bold text-slate-800 font-display mb-2 flex justify-between items-center">
                <span>SIMULATOR JAM RTC</span>
                {isCustomTimeActive && (
                  <span className="text-[10px] text-[#B8850F] bg-[#FEF5DF] px-1.5 py-0.5 rounded-md font-mono font-medium border border-[#F2B635]/10">
                    Manual Mode
                  </span>
                )}
              </h4>
              <p className="text-[11px] text-slate-400 mb-3">
                Ubah waktu untuk mensimulasikan kondisi evapotranspirasi pagi hari vs terik matahari siang.
              </p>
              
              <div className="space-y-3">
                <div>
                  <label className="block text-[11px] text-slate-500 mb-1 font-sans">Simulated Date & Time</label>
                  <input
                    type="datetime-local"
                    value={simulatedTime.slice(0, 16)}
                    onChange={(e) => {
                      if (e.target.value) {
                        setSimulatedTime(new Date(e.target.value).toISOString());
                        setIsCustomTimeActive(true);
                      }
                    }}
                    className="w-full text-xs border border-slate-200 rounded-lg p-1.5 focus:outline-none focus:ring-1 focus:ring-natural-green font-mono"
                  />
                </div>

                <div className="flex gap-2 justify-end">
                  {isCustomTimeActive && (
                    <button
                      onClick={() => {
                        setIsCustomTimeActive(false);
                        setShowTimePicker(false);
                      }}
                      className="px-2.5 py-1 text-[11px] font-semibold rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 transition"
                    >
                      Reset (Live RTC)
                    </button>
                  )}
                  <button
                    onClick={() => setShowTimePicker(false)}
                    className="px-3 py-1 text-[11px] font-semibold rounded-lg bg-natural-green hover:bg-natural-green-dark text-white transition"
                  >
                    Terapkan
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Connection Status Badge */}
        <button
          id="connection-toggle-btn"
          onClick={() => setIsOnline(!isOnline)}
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-xs font-semibold transition-all ${
            isOnline
              ? 'bg-natural-green-light border-natural-green/20 text-natural-green shadow-sm'
              : 'bg-[#FDF1EA] border-[#E45C10]/20 text-[#853609] shadow-sm'
          }`}
          title={isOnline ? 'Sistem Online. Klik untuk mensimulasikan Offline Mode' : 'Sistem Offline. Klik untuk menyambung kembali'}
        >
          {isOnline ? (
            <>
              <Wifi className="w-3.5 h-3.5 text-natural-green animate-pulse" />
              <span>ONLINE</span>
            </>
          ) : (
            <>
              <WifiOff className="w-3.5 h-3.5 text-[#E45C10]" />
              <span>OFFLINE</span>
            </>
          )}
        </button>

        {/* Notification Bell */}
        <div className="relative">
          <button
            id="notification-bell"
            onClick={() => {
              setShowNotificationMenu(!showNotificationMenu);
              setShowProfileMenu(false);
            }}
            className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-50 rounded-xl border border-slate-100 transition relative"
            title="Sistem Notifikasi Telegram & Sensor"
          >
            <Bell className="w-4 h-4" />
            {alertLogs.length > 0 && (
              <span className="absolute -top-1 -right-1 bg-[#E45C10] text-white text-[9px] font-bold w-4 h-4 rounded-full flex items-center justify-center animate-bounce">
                {alertLogs.length}
              </span>
            )}
          </button>

          {showNotificationMenu && (
            <div className="absolute right-0 mt-2 w-80 bg-white rounded-2xl shadow-xl border border-slate-100 p-4 z-50 animate-in fade-in slide-in-from-top-2 duration-150">
              <div className="flex items-center justify-between pb-2 border-b border-slate-100">
                <span className="text-xs font-bold text-slate-800 font-display">NOTIFIKASI AKTIF</span>
                <button
                  onClick={onClearLogs}
                  className="text-[10px] text-slate-400 hover:text-natural-green hover:underline font-medium"
                >
                  Clear All
                </button>
              </div>
              
              <div className="mt-2 max-h-60 overflow-y-auto space-y-2">
                {alertLogs.length === 0 ? (
                  <div className="py-6 text-center text-xs text-slate-400">
                    Tidak ada notifikasi darurat. Semua sistem normal!
                  </div>
                ) : (
                  alertLogs.slice(0, 5).map((log) => (
                    <div
                      key={log.id}
                      className={`p-2.5 rounded-lg border text-[11px] ${
                        log.type === 'danger'
                          ? 'bg-[#FDF1EA] border-[#E45C10]/10 text-[#853609]'
                          : 'bg-[#FEF9EC] border-[#F2B635]/10 text-[#85600A]'
                      }`}
                    >
                      <div className="flex justify-between font-semibold mb-0.5">
                        <span className="uppercase font-mono text-[9px] px-1 bg-white/80 rounded border border-current">
                          {log.type} • {log.channel}
                        </span>
                        <span className="text-slate-400 font-mono text-[9px]">{log.timestamp}</span>
                      </div>
                      <p className="line-clamp-2 mt-0.5 leading-relaxed font-sans">{log.message}</p>
                    </div>
                  ))
                )}
              </div>
              
              <div className="pt-2 mt-2 border-t border-slate-100 text-center">
                <p className="text-[9px] text-slate-400 font-mono">
                  Terintegrasi dengan Telegram Bot API
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Profile Dropdown */}
        <div className="relative">
          <button
            id="profile-dropdown-btn"
            onClick={() => {
              setShowProfileMenu(!showProfileMenu);
              setShowNotificationMenu(false);
            }}
            className="flex items-center gap-2 p-1.5 pl-3 hover:bg-slate-50 rounded-xl border border-slate-100 transition text-left"
          >
            <div className="w-7 h-7 rounded-lg bg-natural-green-light flex items-center justify-center text-natural-green font-bold text-xs uppercase shadow-inner border border-natural-green/20 font-mono">
              {userInitials}
            </div>
            <div className="hidden md:block">
              <p className="text-xs font-semibold text-slate-700 leading-none">{userName}</p>
              <p className="text-[9px] text-natural-green font-semibold mt-0.5 uppercase tracking-wider font-mono">{userRole}</p>
            </div>
            <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
          </button>

          {showProfileMenu && (
            <div className="absolute right-0 mt-2 w-56 bg-white rounded-2xl shadow-xl border border-slate-100 py-2 z-50 animate-in fade-in slide-in-from-top-2 duration-150">
              <div className="px-4 py-2 border-b border-slate-100">
                <p className="text-xs font-bold text-slate-800">{userName}</p>
                <p className="text-[10px] text-slate-400 truncate">{userEmail}</p>
              </div>
              
              <div className="py-1">
                <div className="px-4 py-1.5 text-[10px] text-slate-400 font-bold uppercase tracking-widest font-mono">
                  Grup Lahan
                </div>
                {fields.map((field) => (
                  <button
                    key={field}
                    onClick={() => {
                      setCurrentField(field);
                      setShowProfileMenu(false);
                    }}
                    className="w-full text-left px-4 py-2 text-xs text-slate-600 hover:bg-slate-50 flex items-center justify-between"
                  >
                    <span>{field}</span>
                    {currentField === field && <Check className="w-3.5 h-3.5 text-natural-green" />}
                  </button>
                ))}
              </div>

              <div className="h-px bg-slate-100 my-1" />

              <div className="px-2 space-y-1">
                <button
                  onClick={() => {
                    alert(`Sistem Terkoneksi: Node Sensor ESP32 aktif di ${currentField}.`);
                    setShowProfileMenu(false);
                  }}
                  className="w-full flex items-center gap-2 px-3 py-2 text-left rounded-lg text-xs text-slate-600 hover:bg-slate-50"
                >
                  <Settings className="w-3.5 h-3.5 text-slate-400" />
                  <span>Status Lahan & Debug</span>
                </button>
                
                <button
                  onClick={() => {
                    setIsOnline(!isOnline);
                    setShowProfileMenu(false);
                  }}
                  className="w-full flex items-center gap-2 px-3 py-2 text-left rounded-lg text-xs text-[#E45C10] hover:bg-[#FDF1EA]"
                >
                  <LogOut className="w-3.5 h-3.5 text-[#E45C10]" />
                  <span>{isOnline ? 'Simulasi Putus Lora' : 'Simulasi Hubung Lora'}</span>
                </button>

                {onLogout && (
                  <button
                    onClick={() => {
                      setShowProfileMenu(false);
                      onLogout();
                    }}
                    className="w-full flex items-center gap-2 px-3 py-2 text-left rounded-lg text-xs text-rose-600 hover:bg-rose-50 border-t border-slate-50 mt-1"
                  >
                    <LogOut className="w-3.5 h-3.5 text-rose-600 rotate-180" />
                    <span className="font-bold">Keluar Aplikasi</span>
                  </button>
                )}
              </div>
            </div>
          )}
        </div>

      </div>
    </header>
  );
}

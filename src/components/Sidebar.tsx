import React from 'react';
import {
  LayoutDashboard,
  FileText,
  Activity,
  Zap,
  Sliders,
  Settings,
  Droplet,
  Compass
} from 'lucide-react';

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  systemStatus: 'safe' | 'warning' | 'danger';
  solarPower: number;
}

export default function Sidebar({ activeTab, setActiveTab, systemStatus, solarPower }: SidebarProps) {
  const menuItems = [
    { id: 'dashboard', name: 'Dashboard', icon: LayoutDashboard },
    { id: 'logs', name: 'Irrigation Logs', icon: FileText },
    { id: 'pump', name: 'Pump Control', icon: Activity },
    { id: 'energy', name: 'Energy Monitoring', icon: Zap },
    { id: 'calibration', name: 'Sensor Calibration', icon: Sliders },
    { id: 'settings', name: 'Settings', icon: Settings },
  ];

  const statusColor = {
    safe: 'bg-brand-safe',
    warning: 'bg-brand-warning',
    danger: 'bg-brand-danger',
  }[systemStatus];

  return (
    <aside className="w-64 bg-natural-sidebar text-natural-sidebar-text flex flex-col border-r border-natural-border h-full shrink-0" id="solarirri-sidebar">
      {/* Brand Header */}
      <div className="p-6 border-b border-natural-border flex items-center gap-3">
        <div className="bg-natural-green p-2.5 rounded-xl text-white shadow-lg shadow-natural-green/20">
          <Droplet className="w-6 h-6 animate-pulse" />
        </div>
        <div>
          <h1 className="font-display font-bold text-lg leading-tight tracking-tight text-natural-sidebar-text">
            SOLARIRRI
          </h1>
          <p className="text-[10px] text-natural-sidebar-text/80 font-medium font-mono uppercase tracking-widest">
            Smart Solar Irri
          </p>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-4 py-6 space-y-1.5 overflow-y-auto">
        <div className="text-[11px] text-natural-sidebar-text/40 font-semibold px-3 uppercase tracking-wider mb-2 font-mono">
          Main Menu
        </div>
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              id={`nav-item-${item.id}`}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 group text-left ${
                isActive
                  ? 'bg-natural-sidebar-active text-white border border-natural-sidebar-active/50'
                  : 'text-natural-sidebar-text/70 hover:text-natural-sidebar-text hover:bg-natural-sidebar-active/15 border border-transparent'
              }`}
            >
              <Icon className={`w-4 h-4 transition-transform group-hover:scale-110 ${isActive ? 'text-white' : 'text-natural-sidebar-text/70 group-hover:text-natural-sidebar-text'}`} />
              <span>{item.name}</span>
              {isActive && (
                <span className="ml-auto w-1.5 h-1.5 rounded-full bg-white shadow-[0_0_8px_rgba(255,255,255,0.6)]" />
              )}
            </button>
          );
        })}
      </nav>

      {/* Footer System Status Card */}
      <div className="p-4 border-t border-natural-border bg-natural-sidebar-active/10">
        <div className="bg-natural-sidebar-active/20 rounded-xl p-3 border border-natural-border flex flex-col gap-2.5">
          <div className="flex items-center gap-2">
            <span className={`w-2.5 h-2.5 rounded-full ${statusColor} animate-ping`} />
            <span className={`w-2 h-2 rounded-full ${statusColor} absolute`} />
            <span className="text-xs text-natural-sidebar-text font-bold font-sans">
              Status Sistem: <span className="uppercase font-extrabold font-mono text-natural-green-dark">{systemStatus}</span>
            </span>
          </div>
          
          <div className="h-px bg-natural-sidebar-active/10" />
          
          <div className="flex justify-between items-center text-[11px] text-natural-sidebar-text/80">
            <span className="font-sans">Surya Aktif</span>
            <span className="font-mono text-natural-green font-bold">{solarPower.toFixed(1)} W</span>
          </div>
        </div>
        
        <div className="text-[10px] text-natural-sidebar-text/30 text-center mt-3 font-mono">
          v2.4.0 • ESP32 Smart Mesh
        </div>
      </div>
    </aside>
  );
}

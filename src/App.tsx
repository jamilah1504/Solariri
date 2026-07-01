import React, { useState, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import Navbar from './components/Navbar';
import HeroStatusCard from './components/HeroStatusCard';
import TelemetryGrid from './components/TelemetryGrid';
import ChartsSection from './components/ChartsSection';
import IrrigationLogsView from './components/views/IrrigationLogsView';
import PumpControlView from './components/views/PumpControlView';
import EnergyMonitoringView from './components/views/EnergyMonitoringView';
import SensorCalibrationView from './components/views/SensorCalibrationView';
import SettingsView from './components/views/SettingsView';
import PumpControlWidget from './components/PumpControlWidget';
import AlertLogsTable from './components/AlertLogsTable';
import LandingPage from './components/LandingPage';
import LoginPage from './components/LoginPage';
import RegisterPage from './components/RegisterPage';

import {
  FieldTelemetry,
  SystemLog,
  ChartDataPoint,
  EnergyDataPoint,
  SystemStatus
} from './types';

import {
  Sprout,
  ShieldCheck,
  AlertTriangle,
  FileCheck,
  Compass,
  Zap,
  Activity,
  Maximize2,
  RefreshCw,
  Clock,
  Play,
  Pause,
  AlertOctagon
} from 'lucide-react';

export default function App() {
  // Routing and Session states
  const [currentUser, setCurrentUser] = useState<{ name: string; email: string; role?: string } | null>(() => {
    try {
      const stored = localStorage.getItem('solarirri_user');
      return stored ? JSON.parse(stored) : null;
    } catch {
      return null;
    }
  });

  const [currentPage, setCurrentPage] = useState<'landing' | 'login' | 'register' | 'dashboard'>(() => {
    try {
      const storedUser = localStorage.getItem('solarirri_user');
      return storedUser ? 'dashboard' : 'landing';
    } catch {
      return 'landing';
    }
  });

  // Navigation & Fields list
  const [activeTab, setActiveTab] = useState<string>('dashboard');
  const fields = [
    'Lahan Cabai Merah (Zona Barat)',
    'Lahan Cabai Rawit (Zona Timur)',
    'Satelit Pembibitan (Zona Utara)'
  ];
  const [currentField, setCurrentField] = useState<string>(fields[0]);

  // System status controllers
  const [isOnline, setIsOnline] = useState<boolean>(true);
  const [isSimulationActive, setIsSimulationActive] = useState<boolean>(true);
  const [simulationInterval, setSimulationInterval] = useState<number>(5);
  const [isDriftSimulated, setIsDriftSimulated] = useState<boolean>(false);

  // Time management (Simulated RTC)
  const [simulatedTime, setSimulatedTime] = useState<string>(new Date().toISOString());
  const [isCustomTimeActive, setIsCustomTimeActive] = useState<boolean>(false);

  // Live Telemetry state
  const [telemetry, setTelemetry] = useState<FieldTelemetry>({
    id: 'ESP32-MAC-A001',
    name: 'Field Node 01',
    status: 'safe',
    statusMessage: 'Semua sensor berfungsi normal, kelembaban tanah optimal.',
    soilMoisture1: 68.5,
    soilMoisture2: 69.2,
    votingStatus: 'Valid',
    airTemp: 31.0,
    airHumidity: 55.0,
    batterySoc: 85,
    solarPower: 125.4,
    pumpPower: 0.0,
    weatherStatus: 'Cerah',
    rainDetected: false,
    mpptStatus: 'Charging',
    ina219Current: 350,
    currentFieldNode: 'ESP32-CHILI-01'
  });

  // Actuator Pump state
  const [pumpOn, setPumpOn] = useState<boolean>(false);
  const [pumpDurationMinutes, setPumpDurationMinutes] = useState<number>(45);
  const [isOvercurrentTrip, setIsOvercurrentTrip] = useState<boolean>(false);
  const [waterFlowRate, setWaterFlowRate] = useState<number>(4.5); // Liters / min when on
  const [totalWaterDischarged, setTotalWaterDischarged] = useState<number>(24.5); // Liters in active run

  // Charts State
  const [chartData, setChartData] = useState<ChartDataPoint[]>([
    { time: '08:00', sensor1: 72.1, sensor2: 73.0, average: 72.5, evapoCorrection: 2.1 },
    { time: '09:00', sensor1: 70.8, sensor2: 71.5, average: 71.15, evapoCorrection: 2.3 },
    { time: '10:00', sensor1: 69.5, sensor2: 70.2, average: 69.85, evapoCorrection: 2.7 },
    { time: '11:00', sensor1: 68.1, sensor2: 68.8, average: 68.45, evapoCorrection: 3.1 },
    { time: '12:00', sensor1: 66.4, sensor2: 67.1, average: 66.75, evapoCorrection: 3.5 },
    { time: '13:00', sensor1: 64.9, sensor2: 65.8, average: 65.35, evapoCorrection: 3.8 },
    { time: '14:00', sensor1: 63.8, sensor2: 64.5, average: 64.15, evapoCorrection: 3.6 },
    { time: '15:00', sensor1: 62.9, sensor2: 63.8, average: 63.35, evapoCorrection: 3.2 },
  ]);

  const [energyData, setEnergyData] = useState<EnergyDataPoint[]>([
    { name: 'Senin', 'Panel Surya (Watt)': 580, 'Konsumsi Pompa (Watt)': 180 },
    { name: 'Selasa', 'Panel Surya (Watt)': 620, 'Konsumsi Pompa (Watt)': 240 },
    { name: 'Rabu', 'Panel Surya (Watt)': 410, 'Konsumsi Pompa (Watt)': 120 },
    { name: 'Kamis', 'Panel Surya (Watt)': 690, 'Konsumsi Pompa (Watt)': 310 },
    { name: 'Jumat', 'Panel Surya (Watt)': 720, 'Konsumsi Pompa (Watt)': 290 },
    { name: 'Sabtu', 'Panel Surya (Watt)': 640, 'Konsumsi Pompa (Watt)': 180 },
    { name: 'Minggu', 'Panel Surya (Watt)': 590, 'Konsumsi Pompa (Watt)': 220 },
  ]);

  // System Logs
  const [logs, setLogs] = useState<SystemLog[]>([
    {
      id: 'log-1',
      timestamp: '19:15:30',
      type: 'success',
      node: 'ESP32-MAC-A001',
      message: 'Sistem Pengisian Baterai LiFePO4: Daya solar mencapai tingkat pengisian trickle. Tegangan sel seimbang.',
      channel: 'System'
    },
    {
      id: 'log-2',
      timestamp: '18:45:12',
      type: 'info',
      node: 'ESP32-MAC-A001',
      message: 'Node ESP32-MAC-A001: Memulai pengecekan periodik kelembaban tanah. Hasil voting: Valid (68.5%).',
      channel: 'System'
    },
    {
      id: 'log-3',
      timestamp: '17:30:45',
      type: 'warning',
      node: 'ESP32-MAC-B002',
      message: 'Node ESP32-MAC-B002: Gangguan sinyal RSSI lemah (-85 dBm). Melakukan re-routing melalui node tetangga.',
      channel: 'System'
    },
    {
      id: 'log-4',
      timestamp: '16:10:05',
      type: 'danger',
      node: 'ESP32-MAC-A001',
      message: 'Node ESP32-MAC-A001: Masalah Tanah Kering (25%) - Notifikasi dikirim ke Telegram',
      channel: 'Telegram'
    },
    {
      id: 'log-5',
      timestamp: '15:00:10',
      type: 'success',
      node: 'SLRI-MESH-GW01',
      message: 'Gateway SOLARIRRI sinkronisasi jam RTC sukses via Network Time Protocol.',
      channel: 'System'
    }
  ]);

  // Handle addition of a new simulated log
  const handleTriggerLog = (
    message: string,
    type: 'info' | 'warning' | 'danger' | 'success',
    channel: 'System' | 'Telegram' | 'SMS' = 'System'
  ) => {
    const timeString = new Date().toTimeString().split(' ')[0];
    const newLog: SystemLog = {
      id: `log-${Date.now()}`,
      timestamp: timeString,
      type,
      node: telemetry.id,
      message,
      channel
    };
    setLogs((prev) => [newLog, ...prev]);
  };

  const handleClearLogs = () => {
    setLogs([]);
  };

  const handleLoginSuccess = (user: { name: string; email: string }) => {
    const updatedUser = { ...user, role: 'Petani Cabai' };
    setCurrentUser(updatedUser);
    localStorage.setItem('solarirri_user', JSON.stringify(updatedUser));
    setCurrentPage('dashboard');
    handleTriggerLog(`Pengguna ${user.name} berhasil masuk ke sistem.`, 'success');
  };

  const handleRegisterSuccess = (user: { name: string; email: string; fieldName?: string; role?: string }) => {
    const updatedUser = { name: user.name, email: user.email, role: user.role || 'Petani Cabai' };
    setCurrentUser(updatedUser);
    localStorage.setItem('solarirri_user', JSON.stringify(updatedUser));
    if (user.fieldName) {
      setCurrentField(user.fieldName);
    }
    setCurrentPage('dashboard');
    handleTriggerLog(`Pendaftaran sukses! Selamat datang ${user.name} di SOLARIRRI.`, 'success');
  };

  const handleLogout = () => {
    setCurrentUser(null);
    localStorage.removeItem('solarirri_user');
    setCurrentPage('landing');
    handleTriggerLog('Sesi Anda telah berakhir. Berhasil keluar dari aplikasi.', 'info');
  };

  // Keep simulated time running (RTC sync)
  useEffect(() => {
    let timer: NodeJS.Timeout | null = null;
    if (!isCustomTimeActive) {
      timer = setInterval(() => {
        setSimulatedTime(new Date().toISOString());
      }, 1000);
    }
    return () => {
      if (timer) clearInterval(timer);
    };
  }, [isCustomTimeActive]);

  // Determine overall field health status based on telemetry values
  useEffect(() => {
    const moistureAvg = (telemetry.soilMoisture1 + telemetry.soilMoisture2) / 2;
    let nextStatus: SystemStatus = 'safe';
    let nextMessage = 'Semua sensor berfungsi normal, kelembaban tanah optimal.';

    if (isOvercurrentTrip) {
      nextStatus = 'danger';
      nextMessage = 'SISTEM EMERGENCY: Deteksi arus berlebih (Overcurrent Trip) pada dinamo pompa! Pompa terkunci demi keselamatan.';
    } else if (moistureAvg < 45) {
      nextStatus = 'danger';
      nextMessage = `WASPADA: Rata-rata kelembaban tanah kritis (${moistureAvg.toFixed(1)}%). Cabai terancam layu permanen.`;
    } else if (telemetry.votingStatus === 'Mismatch') {
      nextStatus = 'warning';
      nextMessage = 'PERINGATAN: Selisih sensor tanah Barat dan Timur melebihi 20%! Voting didegradasi ke mode waspada.';
    } else if (telemetry.batterySoc < 25) {
      nextStatus = 'warning';
      nextMessage = `PERHATIAN: Kapasitas baterai LiFePO4 rendah (${telemetry.batterySoc}%). Pengisian solar dioptimalkan.`;
    } else if (moistureAvg < 55) {
      nextStatus = 'warning';
      nextMessage = `PERHATIAN: Kelembaban tanah mendekati batas bawah (${moistureAvg.toFixed(1)}%). Segera jadwalkan irigasi.`;
    }

    setTelemetry((prev) => ({
      ...prev,
      status: nextStatus,
      statusMessage: nextMessage
    }));
  }, [telemetry.soilMoisture1, telemetry.soilMoisture2, telemetry.votingStatus, telemetry.batterySoc, isOvercurrentTrip]);

  // Main Live Simulator loop
  useEffect(() => {
    let interval: NodeJS.Timeout | null = null;

    if (isOnline && isSimulationActive) {
      interval = setInterval(() => {
        // Increment Simulated Time slightly to simulate time movement inside logs
        if (isCustomTimeActive) {
          setSimulatedTime(prev => {
            const d = new Date(prev);
            d.setMinutes(d.getMinutes() + 5); // accelerate time in custom mode
            return d.toISOString();
          });
        }

        const simHour = new Date(simulatedTime).getHours();

        setTelemetry((prev) => {
          // Fluctuate temperatures & humidity naturally
          const tempShift = (Math.random() - 0.5) * 0.3;
          const humidShift = (Math.random() - 0.5) * 0.5;
          const newAirTemp = Math.max(20, Math.min(42, prev.airTemp + tempShift));
          const newAirHumid = Math.max(30, Math.min(95, prev.airHumidity + humidShift));

          // Soil drying simulation
          let dryingRate = 0.05; // natural rate per tick
          // Solar radiation increases drying
          if (simHour >= 10 && simHour <= 15) dryingRate += 0.08;
          if (prev.weatherStatus === 'Hujan Ringan') dryingRate -= 0.2;
          if (prev.weatherStatus === 'Hujan Lebat') dryingRate -= 0.4;

          let newMoist1 = prev.soilMoisture1 - (pumpOn ? -1.8 : dryingRate);
          let newMoist2 = prev.soilMoisture2 - (pumpOn ? -1.8 : dryingRate);

          // Boundaries
          newMoist1 = Math.max(15, Math.min(98, newMoist1));
          newMoist2 = Math.max(15, Math.min(98, newMoist2));

          // If drift simulation is enabled, prevent sensor 2 from charging up or force drift
          if (isDriftSimulated) {
            newMoist2 = Math.max(15, Math.min(98, newMoist1 - 22.4));
          }

          // MPPT solar generation simulation based on time of day
          let solarW = 0;
          if (simHour >= 6 && simHour <= 17) {
            // Sinusoidal curve peaking at noon
            const factor = Math.sin(((simHour - 6) / 11) * Math.PI);
            solarW = factor * 135 + (Math.random() - 0.5) * 4;
            if (prev.weatherStatus === 'Berawan') solarW *= 0.45;
            if (prev.weatherStatus.includes('Hujan')) solarW *= 0.15;
          }
          solarW = Math.max(0, solarW);

          // Battery charging / discharging simulation
          let nextSoc = prev.batterySoc;
          const netPower = solarW - (pumpOn ? 45.0 : 2.4);
          if (netPower > 10) {
            nextSoc = Math.min(100, prev.batterySoc + 1);
          } else if (netPower < -10) {
            nextSoc = Math.max(5, prev.batterySoc - 1);
          }

          // MPPT status categories
          let currentMppt: 'Charging' | 'Idle' | 'Trickle' = 'Idle';
          if (solarW > 25) {
            currentMppt = nextSoc >= 95 ? 'Trickle' : 'Charging';
          }

          // INA219 current draw in mA
          // Standby consumes 150mA, pump consumes ~1150mA
          let currentMa = pumpOn ? 1150 : 150;
          currentMa += Math.round((Math.random() - 0.5) * 35);
          if (isOvercurrentTrip) currentMa = 0;

          // Check for weather-rain transition randomly
          let nextWeather = prev.weatherStatus;
          let nextRain = prev.rainDetected;
          if (Math.random() < 0.05) {
            const weathers: ('Cerah' | 'Berawan' | 'Hujan Ringan' | 'Hujan Lebat')[] = ['Cerah', 'Berawan', 'Hujan Ringan', 'Cerah'];
            const rIndex = Math.floor(Math.random() * weathers.length);
            nextWeather = weathers[rIndex];
            nextRain = nextWeather.includes('Hujan');
            
            if (nextRain) {
              handleTriggerLog(`Cuaca Lapangan: ${nextWeather} terdeteksi di lokasi. Sensor air hujan aktif.`, 'info');
            }
          }

          return {
            ...prev,
            soilMoisture1: newMoist1,
            soilMoisture2: newMoist2,
            airTemp: newAirTemp,
            airHumidity: newAirHumid,
            solarPower: solarW,
            batterySoc: nextSoc,
            mpptStatus: currentMppt,
            ina219Current: currentMa,
            weatherStatus: nextWeather,
            rainDetected: nextRain,
            pumpPower: pumpOn ? 45.0 : 0.0
          };
        });

        // If pump is active, increment discharged total water
        if (pumpOn && !isOvercurrentTrip) {
          setTotalWaterDischarged((prev) => prev + (waterFlowRate / 60) * simulationInterval);
        }

        // Periodically append a data point to our line chart
        setChartData((prev) => {
          const timeLabel = new Date(simulatedTime).toLocaleTimeString('id-ID', {
            hour: '2-digit',
            minute: '2-digit',
          });
          
          // calculate evapotranspiration proxy
          const evapFactor = 1.5 + (telemetry.airTemp - 25) * 0.15 + (100 - telemetry.airHumidity) * 0.03;
          
          const newPoint = {
            time: timeLabel,
            sensor1: Number(telemetry.soilMoisture1.toFixed(1)),
            sensor2: Number(telemetry.soilMoisture2.toFixed(1)),
            average: Number(((telemetry.soilMoisture1 + telemetry.soilMoisture2) / 2).toFixed(1)),
            evapoCorrection: Number(evapFactor.toFixed(1))
          };
          
          const updated = [...prev.slice(1), newPoint]; // maintain sliding window of 8 points
          return updated;
        });

      }, simulationInterval * 1000);
    }

    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isOnline, isSimulationActive, simulationInterval, pumpOn, isDriftSimulated, simulatedTime, isCustomTimeActive, telemetry]);

  if (currentPage === 'landing') {
    return (
      <LandingPage
        onNavigate={setCurrentPage}
        isAuthenticated={!!currentUser}
        currentUser={currentUser}
        onLogout={handleLogout}
      />
    );
  }

  if (currentPage === 'login') {
    return (
      <LoginPage
        onNavigate={setCurrentPage}
        onLoginSuccess={handleLoginSuccess}
      />
    );
  }

  if (currentPage === 'register') {
    return (
      <RegisterPage
        onNavigate={setCurrentPage}
        onRegisterSuccess={handleRegisterSuccess}
      />
    );
  }

  return (
    <div className="flex h-screen bg-natural-bg text-natural-text overflow-hidden font-sans" id="solarirri-app-container">
      
      {/* Sidebar Section */}
      <Sidebar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        systemStatus={telemetry.status}
        solarPower={telemetry.solarPower}
      />

      {/* Main Workspace Column */}
      <div className="flex-1 flex flex-col h-full overflow-hidden" id="main-workspace-wrapper">
        
        {/* Top Navbar */}
        <Navbar
          currentField={currentField}
          setCurrentField={setCurrentField}
          fields={fields}
          isOnline={isOnline}
          setIsOnline={setIsOnline}
          simulatedTime={simulatedTime}
          setSimulatedTime={setSimulatedTime}
          isCustomTimeActive={isCustomTimeActive}
          setIsCustomTimeActive={setIsCustomTimeActive}
          recentLogs={logs}
          onClearLogs={handleClearLogs}
          currentUser={currentUser}
          onLogout={handleLogout}
        />

        {/* Offline Banner alert if LoRa cuts out */}
        {!isOnline && (
          <div className="bg-[#E45C10] text-white py-2 px-6 flex items-center justify-between text-xs font-mono font-medium animate-pulse" id="offline-network-alert">
            <span className="flex items-center gap-2">
              <AlertOctagon className="w-4 h-4 animate-bounce" />
              <span>SISTEM OFFLINE: Jaringan LoRa Mesh Terputus! Menampilkan pembacaan cache terakhir (Modbus Standby).</span>
            </span>
            <button
              onClick={() => {
                setIsOnline(true);
                handleTriggerLog('Koneksi Gateway LoRa Mesh berhasil dihubungkan kembali.', 'success');
              }}
              className="bg-white text-[#E45C10] px-3 py-0.5 rounded-lg text-[10px] font-bold hover:bg-slate-100 transition"
            >
              RECONNECT
            </button>
          </div>
        )}

        {/* Dynamic content window */}
        <main className="flex-1 overflow-y-auto p-6 space-y-6" id="main-content-scroll">
          
          {/* Quick simulation helper controller for quick inspection */}
          <div className="bg-natural-green-dark text-white rounded-2xl p-5 border border-natural-green/20 shadow-md flex flex-col lg:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="bg-natural-green/20 p-2.5 rounded-xl text-white border border-natural-green/30">
                <Sprout className="w-5 h-5 text-natural-green-light" />
              </div>
              <div>
                <p className="text-[10px] text-white/60 font-semibold uppercase tracking-wider font-mono">Bantu Penguji / Sandbox Panel</p>
                <h4 className="text-base font-extrabold font-display text-white tracking-wide">
                  Simulasikan Skenario Cuaca Ekstrem Lapangan
                </h4>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                onClick={() => {
                  setTelemetry(prev => ({
                    ...prev,
                    soilMoisture1: 32.4,
                    soilMoisture2: 33.1,
                    airTemp: 39.5,
                    airHumidity: 32.0,
                    weatherStatus: 'Cerah',
                  }));
                  handleTriggerLog('SANDBOX: Mengaktifkan skenario Kekeringan / Terik Ekstrem.', 'warning');
                }}
                className="px-3.5 py-1.5 rounded-xl bg-[#F2B635] hover:bg-[#F2B635]/90 text-natural-green-dark text-xs font-extrabold transition shadow-sm"
              >
                Kekeringan (Tanah Kering)
              </button>

              <button
                onClick={() => {
                  setTelemetry(prev => ({
                    ...prev,
                    soilMoisture1: 94.5,
                    soilMoisture2: 95.1,
                    airTemp: 24.2,
                    airHumidity: 92.0,
                    weatherStatus: 'Hujan Lebat',
                    rainDetected: true,
                  }));
                  handleTriggerLog('SANDBOX: Mengaktifkan skenario Badai Hujan Lebat.', 'info');
                }}
                className="px-3.5 py-1.5 rounded-xl bg-white hover:bg-white/90 text-natural-green-dark text-xs font-extrabold transition shadow-sm"
              >
                Hujan Lebat (Banjir)
              </button>

              <button
                onClick={() => {
                  setTelemetry(prev => ({
                    ...prev,
                    batterySoc: 18,
                    solarPower: 2.1,
                  }));
                  handleTriggerLog('SANDBOX: Mengaktifkan skenario Low Battery solar.', 'warning');
                }}
                className="px-3.5 py-1.5 rounded-xl bg-[#E45C10] hover:bg-[#E45C10]/90 text-white text-xs font-extrabold transition shadow-sm"
              >
                Baterai Kritis (&lt;20%)
              </button>
            </div>
          </div>

          {/* Tab Route Router */}
          {activeTab === 'dashboard' && (
            <div className="space-y-6 animate-in fade-in duration-200">
              {/* Section 1: Hero Status Card */}
              <HeroStatusCard
                status={telemetry.status}
                statusMessage={telemetry.statusMessage}
                field={currentField}
                moistureAvg={(telemetry.soilMoisture1 + telemetry.soilMoisture2) / 2}
                batterySoc={telemetry.batterySoc}
              />

              {/* Section 2: Real-time Telemetry Grid (4 Cards) */}
              <TelemetryGrid telemetry={telemetry} />

              {/* Section 3: Visualization & Charts */}
              <ChartsSection chartData={chartData} energyData={energyData} />

              {/* Section 4 & 5: Pump Control + Recent Logs Grid split on desktop */}
              <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
                <PumpControlWidget
                  pumpOn={pumpOn}
                  setPumpOn={setPumpOn}
                  pumpDurationMinutes={pumpDurationMinutes}
                  setPumpDurationMinutes={setPumpDurationMinutes}
                  waterFlowRate={waterFlowRate}
                  totalWaterDischarged={totalWaterDischarged}
                  isOvercurrentTrip={isOvercurrentTrip}
                  setIsOvercurrentTrip={setIsOvercurrentTrip}
                  ina219Current={telemetry.ina219Current}
                  onTriggerLog={handleTriggerLog}
                />

                <AlertLogsTable
                  logs={logs}
                  onTriggerLog={handleTriggerLog}
                  onClearLogs={handleClearLogs}
                />
              </div>
            </div>
          )}

          {activeTab === 'logs' && (
            <IrrigationLogsView
              logs={logs}
              onTriggerLog={handleTriggerLog}
              onClearLogs={handleClearLogs}
              totalWaterDischarged={totalWaterDischarged}
            />
          )}

          {activeTab === 'pump' && (
            <PumpControlView
              pumpOn={pumpOn}
              setPumpOn={setPumpOn}
              pumpDurationMinutes={pumpDurationMinutes}
              setPumpDurationMinutes={setPumpDurationMinutes}
              waterFlowRate={waterFlowRate}
              totalWaterDischarged={totalWaterDischarged}
              isOvercurrentTrip={isOvercurrentTrip}
              setIsOvercurrentTrip={setIsOvercurrentTrip}
              ina219Current={telemetry.ina219Current}
              onTriggerLog={handleTriggerLog}
            />
          )}

          {activeTab === 'energy' && (
            <EnergyMonitoringView
              telemetry={telemetry}
              onTriggerLog={handleTriggerLog}
            />
          )}

          {activeTab === 'calibration' && (
            <SensorCalibrationView
              telemetry={telemetry}
              setTelemetry={setTelemetry}
              onTriggerLog={handleTriggerLog}
              isDriftSimulated={isDriftSimulated}
              setIsDriftSimulated={setIsDriftSimulated}
            />
          )}

          {activeTab === 'settings' && (
            <SettingsView
              onTriggerLog={handleTriggerLog}
              simulationInterval={simulationInterval}
              setSimulationInterval={setSimulationInterval}
              isSimulationActive={isSimulationActive}
              setIsSimulationActive={setIsSimulationActive}
            />
          )}

        </main>
      </div>
    </div>
  );
}

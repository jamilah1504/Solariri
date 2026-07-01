export type SystemStatus = 'safe' | 'warning' | 'danger';

export interface FieldTelemetry {
  id: string;
  name: string;
  status: SystemStatus;
  statusMessage: string;
  soilMoisture1: number; // %
  soilMoisture2: number; // %
  votingStatus: 'Valid' | 'Mismatch' | 'Degraded';
  airTemp: number; // °C
  airHumidity: number; // % RH
  batterySoc: number; // % (LiFePO4)
  solarPower: number; // Watts (MPPT charging)
  pumpPower: number; // Watts
  weatherStatus: 'Cerah' | 'Berawan' | 'Hujan Ringan' | 'Hujan Lebat';
  rainDetected: boolean;
  mpptStatus: 'Charging' | 'Idle' | 'Trickle';
  ina219Current: number; // mA
  currentFieldNode: string;
}

export interface SystemLog {
  id: string;
  timestamp: string;
  type: 'info' | 'warning' | 'danger' | 'success';
  node: string;
  message: string;
  channel: 'System' | 'Telegram' | 'SMS';
}

export interface ChartDataPoint {
  time: string;
  sensor1: number;
  sensor2: number;
  average: number;
  evapoCorrection: number; // mm/day calculated
}

export interface EnergyDataPoint {
  name: string;
  'Panel Surya (Watt)': number;
  'Konsumsi Pompa (Watt)': number;
}

import React from 'react';
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  BarChart,
  Bar,
  ReferenceLine
} from 'recharts';
import { ChartDataPoint, EnergyDataPoint } from '../types';
import { TrendingUp, HelpCircle, Zap, ShieldCheck } from 'lucide-react';

interface ChartsSectionProps {
  chartData: ChartDataPoint[];
  energyData: EnergyDataPoint[];
}

export default function ChartsSection({ chartData, energyData }: ChartsSectionProps) {
  
  // Custom interactive tooltip for soil moisture lines
  const CustomSoilTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-natural-sidebar text-white p-3 rounded-xl border border-natural-sidebar-active/30 shadow-xl font-mono text-xs space-y-1">
          <p className="font-sans font-bold text-natural-sidebar-text/70 border-b border-natural-sidebar-active/20 pb-1 mb-1">{label}</p>
          {payload.map((p: any) => (
            <div key={p.name} className="flex justify-between gap-6">
              <span className="flex items-center gap-1.5" style={{ color: p.color }}>
                <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: p.color }} />
                {p.name}:
              </span>
              <span className="font-bold text-white">{p.value.toFixed(1)}{p.unit || '%'}</span>
            </div>
          ))}
        </div>
      );
    }
    return null;
  };

  // Custom tooltips for Energy performance bars
  const CustomEnergyTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-natural-sidebar text-white p-3 rounded-xl border border-natural-sidebar-active/30 shadow-xl font-mono text-xs space-y-1">
          <p className="font-sans font-bold text-natural-sidebar-text/70 border-b border-natural-sidebar-active/20 pb-1 mb-1">{label}</p>
          {payload.map((p: any) => (
            <div key={p.name} className="flex justify-between gap-6">
              <span className="flex items-center gap-1.5" style={{ color: p.fill || p.color }}>
                <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: p.fill || p.color }} />
                {p.name}:
              </span>
              <span className="font-bold text-white">{p.value.toFixed(0)} Watt</span>
            </div>
          ))}
          {payload.length >= 2 && (
            <div className="pt-1.5 mt-1 border-t border-natural-sidebar-active/30 flex justify-between text-[11px]">
              <span className="text-natural-green">Net Surplus:</span>
              <span className="font-bold text-natural-green">
                {(payload[0].value - payload[1].value).toFixed(0)} W
              </span>
            </div>
          )}
        </div>
      );
    }
    return null;
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6" id="dashboard-charts">
      {/* Soil Moisture Chart (2/3 width) */}
      <div className="lg:col-span-2 bg-white rounded-2xl border border-natural-border p-5 shadow-sm flex flex-col justify-between">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
          <div>
            <h3 className="font-display font-bold text-base text-slate-800 flex items-center gap-2">
              <span>Grafik Kelembaban Tanah & Koreksi Evapotranspirasi</span>
              <span className="text-[10px] bg-natural-green-light text-natural-green-dark px-2 py-0.5 rounded-md font-mono font-medium border border-natural-border">
                Dual Node Mean
              </span>
            </h3>
            <p className="text-xs text-slate-400 mt-0.5">
              Visualisasi perbandingan sensor tanah 1 & 2 dengan koreksi penguapan harian tanaman cabai.
            </p>
          </div>
          
          <div className="flex items-center gap-2 self-end text-xs font-mono text-slate-500 bg-natural-bg/40 border border-natural-border px-2.5 py-1 rounded-lg">
            <TrendingUp className="w-3.5 h-3.5 text-natural-green" />
            <span>Moving Avg: 15m</span>
          </div>
        </div>

        {/* Chart View */}
        <div className="h-72 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart
              data={chartData}
              margin={{ top: 5, right: 10, left: -15, bottom: 5 }}
            >
              <defs>
                <linearGradient id="colorSensor1" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#4B5D16" stopOpacity={0.2}/>
                  <stop offset="95%" stopColor="#4B5D16" stopOpacity={0}/>
                </linearGradient>
                <linearGradient id="colorSensor2" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#0EA5E9" stopOpacity={0.2}/>
                  <stop offset="95%" stopColor="#0EA5E9" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#F1F5F9" />
              <XAxis 
                dataKey="time" 
                stroke="#94A3B8" 
                fontSize={10} 
                fontFamily="monospace"
                tickLine={false} 
              />
              <YAxis 
                stroke="#94A3B8" 
                fontSize={10} 
                fontFamily="monospace"
                tickLine={false} 
                domain={[20, 100]}
                unit="%"
              />
              <Tooltip content={<CustomSoilTooltip />} />
              <Legend 
                verticalAlign="top" 
                height={36} 
                iconType="circle"
                iconSize={8}
                wrapperStyle={{ fontSize: '11px', fontFamily: 'sans-serif' }}
              />
              <Line
                name="Sensor Tanah #1 (West)"
                type="monotone"
                dataKey="sensor1"
                stroke="#4B5D16"
                strokeWidth={2.5}
                dot={{ r: 2, strokeWidth: 1 }}
                activeDot={{ r: 5 }}
                unit="%"
              />
              <Line
                name="Sensor Tanah #2 (East)"
                type="monotone"
                dataKey="sensor2"
                stroke="#0EA5E9"
                strokeWidth={2.5}
                dot={{ r: 2, strokeWidth: 1 }}
                activeDot={{ r: 5 }}
                unit="%"
              />
              <Line
                name="Koreksi Evapo (mm/hari)"
                type="monotone"
                dataKey="evapoCorrection"
                stroke="#F2B635"
                strokeWidth={1.5}
                strokeDasharray="4 4"
                dot={false}
                unit=" mm"
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className="mt-3 flex items-center justify-between text-[11px] text-slate-400 bg-natural-bg/40 p-2 rounded-xl border border-natural-border">
          <span className="font-sans flex items-center gap-1">
            <ShieldCheck className="w-3.5 h-3.5 text-natural-green" />
            <span>Kondisi voting saat ini stabil. Standar deviasi antar node berada di batas aman.</span>
          </span>
          <span className="font-mono text-slate-500 font-bold hidden sm:inline">SD &lt; 4.2%</span>
        </div>
      </div>

      {/* Energy Reserve & Solar Output Chart (1/3 width) */}
      <div className="bg-white rounded-2xl border border-natural-border p-5 shadow-sm flex flex-col justify-between">
        <div>
          <h3 className="font-display font-bold text-base text-slate-800 flex items-center gap-2">
            <span>Sisa Cadangan Energi & Performa Panel Surya</span>
          </h3>
          <p className="text-xs text-slate-400 mt-0.5">
            Komparasi daya panel MPPT vs konsumsi energi aktuator pompa irigasi.
          </p>
        </div>

        {/* Chart View */}
        <div className="h-64 w-full my-4">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={energyData}
              margin={{ top: 10, right: 5, left: -25, bottom: 5 }}
            >
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#F1F5F9" />
              <XAxis 
                dataKey="name" 
                stroke="#94A3B8" 
                fontSize={10} 
                tickLine={false} 
              />
              <YAxis 
                stroke="#94A3B8" 
                fontSize={10} 
                fontFamily="monospace"
                tickLine={false} 
                unit="W"
              />
              <Tooltip content={<CustomEnergyTooltip />} />
              <Legend 
                verticalAlign="top" 
                height={36}
                iconType="rect"
                iconSize={8}
                wrapperStyle={{ fontSize: '11px', fontFamily: 'sans-serif' }}
              />
              <Bar 
                name="Panel Surya (Watt)" 
                dataKey="Panel Surya (Watt)" 
                fill="#EAB308" 
                radius={[4, 4, 0, 0]}
              />
              <Bar 
                name="Konsumsi Pompa (Watt)" 
                dataKey="Konsumsi Pompa (Watt)" 
                fill="#F43F5E" 
                radius={[4, 4, 0, 0]}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Quick battery stats block */}
        <div className="bg-gradient-to-br from-natural-sidebar to-natural-sidebar-active text-white rounded-xl p-3.5 border border-natural-sidebar-active/30 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="bg-natural-green/10 p-1.5 rounded-lg border border-natural-green/20 text-natural-green font-bold">
              <Zap className="w-4 h-4" />
            </div>
            <div>
              <p className="text-[10px] text-slate-400 font-mono uppercase tracking-wider">Efisiensi Solar MPPT</p>
              <p className="text-xs font-bold font-sans">Surplus Cadangan Energi</p>
            </div>
          </div>
          <div className="text-right">
            <span className="text-xs font-mono font-bold text-natural-green bg-natural-green-light px-2 py-1 rounded-md border border-natural-green/20">
              +185.0 Wh / hari
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

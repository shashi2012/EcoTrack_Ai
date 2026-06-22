"use client";

import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
} from "recharts";

interface SeriesPoint {
  label: string;
  total: number;
}

function CustomTooltip({ active, payload, label }: any) {
  if (!active || !payload?.length) return null;
  return (
    <div className="glass rounded-xl px-3 py-2 text-xs">
      <p className="text-mist/50">{label}</p>
      <p className="font-mono font-semibold text-lichen">{payload[0].value} kg CO₂</p>
    </div>
  );
}

export function WeeklyChart({ data }: { data: SeriesPoint[] }) {
  return (
    <ResponsiveContainer width="100%" height={240}>
      <AreaChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
        <defs>
          <linearGradient id="weeklyFill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#9FC131" stopOpacity={0.4} />
            <stop offset="100%" stopColor="#9FC131" stopOpacity={0} />
          </linearGradient>
        </defs>
        <CartesianGrid strokeDasharray="3 3" stroke="rgba(237,242,233,0.06)" vertical={false} />
        <XAxis dataKey="label" stroke="rgba(237,242,233,0.4)" fontSize={12} tickLine={false} axisLine={false} />
        <YAxis stroke="rgba(237,242,233,0.4)" fontSize={12} tickLine={false} axisLine={false} />
        <Tooltip content={<CustomTooltip />} />
        <Area type="monotone" dataKey="total" stroke="#9FC131" strokeWidth={2} fill="url(#weeklyFill)" />
      </AreaChart>
    </ResponsiveContainer>
  );
}

export function MonthlyChart({ data }: { data: SeriesPoint[] }) {
  return (
    <ResponsiveContainer width="100%" height={240}>
      <BarChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="rgba(237,242,233,0.06)" vertical={false} />
        <XAxis dataKey="label" stroke="rgba(237,242,233,0.4)" fontSize={12} tickLine={false} axisLine={false} />
        <YAxis stroke="rgba(237,242,233,0.4)" fontSize={12} tickLine={false} axisLine={false} />
        <Tooltip content={<CustomTooltip />} />
        <Bar dataKey="total" fill="#4C7C59" radius={[6, 6, 0, 0]} />
      </BarChart>
    </ResponsiveContainer>
  );
}

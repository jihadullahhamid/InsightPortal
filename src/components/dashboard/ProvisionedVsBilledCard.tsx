import React from "react";
import { DashboardCard } from "./DashboardCard";
import { ArrowRight, Info } from "lucide-react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

const data = [
  { category: "Compute", provisioned: 810000, billed: 640000 },
  { category: "Memory", provisioned: 420000, billed: 360000 },
  { category: "Storage", provisioned: 520000, billed: 432000 },
  { category: "Backup", provisioned: 160000, billed: 112000 },
  { category: "Others", provisioned: 186000, billed: 98000 },
];

const formatMYR = (v: number) => {
  if (v >= 1000000) return `${(v / 1000000).toFixed(1)}M`;
  if (v >= 1000) return `${(v / 1000).toFixed(0)}K`;
  return v.toString();
};

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-white border border-[#E7EDF5] rounded-xl shadow-lg p-3 text-xs">
        <p className="font-semibold text-[#14213D] mb-2">{label}</p>
        {payload.map((p: any) => (
          <div key={p.name} className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-1.5">
              <div className="w-2 h-2 rounded-full" style={{ background: p.fill }} />
              <span className="text-[#6B7A99]">{p.name}</span>
            </div>
            <span className="font-semibold tabular-nums" style={{ color: p.fill }}>
              MYR {p.value.toLocaleString()}
            </span>
          </div>
        ))}
      </div>
    );
  }
  return null;
};

export function ProvisionedVsBilledCard() {
  const totalProvisioned = data.reduce((a, b) => a + b.provisioned, 0);
  const totalBilled = data.reduce((a, b) => a + b.billed, 0);

  return (
    <DashboardCard>
      <div className="flex items-center justify-between mb-3">
        <div>
          <h3 className="text-sm font-semibold text-[#14213D]">Provisioned vs Billed</h3>
          <p className="text-xs text-[#9EB0CC]">Q2 2026</p>
        </div>
        <Info className="w-4 h-4 text-[#9EB0CC] cursor-pointer" strokeWidth={1.5} />
      </div>

      {/* Total comparison header */}
      <div className="flex items-center justify-center gap-8 mb-4">
        <div className="text-center">
          <p className="text-[10px] font-semibold text-[#2F6BFF] uppercase tracking-wide mb-0.5">Provisioned</p>
          <p className="text-xl font-bold text-[#2F6BFF] tabular-nums">
            MYR {totalProvisioned.toLocaleString()}
          </p>
        </div>
        <div className="w-8 h-8 rounded-full bg-[#F6F9FC] border border-[#E7EDF5] flex items-center justify-center text-xs font-bold text-[#6B7A99]">
          VS
        </div>
        <div className="text-center">
          <p className="text-[10px] font-semibold text-[#22B07D] uppercase tracking-wide mb-0.5">Billed</p>
          <p className="text-xl font-bold text-[#22B07D] tabular-nums">
            MYR {totalBilled.toLocaleString()}
          </p>
        </div>
      </div>

      <ResponsiveContainer width="100%" height={200}>
        <BarChart data={data} margin={{ top: 0, right: 0, left: -10, bottom: 0 }} barSize={18} barGap={3}>
          <CartesianGrid vertical={false} stroke="#F0F4FA" />
          <XAxis
            dataKey="category"
            tick={{ fontSize: 11, fill: "#9EB0CC" }}
            axisLine={false}
            tickLine={false}
          />
          <YAxis
            tickFormatter={formatMYR}
            tick={{ fontSize: 10, fill: "#9EB0CC" }}
            axisLine={false}
            tickLine={false}
          />
          <Tooltip content={<CustomTooltip />} cursor={{ fill: "rgba(47,107,255,0.04)" }} />
          <Legend
            iconType="circle"
            iconSize={8}
            wrapperStyle={{ fontSize: "11px", color: "#6B7A99", paddingTop: "8px" }}
          />
          <Bar dataKey="provisioned" name="Provisioned" fill="#2F6BFF" radius={[4, 4, 0, 0]} />
          <Bar dataKey="billed" name="Billed" fill="#22B07D" radius={[4, 4, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>

      <button className="flex items-center gap-1 text-xs font-semibold text-[#2F6BFF] mt-2 hover:underline">
        View Cost Breakdown <ArrowRight className="w-3 h-3" />
      </button>
    </DashboardCard>
  );
}

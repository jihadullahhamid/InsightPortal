import React, { useState } from "react";
import { DashboardCard } from "./DashboardCard";
import { ArrowRight } from "lucide-react";
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const data = [
  { name: "Compute", value: 52, amount: 1089364, color: "#2F6BFF" },
  { name: "Database (SAP)", value: 22, amount: 461054, color: "#22B07D" },
  { name: "Storage", value: 12, amount: 251484, color: "#F59E0B" },
  { name: "Network", value: 7, amount: 146699, color: "#22B8B0" },
  { name: "Backup", value: 3, amount: 62871, color: "#8B5CF6" },
  { name: "Others", value: 4, amount: 83828, color: "#E65A5A" },
];

const CustomTooltip = ({ active, payload }: any) => {
  if (active && payload && payload.length) {
    const d = payload[0].payload;
    return (
      <div className="bg-white border border-[#E7EDF5] rounded-xl shadow-lg p-3 text-xs">
        <div className="flex items-center gap-1.5 mb-1">
          <div className="w-2 h-2 rounded-full" style={{ background: d.color }} />
          <span className="font-semibold text-[#14213D]">{d.name}</span>
        </div>
        <p className="text-[#6B7A99]">{d.value}%</p>
        <p className="font-semibold text-[#14213D] tabular-nums">MYR {d.amount.toLocaleString()}</p>
      </div>
    );
  }
  return null;
};

const renderCustomLabel = ({ cx, cy, name, value, color }: any) => null;

export function SpendMixCard() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const total = 2095300;

  return (
    <DashboardCard>
      <div className="flex items-center justify-between mb-3">
        <div>
          <h3 className="text-sm font-semibold text-[#14213D]">Spend Mix</h3>
          <p className="text-xs text-[#9EB0CC]">Q2 2026</p>
        </div>
      </div>

      <div className="flex items-center gap-4">
        {/* Donut Chart */}
        <div className="relative flex-shrink-0">
          <ResponsiveContainer width={130} height={130}>
            <PieChart>
              <Pie
                data={data}
                cx="50%"
                cy="50%"
                innerRadius={40}
                outerRadius={58}
                paddingAngle={2}
                dataKey="value"
                onMouseEnter={(_, index) => setActiveIndex(index)}
                onMouseLeave={() => setActiveIndex(null)}
              >
                {data.map((entry, index) => (
                  <Cell
                    key={`cell-${index}`}
                    fill={entry.color}
                    opacity={activeIndex === null || activeIndex === index ? 1 : 0.5}
                    style={{ cursor: "pointer", outline: "none" }}
                  />
                ))}
              </Pie>
              <Tooltip content={<CustomTooltip />} />
            </PieChart>
          </ResponsiveContainer>
          <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
            <span className="text-[9px] font-semibold text-[#9EB0CC]">MYR</span>
            <span className="text-sm font-bold text-[#14213D] tabular-nums leading-tight">2.095M</span>
          </div>
        </div>

        {/* Legend */}
        <div className="flex-1 space-y-1.5">
          {data.map((item, i) => (
            <div
              key={item.name}
              className="flex items-center justify-between"
              onMouseEnter={() => setActiveIndex(i)}
              onMouseLeave={() => setActiveIndex(null)}
            >
              <div className="flex items-center gap-1.5">
                <div className="w-2 h-2 rounded-full flex-shrink-0" style={{ background: item.color }} />
                <span className="text-xs text-[#6B7A99]">{item.name}</span>
              </div>
              <span className="text-xs font-semibold text-[#14213D] tabular-nums">{item.value}%</span>
            </div>
          ))}
        </div>
      </div>

      <button className="flex items-center gap-1 text-xs font-semibold text-[#2F6BFF] mt-3 hover:underline">
        View Spend Analysis <ArrowRight className="w-3 h-3" />
      </button>
    </DashboardCard>
  );
}

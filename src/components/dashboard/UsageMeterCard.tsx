import React, { useEffect, useState } from "react";
import { DashboardCard } from "./DashboardCard";
import { ArrowRight, Info } from "lucide-react";

const resources = [
  { label: "vCPU", provisioned: 3420, base: 2500, max: 5000, utilization: 68, icon: "⚙️" },
  { label: "Memory (GB)", provisioned: 148, base: 100, max: 200, utilization: 74, icon: "🗃️" },
  { label: "Storage (TB)", provisioned: 812, base: 600, max: 1200, utilization: 65, icon: "💾" },
  { label: "Backup (TB)", provisioned: 72, base: 50, max: 100, utilization: 72, icon: "🔄" },
];

export function UsageMeterCard() {
  const [animated, setAnimated] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setAnimated(true), 400);
    return () => clearTimeout(timer);
  }, []);

  return (
    <DashboardCard>
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="text-sm font-semibold text-[#14213D]">Usage Meter</h3>
          <p className="text-xs text-[#9EB0CC]">Q2 2026</p>
        </div>
        <Info className="w-4 h-4 text-[#9EB0CC] cursor-pointer" strokeWidth={1.5} />
      </div>

      {/* Table Header */}
      <div className="grid grid-cols-[1fr_60px_60px_60px_1.5fr_60px] gap-2 mb-2 px-1">
        <span className="text-[10px] font-semibold text-[#9EB0CC] uppercase tracking-wide">Resource</span>
        <span className="text-[10px] font-semibold text-[#9EB0CC] uppercase tracking-wide text-right">Provisioned</span>
        <span className="text-[10px] font-semibold text-[#9EB0CC] uppercase tracking-wide text-right">Base</span>
        <span className="text-[10px] font-semibold text-[#9EB0CC] uppercase tracking-wide text-right">Max</span>
        <span className="text-[10px] font-semibold text-[#9EB0CC] uppercase tracking-wide"></span>
        <span className="text-[10px] font-semibold text-[#9EB0CC] uppercase tracking-wide text-right">Utilization</span>
      </div>

      <div className="space-y-3">
        {resources.map((r) => {
          const basePos = (r.base / r.max) * 100;
          const filledWidth = animated ? (r.provisioned / r.max) * 100 : 0;
          return (
            <div key={r.label} className="grid grid-cols-[1fr_60px_60px_60px_1.5fr_60px] gap-2 items-center px-1">
              <div className="flex items-center gap-1.5">
                <span className="text-sm">{r.icon}</span>
                <span className="text-xs font-medium text-[#14213D]">{r.label}</span>
              </div>
              <span className="text-xs text-[#14213D] tabular-nums text-right font-medium">{r.provisioned.toLocaleString()}</span>
              <span className="text-xs text-[#6B7A99] tabular-nums text-right">{r.base.toLocaleString()}</span>
              <span className="text-xs text-[#6B7A99] tabular-nums text-right">{r.max.toLocaleString()}</span>
              {/* Bullet meter */}
              <div className="relative h-3 bg-[#F0F4FA] rounded-full overflow-visible">
                {/* Filled bar */}
                <div
                  className="absolute top-0 left-0 h-full bg-[#2F6BFF] rounded-full transition-all duration-700 ease-out"
                  style={{ width: `${filledWidth}%` }}
                />
                {/* Base marker */}
                <div
                  className="absolute top-[-3px] bottom-[-3px] w-0.5 bg-[#14213D] rounded-full z-10"
                  style={{ left: `${basePos}%` }}
                />
                {/* Max marker */}
                <div className="absolute top-[-3px] bottom-[-3px] w-0.5 bg-[#9EB0CC] rounded-full z-10 right-0" />
              </div>
              <span className="text-xs font-semibold text-[#14213D] tabular-nums text-right">{r.utilization}%</span>
            </div>
          );
        })}
      </div>

      <button className="flex items-center gap-1 text-xs font-semibold text-[#2F6BFF] mt-4 hover:underline">
        View Usage Details <ArrowRight className="w-3 h-3" />
      </button>
    </DashboardCard>
  );
}

import React from "react";
import { DashboardCard } from "./DashboardCard";
import { ArrowRight } from "lucide-react";

const clusters = [
  { label: "Production", count: 11, pct: 48, color: "#2F6BFF", textColor: "white", colSpan: 2, rowSpan: 2 },
  { label: "UAT", count: 4, pct: 17, color: "#22B07D", textColor: "white", colSpan: 1, rowSpan: 1 },
  { label: "Development", count: 4, pct: 17, color: "#22B8B0", textColor: "white", colSpan: 1, rowSpan: 1 },
  { label: "DR", count: 2, pct: 9, color: "#8B5CF6", textColor: "white", colSpan: 1, rowSpan: 1 },
  { label: "Others", count: 2, pct: 9, color: "#F59E0B", textColor: "white", colSpan: 1, rowSpan: 1 },
];

export function ClusterDistributionCard() {
  return (
    <DashboardCard>
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="text-sm font-semibold text-[#14213D]">Cluster Distribution</h3>
        </div>
        <span className="text-xs text-[#9EB0CC]">Total 23 Clusters</span>
      </div>

      {/* Treemap-style grid */}
      <div className="grid grid-cols-2 gap-1.5" style={{ gridTemplateRows: "auto auto" }}>
        {/* Production - large tile */}
        <div
          className="rounded-xl p-3 flex flex-col justify-between"
          style={{ background: clusters[0].color, gridRow: "1 / 3" }}
        >
          <span className="text-sm font-bold text-white">{clusters[0].label}</span>
          <div>
            <p className="text-2xl font-bold text-white tabular-nums">{clusters[0].count}</p>
            <p className="text-xs text-white/80">{clusters[0].pct}%</p>
          </div>
        </div>

        {/* Right side - 2x2 grid */}
        <div className="grid grid-cols-2 gap-1.5">
          {clusters.slice(1).map((c) => (
            <div
              key={c.label}
              className="rounded-xl p-2.5 flex flex-col justify-between"
              style={{ background: c.color }}
            >
              <span className="text-xs font-semibold text-white">{c.label}</span>
              <div>
                <p className="text-lg font-bold text-white tabular-nums">{c.count}</p>
                <p className="text-[10px] text-white/80">{c.pct}%</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <button className="flex items-center gap-1 text-xs font-semibold text-[#2F6BFF] mt-3 hover:underline">
        View Cluster Details <ArrowRight className="w-3 h-3" />
      </button>
    </DashboardCard>
  );
}

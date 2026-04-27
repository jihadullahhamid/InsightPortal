import React from "react";
import { DashboardCard } from "./DashboardCard";
import { StatusBadge } from "./StatusBadge";
import { ArrowRight, Bell, ChevronRight, Shield } from "lucide-react";

const alerts = [
  {
    id: 1,
    label: "Invoice #INV-Q2-2026-63 due",
    badge: "Due in 17 days",
    variant: "danger" as const,
    dot: "#E65A5A",
  },
  {
    id: 2,
    label: "SAF signature pending",
    badge: "Due in 5 days",
    variant: "warning" as const,
    dot: "#F59E0B",
  },
  {
    id: 3,
    label: "SLA uptime at 99.97%",
    badge: "On Track",
    variant: "info" as const,
    dot: "#2F6BFF",
  },
];

export function ActionsAlertsCard() {
  return (
    <DashboardCard>
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg bg-[#FFF8E6] flex items-center justify-center">
            <Bell className="w-4 h-4 text-[#F59E0B]" strokeWidth={1.5} />
          </div>
          <h3 className="text-sm font-semibold text-[#14213D]">Actions & Alerts</h3>
        </div>
      </div>

      {/* Alert Rows */}
      <div className="space-y-1 mb-3">
        {alerts.map((alert) => (
          <button
            key={alert.id}
            className="w-full flex items-center justify-between p-2.5 rounded-xl hover:bg-[#F6F9FC] transition-colors group"
          >
            <div className="flex items-center gap-2.5">
              <div
                className="w-2 h-2 rounded-full flex-shrink-0"
                style={{ background: alert.dot }}
              />
              <span className="text-xs font-medium text-[#14213D] text-left">{alert.label}</span>
            </div>
            <div className="flex items-center gap-2">
              <StatusBadge variant={alert.variant}>{alert.badge}</StatusBadge>
              <ChevronRight className="w-3.5 h-3.5 text-[#C8D4E6] group-hover:text-[#2F6BFF] transition-colors" />
            </div>
          </button>
        ))}
      </div>

      {/* Recommendation Panel */}
      <div className="bg-[#F0FBF6] border border-[#C3EDD8] rounded-xl p-3 hover:shadow-md transition-all duration-200 cursor-pointer hover:-translate-y-0.5">
        <div className="flex items-start gap-2.5">
          <div className="w-7 h-7 rounded-lg bg-[#E6F9F2] flex items-center justify-center flex-shrink-0 mt-0.5">
            <Shield className="w-4 h-4 text-[#22B07D]" strokeWidth={1.5} />
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-[10px] font-semibold text-[#22B07D] uppercase tracking-wide mb-0.5">Recommendation</p>
            <p className="text-xs font-semibold text-[#14213D]">Optimize non-production resources</p>
            <p className="text-xs text-[#6B7A99] mt-0.5">Potential savings up to MYR 45,800 / quarter</p>
          </div>
          <ChevronRight className="w-4 h-4 text-[#22B07D] flex-shrink-0 mt-2" />
        </div>
      </div>

      <button className="flex items-center gap-1 text-xs font-semibold text-[#2F6BFF] mt-3 hover:underline">
        View All Actions <ArrowRight className="w-3 h-3" />
      </button>
    </DashboardCard>
  );
}

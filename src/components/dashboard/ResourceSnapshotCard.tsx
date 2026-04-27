import React from "react";
import { DashboardCard } from "./DashboardCard";
import { ArrowRight, Monitor, Database, Server, Box, Globe, Layers } from "lucide-react";

const resources = [
  { label: "Active VMs", value: "428", icon: Monitor, iconBg: "#EAF1FF", iconColor: "#2F6BFF" },
  { label: "SAP HANA", value: "96", icon: Database, iconBg: "#E6F9F2", iconColor: "#22B07D" },
  { label: "Non-HANA", value: "332", icon: Server, iconBg: "#F0ECFF", iconColor: "#8B5CF6" },
  { label: "Provisioned", value: "359 (46%)", icon: Box, iconBg: "#EAF1FF", iconColor: "#2F6BFF" },
  { label: "De-provisioned", value: "86 (10%)", icon: Box, iconBg: "#FEF0F0", iconColor: "#E65A5A" },
  { label: "Environments", value: "4", icon: Globe, iconBg: "#E6F9F2", iconColor: "#22B07D" },
  { label: "Clusters", value: "23", icon: Layers, iconBg: "#FFF8E6", iconColor: "#F59E0B" },
];

export function ResourceSnapshotCard() {
  return (
    <DashboardCard>
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="text-sm font-semibold text-[#14213D]">Resources Snapshot</h3>
          <p className="text-xs text-[#9EB0CC]">Q2 2026</p>
        </div>
      </div>

      <div className="space-y-2">
        {resources.map((r) => {
          const Icon = r.icon;
          return (
            <div key={r.label} className="flex items-center justify-between py-1.5">
              <div className="flex items-center gap-2.5">
                <div
                  className="w-7 h-7 rounded-lg flex items-center justify-center"
                  style={{ background: r.iconBg }}
                >
                  <Icon className="w-4 h-4" style={{ color: r.iconColor }} strokeWidth={1.5} />
                </div>
                <span className="text-xs text-[#6B7A99]">{r.label}</span>
              </div>
              <span className="text-xs font-semibold text-[#14213D] tabular-nums">{r.value}</span>
            </div>
          );
        })}
      </div>

      <button className="flex items-center gap-1 text-xs font-semibold text-[#2F6BFF] mt-3 hover:underline">
        View All Resources <ArrowRight className="w-3 h-3" />
      </button>
    </DashboardCard>
  );
}

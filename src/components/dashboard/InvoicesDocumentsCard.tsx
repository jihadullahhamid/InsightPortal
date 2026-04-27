import React, { useState } from "react";
import { DashboardCard } from "./DashboardCard";
import { ArrowRight, Download, FileText } from "lucide-react";

const invoices = [
  { name: "Invoice_Q2_2026_63.pdf", date: "5 Jun 2026", type: "pdf", color: "#E65A5A" },
  { name: "SAF_Enterprise_Platform.pdf", date: "21 May 2026", type: "pdf", color: "#E65A5A" },
  { name: "SLA_Report_Q2_2026.xlsx", date: "10 May 2026", type: "xlsx", color: "#22B07D" },
];

const documents = [
  { name: "Contract_Agreement_2026.pdf", date: "1 Apr 2026", type: "pdf", color: "#E65A5A" },
  { name: "SLA_Framework_v2.pdf", date: "28 Mar 2026", type: "pdf", color: "#E65A5A" },
  { name: "Resource_Plan_Q2.xlsx", date: "15 Mar 2026", type: "xlsx", color: "#22B07D" },
];

export function InvoicesDocumentsCard() {
  const [activeTab, setActiveTab] = useState<"invoices" | "documents">("invoices");
  const items = activeTab === "invoices" ? invoices : documents;

  return (
    <DashboardCard>
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg bg-[#EAF1FF] flex items-center justify-center">
            <FileText className="w-4 h-4 text-[#2F6BFF]" strokeWidth={1.5} />
          </div>
          <h3 className="text-sm font-semibold text-[#14213D]">Invoices & Documents</h3>
        </div>
        <button className="text-xs font-semibold text-[#2F6BFF] hover:underline">View All</button>
      </div>

      {/* Tabs */}
      <div className="flex gap-0 border-b border-[#E7EDF5] mb-3">
        {(["invoices", "documents"] as const).map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-3 py-1.5 text-xs font-semibold capitalize transition-colors relative ${
              activeTab === tab ? "text-[#2F6BFF]" : "text-[#9EB0CC] hover:text-[#6B7A99]"
            }`}
          >
            {tab === "invoices" ? "Invoices" : "Documents"}
            {activeTab === tab && (
              <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#2F6BFF] rounded-t-full" />
            )}
          </button>
        ))}
      </div>

      {/* List */}
      <div className="space-y-1">
        {items.map((item) => (
          <div
            key={item.name}
            className="flex items-center justify-between py-2 px-2 rounded-lg hover:bg-[#F6F9FC] transition-colors group"
          >
            <div className="flex items-center gap-2.5 min-w-0">
              <div
                className="w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0"
                style={{ background: item.color + "15" }}
              >
                <FileText className="w-3.5 h-3.5" style={{ color: item.color }} strokeWidth={1.5} />
              </div>
              <div className="min-w-0">
                <p className="text-xs font-medium text-[#14213D] truncate">{item.name}</p>
                <p className="text-[10px] text-[#9EB0CC]">{item.date}</p>
              </div>
            </div>
            <button className="w-7 h-7 rounded-lg flex items-center justify-center hover:bg-[#EAF1FF] transition-colors flex-shrink-0">
              <Download className="w-3.5 h-3.5 text-[#9EB0CC] group-hover:text-[#2F6BFF] transition-colors" strokeWidth={1.5} />
            </button>
          </div>
        ))}
      </div>

      <button className="flex items-center gap-1 text-xs font-semibold text-[#2F6BFF] mt-3 hover:underline">
        View All Invoices & Documents <ArrowRight className="w-3 h-3" />
      </button>
    </DashboardCard>
  );
}

import React from "react";
import { ArrowRight, Shield, Clock, TrendingUp } from "lucide-react";
import { StatusBadge } from "./StatusBadge";

const metrics = [
  {
    label: "Quarter Billed (Apr–Jun 2026)",
    value: "MYR 547,500.00",
    sub: "vs Q1 2026",
    change: "+4.1%",
    changeType: "up" as const,
    icon: null,
  },
  {
    label: "Annual Contract Value",
    value: "MYR 2,095,700.00",
    sub: null,
    change: null,
    changeType: null,
    icon: null,
  },
  {
    label: "Renewal Countdown",
    value: "87 days",
    sub: "Until 21 Aug 2026",
    change: null,
    changeType: null,
    icon: "clock",
  },
  {
    label: "SAF Status",
    value: "Accepted",
    sub: "All services accepted",
    change: null,
    changeType: null,
    icon: "shield",
    link: "View SAF",
    statusColor: "success" as const,
  },
  {
    label: "SLA Performance (Q2 2026)",
    value: "99.97%",
    sub: "On Track",
    change: null,
    changeType: null,
    icon: "sla",
    link: "View SLA Details",
    statusColor: "success" as const,
  },
];

const billingJourney = [
  { month: "APR 2026", amount: "MYR 547,500.00", status: "Paid", step: 1, done: true },
  { month: "MAY 2026", amount: "MYR 547,500.00", status: "Paid", step: 2, done: true },
  { month: "JUN 2026", amount: "MYR 547,500.00", status: "Upcoming", step: 3, done: false },
];

export function ContractSummaryHero() {
  return (
    <div className="bg-white rounded-2xl border border-[#E7EDF5] shadow-[0_12px_36px_rgba(20,33,61,0.06)] p-6 relative overflow-hidden">
      {/* Wave background pattern */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <svg
          className="absolute right-0 top-0 h-full opacity-[0.045]"
          width="700"
          height="320"
          viewBox="0 0 700 320"
          fill="none"
          preserveAspectRatio="xMidYMid slice"
        >
          <path d="M0 80 Q175 20 350 80 T700 80" stroke="#2F6BFF" strokeWidth="2" fill="none"/>
          <path d="M0 120 Q175 60 350 120 T700 120" stroke="#2F6BFF" strokeWidth="2" fill="none"/>
          <path d="M0 160 Q175 100 350 160 T700 160" stroke="#2F6BFF" strokeWidth="2" fill="none"/>
          <path d="M0 200 Q175 140 350 200 T700 200" stroke="#2F6BFF" strokeWidth="2" fill="none"/>
          <path d="M0 240 Q175 180 350 240 T700 240" stroke="#2F6BFF" strokeWidth="2" fill="none"/>
          <path d="M0 280 Q175 220 350 280 T700 280" stroke="#2F6BFF" strokeWidth="2" fill="none"/>
          <path d="M0 40 Q175 -20 350 40 T700 40" stroke="#2F6BFF" strokeWidth="1.5" fill="none"/>
          <path d="M0 320 Q175 260 350 320 T700 320" stroke="#2F6BFF" strokeWidth="1.5" fill="none"/>
        </svg>
      </div>

      <div className="relative z-10">
        {/* Header */}
        <div className="flex items-start gap-4 mb-6">
          <div className="w-12 h-12 rounded-xl bg-[#EAF1FF] flex items-center justify-center flex-shrink-0">
            <Shield className="w-6 h-6 text-[#2F6BFF]" strokeWidth={1.5} />
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-[#9EB0CC] mb-1">CONTRACT SUMMARY</p>
            <div className="flex items-center gap-3">
              <h1 className="text-4xl font-bold text-[#14213D] tracking-tight">Enterprise – Platinum</h1>
              <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-semibold bg-[#EAF1FF] text-[#2F6BFF] border border-[#C8D9FF]">
                Platinum Tier
              </span>
            </div>
            <p className="text-sm text-[#6B7A99] mt-1">Contract Period: 1 Apr 2026 – 31 Mar 2027</p>
          </div>
        </div>

        {/* Metrics Grid */}
        <div className="grid grid-cols-5 gap-5 mb-6">
          {/* Quarter Billed */}
          <div className="col-span-1">
            <p className="text-xs text-[#9EB0CC] mb-1.5">Quarter Billed (Apr–Jun 2026)</p>
            <div className="flex items-center gap-1.5">
              <span className="text-2xl font-bold text-[#14213D] tabular-nums">MYR 547,500.00</span>
              <div className="w-6 h-6 rounded bg-[#F6F9FC] border border-[#E7EDF5] flex items-center justify-center cursor-pointer hover:bg-[#EAF1FF] transition-colors">
                <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                  <rect x="1" y="1" width="10" height="10" rx="1.5" stroke="#9EB0CC" strokeWidth="1.2"/>
                  <path d="M3 4h6M3 6h4" stroke="#9EB0CC" strokeWidth="1.2" strokeLinecap="round"/>
                </svg>
              </div>
            </div>
            <div className="flex items-center gap-1 mt-1">
              <span className="text-xs text-[#6B7A99]">vs Q1 2026</span>
              <span className="text-xs font-semibold text-[#22B07D] flex items-center gap-0.5">
                <TrendingUp className="w-3 h-3" />
                4.1%
              </span>
            </div>
          </div>

          {/* Annual Contract Value */}
          <div className="col-span-1">
            <p className="text-xs text-[#9EB0CC] mb-1.5">Annual Contract Value</p>
            <span className="text-2xl font-bold text-[#14213D] tabular-nums">MYR 2,095,700.00</span>
          </div>

          {/* Renewal Countdown */}
          <div className="col-span-1">
            <p className="text-xs text-[#9EB0CC] mb-1.5">Renewal Countdown</p>
            <div className="flex items-center gap-2">
              <div className="w-9 h-9 rounded-xl bg-[#EAF1FF] flex items-center justify-center">
                <Clock className="w-5 h-5 text-[#2F6BFF]" strokeWidth={1.5} />
              </div>
              <div>
                <span className="text-2xl font-bold text-[#14213D] tabular-nums">87</span>
                <span className="text-sm text-[#6B7A99] ml-1">days</span>
                <p className="text-xs text-[#9EB0CC]">Until 21 Aug 2026</p>
              </div>
            </div>
          </div>

          {/* SAF Status */}
          <div className="col-span-1">
            <p className="text-xs text-[#9EB0CC] mb-1.5">SAF Status</p>
            <div className="flex items-center gap-2 mb-1">
              <div className="w-7 h-7 rounded-lg bg-[#E6F9F2] flex items-center justify-center">
                <Shield className="w-4 h-4 text-[#22B07D]" strokeWidth={1.5} />
              </div>
              <span className="text-lg font-bold text-[#22B07D]">Accepted</span>
            </div>
            <p className="text-xs text-[#9EB0CC] mb-1.5">All services accepted</p>
            <button className="flex items-center gap-1 text-xs font-semibold text-[#2F6BFF] hover:underline">
              View SAF <ArrowRight className="w-3 h-3" />
            </button>
          </div>

          {/* SLA Performance */}
          <div className="col-span-1">
            <p className="text-xs text-[#9EB0CC] mb-1.5">SLA Performance (Q2 2026)</p>
            <div className="flex items-center gap-2 mb-1">
              <div className="flex items-center">
                <svg width="32" height="28" viewBox="0 0 32 28" fill="none">
                  <path d="M4 24 A14 14 0 0 1 28 24" stroke="#E7EDF5" strokeWidth="3.5" fill="none" strokeLinecap="round"/>
                  <path d="M4 24 A14 14 0 0 1 28 24" stroke="#22B07D" strokeWidth="3.5" fill="none" strokeLinecap="round" strokeDasharray="44" strokeDashoffset="2"/>
                </svg>
              </div>
              <span className="text-2xl font-bold text-[#14213D] tabular-nums">99.97%</span>
            </div>
            <StatusBadge variant="success">On Track</StatusBadge>
            <br />
            <button className="flex items-center gap-1 text-xs font-semibold text-[#2F6BFF] hover:underline mt-1.5">
              View SLA Details <ArrowRight className="w-3 h-3" />
            </button>
          </div>
        </div>

        {/* Billing Journey */}
        <div className="border-t border-[#E7EDF5] pt-4">
          <div className="flex items-center gap-6">
            <div className="flex-shrink-0">
              <p className="text-xs font-semibold text-[#6B7A99] mb-3">Billing Journey • Apr–Jun 2026</p>
            </div>
            <div className="flex items-center gap-0 flex-1">
              {billingJourney.map((item, i) => (
                <React.Fragment key={item.step}>
                  <div className="flex flex-col items-center">
                    <div
                      className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold border-2 ${
                        item.done
                          ? "bg-[#22B07D] border-[#22B07D] text-white"
                          : "bg-white border-[#2F6BFF] text-[#2F6BFF]"
                      }`}
                    >
                      {item.step}
                    </div>
                    <div className="text-center mt-2">
                      <p className="text-xs font-semibold text-[#14213D]">{item.month}</p>
                      <p className="text-xs text-[#6B7A99] tabular-nums">{item.amount}</p>
                      <StatusBadge variant={item.done ? "success" : "info"} className="mt-1 text-[10px]">
                        {item.status}
                      </StatusBadge>
                    </div>
                  </div>
                  {i < billingJourney.length - 1 && (
                    <div
                      className={`flex-1 h-0.5 mx-2 mb-8 ${
                        item.done ? "bg-[#22B07D]" : "bg-[#E7EDF5]"
                      }`}
                    />
                  )}
                </React.Fragment>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

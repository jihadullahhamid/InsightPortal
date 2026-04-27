import React from "react";
import { Bell, Search, ChevronDown } from "lucide-react";

const navItems = [
  { label: "Overview", icon: "⊞", active: true },
  { label: "Contracts", icon: "📄", active: false },
  { label: "Usage", icon: "📊", active: false },
  { label: "Billing", icon: "💳", active: false },
  { label: "Resources", icon: "🖥️", active: false },
  { label: "Reports", icon: "📈", active: false },
];

export function TopNav() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white border-b border-[#E7EDF5] h-[72px] flex items-center px-6 shadow-[0_1px_4px_rgba(20,33,61,0.06)]">
      {/* Logo */}
      <div className="flex items-center gap-2 mr-8 flex-shrink-0">
        <div className="w-8 h-8 bg-[#EAF1FF] rounded-lg flex items-center justify-center">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
            <path d="M12 2C7.5 2 4 5.5 4 10c0 2.4 1.1 4.6 2.8 6.1L12 22l5.2-5.9C18.9 14.6 20 12.4 20 10c0-4.5-3.5-8-8-8z" fill="#2F6BFF" opacity="0.15"/>
            <path d="M12 2C7.5 2 4 5.5 4 10c0 2.4 1.1 4.6 2.8 6.1L12 22l5.2-5.9C18.9 14.6 20 12.4 20 10c0-4.5-3.5-8-8-8z" stroke="#2F6BFF" strokeWidth="1.5" fill="none"/>
            <circle cx="12" cy="10" r="3" fill="#2F6BFF"/>
          </svg>
        </div>
        <div className="flex items-center gap-1">
          <span className="text-[#14213D] font-bold text-lg tracking-tight">AwanHeitech</span>
          <span className="text-[#2F6BFF] font-bold text-lg tracking-tight">Insight</span>
        </div>
      </div>

      {/* Nav Links */}
      <nav className="flex items-center gap-1 flex-1">
        {navItems.map((item) => (
          <button
            key={item.label}
            className={`flex items-center gap-1.5 px-3 py-2 text-sm font-medium rounded-lg transition-colors relative ${
              item.active
                ? "text-[#2F6BFF]"
                : "text-[#6B7A99] hover:text-[#14213D] hover:bg-[#F6F9FC]"
            }`}
          >
            {item.label === "Overview" && (
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <rect x="1" y="1" width="6" height="6" rx="1.5" fill={item.active ? "#2F6BFF" : "#9EB0CC"} />
                <rect x="9" y="1" width="6" height="6" rx="1.5" fill={item.active ? "#2F6BFF" : "#9EB0CC"} />
                <rect x="1" y="9" width="6" height="6" rx="1.5" fill={item.active ? "#2F6BFF" : "#9EB0CC"} />
                <rect x="9" y="9" width="6" height="6" rx="1.5" fill={item.active ? "#2F6BFF" : "#9EB0CC"} />
              </svg>
            )}
            {item.label === "Contracts" && (
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <rect x="2" y="1" width="12" height="14" rx="2" stroke="#9EB0CC" strokeWidth="1.5"/>
                <path d="M5 5h6M5 8h6M5 11h4" stroke="#9EB0CC" strokeWidth="1.5" strokeLinecap="round"/>
              </svg>
            )}
            {item.label === "Usage" && (
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M2 12l3-4 3 2 3-5 3 3" stroke="#9EB0CC" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            )}
            {item.label === "Billing" && (
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <rect x="1" y="3" width="14" height="10" rx="2" stroke="#9EB0CC" strokeWidth="1.5"/>
                <path d="M1 7h14" stroke="#9EB0CC" strokeWidth="1.5"/>
              </svg>
            )}
            {item.label === "Resources" && (
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <rect x="1" y="2" width="14" height="8" rx="1.5" stroke="#9EB0CC" strokeWidth="1.5"/>
                <path d="M5 14h6M8 10v4" stroke="#9EB0CC" strokeWidth="1.5" strokeLinecap="round"/>
              </svg>
            )}
            {item.label === "Reports" && (
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M3 12V8M6 12V5M9 12V7M12 12V3" stroke="#9EB0CC" strokeWidth="1.5" strokeLinecap="round"/>
              </svg>
            )}
            {item.label}
            {item.active && (
              <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#2F6BFF] rounded-t-full" />
            )}
          </button>
        ))}
      </nav>

      {/* Right section */}
      <div className="flex items-center gap-3 flex-shrink-0">
        {/* Search */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#9EB0CC]" />
          <input
            type="text"
            placeholder="Search insights, invoices, resources..."
            className="pl-9 pr-4 py-2 text-sm bg-[#F6F9FC] border border-[#E7EDF5] rounded-xl w-64 focus:outline-none focus:ring-2 focus:ring-[#2F6BFF]/30 focus:border-[#2F6BFF] transition-all placeholder:text-[#9EB0CC] text-[#14213D]"
          />
        </div>

        {/* Notification Bell */}
        <button className="relative w-10 h-10 flex items-center justify-center rounded-xl hover:bg-[#F6F9FC] transition-colors">
          <Bell className="w-5 h-5 text-[#6B7A99]" />
          <span className="absolute top-1.5 right-1.5 w-4 h-4 bg-[#E65A5A] text-white text-[9px] font-bold rounded-full flex items-center justify-center">2</span>
        </button>

        {/* User Avatar */}
        <button className="flex items-center gap-2 pl-1 pr-2 py-1 rounded-xl hover:bg-[#F6F9FC] transition-colors">
          <img
            src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=40&h=40&q=80&fit=crop&crop=face"
            alt="User"
            className="w-8 h-8 rounded-full object-cover ring-2 ring-[#E7EDF5]"
          />
          <ChevronDown className="w-3.5 h-3.5 text-[#9EB0CC]" />
        </button>
      </div>
    </header>
  );
}

import { Suspense } from "react";
import FariaSidebar from "@/components/layout/managebac-sidebar";
import { AccessGate } from "@/components/layout/access-gate";
import { PageTransition } from "@/components/layout/page-transition";

export default function StudentLayout({ children }: { children: React.ReactNode }) {
  return (
    <AccessGate>
      <Suspense fallback={<div className="flex items-center justify-center h-screen text-[#8a98aa]">Loading...</div>}>
        <div className="flex h-screen overflow-hidden">
          <FariaSidebar />
          <div className="flex-1 flex flex-col min-w-0">
            {/* Faria Top Header */}
            <header className="h-[58px] bg-white flex items-center justify-between px-5 gap-4 flex-shrink-0" style={{ boxShadow: "0 2px 8px rgba(0,0,0,.15)" }}>
              <div className="flex items-center gap-3">
                <button className="text-[#4f5f7c] text-[21px]">
                  <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="18" x2="21" y2="18"/></svg>
                </button>
              </div>

              {/* Search */}
              <div className="flex-1 max-w-[320px] h-[36px] rounded-[5px] border border-[#cfd8e3] bg-white flex items-center gap-[11px] px-[14px] text-[#43516a] text-[14px]">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
                <span className="text-[#43516a]">Search</span>
              </div>

              <div className="flex-1" />

              {/* Right icons */}
              <div className="flex items-center gap-3">
                <button className="w-[36px] h-[36px] bg-[#176de7] rounded-[8px] flex items-center justify-center text-white text-[16px]">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
                </button>
                <button className="w-5 h-5 text-[#34445f] relative flex items-center justify-center">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>
                  <span className="absolute -top-[9px] -right-[12px] bg-[#dc2f23] text-white rounded-[10px] text-[10px] leading-[17px] h-[17px] min-w-[25px] text-center font-bold">3</span>
                </button>
                <button className="w-5 h-5 text-[#34445f] flex items-center justify-center">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>
                </button>
                <span className="bg-[#dbeafe] text-[#1665d8] border border-[#9bc5ff] rounded-[6px] px-[9px] py-[2px] text-[12px] font-bold">6 of 7</span>
                <div className="w-[38px] h-[38px] rounded-full bg-[#e9eef5] flex items-center justify-center overflow-hidden flex-shrink-0 ml-1">
                  <svg width="38" height="38" viewBox="0 0 80 80"><rect width="80" height="80" fill="#e9eef5"/><circle cx="40" cy="35" r="23" fill="#6b3d24"/><circle cx="40" cy="39" r="15" fill="#f0bd91"/><path d="M22 38c2-19 12-27 28-22 8 3 12 12 10 24-8-11-23-13-38-2z" fill="#542b1d"/><circle cx="34" cy="39" r="2" fill="#111827"/><circle cx="46" cy="39" r="2" fill="#111827"/><path d="M33 50c5 4 10 4 15 0" stroke="#a44737" strokeWidth="2" fill="none" strokeLinecap="round"/><path d="M12 80c4-17 17-27 28-27s24 10 28 27z" fill="#6082b6"/></svg>
                </div>
              </div>
            </header>

            {/* Page Content */}
            <main className="flex-1 overflow-auto bg-[#f1f4f8]">
              <PageTransition>{children}</PageTransition>
            </main>
          </div>
        </div>
      </Suspense>
    </AccessGate>
  );
}

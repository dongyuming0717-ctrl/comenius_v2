"use client";

const SCHOOL_COSTS: Record<string, { tuition: number; living: number; currency: string }> = {
  MIT: { tuition: 60000, living: 20000, currency: "USD" },
  Stanford: { tuition: 62000, living: 22000, currency: "USD" },
  Harvard: { tuition: 59000, living: 21000, currency: "USD" },
  Cambridge: { tuition: 28000, living: 14000, currency: "GBP" },
  Oxford: { tuition: 30000, living: 14000, currency: "GBP" },
  LSE: { tuition: 27000, living: 16000, currency: "GBP" },
  Imperial: { tuition: 35000, living: 15000, currency: "GBP" },
  UCL: { tuition: 29000, living: 15000, currency: "GBP" },
  HKU: { tuition: 182000, living: 60000, currency: "HKD" },
  NUS: { tuition: 35000, living: 12000, currency: "SGD" },
};

const EXCHANGE: Record<string, number> = { USD: 7.2, GBP: 9.1, HKD: 0.92, SGD: 5.4 };

export function CostCalculator({ schoolName }: { schoolName: string }) {
  const cost = SCHOOL_COSTS[schoolName];
  if (!cost) return null;
  const totalLocal = Math.round((cost.tuition + cost.living) * (EXCHANGE[cost.currency] || 1));

  return (
    <div className="bg-white rounded-xl border p-4 space-y-2">
      <h3 className="text-[12px] font-semibold text-zinc-700">Estimated Cost: {schoolName}</h3>
      <div className="grid grid-cols-2 gap-2 text-[11px]">
        <div><span className="text-zinc-400">Tuition:</span> <span className="font-medium">{cost.currency} {cost.tuition.toLocaleString()}</span></div>
        <div><span className="text-zinc-400">Living:</span> <span className="font-medium">{cost.currency} {cost.living.toLocaleString()}</span></div>
        <div><span className="text-zinc-400">Total:</span> <span className="font-medium text-[#BD4843]">{cost.currency} {(cost.tuition + cost.living).toLocaleString()}</span></div>
        <div><span className="text-zinc-400">≈ RMB:</span> <span className="font-bold text-[#BD4843]">¥{totalLocal.toLocaleString()}/year</span></div>
      </div>
      <p className="text-[10px] text-zinc-300">Estimates only. Check official school websites for current rates.</p>
    </div>
  );
}

"use client";

interface Step {
  label: string;
  description?: string;
}

export function StepIndicator({ steps, current }: { steps: Step[]; current: number }) {
  return (
    <div className="flex items-center gap-0">
      {steps.map((step, i) => (
        <div key={i} className="flex items-center flex-1 last:flex-none">
          <div className="flex flex-col items-center">
            <div
              className="w-9 h-9 rounded-full flex items-center justify-center text-sm font-semibold border-2 transition-colors"
              style={{
                backgroundColor: i < current ? "#1e40af" : i === current ? "#eff6ff" : "#fff",
                borderColor: i <= current ? "#1e40af" : "#e2e8f0",
                color: i < current ? "#fff" : i === current ? "#1e40af" : "#94a3b8",
              }}
            >
              {i < current ? "✓" : i + 1}
            </div>
            <p
              className="mt-2 text-xs font-medium"
              style={{ color: i <= current ? "#0f172a" : "#cbd5e1" }}
            >
              {step.label}
            </p>
            {step.description && (
              <p className="text-[10px] text-[#94a3b8] mt-0.5">{step.description}</p>
            )}
          </div>
          {i < steps.length - 1 && (
            <div className="flex-1 h-0.5 mx-3 mt-[-1.5rem]" style={{ background: i < current ? "#1e40af" : "#e2e8f0" }} />
          )}
        </div>
      ))}
    </div>
  );
}

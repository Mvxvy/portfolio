"use client";

import { FunnelChart as FunnelChartBase } from "@/components/ui/funnel-chart";

const DATA = [
  { label: "Registered", value: 100, displayValue: "100%", color: "#161616" },
  { label: "Started KYC", value: 19.6, displayValue: "19.6%", color: "#161616" },
  {
    label: "Unlocked trading",
    value: 2.25,
    displayValue: "2.25%",
    color: "#161616",
  },
];

export function FunnelChart() {
  return (
    <>
      <ol className="flex flex-col gap-[22px] rounded-[8px] bg-surface p-[20px] md:hidden">
        {DATA.map((step) => (
          <li key={step.label} className="flex flex-col gap-[10px]">
            <div className="flex items-baseline justify-between gap-[10px] text-ink">
              <span className="text-[16px] font-medium tracking-[-0.02em]">
                {step.label}
              </span>
              <span className="text-[26px] font-medium leading-none tracking-[-0.04em] tabular-nums">
                {step.displayValue}
              </span>
            </div>
            <div
              className="h-[12px] rounded-r-[4px] bg-[#161616]"
              style={{ width: `${step.value}%` }}
            />
          </li>
        ))}
      </ol>

      <div
        className="hidden overflow-hidden rounded-[8px] bg-surface pt-[10px] pb-[30px] md:block"
        style={{
          backgroundImage:
            "radial-gradient(rgba(0,0,0,0.12) 1px, transparent 1px)",
          backgroundSize: "20px 20px",
        }}
      >
        <FunnelChartBase
          data={DATA}
          orientation="horizontal"
          edges="curved"
          layers={3}
          gap={6}
          showValues={false}
          showLabels={false}
          showPercentage={false}
          style={{ aspectRatio: "3 / 1" }}
        />
        <ol className="grid grid-cols-3 gap-[6px] pt-[10px] text-ink">
          {DATA.map((step) => (
            <li key={step.label} className="flex flex-col gap-[6px] pl-[25px]">
              <span className="text-[40px] font-medium leading-none tracking-[-0.05em] tabular-nums">
                {step.displayValue}
              </span>
              <span className="text-[17px] font-medium tracking-[-0.02em]">
                {step.label}
              </span>
            </li>
          ))}
        </ol>
      </div>
    </>
  );
}

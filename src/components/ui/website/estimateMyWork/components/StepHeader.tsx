"use client";

import * as React from "react";

type Props = {
  step: number;
  title: string;
  subtitle?: string;
  totalSteps: number;
};

const StepHeader: React.FC<Props> = ({ step, title, subtitle, totalSteps }) => {
  const pct = Math.max(0, Math.min(100, Math.round((step / totalSteps) * 100)));
  return (
    <div className="relative mb-10 rounded-2xl bg-white/60 backdrop-blur-md ring-1 ring-black/5 p-6">
      <div className="text-center">
        <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight bg-clip-text text-transparent bg-[#2c8fc9]">
          {title}
        </h2>
        {subtitle && (
          <p className="mt-2 text-xs sm:text-sm text-gray-600">{subtitle}</p>
        )}
      </div>
      <div className="absolute right-6 top-6">
        <div className="w-12 h-12 rounded-full border-2 border-[#2c8fc9] text-[#2c8fc9] flex items-center justify-center text-sm font-semibold bg-white/80 shadow-sm">
          {step}/{totalSteps}
        </div>
      </div>
      <div className="mt-6">
        <div className="h-2 w-full rounded-full bg-gray-200/60 overflow-hidden">
          <div
            className="h-full rounded-full bg-[#2c8fc9] transition-all duration-300"
            style={{ width: `${pct}%` }}
          />
        </div>
      </div>
    </div>
  );
};

export default StepHeader;

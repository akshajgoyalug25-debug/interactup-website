import React from "react";

interface PageHeaderProps {
  kicker: string;
  title: string;
  serifAccent?: string;
  description: string;
  variant?: "dark" | "light";
  children?: React.ReactNode;
}

export function PageHeader({
  kicker,
  title,
  serifAccent,
  description,
  children,
}: PageHeaderProps) {
  return (
    <section className="bg-[#0a0a0a] text-white border-b border-[#525252]">
      <div className="mx-auto max-w-[1440px] px-5 pt-16 pb-14 sm:pt-24 sm:pb-18">
        <div className="max-w-4xl space-y-5">
          <div className="text-xs font-medium tracking-[-0.01em] text-white/60">
            {kicker}
          </div>
          <h1 className="font-display text-4xl sm:text-6xl lg:text-7xl font-medium tracking-[-0.03em] leading-[0.95] text-white">
            {title}{" "}
            {serifAccent && (
              <span className="text-white/65">{serifAccent}</span>
            )}
          </h1>
          <p className="text-base sm:text-lg leading-[1.35] max-w-2xl text-white/60">
            {description}
          </p>
          {children && <div className="pt-2">{children}</div>}
        </div>
      </div>
    </section>
  );
}

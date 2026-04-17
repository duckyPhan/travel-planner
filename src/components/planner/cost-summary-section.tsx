"use client";

interface CostSummarySectionProps {
  heading: string;
  children: React.ReactNode;
}

export function CostSummarySection({ heading, children }: CostSummarySectionProps) {
  return (
    <div
      className="bg-white p-6"
      style={{
        borderRadius: 20,
        boxShadow:
          "rgba(0,0,0,0.02) 0px 0px 0px 1px, rgba(0,0,0,0.04) 0px 2px 6px, rgba(0,0,0,0.1) 0px 4px 8px",
      }}
    >
      <h3
        style={{
          fontSize: 20,
          fontWeight: 600,
          color: "#222222",
          letterSpacing: "-0.18px",
          lineHeight: "1.20",
          marginBottom: 16,
        }}
      >
        {heading}
      </h3>
      {children}
    </div>
  );
}

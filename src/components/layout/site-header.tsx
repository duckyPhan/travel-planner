export function SiteHeader() {
  return (
    <header
      className="sticky top-0 z-50 flex items-center"
      style={{
        backgroundColor: "#ffffff",
        borderBottom: "1px solid rgba(0,0,0,0.08)",
        height: 64,
        padding: "0 24px",
      }}
    >
      <span
        style={{
          fontSize: 20,
          fontWeight: 600,
          color: "#ff385c",
          textDecoration: "none",
          letterSpacing: "-0.18px",
          lineHeight: "1.20",
        }}
      >
        Vietnam Travel Planner
      </span>
    </header>
  );
}

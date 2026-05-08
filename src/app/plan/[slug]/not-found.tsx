export default function PlanNotFound() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-16 text-center">
      <h1
        style={{
          fontSize: 28,
          fontWeight: 700,
          color: "#222222",
          lineHeight: "1.43",
          marginBottom: 16,
        }}
      >
        Plan Not Found
      </h1>
      <p
        style={{ fontSize: 16, fontWeight: 400, color: "#6a6a6a" }}
      >
        This plan was not found or may have been removed.
      </p>
      <p
        className="mt-2"
        style={{ fontSize: 14, fontWeight: 400, color: "#6a6a6a" }}
      >
        Ke hoach nay khong tim thay hoac da bi xoa.
      </p>
      <a
        href="/"
        className="inline-block mt-8"
        style={{
          backgroundColor: "#222222",
          color: "#ffffff",
          borderRadius: 8,
          fontSize: 16,
          fontWeight: 500,
          padding: "12px 24px",
          textDecoration: "none",
        }}
      >
        Go to Planner
      </a>
    </div>
  );
}

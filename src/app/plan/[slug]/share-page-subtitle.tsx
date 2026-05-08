"use client";

export function SharePageSubtitle() {
  const isVietnamese =
    typeof navigator !== "undefined" && navigator.language.startsWith("vi");
  return (
    <p
      className="mt-2"
      style={{ fontSize: 14, fontWeight: 400, color: "#6a6a6a" }}
    >
      {isVietnamese ? "Ke hoach du lich duoc chia se" : "Shared with you"}
    </p>
  );
}

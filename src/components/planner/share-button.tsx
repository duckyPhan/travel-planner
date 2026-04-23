"use client";

import { useState } from "react";
import { ShareModal } from "./share-modal";

interface ShareButtonProps {
  planId: string;
  existingSlug?: string;
}

export function ShareButton({ planId, existingSlug }: ShareButtonProps) {
  const [isLoading, setIsLoading] = useState(false);
  const [slug, setSlug] = useState<string | undefined>(existingSlug);
  const [modalOpen, setModalOpen] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const isVietnamese =
    typeof navigator !== "undefined" && navigator.language.startsWith("vi");

  const handleClick = async () => {
    setError(null);

    // If we already have a slug, just open the modal
    if (slug) {
      setModalOpen(true);
      return;
    }

    setIsLoading(true);
    try {
      const res = await fetch("/api/planner/share", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ plan_id: planId }),
      });

      if (!res.ok) {
        setError(
          isVietnamese
            ? "Khong tao duoc link chia se. Vui long thu lai."
            : "Could not generate share link. Please try again."
        );
        return;
      }

      const data = await res.json();
      setSlug(data.slug);
      setModalOpen(true);
    } catch {
      setError(
        isVietnamese
          ? "Khong tao duoc link chia se. Vui long thu lai."
          : "Could not generate share link. Please try again."
      );
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <button
        onClick={handleClick}
        disabled={isLoading}
        style={{
          backgroundColor: "#ff385c",
          color: "#ffffff",
          borderRadius: 8,
          fontSize: 16,
          fontWeight: 500,
          padding: "12px 24px",
          border: "none",
          cursor: isLoading ? "not-allowed" : "pointer",
          opacity: isLoading ? 0.7 : 1,
          transition: "box-shadow 200ms ease, opacity 200ms ease",
        }}
        onMouseEnter={(e) => {
          if (!isLoading) {
            e.currentTarget.style.boxShadow =
              "rgba(0,0,0,0.08) 0px 4px 12px";
          }
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.boxShadow = "none";
        }}
      >
        {isLoading
          ? "..."
          : isVietnamese
            ? "Chia se ke hoach"
            : "Share Plan"}
      </button>

      {error && (
        <p
          className="mt-2"
          style={{ fontSize: 14, color: "#c13515" }}
        >
          {error}
        </p>
      )}

      {slug && (
        <ShareModal
          slug={slug}
          isOpen={modalOpen}
          onClose={() => setModalOpen(false)}
        />
      )}
    </>
  );
}

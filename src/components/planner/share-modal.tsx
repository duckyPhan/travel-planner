"use client";

import { useEffect, useRef, useState, useCallback } from "react";

interface ShareModalProps {
  slug: string;
  isOpen: boolean;
  onClose: () => void;
}

const CARD_SHADOW =
  "rgba(0,0,0,0.02) 0px 0px 0px 1px, rgba(0,0,0,0.04) 0px 2px 6px, rgba(0,0,0,0.1) 0px 4px 8px";

export function ShareModal({ slug, isOpen, onClose }: ShareModalProps) {
  const [copied, setCopied] = useState(false);
  const modalRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  const isVietnamese =
    typeof navigator !== "undefined" && navigator.language.startsWith("vi");

  const shareUrl =
    typeof window !== "undefined"
      ? `${window.location.origin}/plan/${slug}`
      : `/plan/${slug}`;

  const handleCopy = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback for older browsers
      const input = document.querySelector<HTMLInputElement>(
        "[data-share-url-input]"
      );
      if (input) {
        input.select();
        document.execCommand("copy");
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      }
    }
  }, [shareUrl]);

  // Close on Escape key
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      }
      // Trap focus inside modal
      if (e.key === "Tab" && modalRef.current) {
        const focusable = modalRef.current.querySelectorAll<HTMLElement>(
          'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
        );
        const first = focusable[0];
        const last = focusable[focusable.length - 1];

        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last?.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first?.focus();
        }
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    // Focus the close button on open
    closeButtonRef.current?.focus();

    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 flex items-center justify-center"
      style={{ backgroundColor: "rgba(0,0,0,0.5)", zIndex: 50 }}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        ref={modalRef}
        className="relative w-full max-w-md mx-4 bg-white p-6"
        style={{
          borderRadius: 20,
          boxShadow: CARD_SHADOW,
          animation: "shareModalFadeIn 200ms ease",
        }}
        role="dialog"
        aria-modal="true"
        aria-label={
          isVietnamese
            ? "Chia se ke hoach du lich"
            : "Share your travel plan"
        }
      >
        {/* Close button */}
        <button
          ref={closeButtonRef}
          onClick={onClose}
          className="absolute flex items-center justify-center"
          style={{
            top: 16,
            right: 16,
            width: 32,
            height: 32,
            borderRadius: "50%",
            backgroundColor: "#f2f2f2",
            color: "#222222",
            border: "none",
            cursor: "pointer",
            fontSize: 16,
          }}
          aria-label="Close"
        >
          &#10005;
        </button>

        {/* Heading */}
        <h2
          style={{
            fontSize: 20,
            fontWeight: 600,
            color: "#222222",
            marginBottom: 8,
          }}
        >
          {isVietnamese
            ? "Chia se ke hoach du lich"
            : "Share your travel plan"}
        </h2>

        {/* Body text */}
        <p
          style={{
            fontSize: 14,
            fontWeight: 400,
            color: "#6a6a6a",
            marginBottom: 16,
          }}
        >
          {isVietnamese
            ? "Bat ky ai co link deu co the xem ke hoach cua ban"
            : "Anyone with this link can view your plan"}
        </p>

        {/* URL input */}
        <input
          data-share-url-input
          type="text"
          readOnly
          value={shareUrl}
          onClick={(e) => e.currentTarget.select()}
          style={{
            width: "100%",
            fontSize: 14,
            fontWeight: 400,
            color: "#222222",
            backgroundColor: "#f2f2f2",
            borderRadius: 8,
            padding: "10px 12px",
            border: "none",
            outline: "none",
            boxSizing: "border-box",
            marginBottom: 16,
          }}
        />

        {/* Copy Link button */}
        <button
          onClick={handleCopy}
          style={{
            width: "100%",
            backgroundColor: copied ? "#2e7d32" : "#222222",
            color: "#ffffff",
            borderRadius: 8,
            fontSize: 16,
            fontWeight: 500,
            padding: "12px 0",
            border: "none",
            cursor: "pointer",
            transition: "background-color 200ms ease",
          }}
        >
          {copied
            ? isVietnamese
              ? "\u2713 Da sao chep link!"
              : "\u2713 Link copied!"
            : isVietnamese
              ? "Sao chep link"
              : "Copy Link"}
        </button>
      </div>

      <style>{`
        @keyframes shareModalFadeIn {
          from {
            opacity: 0;
            transform: scale(0.95);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }
      `}</style>
    </div>
  );
}

import React from "react";

export const LOGO_SRC = "/logo.jpeg";

export function KineticText({
  text,
  as: Tag = "span",
  variant = "lift",
  staggerMs = 16,
  maxDelayMs = 220,
  className = "",
}) {
  const chars = Array.from(text);
  return (
    <Tag className={`hz-kinetic hz-kinetic--${variant} ${className}`} aria-label={text}>
      {chars.map((char, idx) => (
        <span
          key={idx}
          className="hz-kinetic__char"
          style={{
            "--hz-delay": `${Math.min(idx * staggerMs, maxDelayMs)}ms`,
            width: char === " " ? "0.28em" : undefined,
          }}
        >
          {char === " " ? "\u00A0" : char}
        </span>
      ))}
    </Tag>
  );
}

export function HerzesLogoImage({
  src = LOGO_SRC,
  alt = "HERZES Emblem",
  className = "",
}) {
  return (
    <img
      src={src}
      alt={alt}
      className={className}
      onError={(e) => {
        if (e.currentTarget.dataset.fallbackApplied) return;
        e.currentTarget.dataset.fallbackApplied = "1";
        e.currentTarget.src = LOGO_SRC;
      }}
    />
  );
}

export function GarmentSilhouette({ variant = "white" }) {
  const isNavy = variant === "navy";
  return (
    <svg viewBox="0 0 320 350" width="224" height="240" aria-hidden="true">
      <path
        d="M105 32 L128 24 Q160 44 192 24 L215 32 L292 78 L264 132 L232 114 L232 322 Q160 330 88 322 L88 114 L56 132 L28 78 Z"
        fill={isNavy ? "#0B1F40" : "#FDFBF7"}
        stroke={isNavy ? "#D4AF37" : "#0B1F40"}
        strokeOpacity={isNavy ? "0.45" : "0.22"}
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
    </svg>
  );
}

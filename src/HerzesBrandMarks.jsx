import React from "react";

export function KineticText({ text, className = "", as: Tag = "span" }) {
  const chars = Array.from(text);
  return (
    <Tag className={`hz-kinetic ${className}`} aria-label={text}>
      {chars.map((char, idx) => (
        <span
          key={idx}
          className="hz-kinetic-char"
          style={{
            transitionDelay: `${Math.min(idx * 16, 170)}ms`,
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
  className = "",
  alt = "HERZES Logo",
  src = "/logo.jpeg",
}) {
  return (
    <img
      src={src}
      alt={alt}
      className={className}
      onError={(e) => {
        if (e.currentTarget.dataset.fallbackApplied) return;
        e.currentTarget.dataset.fallbackApplied = "1";
        e.currentTarget.src = "/logo.jpeg";
      }}
    />
  );
}

export function GarmentSilhouette({ variant = "white" }) {
  const isNavy = variant === "navy";
  const fill = isNavy ? "#0B1F40" : "#FDFBF7";
  const stroke = isNavy ? "#2A436B" : "#D6CBB8";
  const collar = isNavy ? "#07142B" : "#EFE7D8";

  return (
    <svg viewBox="0 0 320 350" className="hz-tee-svg" aria-hidden="true">
      <path
        d="M105 32 L128 24 Q160 44 192 24 L215 32 L292 78 L264 132 L232 114 L232 322 Q160 330 88 322 L88 114 L56 132 L28 78 Z"
        fill={fill}
        stroke={stroke}
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path
        d="M128 24 Q160 54 192 24 Q160 44 128 24 Z"
        fill={collar}
        stroke={stroke}
        strokeWidth="1.1"
      />
      <path
        d="M90 112 Q98 76 105 34"
        fill="none"
        stroke={stroke}
        strokeWidth="1"
        opacity="0.65"
      />
      <path
        d="M230 112 Q222 76 215 34"
        fill="none"
        stroke={stroke}
        strokeWidth="1"
        opacity="0.65"
      />
    </svg>
  );
}

import React, { useEffect, useState } from "react";

export const LOGO_SRC = "/logo.jpeg";

export const EMBLEM_ANGLES = [
  "/face-left.jpeg",
  "/face-straight.jpeg",
  "/face-right.jpeg",
  "/face-back.jpeg",
];

export function KineticText({
  text,
  as: Tag = "span",
  staggerMs = 24,
  maxDelayMs = 260,
  className = "",
}) {
  const chars = Array.from(text);
  return (
    <Tag className={`hz-wave ${className}`} aria-label={text}>
      {chars.map((char, idx) => (
        <span
          key={idx}
          className="hz-wave__char"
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
  intervalMs = 2600,
}) {
  const [failed, setFailed] = useState(false);
  const [activeIdx, setActiveIdx] = useState(0);
  const [fading, setFading] = useState(false);

  const isEmblem = alt === "HERZES Emblem" && src === LOGO_SRC;

  useEffect(() => {
    if (!isEmblem) return undefined;
    const timer = setInterval(() => {
      setFading(true);
      setTimeout(() => {
        setActiveIdx((prev) => (prev + 1) % EMBLEM_ANGLES.length);
        setFading(false);
      }, 320);
    }, intervalMs);
    return () => clearInterval(timer);
  }, [isEmblem, intervalMs]);

  if (failed) {
    return (
      <div
        className={className}
        aria-label={alt}
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          width: "100%",
          height: "100%",
          background: "#F4EFE6",
          color: "#0B1F40",
          fontFamily: "'Cormorant Garamond', Georgia, serif",
          fontSize: 32,
          letterSpacing: "0.2em",
          fontWeight: 600,
        }}
      >
        HZ
      </div>
    );
  }

  const currentSrc = isEmblem ? EMBLEM_ANGLES[activeIdx] : src;

  return (
    <img
      src={currentSrc}
      alt={alt}
      className={`${className} ${isEmblem ? "hz-emblem-img" : ""} ${fading ? "is-fading" : ""}`.trim()}
      onError={() => {
        if (isEmblem && activeIdx !== 0) {
          setActiveIdx(0);
        } else {
          setFailed(true);
        }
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

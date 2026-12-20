import React, { useState } from "react";

export const LOGO_SRC = "/logo.jpeg";

export const EMBLEM_ANGLES = [
  { src: "/face-left.jpeg", code: "L" },
  { src: "/face-straight.jpeg", code: "F" },
  { src: "/face-right.jpeg", code: "R" },
  { src: "/face-back.jpeg", code: "B" },
];

export function KineticText({
  text,
  as: Tag = "span",
  staggerMs = 24,
  maxDelayMs = 260,
  className = "",
}) {
  const words = text.split(" ");
  let cursor = 0;

  return (
    <Tag className={`hz-wave ${className}`} aria-label={text}>
      {words.map((word, wIdx) => {
        const chars = Array.from(word);
        const wordNode = (
          <span key={`w-${wIdx}`} className="hz-wave__word">
            {chars.map((char, cIdx) => {
              const delay = Math.min(cursor * staggerMs, maxDelayMs);
              cursor += 1;
              return (
                <span
                  key={cIdx}
                  className="hz-wave__char"
                  style={{ "--hz-delay": `${delay}ms` }}
                >
                  {char}
                </span>
              );
            })}
          </span>
        );
        cursor += 1;
        if (wIdx === words.length - 1) return wordNode;
        return (
          <React.Fragment key={`wg-${wIdx}`}>
            {wordNode}
            <span className="hz-wave__space" aria-hidden="true">{"\u00A0"}</span>
          </React.Fragment>
        );
      })}
    </Tag>
  );
}

export function HerzesLogoImage({
  src = LOGO_SRC,
  alt = "HERZES Emblem",
  className = "",
  animateAngles = false,
}) {
  const [failed, setFailed] = useState(false);
  const [pinnedIdx, setPinnedIdx] = useState(null);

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

  if (!animateAngles) {
    return (
      <img
        src={src}
        alt={alt}
        className={className}
        onError={() => setFailed(true)}
      />
    );
  }

  const isAuto = pinnedIdx === null;

  return (
    <span className={`hz-emblem-wrap ${className}`} aria-label={alt}>
      <span className="hz-emblem-reel">
        {EMBLEM_ANGLES.map((angle, i) => {
          const isPinnedActive = !isAuto && pinnedIdx === i;
          return (
            <img
              key={angle.src}
              src={angle.src}
              alt={i === 0 ? alt : ""}
              aria-hidden={i !== 0}
              className={[
                "hz-emblem-slide",
                `hz-emblem-slide--${i + 1}`,
                isAuto ? "is-auto" : "is-manual",
                isPinnedActive ? "is-active" : "",
              ].join(" ")}
              onError={() => setFailed(true)}
            />
          );
        })}
      </span>

      <span className="hz-emblem-lens" role="group" aria-label="Emblem angles">
        {EMBLEM_ANGLES.map((angle, i) => (
          <button
            key={angle.code}
            type="button"
            className={pinnedIdx === i ? "is-active" : ""}
            onClick={() => setPinnedIdx(i)}
          >
            {angle.code}
          </button>
        ))}
        <button
          type="button"
          className={isAuto ? "is-active" : ""}
          onClick={() => setPinnedIdx(null)}
        >
          AUTO
        </button>
      </span>
    </span>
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

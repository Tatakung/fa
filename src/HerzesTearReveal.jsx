import React, { useMemo, useState, useEffect } from "react";

const STORAGE_KEY = "hz_tear_reveal_2026_12";
const TOTAL_TILES = 30;
const REVEAL_IMG = "/monthly-reveal.jpg";

const DAILY_NOTES = [
  "Restraint is a design decision.",
  "Good typography speaks before you read it.",
  "Less noise, sharper silhouette.",
  "A print you wear is a poster in motion.",
  "Draft, refine, remove, repeat.",
  "Every grid holds a quiet rhythm.",
];

export default function HerzesTearReveal({ lang = "en" }) {
  const [tornDays, setTornDays] = useState([]);
  const [justTorn, setJustTorn] = useState(null);

  const today = useMemo(() => {
    const now = new Date();
    const dayOfMonth = Math.min(now.getDate(), TOTAL_TILES);
    const startOfYear = new Date(now.getFullYear(), 0, 0);
    const diff = now - startOfYear;
    const dayOfYear = Math.floor(diff / (1000 * 60 * 60 * 24));
    const monthLabel = now.toLocaleString("en-US", { month: "long" }).toUpperCase();
    return { dayOfMonth, dayOfYear, monthLabel, year: now.getFullYear() };
  }, []);

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
      if (Array.isArray(saved)) setTornDays(saved);
    } catch {
      setTornDays([]);
    }
  }, []);

  const persist = (next) => {
    setTornDays(next);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // ignore storage errors
    }
  };

  const handleTear = (day) => {
    if (tornDays.includes(day)) return;
    setJustTorn(day);
    const next = [...tornDays, day];
    setTimeout(() => {
      persist(next);
      setJustTorn(null);
    }, 420);
  };

  const handleReset = () => {
    persist([]);
  };

  const revealedCount = tornDays.length;
  const percent = Math.round((revealedCount / TOTAL_TILES) * 100);
  const note = DAILY_NOTES[(justTorn || revealedCount) % DAILY_NOTES.length];

  const copy = {
    en: {
      kicker: "365 DAYS UNVEILED",
      title: "Tear to Reveal the Archive",
      sub: `Today is ${today.monthLabel} ${today.dayOfMonth} (Day ${today.dayOfYear} / 365). Tear a sheet to uncover a piece of the hidden artwork beneath.`,
      progress: `${revealedCount} / ${TOTAL_TILES} Sheets Torn (${percent}%)`,
      reset: "Reset Demo",
      complete: "Monthly Archive Unlocked",
      hint: "Click any paper tile to tear it away",
    },
    th: {
      kicker: "365 DAYS UNVEILED",
      title: "ฉีกปฏิทินเพื่อเผยภาพลับประจำเดือน",
      sub: `วันนี้ ${today.dayOfMonth} ${today.monthLabel} (วันที่ ${today.dayOfYear} / 365) — กดฉีกกระดาษเพื่อค่อยๆ เปิดเผยภาพปริศนาที่ซ่อนอยู่ด้านใต้`,
      progress: `ฉีกแล้ว ${revealedCount} / ${TOTAL_TILES} แผ่น (${percent}%)`,
      reset: "รีเซ็ตเพื่อทดสอบ",
      complete: "ปลดล็อกภาพประจำเดือนครบแล้ว",
      hint: "คลิกที่แผ่นกระดาษเพื่อฉีกออก",
    },
  }[lang];

  return (
    <section className="hz-reveal-section">
      <div className="hz-container hz-reveal-grid">
        <div className="hz-reveal-info">
          <div>
            <div className="hz-kicker">{copy.kicker}</div>
            <h2 className="hz-section-title" style={{ marginTop: 8 }}>{copy.title}</h2>
            <p className="hz-hero-sub" style={{ marginTop: 14 }}>{copy.sub}</p>
          </div>

          <div className="hz-reveal-meta">
            <div className="hz-reveal-bar">
              <div className="hz-reveal-bar-fill" style={{ width: `${percent}%` }} />
            </div>
            <div className="hz-reveal-stats">
              <span>{copy.progress}</span>
              <button type="button" className="hz-copy-btn" onClick={handleReset}>
                {copy.reset}
              </button>
            </div>
            <div className="hz-reveal-note">
              {revealedCount === TOTAL_TILES ? copy.complete : `“${note}”`}
            </div>
          </div>
        </div>

        <div className="hz-reveal-stage-wrap">
          <div className="hz-reveal-stage" aria-label={copy.hint}>
            <img
              src={REVEAL_IMG}
              alt="Monthly Hidden Archive"
              className="hz-reveal-art"
            />
            <div className="hz-reveal-tiles">
              {Array.from({ length: TOTAL_TILES }, (_, i) => {
                const day = i + 1;
                const isTorn = tornDays.includes(day);
                const isToday = day === today.dayOfMonth;
                const isTearing = justTorn === day;
                return (
                  <button
                    key={day}
                    type="button"
                    disabled={isTorn}
                    onClick={() => handleTear(day)}
                    className={[
                      "hz-tile",
                      isTorn ? "is-torn" : "",
                      isToday ? "is-today" : "",
                      isTearing ? "is-tearing" : "",
                    ].join(" ")}
                    title={`Day ${day}`}
                  >
                    <span className="hz-tile-num">{String(day).padStart(2, "0")}</span>
                  </button>
                );
              })}
            </div>
          </div>
          <div className="hz-reveal-caption">{copy.hint}</div>
        </div>
      </div>
    </section>
  );
}

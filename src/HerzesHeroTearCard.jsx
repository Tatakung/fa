import React, { useState, useMemo } from "react";
import { LOGO_SRC } from "./HerzesBrandMarks";

const TEAR_DROPS = [
  {
    dayLabel: "DECEMBER 21",
    ofYear: "355 OF 365",
    clue: "SILHOUETTE STUDY • 01",
    noteEn: "First corner peeled — a gold-line archive rests beneath.",
    noteTh: "เปิดมุมแรกแล้ว — ด้านหลังซ่อนบันทึกและลายเส้นทองของสตูดิโอ",
  },
  {
    dayLabel: "DROP PREVIEW",
    ofYear: "ARCHIVE LAYER 02",
    clue: "ETSY & PRINTIFY • NOTE",
    noteEn: "Next sheet torn — limited graphic notes fade once passed.",
    noteTh: "ฉีกแผ่นถัดไป — โน้ตคอลเลกชันนี้มีแค่ช่วงเวลาเดียว",
  },
  {
    dayLabel: "HERZES SEAL",
    ofYear: "COMPLETE",
    clue: "RESET TO FOLD AGAIN",
    noteEn: "All layers revealed. Fold back to experience the cover.",
    noteTh: "เปิดครบทุกชั้นแล้ว กดพับกลับเพื่อดูหน้าปกเดิม",
  },
];

export default function HerzesHeroTearCard({ lang = "en" }) {
  const [step, setStep] = useState(0);
  const [peeling, setPeeling] = useState(false);

  const current = useMemo(() => TEAR_DROPS[step % TEAR_DROPS.length], [step]);
  const isLast = step >= TEAR_DROPS.length - 1;

  const handleTear = () => {
    if (peeling) return;
    setPeeling(true);
    setTimeout(() => {
      setStep((prev) => (prev + 1) % TEAR_DROPS.length);
      setPeeling(false);
    }, 340);
  };

  return (
    <div className="hz-hero-tear-wrap">
      <div className="hz-tear-sheet-stack">
        {/* ชั้นใต้: ภาพลับ/โน้ตที่โผล่ออกมาหลังฉีก */}
        <div className="hz-tear-underlay">
          <div className="hz-tear-underlay-kicker">{current.clue}</div>
          <div className="hz-tear-underlay-quote">
            {lang === "th" ? current.noteTh : current.noteEn}
          </div>
          <div className="hz-tear-underlay-tag">
            {step === 0 ? "PEEL CORNER TO UNVEIL" : `LAYER 0${step + 1} / 03`}
          </div>
        </div>

        {/* แผ่นบน: ปฏิทินฉีกพร้อมรอยม้วนมุมขวาล่าง */}
        <button
          type="button"
          onClick={handleTear}
          className={`hz-tear-top-sheet ${peeling ? "is-peeling" : ""}`}
          aria-label={lang === "th" ? "ฉีกแผ่นปฏิทิน" : "Tear today's paper sheet"}
        >
          <div className="hz-tear-perforation" aria-hidden="true" />
          <div className="hz-tear-date">{current.dayLabel}</div>
          <div className="hz-tear-meta">
            {current.ofYear} • HERZES STUDIO
          </div>

          <div className="hz-tear-art-frame">
            <img src={LOGO_SRC} alt="HERZES Emblem" />
          </div>

          <div className="hz-tear-curl" aria-hidden="true" />
        </button>
      </div>

      <div className="hz-tear-footer-row">
        <span className="hz-tear-caption">
          {lang === "th"
            ? isLast
              ? "ครบแล้ว — คลิกแผ่นเพื่อพับกลับ"
              : "คลิกที่แผ่นกระดาษเพื่อฉีกดูบันทึกประจำวัน"
            : isLast
              ? "Unlocked — click sheet to fold back"
              : "Tear off today's paper sheet to reveal the daily archive note."}
        </span>
        <button type="button" className="hz-tear-action-link" onClick={handleTear}>
          {lang === "th" ? (isLast ? "พับกลับ" : "ฉีกแผ่น") : (isLast ? "Fold Back" : "Tear")}
        </button>
      </div>
    </div>
  );
}

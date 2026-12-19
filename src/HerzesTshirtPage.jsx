import React, { useState } from "react";
import { ArrowLeft, ExternalLink } from "lucide-react";
import {
  KineticText,
  HerzesLogoImage,
  GarmentSilhouette,
  LOGO_SRC,
} from "./HerzesBrandMarks";

const TSHIRT_DESIGNS = [
  {
    id: "wanderlust-grace",
    code: "HZ-001",
    edition: "EDITION 01",
    title: { th: "Wanderlust & Grace — Silhouette Edition", en: "Wanderlust & Grace — Silhouette Edition" },
    subtitle: {
      th: "ลายกราฟิกสำหรับเสื้อยืด POD บน Etsy และ Printify โทนเรียบหรู",
      en: "Editorial side-profile graphic crafted for Etsy and Printify apparel drops.",
    },
    specs: ["Etsy", "Printify", "Cotton"],
    artworkImg: "/design-wanderlust.png",
    etsyUrl: "",
    defaultGarment: "white",
  },
  {
    id: "herzes-emblem-tee",
    code: "HZ-002",
    edition: "EDITION 02",
    title: { th: "HERZES Crest — Signature Graphic Tee", en: "HERZES Crest — Signature Graphic Tee" },
    subtitle: {
      th: "ตราสัญลักษณ์ประจำแบรนด์ในโทนกรมท่าและทองแชมเปญ",
      en: "Signature house crest in navy and champagne gold for everyday wear.",
    },
    specs: ["Etsy", "Printify", "Unisex Fit"],
    artworkImg: LOGO_SRC,
    etsyUrl: "",
    defaultGarment: "navy",
  },
  {
    id: "upcoming-collection-03",
    code: "HZ-003",
    edition: "DROP 03",
    title: { th: "Graphic Series — Drop 03", en: "Graphic Series — Drop 03" },
    subtitle: {
      th: "ช่องสำหรับลายเสื้อคอลเลกชันถัดไป เตรียมเชื่อมลิงก์ Etsy",
      en: "Reserved slot for the next apparel release prepared for Etsy.",
    },
    specs: ["Etsy", "Printify", "Upcoming"],
    artworkImg: null,
    etsyUrl: "",
    defaultGarment: "white",
  },
];

export default function HerzesTshirtPage({ lang, onNavigate }) {
  const [garmentColors, setGarmentColors] = useState({
    "wanderlust-grace": "white",
    "herzes-emblem-tee": "navy",
    "upcoming-collection-03": "white",
  });

  const copy = {
    en: {
      back: "Back to Index",
      eyebrow: "01 / APPAREL",
      title: "Herzes Shop",
      sub: "Original graphic t-shirts designed for Print-on-Demand storefronts on Etsy and Printify.",
      white: "Ivory",
      navy: "Navy",
      buy: "View on Etsy",
      pending: "Listing Soon",
      slot: "Upcoming\nRelease",
    },
    th: {
      back: "กลับหน้าหลัก",
      eyebrow: "01 / เสื้อผ้า POD",
      title: "Herzes Shop",
      sub: "ออกแบบลายเสื้อสำหรับร้านค้า Print-on-Demand บน Etsy และ Printify",
      white: "สีขาว",
      navy: "กรมท่า",
      buy: "ดูบน Etsy",
      pending: "รอเชื่อมลิงก์",
      slot: "คอลเลกชัน\nถัดไป",
    },
  }[lang];

  return (
    <section className="hz-container hz-page-wrap">
      <div className="hz-page-bar">
        <button type="button" className="hz-btn-outline" onClick={() => onNavigate("home")}>
          <ArrowLeft size={16} />
          <KineticText text={copy.back} />
        </button>
        <div style={{ display: "flex", gap: 10 }}>
          <button type="button" className="hz-btn-outline" onClick={() => onNavigate("web")}>
            <KineticText text="Herzes Web" />
          </button>
          <button type="button" className="hz-btn-outline" onClick={() => onNavigate("digital")}>
            <KineticText text="Digital" />
          </button>
        </div>
      </div>

      <div className="hz-banner">
        <div className="hz-kicker">{copy.eyebrow}</div>
        <h1 className="hz-section-title">{copy.title}</h1>
        <p className="hz-hero-sub" style={{ marginTop: 12 }}>{copy.sub}</p>
      </div>

      <div className="hz-grid-3">
        {TSHIRT_DESIGNS.map((item) => {
          const variant = garmentColors[item.id] || item.defaultGarment;
          return (
            <article key={item.id} className="hz-card">
              <div className={`hz-mockup-stage ${variant === "navy" ? "is-navy" : "is-white"}`}>
                <span className="hz-mockup-code">{item.code}</span>
                <GarmentSilhouette variant={variant} />
                {item.artworkImg ? (
                  <HerzesLogoImage src={item.artworkImg} alt={item.title[lang]} className="hz-mockup-art" />
                ) : (
                  <div className="hz-mockup-slot">{copy.slot}</div>
                )}
                <div className="hz-swatch-bar">
                  <button
                    type="button"
                    className={variant === "white" ? "is-active" : ""}
                    onClick={() => setGarmentColors((p) => ({ ...p, [item.id]: "white" }))}
                  >
                    {copy.white}
                  </button>
                  <span>/</span>
                  <button
                    type="button"
                    className={variant === "navy" ? "is-active" : ""}
                    onClick={() => setGarmentColors((p) => ({ ...p, [item.id]: "navy" }))}
                  >
                    {copy.navy}
                  </button>
                </div>
              </div>
              <div className="hz-card-body">
                <div className="hz-kicker">{item.edition}</div>
                <h2 className="hz-pillar-title" style={{ fontSize: 26, marginTop: 4 }}>{item.title[lang]}</h2>
                <p className="hz-pillar-desc">{item.subtitle[lang]}</p>
                <div className="hz-tags">
                  {item.specs.map((spec, i) => (
                    <span key={i} className="hz-tag">{spec}</span>
                  ))}
                </div>
                <div style={{ marginTop: "auto", paddingTop: 24 }}>
                  {item.etsyUrl ? (
                    <a href={item.etsyUrl} target="_blank" rel="noreferrer" className="hz-link-action">
                      {copy.buy} <ExternalLink size={14} />
                    </a>
                  ) : (
                    <div className="hz-link-disabled">{copy.pending}</div>
                  )}
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}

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
      th: "ลายผู้หญิงเดินหันข้างพร้อมเงาซ้อน 2 เฉดสี ไฟล์พิมพ์ความละเอียด 300 DPI",
      en: "Side-profile woman illustration with dual-tone shadow silhouette, 300 DPI print-ready.",
    },
    specs: ["Printify DTG 300 DPI", "100% Ring-Spun Cotton", "White & Navy Editions"],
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
      th: "ลายตราประทับซิลูเอต HERZES โทนกรมท่าและทองแชมเปญ พิมพ์คมชัด",
      en: "Signature HERZES crest graphic in classic navy and champagne gold tones.",
    },
    specs: ["Printify DTG 300 DPI", "Unisex Classic Fit", "Etsy POD Edition"],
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
      th: "พื้นที่สำหรับลายกราฟิกชุดถัดไป เตรียมอัปโหลดและใส่ลิงก์สินค้า Etsy",
      en: "Reserved slot for upcoming graphic design release prepared for Etsy.",
    },
    specs: ["300 DPI Transparent PNG", "Printify Fulfillment", "Coming Soon"],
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
      back: "Return to Index",
      eyebrow: "DIVISION 01 / PRINT-ON-DEMAND",
      title: "Herzes Shop",
      sub: "Original 300 DPI graphic editions fulfilled via Printify for Etsy. Switch garment finishes to inspect contrast.",
      white: "White",
      navy: "Navy",
      buy: "Acquire on Etsy",
      pending: "Etsy Listing Pending",
      slot: "Upcoming Drop\n300 DPI",
    },
    th: {
      back: "กลับหน้า Index",
      eyebrow: "หมวด 01 / PRINT-ON-DEMAND",
      title: "Herzes Shop",
      sub: "ผลงานลายเสื้อ 300 DPI สำหรับ Etsy ผ่าน Printify กดสลับสีเสื้อเพื่อดูคอนทราสต์ได้",
      white: "สีขาว",
      navy: "กรมท่า",
      buy: "สั่งซื้อบน Etsy",
      pending: "รอเชื่อมลิงก์ Etsy",
      slot: "ลายชุดถัดไป\n300 DPI",
    },
  }[lang];

  return (
    <section className="hz-container hz-page-wrap">
      <div className="hz-page-bar">
        <button type="button" className="hz-btn-outline" onClick={() => onNavigate("home")}>
          <ArrowLeft size={16} />
          <KineticText text={copy.back} variant="lift" />
        </button>
        <div style={{ display: "flex", gap: 10 }}>
          <button type="button" className="hz-btn-outline" onClick={() => onNavigate("web")}>Herzes Web</button>
          <button type="button" className="hz-btn-outline" onClick={() => onNavigate("digital")}>Digital</button>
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
                  <button type="button" className={variant === "white" ? "is-active" : ""} onClick={() => setGarmentColors((p) => ({ ...p, [item.id]: "white" }))}>{copy.white}</button>
                  <span>/</span>
                  <button type="button" className={variant === "navy" ? "is-active" : ""} onClick={() => setGarmentColors((p) => ({ ...p, [item.id]: "navy" }))}>{copy.navy}</button>
                </div>
              </div>
              <div className="hz-card-body">
                <div className="hz-kicker">{item.edition}</div>
                <h2 className="hz-pillar-title" style={{ fontSize: 26, marginTop: 4 }}>{item.title[lang]}</h2>
                <p className="hz-pillar-desc">{item.subtitle[lang]}</p>
                <div className="hz-tags">
                  {item.specs.map((spec, i) => <span key={i} className="hz-tag">{spec}</span>)}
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

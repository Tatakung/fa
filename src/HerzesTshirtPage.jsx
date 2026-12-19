import React, { useState } from "react";
import { KineticText, HerzesLogoImage, GarmentSilhouette } from "./HerzesBrandMarks";

const INITIAL_DESIGNS = [
  {
    id: "wanderlust-grace",
    code: "HZ-001",
    title: {
      th: "Wanderlust & Grace — Silhouette Edition",
      en: "Wanderlust & Grace — Silhouette Edition",
    },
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
    title: {
      th: "HERZES Crest — Signature Graphic Tee",
      en: "HERZES Crest — Signature Graphic Tee",
    },
    subtitle: {
      th: "ลายตราประทับ HERZES โทนคลาสสิก พิมพ์คมชัด",
      en: "Signature HERZES emblem graphic in classic navy and champagne gold.",
    },
    specs: ["Printify DTG 300 DPI", "Unisex Classic Fit", "Etsy POD Edition"],
    artworkImg: "/logo.jpeg",
    etsyUrl: "",
    defaultGarment: "navy",
  },
  {
    id: "upcoming-collection-03",
    code: "HZ-003",
    title: {
      th: "Graphic Series — Drop 03",
      en: "Graphic Series — Drop 03",
    },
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
  const [garments, setGarments] = useState({
    "wanderlust-grace": "white",
    "herzes-emblem-tee": "navy",
    "upcoming-collection-03": "white",
  });

  const copy = {
    th: {
      backHome: "กลับหน้าหลัก",
      switchWeb: "Herzes Web",
      switchDigital: "Digital Product",
      kicker: "ROOM 02 • APPAREL & POD STOREFRONT",
      title: "Herzes Shop — ผลงานออกแบบลายเสื้อ POD",
      subtitle:
        "รวมผลงานออกแบบกราฟิกสำหรับเสื้อยืด Print-on-Demand ความละเอียด 300 DPI ที่จัดจำหน่ายบน Etsy ผ่านระบบ Printify",
      whiteLabel: "เสื้อสีขาว",
      navyLabel: "เสื้อสีกรมท่า",
      buyEtsy: "ดูสินค้าและสั่งซื้อบน Etsy",
      pendingEtsy: "เตรียมเปิดขายบน Etsy (รอเพิ่มลิงก์)",
      placeholderText: "พื้นที่วางลายใหม่\n(300 DPI)",
      trustNote:
        "ทุกดีไซน์จัดทำไฟล์ความละเอียด 300 DPI พื้นหลังโปร่งใส รองรับการพิมพ์ระบบ DTG",
    },
    en: {
      backHome: "Back to Index",
      switchWeb: "Herzes Web",
      switchDigital: "Digital Product",
      kicker: "ROOM 02 • APPAREL & POD STOREFRONT",
      title: "Herzes Shop — POD Graphic Apparel",
      subtitle:
        "Original 300 DPI graphic t-shirt designs created for Print-on-Demand on Etsy via Printify. Toggle between white and navy garment previews.",
      whiteLabel: "White Tee",
      navyLabel: "Navy Tee",
      buyEtsy: "View & Buy on Etsy",
      pendingEtsy: "Etsy Listing Ready (Link Pending)",
      placeholderText: "New Artwork Slot\n(300 DPI)",
      trustNote:
        "Every graphic is prepared at 300 DPI with transparent backgrounds for crisp DTG printing.",
    },
  }[lang];

  return (
    <div className="hz-page-wrap">
      <div className="hz-container">
        <div className="hz-subnav-bar">
          <button
            type="button"
            className="hz-ghost-btn"
            onClick={() => onNavigate("home")}
          >
            <span>←</span>
            <KineticText text={copy.backHome} />
          </button>

          <div className="hz-subnav-actions">
            <button
              type="button"
              className="hz-ghost-btn"
              onClick={() => onNavigate("web")}
            >
              <KineticText text={copy.switchWeb} />
            </button>
            <button
              type="button"
              className="hz-ghost-btn"
              onClick={() => onNavigate("digital")}
            >
              <KineticText text={copy.switchDigital} />
            </button>
          </div>
        </div>

        <header className="hz-room-header">
          <div className="hz-room-meta">
            <span className="hz-kicker">{copy.kicker}</span>
            <span className="hz-etsy-pill">Etsy × Printify POD</span>
          </div>
          <h1 className="hz-room-title">{copy.title}</h1>
          <p className="hz-room-sub">{copy.subtitle}</p>
          <div className="hz-note-strip">{copy.trustNote}</div>
        </header>

        <div className="hz-shop-grid">
          {INITIAL_DESIGNS.map((item) => {
            const active = garments[item.id] || item.defaultGarment;
            return (
              <article className="hz-shop-card" key={item.id}>
                <div className={`hz-mockup-stage is-${active}`}>
                  <span className="hz-code-tag">{item.code}</span>
                  <GarmentSilhouette variant={active} />

                  {item.artworkImg ? (
                    <HerzesLogoImage
                      src={item.artworkImg}
                      alt={item.title[lang]}
                      className={`hz-artwork-overlay ${
                        item.id === "herzes-emblem-tee" ? "is-crest" : ""
                      }`}
                    />
                  ) : (
                    <div className="hz-artwork-placeholder">
                      <span>{copy.placeholderText}</span>
                    </div>
                  )}

                  <div className="hz-swatch-bar">
                    <span className="hz-swatch-label">
                      {active === "white" ? copy.whiteLabel : copy.navyLabel}
                    </span>
                    <button
                      type="button"
                      aria-label="White T-Shirt"
                      className={`hz-swatch is-white ${active === "white" ? "is-active" : ""}`}
                      onClick={() =>
                        setGarments((prev) => ({ ...prev, [item.id]: "white" }))
                      }
                    />
                    <button
                      type="button"
                      aria-label="Navy T-Shirt"
                      className={`hz-swatch is-navy ${active === "navy" ? "is-active" : ""}`}
                      onClick={() =>
                        setGarments((prev) => ({ ...prev, [item.id]: "navy" }))
                      }
                    />
                  </div>
                </div>

                <div className="hz-card-body">
                  <h2 className="hz-card-title">{item.title[lang]}</h2>
                  <p className="hz-card-desc">{item.subtitle[lang]}</p>

                  <div className="hz-tag-row">
                    {item.specs.map((spec, i) => (
                      <span key={i} className="hz-tag">
                        {spec}
                      </span>
                    ))}
                  </div>

                  {item.etsyUrl ? (
                    <a
                      href={item.etsyUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="hz-btn-primary hz-btn-block"
                    >
                      <KineticText text={copy.buyEtsy} />
                      <span>↗</span>
                    </a>
                  ) : (
                    <div className="hz-btn-disabled">{copy.pendingEtsy}</div>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </div>
  );
}

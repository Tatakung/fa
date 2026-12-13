import React, { useState } from "react";

// SVG เสื้อยืดสำหรับแสดง Mockup สีขาวและสีดำอย่างสมจริง
function TshirtBaseSvg({ color }) {
  const isBlack = color === "black";
  const fillMain = isBlack ? "#1e1917" : "#fcfaf7";
  const strokeLine = isBlack ? "#382f2b" : "#ded5c8";
  const collarShade = isBlack ? "#120f0e" : "#ebe2d5";

  return (
    <svg
      viewBox="0 0 320 350"
      className="tshirt-silhouette-svg"
      aria-hidden="true"
    >
      {/* T-Shirt Body */}
      <path
        d="M105 32 L128 24 Q160 44 192 24 L215 32 L292 78 L264 132 L232 114 L232 322 Q160 330 88 322 L88 114 L56 132 L28 78 Z"
        fill={fillMain}
        stroke={strokeLine}
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      {/* Crew Neck Collar */}
      <path
        d="M128 24 Q160 54 192 24 Q160 44 128 24 Z"
        fill={collarShade}
        stroke={strokeLine}
        strokeWidth="1.5"
      />
      {/* Subtle Sleeve Seam Lines */}
      <path
        d="M90 112 Q98 76 105 34"
        fill="none"
        stroke={strokeLine}
        strokeWidth="1.2"
        opacity="0.7"
      />
      <path
        d="M230 112 Q222 76 215 34"
        fill="none"
        stroke={strokeLine}
        strokeWidth="1.2"
        opacity="0.7"
      />
    </svg>
  );
}

const initialDesigns = [
  {
    id: "wanderlust-grace",
    code: "HZ-001",
    title: {
      th: "Wanderlust & Grace — Vintage Silhouette Edition",
      en: "Wanderlust & Grace — Vintage Silhouette Edition",
    },
    subtitle: {
      th: "ลายผู้หญิงเดินหันข้างสไตล์วินเทจอเมริกัน พร้อมเงาซ้อน 2 เฉดสี พิมพ์คมชัด 300 DPI",
      en: "Classic American vintage side-profile woman illustration with dual-tone shadow silhouette, 300 DPI print-ready.",
    },
    specs: ["Printify DTG 300 DPI", "100% Ring-Spun Cotton", "White & Black Editions"],
    artworkImg: "design-wanderlust.png", // วางไฟล์ภาพลายเสื้อชื่อนี้ในโฟลเดอร์ public/
    etsyUrl: "", // นำลิงก์สินค้า Etsy มาใส่ตรงนี้ได้เลยเมื่อเปิดขายจริง
    defaultGarment: "white",
  },
  {
    id: "herzes-emblem-tee",
    code: "HZ-002",
    title: {
      th: "HERZES Classic Crest — Signature Studio Tee",
      en: "HERZES Classic Crest — Signature Studio Tee",
    },
    subtitle: {
      th: "ลายตราประทับวินเทจประจำร้าน HERZES โทนสีส้มอิฐ-เขียวสน สไตล์เรโทรคลาสสิก",
      en: "Signature circular vintage crest emblem in warm terracotta and forest green tones.",
    },
    specs: ["Printify DTG 300 DPI", "Unisex Classic Fit", "Limited Store Edition"],
    artworkImg: "herzes-logo.png",
    etsyUrl: "", // นำลิงก์สินค้า Etsy มาใส่ตรงนี้ได้เลย
    defaultGarment: "black",
  },
  {
    id: "upcoming-collection-03",
    code: "HZ-003",
    title: {
      th: "Retro Botanical & Heritage — Collection Drop 03",
      en: "Retro Botanical & Heritage — Collection Drop 03",
    },
    subtitle: {
      th: "พื้นที่สำหรับคอลเลกชันถัดไป เตรียมอัปโหลดลายใหม่และเชื่อมต่อลิงก์ร้าน Etsy",
      en: "Reserved slot for upcoming vintage graphic release prepared for Etsy US storefront.",
    },
    specs: ["300 DPI Transparent PNG", "Printify US Fulfillment", "Coming Soon"],
    artworkImg: null,
    etsyUrl: "",
    defaultGarment: "white",
  },
];

function HerzesTshirtPage({ lang, onNavigate }) {
  const [garmentColors, setGarmentColors] = useState({
    "wanderlust-grace": "white",
    "herzes-emblem-tee": "black",
    "upcoming-collection-03": "white",
  });

  const handleColorSwitch = (id, color) => {
    setGarmentColors((prev) => ({ ...prev, [id]: color }));
  };

  const copy = {
    th: {
      backHome: "กลับหน้าหลัก Herzes Shop",
      switchWeb: "ไปห้อง Herzes Web",
      badge: "ROOM 02 • HERZES T-SHIRT (ETSY & PRINTIFY)",
      title: "Herzes T-Shirt — คอลเลกชันเสื้อยืดวินเทจบน Etsy",
      subtitle:
        "ห้องแสดงผลงานกราฟิกเสื้อยืดสไตล์อเมริกันวินเทจ ความละเอียดสูง 300 DPI สำหรับจัดจำหน่ายบน Etsy ผ่านระบบผลิต Printify สามารถกดสลับดูสีเสื้อขาว-ดำได้ในแต่ละแบบ",
      previewLabel: "เลือกดูสีเสื้อ:",
      whiteLabel: "เสื้อสีขาว",
      blackLabel: "เสื้อสีดำ",
      buyEtsy: "สั่งซื้อบน Etsy Store",
      pendingEtsy: "เตรียมเปิดขายบน Etsy (รอเพิ่มลิงก์)",
      placeholderText: "พื้นที่วางลายใหม่\n(300 DPI)",
      trustNote:
        "ทุกดีไซน์ออกแบบเฉพาะสำหรับแบรนด์ HERZES ความละเอียด 300 DPI พื้นหลังโปร่งใส รองรับการพิมพ์ระบบ DTG คุณภาพสูงบนเสื้อสีขาวและสีดำ",
    },
    en: {
      backHome: "Back to Herzes Shop Home",
      switchWeb: "Switch to Herzes Web",
      badge: "ROOM 02 • HERZES T-SHIRT (ETSY & PRINTIFY)",
      title: "Herzes T-Shirt — Vintage Graphic Apparel for Etsy",
      subtitle:
        "Curated 300 DPI American vintage graphic t-shirt designs fulfilled via Printify for our US Etsy storefront. Toggle between white and black garment previews below.",
      previewLabel: "Preview Color:",
      whiteLabel: "White Tee",
      blackLabel: "Black Tee",
      buyEtsy: "View & Buy on Etsy",
      pendingEtsy: "Etsy Listing Ready (Link Pending)",
      placeholderText: "New Artwork Slot\n(300 DPI)",
      trustNote:
        "Every graphic is crafted exclusively for HERZES at 300 DPI with transparent backgrounds, optimized for crisp Direct-to-Garment (DTG) printing on both white and black apparel.",
    },
  }[lang];

  return (
    <div className="studio-section pt-4">
      <div className="container">
        {/* Top Navigation Controls */}
        <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-4">
          <button
            type="button"
            className="breadcrumb-back-btn"
            onClick={() => onNavigate("home")}
          >
            <i className="fas fa-arrow-left"></i>
            <span>{copy.backHome}</span>
          </button>

          <button
            type="button"
            className="btn btn-vintage-outline btn-sm"
            onClick={() => onNavigate("web")}
          >
            <i className="fas fa-laptop-code me-2"></i>
            {copy.switchWeb}
          </button>
        </div>

        {/* Room Header */}
        <div className="room-header-banner mb-5" data-aos="fade-up">
          <div className="d-flex flex-wrap align-items-center gap-2 mb-3">
            <span className="room-number-pill room-pill-tshirt">
              <i className="fas fa-shirt"></i>
              {copy.badge}
            </span>
            <span className="etsy-badge">
              <i className="fab fa-etsy"></i>
              Etsy × Printify POD
            </span>
          </div>
          <h1 className="section-title mb-2">{copy.title}</h1>
          <p className="mb-3" style={{ maxWidth: "740px" }}>
            {copy.subtitle}
          </p>
          <div
            className="small px-3 py-2 rounded-3 d-inline-block"
            style={{
              backgroundColor: "var(--bg-surface)",
              border: "1px solid var(--border-vintage)",
              color: "var(--forest)",
            }}
          >
            <i className="fas fa-shield-check me-2"></i>
            {copy.trustNote}
          </div>
        </div>

        {/* T-Shirt Mockups Grid */}
        <div className="row g-4">
          {initialDesigns.map((item) => {
            const activeColor = garmentColors[item.id] || item.defaultGarment;
            return (
              <div className="col-lg-4 col-md-6" key={item.id} data-aos="fade-up">
                <article className="tshirt-card h-100 d-flex flex-column">
                  {/* Interactive Garment Mockup Stage */}
                  <div className={`mockup-stage garment-${activeColor}`}>
                    <span
                      className="position-absolute top-0 start-0 m-3 badge rounded-pill"
                      style={{
                        backgroundColor: "var(--espresso)",
                        color: "#fbf7f0",
                        fontSize: "0.72rem",
                      }}
                    >
                      {item.code}
                    </span>

                    <TshirtBaseSvg color={activeColor} />

                    {item.artworkImg ? (
                      <img
                        src={item.artworkImg}
                        alt={item.title[lang]}
                        className="mockup-artwork-overlay"
                        style={
                          item.id === "herzes-emblem-tee"
                            ? { borderRadius: "50%", width: "105px" }
                            : {}
                        }
                      />
                    ) : (
                      <div className="mockup-placeholder-box">
                        <i className="fas fa-palette mb-1 fs-5"></i>
                        <span style={{ whiteSpace: "pre-line" }}>
                          {copy.placeholderText}
                        </span>
                      </div>
                    )}

                    {/* White / Black Garment Switcher */}
                    <div className="garment-toggle-bar">
                      <span
                        className="small fw-semibold me-1"
                        style={{ fontSize: "0.72rem", color: "var(--espresso)" }}
                      >
                        {activeColor === "white" ? copy.whiteLabel : copy.blackLabel}
                      </span>
                      <button
                        type="button"
                        aria-label="White T-Shirt"
                        className={`swatch-btn swatch-white ${
                          activeColor === "white" ? "active" : ""
                        }`}
                        onClick={() => handleColorSwitch(item.id, "white")}
                      />
                      <button
                        type="button"
                        aria-label="Black T-Shirt"
                        className={`swatch-btn swatch-black ${
                          activeColor === "black" ? "active" : ""
                        }`}
                        onClick={() => handleColorSwitch(item.id, "black")}
                      />
                    </div>
                  </div>

                  {/* Card Info */}
                  <div className="product-body d-flex flex-column flex-grow-1">
                    <h3 className="product-title">{item.title[lang]}</h3>
                    <p className="small mb-3" style={{ color: "var(--text-body)" }}>
                      {item.subtitle[lang]}
                    </p>

                    <div className="product-tags mt-auto mb-3">
                      {item.specs.map((spec, i) => (
                        <span key={i}>{spec}</span>
                      ))}
                    </div>

                    {/* Etsy Action Link (Ready to paste URL later) */}
                    {item.etsyUrl ? (
                      <a
                        href={item.etsyUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="btn-etsy-link"
                      >
                        <i className="fab fa-etsy"></i>
                        <span>{copy.buyEtsy}</span>
                        <i className="fas fa-arrow-up-right-from-square small"></i>
                      </a>
                    ) : (
                      <div className="btn-etsy-disabled">
                        <i className="fab fa-etsy"></i>
                        <span>{copy.pendingEtsy}</span>
                      </div>
                    )}
                  </div>
                </article>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export default HerzesTshirtPage;



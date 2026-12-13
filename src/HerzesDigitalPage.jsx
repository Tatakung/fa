import React from "react";

const digitalMockups = [
  {
    id: "dig-01",
    code: "DIG-001",
    badge: { th: "MOCKUP • TEMPLATES", en: "MOCKUP • TEMPLATES" },
    title: {
      th: "UI & Layout Template Pack (Mockup)",
      en: "UI & Layout Template Pack (Mockup)",
    },
    desc: {
      th: "ตัวอย่างการ์ดสำหรับวางเทมเพลตหน้าเว็บ โมดอล หรือเลย์เอาต์พร้อมใช้งาน เดี๋ยวค่อยอัปโหลดไฟล์หรือลิงก์จริงมาใส่ทีหลัง",
      en: "Placeholder card for web layouts, UI components, or ready-to-use templates. Real assets and links can be added later.",
    },
    tags: ["Mockup Preview", "Templates", "Coming Soon"],
    actionUrl: "",
  },
  {
    id: "dig-02",
    code: "DIG-002",
    badge: { th: "MOCKUP • WORKSHEETS", en: "MOCKUP • WORKSHEETS" },
    title: {
      th: "Printable Learning & Math Sheets (Mockup)",
      en: "Printable Learning & Math Sheets (Mockup)",
    },
    desc: {
      th: "ตัวอย่างการ์ดสำหรับวางชุดใบงาน PDF หรือสื่อการเรียนรู้แบบพิมพ์ได้ เตรียมโครงหน้าตาไว้ให้เห็นภาพรวมก่อน",
      en: "Placeholder card for printable PDF worksheets or study packs, structured now as a visual mockup.",
    },
    tags: ["Mockup Preview", "Printable PDF", "Coming Soon"],
    actionUrl: "",
  },
  {
    id: "dig-03",
    code: "DIG-003",
    badge: { th: "MOCKUP • GUIDES & TOOLS", en: "MOCKUP • GUIDES & TOOLS" },
    title: {
      th: "Digital Guides & Prompt Kits (Mockup)",
      en: "Digital Guides & Prompt Kits (Mockup)",
    },
    desc: {
      th: "ตัวอย่างการ์ดสำหรับวางคู่มือดิจิทัล เช็กลิสต์ หรือชุดเครื่องมือช่วยทำงาน เมื่อพร้อมเปิดขายค่อยใส่ลิงก์ได้ทันที",
      en: "Placeholder card for digital guides, checklists, or workflow kits ready for future links.",
    },
    tags: ["Mockup Preview", "Digital Kit", "Coming Soon"],
    actionUrl: "",
  },
];

function HerzesDigitalPage({ lang, onNavigate }) {
  const copy = {
    th: {
      backHome: "กลับหน้าหลัก",
      goWeb: "Herzes Web",
      goShop: "Herzes Shop",
      badge: "ROOM 03 • HERZES DIGITAL PRODUCT (MOCKUP)",
      title: "Herzes Digital Product — หน้า Mockup สินค้าดิจิทัล",
      subtitle:
        "หน้าจำลอง (Mockup) สำหรับจัดหมวดหมู่สินค้าดิจิทัลแยกจากงานเว็บและงานเสื้อ เพื่อวางโครงสร้างและดูความน่าเชื่อถือก่อนนำลิงก์หรือไฟล์จริงมาใส่",
      note: "สถานะปัจจุบัน: Mockup โครงสร้างหน้าเว็บ — สามารถแก้ไขชื่อ รายละเอียด และลิงก์ในไฟล์ HerzesDigitalPage.jsx ได้ทุกเมื่อ",
      pendingBtn: "รอเชื่อมต่อลิงก์ / ไฟล์จริง (Mockup)",
      openBtn: "เปิดดูสินค้าดิจิทัล",
    },
    en: {
      backHome: "Back to Home",
      goWeb: "Herzes Web",
      goShop: "Herzes Shop",
      badge: "ROOM 03 • HERZES DIGITAL PRODUCT (MOCKUP)",
      title: "Herzes Digital Product — Digital Products Mockup",
      subtitle:
        "A mockup room dedicated to digital products—separated from web projects and t-shirt designs so you can preview the layout before adding real links or files.",
      note: "Current status: Layout Mockup — edit titles, descriptions, and links inside HerzesDigitalPage.jsx anytime.",
      pendingBtn: "Link Pending (Mockup)",
      openBtn: "View Digital Product",
    },
  }[lang];

  return (
    <div className="studio-section pt-4">
      <div className="container">
        <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-4">
          <button
            type="button"
            className="breadcrumb-back-btn"
            onClick={() => onNavigate("home")}
          >
            <i className="fas fa-arrow-left"></i>
            <span>{copy.backHome}</span>
          </button>

          <div className="d-flex flex-wrap gap-2">
            <button
              type="button"
              className="btn btn-vintage-outline btn-sm"
              onClick={() => onNavigate("web")}
            >
              <i className="fas fa-laptop-code me-1"></i>
              {copy.goWeb}
            </button>
            <button
              type="button"
              className="btn btn-vintage-outline btn-sm"
              onClick={() => onNavigate("tshirt")}
            >
              <i className="fas fa-shirt me-1"></i>
              {copy.goShop}
            </button>
          </div>
        </div>

        <div className="room-header-banner mb-5" data-aos="fade-up">
          <div className="d-flex flex-wrap align-items-center gap-2 mb-3">
            <span className="room-number-pill room-pill-web">
              <i className="fas fa-layer-group"></i>
              {copy.badge}
            </span>
            <span
              className="badge rounded-pill"
              style={{
                backgroundColor: "var(--terracotta-soft)",
                color: "var(--terracotta)",
                padding: "6px 12px",
              }}
            >
              MOCKUP PREVIEW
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
              border: "1px dashed var(--mustard)",
              color: "var(--espresso)",
            }}
          >
            <i className="fas fa-flask me-2" style={{ color: "var(--terracotta)" }}></i>
            {copy.note}
          </div>
        </div>

        <div className="row g-4">
          {digitalMockups.map((item) => (
            <div className="col-lg-4 col-md-6" key={item.id} data-aos="fade-up">
              <article className="tshirt-card h-100 d-flex flex-column">
                <div
                  className="d-flex flex-column align-items-center justify-content-center p-4 text-center"
                  style={{
                    minHeight: "230px",
                    background:
                      "radial-gradient(circle, #ffffff 30%, #f5ede0 100%)",
                    borderBottom: "1px solid var(--border-vintage)",
                  }}
                >
                  <span
                    className="badge rounded-pill mb-3"
                    style={{
                      backgroundColor: "var(--forest)",
                      color: "#ffffff",
                      fontSize: "0.72rem",
                    }}
                  >
                    {item.code} • {item.badge[lang]}
                  </span>
                  <div
                    className="d-flex align-items-center justify-content-center rounded-circle mb-2"
                    style={{
                      width: "64px",
                      height: "64px",
                      backgroundColor: "var(--terracotta-soft)",
                      color: "var(--terracotta)",
                      fontSize: "1.5rem",
                    }}
                  >
                    <i className="fas fa-file-lines"></i>
                  </div>
                  <span className="small fw-semibold text-muted">
                    Digital Asset Mockup
                  </span>
                </div>

                <div className="product-body d-flex flex-column flex-grow-1">
                  <h3 className="product-title">{item.title[lang]}</h3>
                  <p className="small mb-3" style={{ color: "var(--text-body)" }}>
                    {item.desc[lang]}
                  </p>

                  <div className="product-tags mt-auto mb-3">
                    {item.tags.map((tag, i) => (
                      <span key={i}>{tag}</span>
                    ))}
                  </div>

                  {item.actionUrl ? (
                    <a
                      href={item.actionUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="btn-etsy-link"
                    >
                      <span>{copy.openBtn}</span>
                      <i className="fas fa-arrow-up-right-from-square small"></i>
                    </a>
                  ) : (
                    <div className="btn-etsy-disabled">
                      <i className="fas fa-link"></i>
                      <span>{copy.pendingBtn}</span>
                    </div>
                  )}
                </div>
              </article>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default HerzesDigitalPage;

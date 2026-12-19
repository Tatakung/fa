import React from "react";
import { KineticText } from "./HerzesBrandMarks";

const DIGITAL_MOCKUPS = [
  {
    id: "dig-01",
    code: "DIG / 01",
    badge: { th: "MOCKUP • TEMPLATES", en: "MOCKUP • TEMPLATES" },
    title: {
      th: "UI & Layout Template Pack (Mockup)",
      en: "UI & Layout Template Pack (Mockup)",
    },
    desc: {
      th: "ตัวอย่างการ์ดสำหรับวางเทมเพลตหน้าเว็บหรือเลย์เอาต์พร้อมใช้งาน เดี๋ยวค่อยอัปโหลดไฟล์หรือลิงก์จริงมาใส่ทีหลัง",
      en: "Placeholder card for web layouts or ready-to-use templates. Real assets and links can be added later.",
    },
    tags: ["Mockup Preview", "Templates", "Coming Soon"],
    actionUrl: "",
  },
  {
    id: "dig-02",
    code: "DIG / 02",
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
    code: "DIG / 03",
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

export default function HerzesDigitalPage({ lang, onNavigate }) {
  const copy = {
    th: {
      backHome: "กลับหน้าหลัก",
      goWeb: "Herzes Web",
      goShop: "Herzes Shop",
      kicker: "ROOM 03 • DIGITAL PRODUCT ARCHIVE",
      title: "Herzes Digital Product — หน้า Mockup สินค้าดิจิทัล",
      subtitle:
        "หน้าจำลอง (Mockup) สำหรับจัดหมวดหมู่สินค้าดิจิทัลแยกจากงานเว็บและงานเสื้อ เพื่อวางโครงสร้างและดูภาพรวมก่อนนำลิงก์หรือไฟล์จริงมาใส่",
      note: "สถานะปัจจุบัน: Mockup โครงสร้างหน้าเว็บ — แก้ไขชื่อ รายละเอียด และลิงก์ได้ใน HerzesDigitalPage.jsx",
      pendingBtn: "รอเชื่อมต่อลิงก์ / ไฟล์จริง (Mockup)",
      openBtn: "เปิดดูสินค้าดิจิทัล",
    },
    en: {
      backHome: "Back to Index",
      goWeb: "Herzes Web",
      goShop: "Herzes Shop",
      kicker: "ROOM 03 • DIGITAL PRODUCT ARCHIVE",
      title: "Herzes Digital Product — Digital Products Mockup",
      subtitle:
        "A mockup room dedicated to digital products—separated from web projects and t-shirt designs so you can preview the layout before adding real links or files.",
      note: "Current status: Layout Mockup — edit titles, descriptions, and links inside HerzesDigitalPage.jsx anytime.",
      pendingBtn: "Link Pending (Mockup)",
      openBtn: "View Digital Product",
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
              <KineticText text={copy.goWeb} />
            </button>
            <button
              type="button"
              className="hz-ghost-btn"
              onClick={() => onNavigate("tshirt")}
            >
              <KineticText text={copy.goShop} />
            </button>
          </div>
        </div>

        <header className="hz-room-header">
          <div className="hz-room-meta">
            <span className="hz-kicker">{copy.kicker}</span>
            <span className="hz-status-pill">MOCKUP PREVIEW</span>
          </div>
          <h1 className="hz-room-title">{copy.title}</h1>
          <p className="hz-room-sub">{copy.subtitle}</p>
          <div className="hz-note-strip">{copy.note}</div>
        </header>

        <div className="hz-digital-grid">
          {DIGITAL_MOCKUPS.map((item) => (
            <article className="hz-digital-card" key={item.id}>
              <div className="hz-digital-top">
                <span className="hz-code-inline">{item.code}</span>
                <span className="hz-badge-muted">{item.badge[lang]}</span>
              </div>

              <h2 className="hz-card-title">{item.title[lang]}</h2>
              <p className="hz-card-desc">{item.desc[lang]}</p>

              <div className="hz-tag-row">
                {item.tags.map((tag, i) => (
                  <span key={i} className="hz-tag">
                    {tag}
                  </span>
                ))}
              </div>

              {item.actionUrl ? (
                <a
                  href={item.actionUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="hz-btn-primary hz-btn-block"
                >
                  <KineticText text={copy.openBtn} />
                  <span>↗</span>
                </a>
              ) : (
                <div className="hz-btn-disabled">{copy.pendingBtn}</div>
              )}
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}

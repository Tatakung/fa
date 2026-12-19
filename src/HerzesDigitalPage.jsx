import React from "react";
import { ArrowLeft, ExternalLink } from "lucide-react";
import { KineticText } from "./HerzesBrandMarks";

const DIGITAL_MOCKUPS = [
  { id: "dig-01", code: "DIG / 01", category: "TEMPLATES", title: { th: "UI & Layout Template Pack (Mockup)", en: "UI & Layout Template Pack (Mockup)" }, desc: { th: "ตัวอย่างการ์ดสำหรับวางเทมเพลตหน้าเว็บหรือเลย์เอาต์พร้อมใช้งาน", en: "Placeholder module for editorial web layouts and ready-to-deploy UI systems." }, tags: ["Mockup Preview", "Templates", "Coming Soon"], actionUrl: "" },
  { id: "dig-02", code: "DIG / 02", category: "WORKSHEETS", title: { th: "Printable Learning & Math Sheets (Mockup)", en: "Printable Learning & Math Sheets (Mockup)" }, desc: { th: "ตัวอย่างการ์ดสำหรับวางชุดใบงาน PDF หรือสื่อการเรียนรู้แบบพิมพ์ได้", en: "Placeholder module for printable PDF math worksheets and structured study packs." }, tags: ["Mockup Preview", "Printable PDF", "Coming Soon"], actionUrl: "" },
  { id: "dig-03", code: "DIG / 03", category: "GUIDES & TOOLS", title: { th: "Digital Guides & Prompt Kits (Mockup)", en: "Digital Guides & Prompt Kits (Mockup)" }, desc: { th: "ตัวอย่างการ์ดสำหรับวางคู่มือดิจิทัล เช็กลิสต์ หรือชุดเครื่องมือช่วยทำงาน", en: "Placeholder module for editorial guides, operational checklists, and workflow kits." }, tags: ["Mockup Preview", "Digital Kit", "Coming Soon"], actionUrl: "" },
];

export default function HerzesDigitalPage({ lang, onNavigate }) {
  const copy = {
    en: { back: "Return to Index", eyebrow: "DIVISION 03 / DIGITAL ARCHIVE", title: "Herzes Digital Product", sub: "Editorial mockup index reserved for downloadable templates, printable worksheets, and kits.", status: "ARCHIVE MOCKUP — READY FOR FILE & LINK BINDING", pending: "Binding Pending", open: "Open Asset" },
    th: { back: "กลับหน้า Index", eyebrow: "หมวด 03 / DIGITAL ARCHIVE", title: "Herzes Digital Product", sub: "หน้า Mockup สำหรับจัดหมวดหมู่สินค้าดิจิทัลก่อนผูกไฟล์หรือลิงก์จริง", status: "MOCKUP — พร้อมเชื่อมต่อไฟล์และลิงก์", pending: "รอผูกไฟล์ / ลิงก์", open: "เปิดดูสินค้า" },
  }[lang];

  return (
    <section className="hz-container hz-page-wrap">
      <div className="hz-page-bar">
        <button type="button" className="hz-btn-outline" onClick={() => onNavigate("home")}>
          <ArrowLeft size={16} />
          <KineticText text={copy.back} variant="lift" />
        </button>
        <div style={{ display: "flex", gap: 10 }}>
          <button type="button" className="hz-btn-outline" onClick={() => onNavigate("tshirt")}>Herzes Shop</button>
          <button type="button" className="hz-btn-outline" onClick={() => onNavigate("web")}>Herzes Web</button>
        </div>
      </div>

      <div className="hz-banner">
        <div className="hz-kicker">{copy.eyebrow}</div>
        <h1 className="hz-section-title">{copy.title}</h1>
        <p className="hz-hero-sub" style={{ marginTop: 12 }}>{copy.sub}</p>
        <div className="hz-tag" style={{ marginTop: 16, borderColor: "#D4AF37", background: "#FBF8F3" }}>{copy.status}</div>
      </div>

      <div className="hz-grid-3">
        {DIGITAL_MOCKUPS.map((item) => (
          <article key={item.id} className="hz-card">
            <div className="hz-card-body">
              <div className="hz-kicker">{item.code} • {item.category}</div>
              <h2 className="hz-pillar-title" style={{ fontSize: 26, marginTop: 4 }}>{item.title[lang]}</h2>
              <p className="hz-pillar-desc">{item.desc[lang]}</p>
              <div className="hz-tags">
                {item.tags.map((tag, i) => <span key={i} className="hz-tag">{tag}</span>)}
              </div>
              <div style={{ marginTop: "auto", paddingTop: 24 }}>
                {item.actionUrl ? (
                  <a href={item.actionUrl} target="_blank" rel="noreferrer" className="hz-link-action">{copy.open} <ExternalLink size={14} /></a>
                ) : (
                  <div className="hz-link-disabled">{copy.pending}</div>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

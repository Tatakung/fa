import React from "react";
import { ArrowLeft, ExternalLink } from "lucide-react";
import { KineticText } from "./HerzesBrandMarks";

const DIGITAL_MOCKUPS = [
  {
    id: "dig-01",
    code: "DIG / 01",
    category: "TEMPLATES",
    title: { th: "ชุดเทมเพลตเลย์เอาต์และ UI", en: "Layout & UI Template Kits" },
    desc: {
      th: "เทมเพลตหน้าเว็บและโครงสร้างเลย์เอาต์พร้อมปรับใช้",
      en: "Ready-to-adapt page layouts and structured interface kits.",
    },
    tags: ["Templates", "Preview"],
    actionUrl: "",
  },
  {
    id: "dig-02",
    code: "DIG / 02",
    category: "WORKSHEETS",
    title: { th: "ใบงานและสื่อการเรียนรู้แบบพิมพ์ได้", en: "Printable Study & Math Sheets" },
    desc: {
      th: "ชุดใบงานคณิตศาสตร์และเอกสารฝึกทักษะสำหรับพิมพ์",
      en: "Structured math practice sheets and printable learning packs.",
    },
    tags: ["Printables", "Preview"],
    actionUrl: "",
  },
  {
    id: "dig-03",
    code: "DIG / 03",
    category: "GUIDES",
    title: { th: "คู่มือดิจิทัลและเช็กลิสต์", en: "Digital Guides & Checklists" },
    desc: {
      th: "คู่มือการทำงานและชุดเครื่องมือจัดระเบียบโปรเจกต์",
      en: "Practical handbooks, checklists, and workflow assets.",
    },
    tags: ["Guides", "Preview"],
    actionUrl: "",
  },
];

export default function HerzesDigitalPage({ lang, onNavigate }) {
  const copy = {
    en: {
      back: "Back to Index",
      eyebrow: "03 / DIGITAL PRODUCTS",
      title: "Herzes Digital Product",
      sub: "Downloadable templates, printable worksheets, and practical digital kits.",
      status: "CATALOG IN PREPARATION",
      pending: "Coming Soon",
      open: "Open Product",
    },
    th: {
      back: "กลับหน้าหลัก",
      eyebrow: "03 / สินค้าดิจิทัล",
      title: "Herzes Digital Product",
      sub: "เทมเพลต ใบงานแบบพิมพ์ได้ และชุดคู่มือดิจิทัลสำหรับใช้งานจริง",
      status: "อยู่ระหว่างเตรียมไฟล์และลิงก์",
      pending: "เร็วๆ นี้",
      open: "เปิดดูสินค้า",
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
          <button type="button" className="hz-btn-outline" onClick={() => onNavigate("tshirt")}>
            <KineticText text="Herzes Shop" />
          </button>
          <button type="button" className="hz-btn-outline" onClick={() => onNavigate("web")}>
            <KineticText text="Herzes Web" />
          </button>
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
                  <a href={item.actionUrl} target="_blank" rel="noreferrer" className="hz-link-action">
                    {copy.open} <ExternalLink size={14} />
                  </a>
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

import React, { useState } from "react";
import { ArrowLeft, ExternalLink } from "lucide-react";
import { KineticText, HerzesLogoImage } from "./HerzesBrandMarks";

const WEB_PROJECTS = [
  {
    id: 1,
    code: "WEB / 01",
    year: "2025",
    title: { th: "ระบบบริหารจัดการร้านชุดและเครื่องประดับ", en: "Boutique & Jewelry Rental Platform" },
    description: {
      th: [
        "จัดการสต็อก ออเดอร์เช่าชุด ตัดชุด และออกใบเสร็จ PDF",
        "สรุปรายรับ-รายจ่ายรายเดือนและรายปีพร้อมกราฟ",
      ],
      en: [
        "Inventory management for garment rentals, tailoring orders, and PDF receipts.",
        "Monthly and annual financial reporting with sales analytics.",
      ],
    },
    tech: ["Full-Stack", "Reporting"],
    link: "https://bitit0367.cpkkuhost.com",
    images: ["/one1.png", "/one3.png", "/one44.png", "/one55.png", "/one66.png", "/one777.png", "/one878.png"],
  },
  {
    id: 2,
    code: "WEB / 02",
    year: "2025",
    title: { th: "ระบบยื่นขอรับเงินสนับสนุนเกษตรกร", en: "Grant Application & Review Portal" },
    description: {
      th: [
        "ยื่นแบบฟอร์มออนไลน์ แนบเอกสาร และติดตามสถานะ",
        "ระบบตรวจสอบและอนุมัติพร้อมส่งออกเอกสาร PDF",
      ],
      en: [
        "Online submissions, document uploads, and live status tracking.",
        "Administrative review workflow with PDF export.",
      ],
    },
    tech: ["Web Portal", "Workflow"],
    link: "",
    images: ["/15.png"],
  },
  {
    id: 3,
    code: "WEB / 03",
    year: "2025",
    title: { th: "แพลตฟอร์มร้านค้าออนไลน์", en: "Commerce Storefront & API" },
    description: {
      th: [
        "หน้าร้านและ API สำหรับจัดการสินค้า ตะกร้า และคำสั่งซื้อ",
        "ยืนยันตัวตนพร้อมระบบออกใบเสร็จอัตโนมัติ",
      ],
      en: [
        "Storefront and API handling catalogs, carts, and orders.",
        "Authenticated checkout with automated invoicing.",
      ],
    },
    tech: ["Commerce", "API"],
    link: "https://ecom-shop-user.vercel.app/",
    images: ["/16.png", "/17.png", "/18.png", "/20.png", "/21.png", "/22.png"],
  },
  {
    id: 4,
    code: "WEB / 04",
    year: "2024",
    title: { th: "แพลตฟอร์มบทความและบล็อกออนไลน์", en: "Editorial Publishing Platform" },
    description: {
      th: [
        "ประสบการณ์การอ่านและการเขียนที่สะอาดตา แยกสิทธิ์ชัดเจน",
        "รองรับหมวดหมู่ การค้นหา และการแสดงความคิดเห็น",
      ],
      en: [
        "Clean reading and writing experience with role-based access.",
        "Categories, search, and reader discussions.",
      ],
    },
    tech: ["Publishing", "UI"],
    link: "https://tatakung.pythonanywhere.com/",
    images: ["/joyta1.png", "/joyta2.png", "/joyta3.png"],
  },
];

export default function HerzesWebPage({ lang, onNavigate }) {
  const [carouselIdx, setCarouselIdx] = useState({});

  const copy = {
    en: {
      back: "Back to Index",
      eyebrow: "02 / WEB DEVELOPMENT",
      title: "Herzes Web",
      sub: "Custom websites, business portals, and storefronts built for reliable day-to-day operation.",
      live: "Visit Live Site",
    },
    th: {
      back: "กลับหน้าหลัก",
      eyebrow: "02 / รับทำเว็บไซต์",
      title: "Herzes Web",
      sub: "รับออกแบบและพัฒนาระบบเว็บไซต์ พอร์ทัลธุรกิจ และร้านค้าออนไลน์ที่ใช้งานจริง",
      live: "เข้าชมเว็บจริง",
    },
  }[lang];

  const step = (id, total, delta) => {
    setCarouselIdx((prev) => ({ ...prev, [id]: ((prev[id] || 0) + delta + total) % total }));
  };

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

      <div className="hz-grid-2">
        {WEB_PROJECTS.map((project) => {
          const idx = carouselIdx[project.id] || 0;
          return (
            <article key={project.id} className="hz-card">
              <div className="hz-carousel-media">
                <HerzesLogoImage src={project.images[idx]} alt={project.title[lang]} />
                {project.images.length > 1 && (
                  <div className="hz-carousel-ctrl">
                    <button type="button" onClick={() => step(project.id, project.images.length, -1)}>‹</button>
                    <span>{idx + 1}/{project.images.length}</span>
                    <button type="button" onClick={() => step(project.id, project.images.length, 1)}>›</button>
                  </div>
                )}
              </div>
              <div className="hz-card-body">
                <div className="hz-kicker">{project.code} • {project.year}</div>
                <h2 className="hz-pillar-title" style={{ fontSize: 26, marginTop: 4 }}>{project.title[lang]}</h2>
                <ul style={{ margin: "10px 0 0", paddingLeft: 18, fontSize: 14, color: "rgba(11,31,64,0.75)" }}>
                  {project.description[lang].map((line, i) => <li key={i}>{line}</li>)}
                </ul>
                <div className="hz-tags">
                  {project.tech.map((tech, i) => <span key={i} className="hz-tag">{tech}</span>)}
                </div>
                {project.link && (
                  <div style={{ marginTop: "auto", paddingTop: 20 }}>
                    <a href={project.link} target="_blank" rel="noreferrer" className="hz-link-action">
                      {copy.live} <ExternalLink size={14} />
                    </a>
                  </div>
                )}
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}

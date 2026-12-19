import React, { useState } from "react";
import { ArrowLeft, ExternalLink } from "lucide-react";
import { KineticText, HerzesLogoImage } from "./HerzesBrandMarks";

const WEB_PROJECTS = [
  {
    id: 1,
    code: "WEB / 01",
    year: "2025",
    title: { th: "ระบบบริหารจัดการร้านชุดและเครื่องประดับ (ERP)", en: "Boutique & Jewelry Rental ERP System" },
    description: {
      th: [
        "ระบบจัดการสต็อกสินค้า ติดตามออเดอร์เช่าชุด ตัดชุด และออกใบเสร็จรับเงิน PDF อัตโนมัติ",
        "แดชบอร์ดสรุปรายรับ-รายจ่าย รายเดือนและรายปี พร้อมกราฟวิเคราะห์ยอดขาย",
      ],
      en: [
        "Comprehensive inventory tracking for garment rentals, tailoring orders, and automated PDF receipts.",
        "Financial dashboard visualizing monthly and annual revenue-expense analytics.",
      ],
    },
    tech: ["Laravel", "PHP", "Bootstrap", "MySQL", "Chart.js"],
    link: "https://bitit0367.cpkkuhost.com",
    images: ["/one1.png", "/one3.png", "/one44.png", "/one55.png", "/one66.png", "/one777.png", "/one878.png"],
  },
  {
    id: 2,
    code: "WEB / 02",
    year: "2025",
    title: { th: "ระบบยื่นขอรับเงินสนับสนุนเกษตรกรชาวสวนยาง (กยท. ขอนแก่น)", en: "Rubber Farmer Grant Portal (RAOT Khon Kaen)" },
    description: {
      th: [
        "แพลตฟอร์มยื่นแบบฟอร์มออนไลน์ แนบเอกสาร และติดตามสถานะคำขอแบบเรียลไทม์",
        "ระบบตรวจสอบและอนุมัติโครงการสำหรับเจ้าหน้าที่ พร้อมส่งออกเอกสาร PDF",
      ],
      en: [
        "Online grant application portal with document uploads and real-time status tracking.",
        "Administrative review and approval workflow with instant PDF report generation.",
      ],
    },
    tech: ["Laravel", "PHP", "Bootstrap", "MySQL"],
    link: "",
    images: ["/15.png"],
  },
  {
    id: 3,
    code: "WEB / 03",
    year: "2025",
    title: { th: "แพลตฟอร์มร้านค้าออนไลน์ (E-Commerce Storefront)", en: "Modern Full-Stack E-Commerce Platform" },
    description: {
      th: [
        "พัฒนาระบบหน้าร้านและ RESTful API สำหรับจัดการสินค้า ตะกร้า และคำสั่งซื้อ",
        "ยืนยันตัวตนด้วย JWT Token พร้อมระบบออกใบเสร็จรับเงินอัตโนมัติ",
      ],
      en: [
        "Full-stack storefront and RESTful API managing product catalogs, carts, and orders.",
        "Secured with JWT authentication and automated PDF invoice generation.",
      ],
    },
    tech: ["React.js", "Node.js", "Express.js", "MySQL", "Prisma ORM"],
    link: "https://ecom-shop-user.vercel.app/",
    images: ["/16.png", "/17.png", "/18.png", "/20.png", "/21.png", "/22.png"],
  },
  {
    id: 4,
    code: "WEB / 04",
    year: "2024",
    title: { th: "แพลตฟอร์มบทความและบล็อกออนไลน์ (Publishing Platform)", en: "Editorial Blog & Publishing Platform" },
    description: {
      th: [
        "ออกแบบประสบการณ์การอ่านและการเขียนที่สะอาดตา แยกสิทธิ์ผู้อ่านและผู้เขียนชัดเจน",
        "รองรับการจัดหมวดหมู่บทความ ระบบค้นหา และการแสดงความคิดเห็น",
      ],
      en: [
        "Clean editorial reading and writing experience with role-based access control.",
        "Structured content categorization, search, and interactive reader discussions.",
      ],
    },
    tech: ["Python", "Django", "HTML/CSS/JS", "Bootstrap"],
    link: "https://tatakung.pythonanywhere.com/",
    images: ["/joyta1.png", "/joyta2.png", "/joyta3.png"],
  },
];

export default function HerzesWebPage({ lang, onNavigate }) {
  const [carouselIdx, setCarouselIdx] = useState({});

  const copy = {
    en: { back: "Return to Index", eyebrow: "DIVISION 02 / WEB ENGINEERING", title: "Herzes Web", sub: "Selected full-stack systems, enterprise portals, and commerce platforms shipped to production.", live: "Live Deployment" },
    th: { back: "กลับหน้า Index", eyebrow: "หมวด 02 / WEB ENGINEERING", title: "Herzes Web", sub: "รวมผลงานออกแบบและพัฒนาระบบเว็บไซต์ที่ใช้งานจริง", live: "เข้าชมเว็บจริง" },
  }[lang];

  const step = (id, total, delta) => {
    setCarouselIdx((prev) => ({ ...prev, [id]: ((prev[id] || 0) + delta + total) % total }));
  };

  return (
    <section className="hz-container hz-page-wrap">
      <div className="hz-page-bar">
        <button type="button" className="hz-btn-outline" onClick={() => onNavigate("home")}>
          <ArrowLeft size={16} />
          <KineticText text={copy.back} variant="lift" />
        </button>
        <div style={{ display: "flex", gap: 10 }}>
          <button type="button" className="hz-btn-outline" onClick={() => onNavigate("tshirt")}>Herzes Shop</button>
          <button type="button" className="hz-btn-outline" onClick={() => onNavigate("digital")}>Digital</button>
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

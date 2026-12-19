import React, { useState } from "react";
import { KineticText, HerzesLogoImage } from "./HerzesBrandMarks";

const WEB_PROJECTS = [
  {
    id: 1,
    code: "WEB / 01",
    title: {
      th: "ระบบบริหารจัดการร้านชุดและเครื่องประดับ (ERP)",
      en: "Boutique & Jewelry Rental ERP System",
    },
    description: {
      th: [
        "ระบบจัดการสต็อกสินค้า ติดตามออเดอร์เช่าชุด ตัดชุด และออกใบเสร็จรับเงิน PDF อัตโนมัติ",
        "แดชบอร์ดสรุปรายรับ-รายจ่าย รายเดือนและรายปี พร้อมกราฟวิเคราะห์ยอดขาย",
        "ออกแบบหน้าจอให้พนักงานใช้งานง่าย ลดขั้นตอนการทำงานที่ซ้ำซ้อน",
      ],
      en: [
        "Comprehensive inventory tracking for garment rentals, tailoring orders, and automated PDF receipts.",
        "Financial dashboard visualizing monthly and annual revenue-expense analytics.",
        "Streamlined staff workflow designed for speed and operational accuracy.",
      ],
    },
    tech: ["Laravel", "PHP", "Bootstrap", "MySQL", "Chart.js"],
    link: "https://bitit0367.cpkkuhost.com",
    images: [
      "/one1.png",
      "/one3.png",
      "/one44.png",
      "/one55.png",
      "/one66.png",
      "/one777.png",
      "/one878.png",
    ],
  },
  {
    id: 2,
    code: "WEB / 02",
    title: {
      th: "ระบบยื่นขอรับเงินสนับสนุนเกษตรกรชาวสวนยาง (กยท. ขอนแก่น)",
      en: "Rubber Farmer Grant Portal (RAOT Khon Kaen)",
    },
    description: {
      th: [
        "แพลตฟอร์มยื่นแบบฟอร์มออนไลน์ แนบเอกสาร และติดตามสถานะคำขอแบบเรียลไทม์",
        "ระบบตรวจสอบและอนุมัติโครงการสำหรับเจ้าหน้าที่ พร้อมส่งออกเอกสาร PDF",
        "ช่วยลดปริมาณเอกสารกระดาษและเพิ่มความโปร่งใสในการตรวจสอบ",
      ],
      en: [
        "Online grant application portal with document uploads and real-time status tracking.",
        "Administrative review and approval workflow with instant PDF report generation.",
        "Digitized paperwork to accelerate processing and improve transparency.",
      ],
    },
    tech: ["Laravel", "PHP", "Bootstrap", "MySQL"],
    link: "",
    images: ["/15.png"],
  },
  {
    id: 3,
    code: "WEB / 03",
    title: {
      th: "แพลตฟอร์มร้านค้าออนไลน์ (E-Commerce Storefront)",
      en: "Modern Full-Stack E-Commerce Platform",
    },
    description: {
      th: [
        "พัฒนาระบบหน้าร้านและ RESTful API สำหรับจัดการสินค้า ตะกร้า และคำสั่งซื้อ",
        "ยืนยันตัวตนด้วย JWT Token พร้อมระบบออกใบเสร็จรับเงินอัตโนมัติ",
        "ออกแบบ UI ให้ทันสมัย รองรับการใช้งานทั้งบนมือถือและคอมพิวเตอร์",
      ],
      en: [
        "Full-stack storefront and RESTful API managing product catalogs, carts, and orders.",
        "Secured with JWT authentication and automated PDF invoice generation.",
        "Responsive, conversion-focused interface optimized for desktop and mobile.",
      ],
    },
    tech: ["React.js", "Node.js", "Express.js", "MySQL", "Prisma ORM"],
    link: "https://ecom-shop-user.vercel.app/",
    images: ["/16.png", "/17.png", "/18.png", "/20.png", "/21.png", "/22.png"],
  },
  {
    id: 4,
    code: "WEB / 04",
    title: {
      th: "แพลตฟอร์มบทความและบล็อกออนไลน์ (Publishing Platform)",
      en: "Editorial Blog & Publishing Platform",
    },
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
  const [slideIndex, setSlideIndex] = useState({});
  const [activeProject, setActiveProject] = useState(null);

  const copy = {
    th: {
      backHome: "กลับหน้าหลัก",
      switchTshirt: "Herzes Shop",
      switchDigital: "Digital Product",
      kicker: "ROOM 01 • WEB & SYSTEMS ARCHIVE",
      title: "Herzes Web — ผลงานออกแบบและพัฒนาระบบเว็บไซต์",
      subtitle:
        "รวมผลงานเว็บไซต์ ระบบบริหารจัดการร้านค้า ระบบยื่นคำร้องออนไลน์ และร้านค้าอีคอมเมิร์ซที่พัฒนาขึ้นจริง",
      viewLive: "เข้าชมเว็บไซต์จริง",
      inspect: "ดูรายละเอียด",
      close: "ปิด",
    },
    en: {
      backHome: "Back to Index",
      switchTshirt: "Herzes Shop",
      switchDigital: "Digital Product",
      kicker: "ROOM 01 • WEB & SYSTEMS ARCHIVE",
      title: "Herzes Web — Web Design & Full-Stack Solutions",
      subtitle:
        "A dedicated showcase of custom-engineered web applications, ERP management systems, web portals, and e-commerce platforms.",
      viewLive: "Visit Live Website",
      inspect: "Inspect Case",
      close: "Close",
    },
  }[lang];

  const stepSlide = (id, total, delta) => {
    setSlideIndex((prev) => {
      const current = prev[id] || 0;
      return { ...prev, [id]: (current + delta + total) % total };
    });
  };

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
              onClick={() => onNavigate("tshirt")}
            >
              <KineticText text={copy.switchTshirt} />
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
          <span className="hz-kicker">{copy.kicker}</span>
          <h1 className="hz-room-title">{copy.title}</h1>
          <p className="hz-room-sub">{copy.subtitle}</p>
        </header>

        <div className="hz-web-grid">
          {WEB_PROJECTS.map((project) => {
            const idx = slideIndex[project.id] || 0;
            const currentImg = project.images[idx] || "/logo.jpeg";
            return (
              <article className="hz-web-card" key={project.id}>
                <div className="hz-web-media">
                  <HerzesLogoImage
                    src={currentImg}
                    alt={project.title[lang]}
                    className="hz-web-img"
                  />
                  <span className="hz-code-tag">{project.code}</span>

                  {project.images.length > 1 && (
                    <div className="hz-carousel-controls">
                      <button
                        type="button"
                        className="hz-carousel-btn"
                        onClick={() => stepSlide(project.id, project.images.length, -1)}
                        aria-label="Previous screenshot"
                      >
                        ‹
                      </button>
                      <span className="hz-carousel-count">
                        {idx + 1} / {project.images.length}
                      </span>
                      <button
                        type="button"
                        className="hz-carousel-btn"
                        onClick={() => stepSlide(project.id, project.images.length, 1)}
                        aria-label="Next screenshot"
                      >
                        ›
                      </button>
                    </div>
                  )}
                </div>

                <div className="hz-card-body">
                  <h2 className="hz-card-title">{project.title[lang]}</h2>
                  <ul className="hz-feature-list">
                    {project.description[lang].map((line, i) => (
                      <li key={i}>{line}</li>
                    ))}
                  </ul>

                  <div className="hz-tag-row">
                    {project.tech.map((techItem, i) => (
                      <span key={i} className="hz-tag">
                        {techItem}
                      </span>
                    ))}
                  </div>

                  <div className="hz-card-actions">
                    <button
                      type="button"
                      className="hz-ghost-btn"
                      onClick={() => setActiveProject(project)}
                    >
                      <KineticText text={copy.inspect} />
                    </button>
                    {project.link && (
                      <a
                        href={project.link}
                        target="_blank"
                        rel="noreferrer"
                        className="hz-inline-link"
                      >
                        <KineticText text={copy.viewLive} />
                        <span>↗</span>
                      </a>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {activeProject && (
        <div
          className="hz-modal-backdrop"
          role="dialog"
          aria-modal="true"
          onClick={() => setActiveProject(null)}
        >
          <div className="hz-modal-panel" onClick={(e) => e.stopPropagation()}>
            <div className="hz-modal-head">
              <div>
                <span className="hz-kicker">{activeProject.code}</span>
                <h3 className="hz-modal-title">{activeProject.title[lang]}</h3>
              </div>
              <button
                type="button"
                className="hz-ghost-btn"
                onClick={() => setActiveProject(null)}
              >
                {copy.close} ✕
              </button>
            </div>

            <div className="hz-modal-gallery">
              {activeProject.images.map((img, i) => (
                <HerzesLogoImage
                  key={i}
                  src={img}
                  alt={`${activeProject.title[lang]} ${i + 1}`}
                  className="hz-modal-thumb"
                />
              ))}
            </div>

            <ul className="hz-feature-list">
              {activeProject.description[lang].map((line, i) => (
                <li key={i}>{line}</li>
              ))}
            </ul>

            <div className="hz-modal-foot">
              <div className="hz-tag-row">
                {activeProject.tech.map((techItem, i) => (
                  <span key={i} className="hz-tag">
                    {techItem}
                  </span>
                ))}
              </div>
              {activeProject.link && (
                <a
                  href={activeProject.link}
                  target="_blank"
                  rel="noreferrer"
                  className="hz-btn-primary"
                >
                  <KineticText text={copy.viewLive} />
                  <span>↗</span>
                </a>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

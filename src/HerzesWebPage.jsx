import React from "react";

const webProjects = [
  {
    id: 1,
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
    images: ["one1.png", "one3.png", "one44.png", "one55.png", "one66.png", "one777.png", "one878.png"],
  },
  {
    id: 2,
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
    images: ["15.png"],
  },
  {
    id: 3,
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
    images: ["16.png", "17.png", "18.png", "20.png", "21.png", "22.png"],
  },
  {
    id: 4,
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
    images: ["joyta1.png", "joyta2.png", "joyta3.png"],
  },
];

function HerzesWebPage({ lang, onNavigate }) {
  const copy = {
    th: {
      backHome: "กลับหน้าหลัก",
      switchTshirt: "ไปห้อง Herzes Shop (T-Shirt)",
      switchDigital: "ไปห้อง Digital Product",
      badge: "ROOM 01 • HERZES WEB",
      title: "Herzes Web — ผลงานออกแบบและพัฒนาระบบเว็บไซต์",
      subtitle:
        "รวมผลงานเว็บไซต์ ระบบบริหารจัดการร้านค้า ระบบยื่นคำร้องออนไลน์ และร้านค้าอีคอมเมิร์ซที่พัฒนาขึ้นจริง",
      viewLive: "เข้าชมเว็บไซต์จริง",
    },
    en: {
      backHome: "Back to Home",
      switchTshirt: "Switch to Herzes Shop (T-Shirt)",
      switchDigital: "Switch to Digital Product",
      badge: "ROOM 01 • HERZES WEB",
      title: "Herzes Web — Web Design & Full-Stack Solutions",
      subtitle:
        "A dedicated showcase of custom-engineered web applications, ERP management systems, web portals, and e-commerce platforms.",
      viewLive: "Visit Live Website",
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
              onClick={() => onNavigate("tshirt")}
            >
              <i className="fas fa-shirt me-1"></i>
              {copy.switchTshirt}
            </button>
            <button
              type="button"
              className="btn btn-vintage-outline btn-sm"
              onClick={() => onNavigate("digital")}
            >
              <i className="fas fa-layer-group me-1"></i>
              {copy.switchDigital}
            </button>
          </div>
        </div>

        <div className="room-header-banner mb-5" data-aos="fade-up">
          <span className="room-number-pill room-pill-web mb-3">
            <i className="fas fa-laptop-code"></i>
            {copy.badge}
          </span>
          <h1 className="section-title mb-2">{copy.title}</h1>
          <p className="mb-0" style={{ maxWidth: "700px" }}>
            {copy.subtitle}
          </p>
        </div>

        <div className="row g-4">
          {webProjects.map((project) => (
            <div className="col-md-6" key={project.id} data-aos="fade-up">
              <article className="product-card h-100 d-flex flex-column">
                <div
                  id={`carouselProject${project.id}`}
                  className="carousel slide product-media"
                  data-bs-ride="carousel"
                >
                  <div className="carousel-inner">
                    {project.images.map((img, i) => (
                      <div
                        className={`carousel-item ${i === 0 ? "active" : ""}`}
                        key={i}
                      >
                        <img
                          src={img}
                          className="d-block w-100 product-img"
                          alt={project.title[lang]}
                        />
                      </div>
                    ))}
                  </div>
                  {project.images.length > 1 && (
                    <>
                      <button
                        className="carousel-control-prev"
                        type="button"
                        data-bs-target={`#carouselProject${project.id}`}
                        data-bs-slide="prev"
                      >
                        <span className="carousel-control-prev-icon"></span>
                      </button>
                      <button
                        className="carousel-control-next"
                        type="button"
                        data-bs-target={`#carouselProject${project.id}`}
                        data-bs-slide="next"
                      >
                        <span className="carousel-control-next-icon"></span>
                      </button>
                    </>
                  )}
                </div>

                <div className="product-body d-flex flex-column flex-grow-1">
                  <h3 className="product-title">{project.title[lang]}</h3>
                  <ul className="product-features">
                    {project.description[lang].map((line, idx) => (
                      <li key={idx}>{line}</li>
                    ))}
                  </ul>

                  <div className="product-tags mt-auto pt-3">
                    {project.tech.map((techItem, idx) => (
                      <span key={idx}>{techItem}</span>
                    ))}
                  </div>

                  {project.link && (
                    <div
                      className="mt-4 pt-2"
                      style={{ borderTop: "1px solid var(--border-vintage)" }}
                    >
                      <a
                        href={project.link}
                        target="_blank"
                        rel="noreferrer"
                        className="product-link-btn"
                      >
                        <span>{copy.viewLive}</span>
                        <i className="fas fa-arrow-up-right-from-square"></i>
                      </a>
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

export default HerzesWebPage;

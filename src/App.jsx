import { useEffect, useState } from "react";
import "./App.css";
import HerzesWebPage from "./HerzesWebPage";
import HerzesTshirtPage from "./HerzesTshirtPage";

function App() {
  const [lang, setLang] = useState("en"); // เริ่มต้นเป็นภาษาอังกฤษ
  const [activePage, setActivePage] = useState("home"); // "home" | "web" | "tshirt"

  useEffect(() => {
    document.title = "HERZES";
  }, []);

  useEffect(() => {
    if (window.AOS) {
      window.AOS.init({
        duration: 700,
        easing: "ease-out-cubic",
        once: true,
        offset: 40,
      });
    }
  }, [lang, activePage]);

  const navigateToPage = (page) => {
    setActivePage(page);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const scrollToHomeSection = (sectionId) => {
    if (activePage !== "home") {
      setActivePage("home");
      setTimeout(() => {
        const el = document.getElementById(sectionId);
        if (el) el.scrollIntoView({ behavior: "smooth" });
      }, 80);
    } else {
      const el = document.getElementById(sectionId);
      if (el) el.scrollIntoView({ behavior: "smooth" });
    }
  };

  const content = {
    th: {
      brand: "HERZES",
      brandSub: "Web Studio & Graphic Apparel",
      nav: {
        home: "หน้าหลัก",
        webRoom: "Herzes Web",
        tshirtRoom: "Herzes Shop (T-Shirt)",
        founder: "ผู้จัดทำ",
        contact: "ติดต่อ",
      },
      hero: {
        badge: "HERZES CREATIVE STUDIO & PORTFOLIO",
        title: "พื้นที่รวบรวมผลงานออกแบบเว็บไซต์ และงานออกแบบลายเสื้อสำหรับ POD",
        subtitle:
          "Herzes Shop แบ่งพื้นที่จัดแสดงผลงานออกเป็น 2 ห้องหลักอย่างชัดเจน เพื่อให้เลือกชมได้ง่าย ทั้งงานพัฒนาระบบเว็บไซต์ และผลงานออกแบบกราฟิกเสื้อยืดที่วางจำหน่ายบน Etsy",
        btnWeb: "เข้าห้อง Herzes Web",
        btnTshirt: "เข้าห้อง Herzes Shop (T-Shirt)",
      },
      rooms: {
        badge: "DEDICATED COLLECTIONS",
        title: "เลือกเข้าชมแต่ละห้องผลงาน",
        subtitle:
          "แยกหมวดหมู่ผลงานอย่างเป็นสัดส่วน เพื่อให้ผู้ที่สนใจเข้าถึงงานแต่ละประเภทได้อย่างชัดเจน",
        room1Tag: "ห้องที่ 01 • HERZES WEB",
        room1Title: "Herzes Web",
        room1Desc:
          "ศูนย์รวมผลงานออกแบบและพัฒนาระบบเว็บไซต์ ทั้งระบบบริหารจัดการร้านค้า ระบบจัดการข้อมูล และเว็บแอปพลิเคชันที่พัฒนาขึ้นจริง",
        room1Points: [
          "ระบบเว็บแอปพลิเคชัน Full-Stack (Laravel, React, Django)",
          "ออกแบบ UI/UX ทันสมัย รองรับทุกขนาดหน้าจอ",
          "มีลิงก์เข้าชมเว็บไซต์จริงครบทุกโปรเจกต์",
        ],
        room1Cta: "เปิดหน้า Herzes Web",
        room2Tag: "ห้องที่ 02 • HERZES SHOP (T-SHIRT)",
        room2Title: "Herzes Shop (T-Shirt)",
        room2Desc:
          "ห้องแสดงผลงานออกแบบกราฟิกเสื้อยืดความละเอียดสูง 300 DPI สำหรับงาน Print-on-Demand บน Etsy ผ่านระบบ Printify",
        room2Points: [
          "Mockup เสื้อยืดสีขาวและสีดำ พรีวิวลายพิมพ์คมชัด",
          "ไฟล์กราฟิกความละเอียดสูง 300 DPI พร้อมพิมพ์",
          "พร้อมเชื่อมต่อลิงก์สั่งซื้อบน Etsy โดยตรง",
        ],
        room2Cta: "เปิดหน้า Herzes Shop (T-Shirt)",
      },
      founder: {
        badge: "BEHIND HERZES • CREATOR",
        title: "เบื้องหลังผู้จัดทำ",
        subtitle: "ทำความรู้จักกับนักพัฒนาและนักออกแบบที่อยู่เบื้องหลังทุกผลงาน",
        role: "นักพัฒนาเว็บไซต์ & นักออกแบบกราฟิก (Web Developer & Graphic Designer)",
        name: "ศุภเชษฐ ชัยเลิศ",
        nameEn: "Supached Chailert",
        bio: "นักพัฒนาซอฟต์แวร์และนักออกแบบที่ผสมผสานการทำงานด้านเทคโนโลยีเข้ากับงานออกแบบกราฟิก พัฒนาทั้งระบบเว็บไซต์ภายใต้ชื่อ Herzes Web และออกแบบลายเสื้อยืด Print-on-Demand ภายใต้ชื่อ Herzes Shop",
        eduTitle: "ประวัติการศึกษา",
        eduDegree: "ปริญญาตรี วิทยาศาสตรบัณฑิต (วท.บ.)",
        eduMajor: "สาขาวิชาเทคโนโลยีสารสนเทศ (IT)",
        eduTrack: "Business Intelligence Technology",
        eduFaculty: "วิทยาลัยการคอมพิวเตอร์ มหาวิทยาลัยขอนแก่น",
        expTitle: "ประสบการณ์และความเชี่ยวชาญ",
        exp1Title: "Programmer (Full-Time)",
        exp1Desc: "พัฒนาระบบสารสนเทศและเว็บแอปพลิเคชัน",
        exp2Title: "Creator @ Herzes Shop",
        exp2Desc: "พัฒนาเว็บไซต์ (Herzes Web) และออกแบบลายเสื้อ POD บน Etsy (Herzes Shop)",
        skillsTitle: "เครื่องมือและเทคโนโลยี",
      },
      contact: {
        badge: "GET IN TOUCH",
        title: "ติดต่อพูดคุย",
        subtitle:
          "สนใจจ้างออกแบบเว็บไซต์ สอบถามรายละเอียดงาน หรือพูดคุยเกี่ยวกับผลงาน สามารถติดต่อได้โดยตรง",
      },
      footer: {
        rights: "สงวนลิขสิทธิ์",
        craftedBy: "ออกแบบและพัฒนาโดย ศุภเชษฐ ชัยเลิศ",
      },
    },
    en: {
      brand: "HERZES",
      brandSub: "Web Studio & Graphic Apparel",
      nav: {
        home: "Home",
        webRoom: "Herzes Web",
        tshirtRoom: "Herzes Shop (T-Shirt)",
        founder: "Creator",
        contact: "Contact",
      },
      hero: {
        badge: "HERZES CREATIVE STUDIO & PORTFOLIO",
        title: "Custom Web Development & Print-on-Demand Graphic Designs",
        subtitle:
          "Herzes Shop organizes its work into two dedicated spaces for clarity—separating full-stack web development projects from original graphic t-shirt designs created for Etsy.",
        btnWeb: "Enter Herzes Web",
        btnTshirt: "Enter Herzes Shop (T-Shirt)",
      },
      rooms: {
        badge: "DEDICATED COLLECTIONS",
        title: "Explore Each Collection Room",
        subtitle:
          "Two separate spaces tailored for web development projects and graphic apparel designs.",
        room1Tag: "ROOM 01 • HERZES WEB",
        room1Title: "Herzes Web",
        room1Desc:
          "A dedicated web development portfolio featuring custom management systems, web portals, and full-stack e-commerce applications.",
        room1Points: [
          "Full-stack web solutions (Laravel, React, Django)",
          "Clean, responsive, production-ready interfaces",
          "Direct live preview links for every project",
        ],
        room1Cta: "Open Herzes Web Page",
        room2Tag: "ROOM 02 • HERZES SHOP (T-SHIRT)",
        room2Title: "Herzes Shop (T-Shirt)",
        room2Desc:
          "A dedicated showcase of 300 DPI graphic t-shirt illustrations created for Print-on-Demand on Etsy via Printify.",
        room2Points: [
          "Interactive white & black garment mockups",
          "High-resolution 300 DPI print-ready graphics",
          "Direct Etsy listing links",
        ],
        room2Cta: "Open Herzes Shop (T-Shirt)",
      },
      founder: {
        badge: "BEHIND HERZES • CREATOR",
        title: "Behind the Work",
        subtitle: "Meet the developer and designer behind every project",
        role: "Full-Stack Web Developer & Graphic Designer",
        name: "Supached Chailert",
        nameEn: "ศุภเชษฐ ชัยเลิศ",
        bio: "Bridging full-stack software development with graphic design—building practical web applications under Herzes Web and crafting original 300 DPI print-on-demand apparel graphics under Herzes Shop.",
        eduTitle: "Education",
        eduDegree: "Bachelor of Science (B.Sc.)",
        eduMajor: "Information Technology (IT)",
        eduTrack: "Business Intelligence Technology",
        eduFaculty: "College of Computing, Khon Kaen University",
        expTitle: "Experience & Focus",
        exp1Title: "Programmer (Full-Time)",
        exp1Desc: "Developing web applications and information systems.",
        exp2Title: "Creator @ Herzes Shop",
        exp2Desc: "Building Herzes Web projects and designing POD t-shirts for Etsy.",
        skillsTitle: "Tools & Technologies",
      },
      contact: {
        badge: "GET IN TOUCH",
        title: "Get in Touch",
        subtitle:
          "Interested in a custom website or have questions about any of the designs? Reach out anytime.",
      },
      footer: {
        rights: "All rights reserved.",
        craftedBy: "Designed & Built by Supached Chailert",
      },
    },
  };

  const t = content[lang];

  return (
    <div className="herzes-app">
      {/* =========================================================
          Navigation Bar
         ========================================================= */}
      <nav className="navbar navbar-expand-lg sticky-top herzes-nav">
        <div className="container">
          <a
            href="#top"
            className="navbar-brand herzes-brand d-flex align-items-center gap-2"
            onClick={(e) => {
              e.preventDefault();
              navigateToPage("home");
            }}
          >
            <img
              src="herzes-logo.png"
              alt="HERZES Logo"
              className="herzes-brand-logo"
            />
            <div className="d-flex flex-column">
              <span className="herzes-brand-name">{t.brand}</span>
              <span className="herzes-brand-sub">{t.brandSub}</span>
            </div>
          </a>

          <div className="d-flex align-items-center gap-2 order-lg-3">
            <div className="lang-switcher" role="group" aria-label="Language Switcher">
              <button
                type="button"
                className={`lang-btn ${lang === "en" ? "active" : ""}`}
                onClick={() => setLang("en")}
              >
                EN
              </button>
              <span className="lang-divider">/</span>
              <button
                type="button"
                className={`lang-btn ${lang === "th" ? "active" : ""}`}
                onClick={() => setLang("th")}
              >
                TH
              </button>
            </div>

            <button
              className="navbar-toggler border-0 shadow-none"
              type="button"
              data-bs-toggle="collapse"
              data-bs-target="#herzesNavbar"
            >
              <span className="navbar-toggler-icon"></span>
            </button>
          </div>

          <div className="collapse navbar-collapse justify-content-center" id="herzesNavbar">
            <ul className="navbar-nav gap-1 gap-lg-2 my-2 my-lg-0">
              <li className="nav-item">
                <button
                  className={`herzes-nav-btn ${activePage === "home" ? "active" : ""}`}
                  onClick={() => navigateToPage("home")}
                >
                  {t.nav.home}
                </button>
              </li>
              <li className="nav-item">
                <button
                  className={`herzes-nav-btn ${activePage === "web" ? "active" : ""}`}
                  onClick={() => navigateToPage("web")}
                >
                  <i className="fas fa-laptop-code me-1"></i>
                  {t.nav.webRoom}
                </button>
              </li>
              <li className="nav-item">
                <button
                  className={`herzes-nav-btn ${activePage === "tshirt" ? "active" : ""}`}
                  onClick={() => navigateToPage("tshirt")}
                >
                  <i className="fas fa-shirt me-1"></i>
                  {t.nav.tshirtRoom}
                </button>
              </li>
              <li className="nav-item">
                <button
                  className="herzes-nav-btn"
                  onClick={() => scrollToHomeSection("founder")}
                >
                  {t.nav.founder}
                </button>
              </li>
              <li className="nav-item">
                <button
                  className="herzes-nav-btn"
                  onClick={() => scrollToHomeSection("contact")}
                >
                  {t.nav.contact}
                </button>
              </li>
            </ul>
          </div>
        </div>
      </nav>

      {/* =========================================================
          Page Router: Separate Rooms vs Home
         ========================================================= */}
      {activePage === "web" && (
        <main>
          <HerzesWebPage lang={lang} onNavigate={navigateToPage} />
        </main>
      )}

      {activePage === "tshirt" && (
        <main>
          <HerzesTshirtPage lang={lang} onNavigate={navigateToPage} />
        </main>
      )}

      {activePage === "home" && (
        <>
          {/* Hero Section */}
          <header id="top" className="herzes-hero">
            <div className="container">
              <div className="hero-frame text-center" data-aos="fade-up">
                <div className="row justify-content-center">
                  <div className="col-lg-9">
                    <img
                      src="herzes-logo.png"
                      alt="HERZES Emblem"
                      className="hero-logo-emblem mb-3"
                    />
                    <div>
                      <span className="eyebrow-badge">{t.hero.badge}</span>
                    </div>
                    <h1 className="hero-title mt-3">{t.hero.title}</h1>
                    <p className="hero-subtitle mx-auto mt-3">{t.hero.subtitle}</p>

                    <div className="d-flex flex-wrap justify-content-center gap-3 mt-4 pt-1">
                      <button
                        type="button"
                        onClick={() => navigateToPage("web")}
                        className="btn btn-forest"
                      >
                        <i className="fas fa-laptop-code me-2"></i>
                        {t.hero.btnWeb}
                      </button>
                      <button
                        type="button"
                        onClick={() => navigateToPage("tshirt")}
                        className="btn btn-terracotta"
                      >
                        <i className="fas fa-shirt me-2"></i>
                        {t.hero.btnTshirt}
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </header>

          <main>
            {/* Two Dedicated Room Cards */}
            <section className="studio-section pt-4">
              <div className="container">
                <div className="text-center mb-5" data-aos="fade-up">
                  <span className="eyebrow-badge">{t.rooms.badge}</span>
                  <h2 className="section-title mt-2">{t.rooms.title}</h2>
                  <p className="mx-auto" style={{ maxWidth: "620px" }}>
                    {t.rooms.subtitle}
                  </p>
                </div>

                <div className="row g-4">
                  {/* Room 01: Herzes Web */}
                  <div className="col-lg-6" data-aos="fade-up">
                    <div className="room-portal-card h-100 d-flex flex-column">
                      <div className="mb-3">
                        <span className="room-number-pill room-pill-web">
                          <i className="fas fa-laptop-code"></i>
                          {t.rooms.room1Tag}
                        </span>
                      </div>
                      <h3 className="room-card-title">{t.rooms.room1Title}</h3>
                      <p>{t.rooms.room1Desc}</p>

                      <ul className="mb-4" style={{ paddingLeft: "18px" }}>
                        {t.rooms.room1Points.map((pt, idx) => (
                          <li key={idx} className="mb-1">
                            {pt}
                          </li>
                        ))}
                      </ul>

                      <div className="mt-auto">
                        <button
                          type="button"
                          onClick={() => navigateToPage("web")}
                          className="btn btn-forest w-100"
                        >
                          <span>{t.rooms.room1Cta}</span>
                          <i className="fas fa-arrow-right ms-2"></i>
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Room 02: Herzes Shop (T-Shirt) */}
                  <div className="col-lg-6" data-aos="fade-up">
                    <div className="room-portal-card h-100 d-flex flex-column">
                      <div className="d-flex flex-wrap align-items-center justify-content-between gap-2 mb-3">
                        <span className="room-number-pill room-pill-tshirt">
                          <i className="fas fa-shirt"></i>
                          {t.rooms.room2Tag}
                        </span>
                        <span className="etsy-badge">
                          <i className="fab fa-etsy"></i>
                          Etsy × Printify
                        </span>
                      </div>
                      <h3 className="room-card-title">{t.rooms.room2Title}</h3>
                      <p>{t.rooms.room2Desc}</p>

                      <ul className="mb-4" style={{ paddingLeft: "18px" }}>
                        {t.rooms.room2Points.map((pt, idx) => (
                          <li key={idx} className="mb-1">
                            {pt}
                          </li>
                        ))}
                      </ul>

                      <div className="mt-auto">
                        <button
                          type="button"
                          onClick={() => navigateToPage("tshirt")}
                          className="btn btn-terracotta w-100"
                        >
                          <span>{t.rooms.room2Cta}</span>
                          <i className="fas fa-arrow-right ms-2"></i>
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* Founder Section */}
            <section id="founder" className="studio-section founder-section">
              <div className="container">
                <div className="text-center mb-5" data-aos="fade-up">
                  <span className="eyebrow-badge">{t.founder.badge}</span>
                  <h2 className="section-title mt-2">{t.founder.title}</h2>
                  <p className="mx-auto" style={{ maxWidth: "600px" }}>
                    {t.founder.subtitle}
                  </p>
                </div>

                <div className="founder-card" data-aos="fade-up">
                  <div className="row g-4 align-items-center">
                    <div className="col-lg-4 text-center">
                      <div className="founder-portrait-frame">
                        <img
                          src="enjoyjune.jpg"
                          alt="Supached Chailert"
                          className="founder-portrait"
                        />
                      </div>
                      <div className="d-flex justify-content-center gap-2 mt-3">
                        <a
                          href="https://www.instagram.com/luk__yaaa__/"
                          target="_blank"
                          rel="noreferrer"
                          className="social-icon-btn"
                          title="Instagram"
                        >
                          <i className="fab fa-instagram"></i>
                        </a>
                        <a
                          href="https://www.facebook.com/supached.chailoet.tatakung"
                          target="_blank"
                          rel="noreferrer"
                          className="social-icon-btn"
                          title="Facebook"
                        >
                          <i className="fab fa-facebook-f"></i>
                        </a>
                        <a
                          href="https://www.tiktok.com/@italers."
                          target="_blank"
                          rel="noreferrer"
                          className="social-icon-btn"
                          title="TikTok"
                        >
                          <i className="fab fa-tiktok"></i>
                        </a>
                        <a
                          href="https://github.com/Tatakung"
                          target="_blank"
                          rel="noreferrer"
                          className="social-icon-btn"
                          title="GitHub"
                        >
                          <i className="fab fa-github"></i>
                        </a>
                      </div>
                    </div>

                    <div className="col-lg-8">
                      <span
                        className="small fw-bold"
                        style={{ color: "var(--terracotta)" }}
                      >
                        {t.founder.role}
                      </span>
                      <div className="d-flex flex-wrap align-items-baseline gap-2 mt-1">
                        <h3
                          className="mb-0 fw-bold"
                          style={{ color: "var(--espresso)", fontSize: "1.75rem" }}
                        >
                          {t.founder.name}
                        </h3>
                        <span className="text-muted">({t.founder.nameEn})</span>
                      </div>
                      <p className="mt-3">{t.founder.bio}</p>

                      <div className="row g-3 mt-2">
                        <div className="col-md-6">
                          <div className="credential-box h-100">
                            <div
                              className="mb-2"
                              style={{ color: "var(--terracotta)", fontSize: "1.15rem" }}
                            >
                              <i className="fas fa-graduation-cap"></i>
                            </div>
                            <span className="small fw-bold text-uppercase text-muted">
                              {t.founder.eduTitle}
                            </span>
                            <h5
                              className="mt-1 fw-bold"
                              style={{ color: "var(--espresso)", fontSize: "1rem" }}
                            >
                              {t.founder.eduDegree}
                            </h5>
                            <p
                              className="small fw-semibold mb-0"
                              style={{ color: "var(--forest)" }}
                            >
                              {t.founder.eduMajor}
                            </p>
                            <p
                              className="small fw-semibold mb-1"
                              style={{ color: "var(--forest)" }}
                            >
                              {t.founder.eduTrack}
                            </p>
                            <p className="small mb-0">
                              <i className="fas fa-university me-1"></i>
                              {t.founder.eduFaculty}
                            </p>
                          </div>
                        </div>

                        <div className="col-md-6">
                          <div className="credential-box h-100">
                            <div
                              className="mb-2"
                              style={{ color: "var(--terracotta)", fontSize: "1.15rem" }}
                            >
                              <i className="fas fa-briefcase"></i>
                            </div>
                            <span className="small fw-bold text-uppercase text-muted">
                              {t.founder.expTitle}
                            </span>
                            <div className="mt-2">
                              <h6
                                className="fw-bold mb-0"
                                style={{ color: "var(--espresso)", fontSize: "0.92rem" }}
                              >
                                {t.founder.exp1Title}
                              </h6>
                              <p className="small mb-2">{t.founder.exp1Desc}</p>
                              <h6
                                className="fw-bold mb-0"
                                style={{ color: "var(--espresso)", fontSize: "0.92rem" }}
                              >
                                {t.founder.exp2Title}
                              </h6>
                              <p className="small mb-0">{t.founder.exp2Desc}</p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div
                    className="mt-4 pt-4"
                    style={{ borderTop: "1px solid var(--border-vintage)" }}
                  >
                    <div className="d-flex flex-column flex-md-row align-items-md-center justify-content-between gap-3">
                      <span
                        className="fw-bold small"
                        style={{ color: "var(--espresso)" }}
                      >
                        {t.founder.skillsTitle}:
                      </span>
                      <div className="d-flex flex-wrap gap-2">
                        {[
                          "React",
                          "JavaScript",
                          "HTML5 / CSS3",
                          "PHP (Laravel)",
                          "Node.js",
                          "Python (Django)",
                          "MySQL / MariaDB",
                          "MongoDB",
                          "Printify & Etsy POD",
                          "Figma",
                        ].map((skill, idx) => (
                          <span className="tech-pill" key={idx}>
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* Contact Section */}
            <section id="contact" className="studio-section">
              <div className="container">
                <div className="contact-banner text-center" data-aos="fade-up">
                  <span className="eyebrow-badge">{t.contact.badge}</span>
                  <h2 className="section-title mt-2">{t.contact.title}</h2>
                  <p className="mx-auto mb-4" style={{ maxWidth: "580px" }}>
                    {t.contact.subtitle}
                  </p>

                  <div className="d-flex justify-content-center flex-wrap gap-3 mt-4">
                    <a href="mailto:supached.tata@gmail.com" className="contact-pill-btn">
                      <i className="fas fa-envelope"></i>
                      <span>supached.tata@gmail.com</span>
                    </a>
                    <a href="tel:+66993984272" className="contact-pill-btn">
                      <i className="fas fa-phone"></i>
                      <span>099-398-4272</span>
                    </a>
                    <a
                      href="https://line.me/ti/p/~supached111"
                      target="_blank"
                      rel="noreferrer"
                      className="contact-pill-btn"
                    >
                      <i className="fab fa-line"></i>
                      <span>Line: supached111</span>
                    </a>
                    <a
                      href="https://www.instagram.com/luk__yaaa__/"
                      target="_blank"
                      rel="noreferrer"
                      className="contact-pill-btn"
                    >
                      <i className="fab fa-instagram"></i>
                      <span>@luk__yaaa__</span>
                    </a>
                  </div>
                </div>
              </div>
            </section>
          </main>
        </>
      )}

      {/* =========================================================
          Footer
         ========================================================= */}
      <footer className="herzes-footer">
        <div className="container">
          <div className="d-flex flex-column flex-md-row justify-content-between align-items-center gap-2 text-center text-md-start">
            <div>
              <span
                className="fw-bold"
                style={{ color: "var(--terracotta)", letterSpacing: "0.08em" }}
              >
                {t.brand}
              </span>
              <span className="mx-2 text-muted">•</span>
              <span className="small text-muted">{t.brandSub}</span>
            </div>
            <div className="small text-muted">
              &copy; {new Date().getFullYear()} {t.brand}. {t.footer.rights} —{" "}
              {t.footer.craftedBy}
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;

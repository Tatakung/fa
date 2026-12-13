import { useEffect, useState } from "react";
import "./App.css";
import HerzesWebPage from "./HerzesWebPage";
import HerzesTshirtPage from "./HerzesTshirtPage";
import HerzesDigitalPage from "./HerzesDigitalPage";

function App() {
  const [lang, setLang] = useState("en"); // เริ่มต้นเป็นภาษาอังกฤษสำหรับลูกค้าต่างชาติ
  const [activePage, setActivePage] = useState("home"); // "home" | "web" | "tshirt" | "digital"

  // State สำหรับ Quick Inquiry Form
  const [inquiry, setInquiry] = useState({
    name: "",
    email: "",
    topic: "Herzes Web — Website Project",
    message: "",
  });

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

  const handleInquirySubmit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(`[HERZES Inquiry] ${inquiry.topic} — from ${inquiry.name}`);
    const body = encodeURIComponent(
      `Name: ${inquiry.name}\nEmail: ${inquiry.email}\nTopic: ${inquiry.topic}\n\nMessage:\n${inquiry.message}`
    );
    window.location.href = `mailto:shopherzes@gmail.com?subject=${subject}&body=${body}`;
  };

  const content = {
    th: {
      brand: "HERZES",
      brandSub: "Web • Shop • Digital",
      nav: {
        home: "หน้าหลัก",
        webRoom: "Herzes Web",
        tshirtRoom: "Herzes Shop",
        digitalRoom: "Herzes Digital Product",
        founder: "ผู้จัดทำ",
        contact: "ติดต่อ",
      },
      hero: {
        badge: "HERZES CREATIVE STUDIO & PORTFOLIO",
        title: "พื้นที่รวบรวมผลงานเว็บไซต์ งานเสื้อ POD และสินค้าดิจิทัล",
        subtitle:
          "HERZES แบ่งพื้นที่ออกเป็น 3 ส่วนชัดเจน เพื่อให้แยกงานแต่ละประเภทออกจากกันได้ง่าย ได้แก่ Herzes Web, Herzes Shop (เสื้อยืด) และ Herzes Digital Product",
        btnWeb: "1. Herzes Web",
        btnTshirt: "2. Herzes Shop",
        btnDigital: "3. Herzes Digital Product",
      },
      rooms: {
        badge: "THREE DEDICATED ROOMS",
        title: "เลือกเข้าชมแต่ละห้องของ HERZES",
        subtitle:
          "แยกแต่ละส่วนคนละหน้าชัดเจน เพื่อให้ดูง่ายและเตรียมโครงสร้างรองรับงานในอนาคต",
        room1Tag: "01 • HERZES WEB",
        room1Title: "Herzes Web",
        room1Desc:
          "พื้นที่สำหรับดูแลและรับทำเว็บไซต์ พร้อมรวบรวมผลงานเว็บแอปพลิเคชัน ระบบจัดการข้อมูล และร้านค้าออนไลน์ที่พัฒนาขึ้นจริง",
        room1Points: [
          "รับทำและดูแลเว็บไซต์ (Laravel, React, Django)",
          "ออกแบบ UI/UX ทันสมัย รองรับทุกขนาดหน้าจอ",
          "มีลิงก์เข้าชมเว็บไซต์จริงในโปรเจกต์ที่เปิดใช้งาน",
        ],
        room1Cta: "เข้าหน้า Herzes Web",
        room2Tag: "02 • HERZES SHOP",
        room2Title: "Herzes Shop",
        room2Desc:
          "พื้นที่สำหรับงานออกแบบลายเสื้อยืด Print-on-Demand บน Etsy ผ่านระบบ Printify พร้อมตัวพรีวิวเสื้อสีขาวและสีดำ",
        room2Points: [
          "Mockup เสื้อยืดสีขาวและสีดำ พรีวิวลายพิมพ์",
          "ไฟล์กราฟิกความละเอียดสูง 300 DPI สำหรับงาน POD",
          "เตรียมช่องลิงก์สินค้า Etsy พร้อมใช้งาน",
        ],
        room2Cta: "เข้าหน้า Herzes Shop",
        room3Tag: "03 • HERZES DIGITAL PRODUCT (MOCKUP)",
        room3Title: "Herzes Digital Product",
        room3Desc:
          "หน้า Mockup ที่ทำโครงสร้างเตรียมไว้ก่อนสำหรับสินค้าดิจิทัล เช่น เทมเพลต ใบงาน หรือไฟล์ดิจิทัล เดี๋ยวค่อยนำลิงก์จริงมาใส่ทีหลัง",
        room3Points: [
          "ทำเป็น Mockup โครงสร้างการ์ดไว้ก่อน",
          "แยกห้องชัดเจน ไม่ปนกับงานเว็บและงานเสื้อ",
          "พร้อมเพิ่มลิงก์หรือไฟล์จริงในอนาคตได้ทันที",
        ],
        room3Cta: "เปิดหน้า Mockup Digital Product",
      },
      founder: {
        badge: "BEHIND HERZES • CREATOR",
        title: "เบื้องหลังผู้จัดทำ",
        subtitle: "ทำความรู้จักกับนักพัฒนาและนักออกแบบที่อยู่เบื้องหลังทุกผลงาน",
        role: "นักพัฒนาเว็บไซต์ & นักออกแบบกราฟิก (Web Developer & Graphic Designer)",
        name: "ศุภเชษฐ ชัยเลิศ",
        nameEn: "Supached Chailert",
        bio: "นักพัฒนาซอฟต์แวร์และนักออกแบบที่ทำงานด้านเว็บไซต์ (Herzes Web) งานเสื้อ POD (Herzes Shop) และเตรียมโครงสร้างงานสินค้าดิจิทัล (Herzes Digital Product)",
        eduTitle: "ประวัติการศึกษา",
        eduDegree: "ปริญญาตรี วิทยาศาสตรบัณฑิต (วท.บ.)",
        eduMajor: "สาขาวิชาเทคโนโลยีสารสนเทศ (IT)",
        eduTrack: "Business Intelligence Technology",
        eduFaculty: "วิทยาลัยการคอมพิวเตอร์ มหาวิทยาลัยขอนแก่น",
        expTitle: "ประสบการณ์และความเชี่ยวชาญ",
        exp1Title: "Programmer (Full-Time)",
        exp1Desc: "พัฒนาระบบสารสนเทศและเว็บแอปพลิเคชัน",
        exp2Title: "Creator @ HERZES",
        exp2Desc: "ดูแล Herzes Web, Herzes Shop และเตรียม Herzes Digital Product",
        skillsTitle: "เครื่องมือและเทคโนโลยี",
      },
      contact: {
        badge: "INTERNATIONAL INQUIRIES",
        title: "ติดต่อพูดคุยและสอบถามงาน",
        subtitle:
          "รองรับลูกค้าต่างประเทศทั่วโลก สามารถส่งอีเมล ทัก WhatsApp หรือกรอกแบบฟอร์มด้านล่างได้โดยตรง",
        timezone: "Bangkok, Thailand (GMT+7)",
        responseTime: "ตอบกลับภายใน 24 ชั่วโมง",
        payments: "Etsy Checkout • PayPal • Wise",
        formName: "ชื่อของคุณ (Your Name)",
        formEmail: "อีเมลติดต่อกลับ (Your Email)",
        formTopic: "หัวข้อที่สนใจ (Topic)",
        formMessage: "รายละเอียดงานหรือข้อความ (Message)",
        formBtn: "ส่งข้อความทางอีเมล",
      },
      footer: {
        rights: "สงวนลิขสิทธิ์",
        craftedBy: "ออกแบบและพัฒนาโดย ศุภเชษฐ ชัยเลิศ",
      },
    },
    en: {
      brand: "HERZES",
      brandSub: "Web • Shop • Digital",
      nav: {
        home: "Home",
        webRoom: "Herzes Web",
        tshirtRoom: "Herzes Shop",
        digitalRoom: "Herzes Digital Product",
        founder: "Creator",
        contact: "Contact",
      },
      hero: {
        badge: "HERZES CREATIVE STUDIO & PORTFOLIO",
        title: "Web Projects, POD T-Shirts & Digital Products Mockup",
        subtitle:
          "HERZES is structured into three separate rooms—Herzes Web, Herzes Shop (t-shirt POD), and Herzes Digital Product (a mockup layout ready for future links).",
        btnWeb: "1. Herzes Web",
        btnTshirt: "2. Herzes Shop",
        btnDigital: "3. Herzes Digital Product",
      },
      rooms: {
        badge: "THREE DEDICATED ROOMS",
        title: "Explore Each HERZES Room",
        subtitle:
          "Separate pages for each part so visitors can browse clearly while you prepare upcoming items.",
        room1Tag: "01 • HERZES WEB",
        room1Title: "Herzes Web",
        room1Desc:
          "Dedicated space for building and maintaining websites, including management systems, portals, and e-commerce projects.",
        room1Points: [
          "Web development & maintenance (Laravel, React, Django)",
          "Responsive UI/UX across screen sizes",
          "Live links included where available",
        ],
        room1Cta: "Open Herzes Web",
        room2Tag: "02 • HERZES SHOP",
        room2Title: "Herzes Shop",
        room2Desc:
          "Print-on-Demand t-shirt designs for Etsy via Printify with interactive white and black garment mockups.",
        room2Points: [
          "White & black shirt mockup previews",
          "300 DPI print-ready graphics for POD",
          "Ready for Etsy listing links",
        ],
        room2Cta: "Open Herzes Shop",
        room3Tag: "03 • HERZES DIGITAL PRODUCT (MOCKUP)",
        room3Title: "Herzes Digital Product",
        room3Desc:
          "A mockup page prepared in advance for digital products—such as templates, worksheets, or kits—ready to link later.",
        room3Points: [
          "Prepared as a visual mockup first",
          "Kept separate from web & shirt rooms",
          "Easy to attach real links or files later",
        ],
        room3Cta: "Open Digital Product Mockup",
      },
      founder: {
        badge: "BEHIND HERZES • CREATOR",
        title: "Behind the Work",
        subtitle: "Meet the developer and designer behind every project",
        role: "Full-Stack Web Developer & Graphic Designer",
        name: "Supached Chailert",
        nameEn: "ศุภเชษฐ ชัยเลิศ",
        bio: "Working across web development (Herzes Web), POD apparel graphics (Herzes Shop), and a mockup space for upcoming digital products (Herzes Digital Product).",
        eduTitle: "Education",
        eduDegree: "Bachelor of Science (B.Sc.)",
        eduMajor: "Information Technology (IT)",
        eduTrack: "Business Intelligence Technology",
        eduFaculty: "College of Computing, Khon Kaen University",
        expTitle: "Experience & Focus",
        exp1Title: "Programmer (Full-Time)",
        exp1Desc: "Developing web applications and information systems.",
        exp2Title: "Creator @ HERZES",
        exp2Desc: "Building Herzes Web, Herzes Shop POD designs, and Herzes Digital Product mockups.",
        skillsTitle: "Tools & Technologies",
      },
      contact: {
        badge: "INTERNATIONAL INQUIRIES",
        title: "Get in Touch",
        subtitle:
          "Working with international clients worldwide. Reach out via email, WhatsApp, or send a quick project inquiry below.",
        timezone: "Bangkok, Thailand (GMT+7)",
        responseTime: "Usually responds within 24 hrs",
        payments: "Etsy Checkout • PayPal • Wise",
        formName: "Your Name",
        formEmail: "Your Email Address",
        formTopic: "Inquiry Topic",
        formMessage: "Project Details or Message",
        formBtn: "Send Inquiry via Email",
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
                  className={`herzes-nav-btn ${activePage === "digital" ? "active" : ""}`}
                  onClick={() => navigateToPage("digital")}
                >
                  <i className="fas fa-layer-group me-1"></i>
                  {t.nav.digitalRoom}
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

      {activePage === "digital" && (
        <main>
          <HerzesDigitalPage lang={lang} onNavigate={navigateToPage} />
        </main>
      )}

      {activePage === "home" && (
        <>
          {/* Hero Section */}
          <header id="top" className="herzes-hero">
            <div className="container">
              <div className="hero-frame text-center" data-aos="fade-up">
                <div className="row justify-content-center">
                  <div className="col-lg-10">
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
                      <button
                        type="button"
                        onClick={() => navigateToPage("digital")}
                        className="btn btn-vintage-outline"
                      >
                        <i className="fas fa-layer-group me-2"></i>
                        {t.hero.btnDigital}
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </header>

          <main>
            {/* Three Dedicated Room Cards */}
            <section className="studio-section pt-4">
              <div className="container">
                <div className="text-center mb-5" data-aos="fade-up">
                  <span className="eyebrow-badge">{t.rooms.badge}</span>
                  <h2 className="section-title mt-2">{t.rooms.title}</h2>
                  <p className="mx-auto" style={{ maxWidth: "640px" }}>
                    {t.rooms.subtitle}
                  </p>
                </div>

                <div className="row g-4">
                  {/* Room 01: Herzes Web */}
                  <div className="col-lg-4" data-aos="fade-up">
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

                  {/* Room 02: Herzes Shop */}
                  <div className="col-lg-4" data-aos="fade-up">
                    <div className="room-portal-card h-100 d-flex flex-column">
                      <div className="d-flex flex-wrap align-items-center justify-content-between gap-2 mb-3">
                        <span className="room-number-pill room-pill-tshirt">
                          <i className="fas fa-shirt"></i>
                          {t.rooms.room2Tag}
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

                  {/* Room 03: Herzes Digital Product (Mockup) */}
                  <div className="col-lg-4" data-aos="fade-up">
                    <div className="room-portal-card h-100 d-flex flex-column">
                      <div className="mb-3">
                        <span className="room-number-pill room-pill-web">
                          <i className="fas fa-layer-group"></i>
                          {t.rooms.room3Tag}
                        </span>
                      </div>
                      <h3 className="room-card-title">{t.rooms.room3Title}</h3>
                      <p>{t.rooms.room3Desc}</p>

                      <ul className="mb-4" style={{ paddingLeft: "18px" }}>
                        {t.rooms.room3Points.map((pt, idx) => (
                          <li key={idx} className="mb-1">
                            {pt}
                          </li>
                        ))}
                      </ul>

                      <div className="mt-auto">
                        <button
                          type="button"
                          onClick={() => navigateToPage("digital")}
                          className="btn btn-vintage-outline w-100"
                        >
                          <span>{t.rooms.room3Cta}</span>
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
                          href="https://www.tiktok.com/@italers"
                          target="_blank"
                          rel="noreferrer"
                          className="social-icon-btn"
                          title="TikTok"
                        >
                          <i className="fab fa-tiktok"></i>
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

            {/* Contact Section (International Clients Ready) */}
            <section id="contact" className="studio-section">
              <div className="container">
                <div className="contact-banner" data-aos="fade-up">
                  <div className="text-center">
                    <span className="eyebrow-badge">{t.contact.badge}</span>
                    <h2 className="section-title mt-2">{t.contact.title}</h2>
                    <p className="mx-auto mb-3" style={{ maxWidth: "600px" }}>
                      {t.contact.subtitle}
                    </p>

                    {/* International Metadata Strip: Timezone, Response SLA & Global Payments */}
                    <div className="d-flex justify-content-center flex-wrap gap-3 small fw-semibold mb-4">
                      <span
                        className="px-3 py-1 rounded-pill"
                        style={{
                          backgroundColor: "var(--bg-surface)",
                          border: "1px solid var(--border-vintage)",
                          color: "var(--forest)",
                        }}
                      >
                        <i className="fas fa-globe me-1"></i>
                        {t.contact.timezone}
                      </span>
                      <span
                        className="px-3 py-1 rounded-pill"
                        style={{
                          backgroundColor: "var(--bg-surface)",
                          border: "1px solid var(--border-vintage)",
                          color: "var(--terracotta)",
                        }}
                      >
                        <i className="fas fa-clock me-1"></i>
                        {t.contact.responseTime}
                      </span>
                      <span
                        className="px-3 py-1 rounded-pill"
                        style={{
                          backgroundColor: "var(--bg-surface)",
                          border: "1px solid var(--border-vintage)",
                          color: "var(--espresso)",
                        }}
                      >
                        <i className="fas fa-credit-card me-1"></i>
                        {t.contact.payments}
                      </span>
                    </div>

                    {/* Direct International Contact Buttons (No LINE) */}
                    <div className="d-flex justify-content-center flex-wrap gap-3 mb-5">
                      <a href="mailto:shopherzes@gmail.com" className="contact-pill-btn">
                        <i className="fas fa-envelope"></i>
                        <span>shopherzes@gmail.com</span>
                      </a>
                      <a
                        href="https://wa.me/66993984272"
                        target="_blank"
                        rel="noreferrer"
                        className="contact-pill-btn"
                      >
                        <i className="fab fa-whatsapp"></i>
                        <span>WhatsApp: +66 99-398-4272</span>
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

                  {/* Quick Email Inquiry Form */}
                  <div className="row justify-content-center">
                    <div className="col-lg-8">
                      <form
                        onSubmit={handleInquirySubmit}
                        className="p-4 rounded-4 text-start"
                        style={{
                          backgroundColor: "var(--bg-surface)",
                          border: "1px solid var(--border-vintage)",
                        }}
                      >
                        <div className="row g-3">
                          <div className="col-md-6">
                            <label className="form-label small fw-bold">
                              {t.contact.formName}
                            </label>
                            <input
                              type="text"
                              required
                              className="form-control"
                              placeholder="Alex Morgan"
                              value={inquiry.name}
                              onChange={(e) =>
                                setInquiry({ ...inquiry, name: e.target.value })
                              }
                            />
                          </div>
                          <div className="col-md-6">
                            <label className="form-label small fw-bold">
                              {t.contact.formEmail}
                            </label>
                            <input
                              type="email"
                              required
                              className="form-control"
                              placeholder="alex@example.com"
                              value={inquiry.email}
                              onChange={(e) =>
                                setInquiry({ ...inquiry, email: e.target.value })
                              }
                            />
                          </div>
                          <div className="col-12">
                            <label className="form-label small fw-bold">
                              {t.contact.formTopic}
                            </label>
                            <select
                              className="form-select"
                              value={inquiry.topic}
                              onChange={(e) =>
                                setInquiry({ ...inquiry, topic: e.target.value })
                              }
                            >
                              <option value="Herzes Web — Website Project">
                                Herzes Web — Custom Website / Web App
                              </option>
                              <option value="Herzes Shop — T-Shirt / Etsy Order">
                                Herzes Shop — T-Shirt / POD Inquiry
                              </option>
                              <option value="Herzes Digital Product">
                                Herzes Digital Product
                              </option>
                            </select>
                          </div>
                          <div className="col-12">
                            <label className="form-label small fw-bold">
                              {t.contact.formMessage}
                            </label>
                            <textarea
                              rows="3"
                              required
                              className="form-control"
                              placeholder="Tell me about your project or inquiry..."
                              value={inquiry.message}
                              onChange={(e) =>
                                setInquiry({ ...inquiry, message: e.target.value })
                              }
                            ></textarea>
                          </div>
                          <div className="col-12 text-end">
                            <button type="submit" className="btn btn-terracotta">
                              <i className="fas fa-paper-plane me-2"></i>
                              {t.contact.formBtn}
                            </button>
                          </div>
                        </div>
                      </form>
                    </div>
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

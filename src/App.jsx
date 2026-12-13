import { useEffect, useState } from "react";
import "./App.css";
import HerzesWebPage from "./HerzesWebPage";
import HerzesTshirtPage from "./HerzesTshirtPage";
import HerzesDigitalPage from "./HerzesDigitalPage";

function App() {
  const [lang, setLang] = useState("en");
  const [activePage, setActivePage] = useState("home"); // "home" | "web" | "tshirt" | "digital"
  const [showCreatorInfo, setShowCreatorInfo] = useState(false);
  const [hoveredNav, setHoveredNav] = useState(null);

  useEffect(() => {
    document.title = "HERZES";

    let link = document.querySelector("link[rel~='icon']");
    if (!link) {
      link = document.createElement("link");
      link.rel = "icon";
      document.head.appendChild(link);
    }
    link.type = "image/png";
    link.href = "/herzes-logo.png";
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
  }, [lang, activePage, showCreatorInfo]);

  const navigateToPage = (page) => {
    setActivePage(page);
    setHoveredNav(null);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const openCreatorSection = () => {
    setShowCreatorInfo(true);
    setHoveredNav(null);
    if (activePage !== "home") {
      setActivePage("home");
      setTimeout(() => {
        const el = document.getElementById("creator-note");
        if (el) el.scrollIntoView({ behavior: "smooth" });
      }, 100);
    } else {
      setTimeout(() => {
        const el = document.getElementById("creator-note");
        if (el) el.scrollIntoView({ behavior: "smooth" });
      }, 60);
    }
  };

  const scrollToHomeSection = (sectionId) => {
    setHoveredNav(null);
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
      brandSub: "Shop • Web • Digital",
      nav: {
        home: "หน้าหลัก",
        tshirtRoom: "Herzes Shop",
        webRoom: "Herzes Web",
        digitalRoom: "Herzes Digital Product",
        creator: "ผู้สร้าง",
        contact: "ติดต่อ",
      },
      navHints: {
        defaultHome: "เลื่อนเมาส์ไปที่เมนูเพื่อดูว่าแต่ละส่วนคืออะไร",
        defaultTshirt: "Herzes Shop — ร้านเสื้อยืดและลายพิมพ์ POD",
        defaultWeb: "Herzes Web — งานออกแบบและพัฒนาระบบเว็บไซต์",
        defaultDigital: "Herzes Digital Product — โครงสร้าง Mockup สินค้าดิจิทัล",
        home: "ภาพรวมทั้ง 3 ส่วนของ HERZES ในหน้าเดียว",
        tshirt: "ช็อปสำหรับเสื้อ — ลายเสื้อ POD และตัวพรีวิวเสื้อขาว/ดำ",
        web: "สำหรับเว็บ — ผลงานเว็บไซต์และเว็บแอปพลิเคชัน",
        digital: "สินค้าดิจิทัล — หน้า Mockup เตรียมโครงสร้างไว้ก่อน",
        creator: "ประวัติผู้สร้าง HERZES (เปิดดูได้)",
        contact: "ช่องทางติดต่อโดยตรง (Email • WhatsApp • IG)",
      },
      hero: {
        kicker: "THREE DISTINCT SPACES UNDER ONE NAME",
        title: "HERZES — ร้านเสื้อ งานเว็บ และสินค้าดิจิทัล ที่แยกสัดส่วนชัดเจน",
        subtitle:
          "หน้าบ้านสำหรับดูภาพรวมว่า HERZES มีอะไรบ้าง แยกแต่ละส่วนออกเป็นของใครของมัน เพื่อให้กดเลือกดูได้ง่ายและไม่ปนกัน",
        btnTshirt: "เข้าสู่ Herzes Shop",
        btnWeb: "ดูผลงาน Herzes Web",
        btnDigital: "ดู Mockup สินค้าดิจิทัล",
        indexLabel: "01 — 03",
        indexText: "Shop • Web • Digital Product",
      },
      rooms: {
        kicker: "CURATED STRUCTURE",
        title: "3 ส่วนหลักของ HERZES",
        featuredBadge: "01 • APPAREL & POD STOREFRONT",
        shopTitle: "Herzes Shop",
        shopDesc:
          "โซนหลักสำหรับงานเสื้อยืดและลายพิมพ์ Print-on-Demand ที่เชื่อมกับหน้าร้าน พร้อมตัวพรีวิวเสื้อสีขาวและสีดำ",
        shopHighlight: "White & Black Mockup • 300 DPI POD • Etsy Ready",
        shopCta: "เปิดหน้า Herzes Shop",
        webTag: "02 • WEB & SYSTEMS",
        webTitle: "Herzes Web",
        webDesc:
          "โซนงานออกแบบและพัฒนาระบบเว็บไซต์ ทั้งระบบจัดการ ร้านค้าออนไลน์ และเว็บแอปพลิเคชัน",
        webCta: "เปิดหน้า Herzes Web",
        digitalTag: "03 • DIGITAL MOCKUP",
        digitalTitle: "Herzes Digital Product",
        digitalDesc:
          "หน้า Mockup ที่เตรียมโครงสร้างหมวดสินค้าดิจิทัลไว้ล่วงหน้า รอทยอยเพิ่มลิงก์หรือไฟล์จริงในอนาคต",
        digitalCta: "เปิดหน้า Mockup",
      },
      creator: {
        toggleOpen: "ข้อมูลผู้สร้าง HERZES",
        toggleClose: "ซ่อนข้อมูลผู้สร้าง",
        role: "นักพัฒนาเว็บไซต์ & นักออกแบบกราฟิก (Web Developer & Graphic Designer)",
        name: "ศุภเชษฐ ชัยเลิศ",
        nameEn: "Supached Chailert",
        bio: "นักพัฒนาซอฟต์แวร์และนักออกแบบที่ดูแลงานภายใต้ HERZES ทั้งส่วน Herzes Shop, Herzes Web และเตรียมโครงสร้าง Herzes Digital Product",
        eduTitle: "ประวัติการศึกษา",
        eduDegree: "ปริญญาตรี วิทยาศาสตรบัณฑิต (วท.บ.)",
        eduMajor: "สาขาวิชาเทคโนโลยีสารสนเทศ (IT)",
        eduTrack: "Business Intelligence Technology",
        eduFaculty: "วิทยาลัยการคอมพิวเตอร์ มหาวิทยาลัยขอนแก่น",
        expTitle: "ประสบการณ์และความเชี่ยวชาญ",
        exp1Title: "Programmer (Full-Time)",
        exp1Desc: "พัฒนาระบบสารสนเทศและเว็บแอปพลิเคชัน",
        exp2Title: "Creator @ HERZES",
        exp2Desc: "ดูแล Herzes Shop, Herzes Web และเตรียม Herzes Digital Product",
      },
      contact: {
        kicker: "DIRECT CHANNELS",
        title: "ติดต่อพูดคุยและสอบถาม",
        subtitle: "รองรับลูกค้าต่างประเทศ ติดต่อผ่านอีเมล WhatsApp หรือ Instagram ได้โดยตรง",
        timezone: "Bangkok, Thailand (GMT+7)",
        responseTime: "Usually responds within 24 hrs",
      },
      footer: {
        rights: "สงวนลิขสิทธิ์",
        craftedBy: "HERZES • ศุภเชษฐ ชัยเลิศ",
      },
    },
    en: {
      brand: "HERZES",
      brandSub: "Shop • Web • Digital",
      nav: {
        home: "Home",
        tshirtRoom: "Herzes Shop",
        webRoom: "Herzes Web",
        digitalRoom: "Herzes Digital Product",
        creator: "Creator",
        contact: "Contact",
      },
      navHints: {
        defaultHome: "Hover a menu item to preview each space",
        defaultTshirt: "Herzes Shop — Apparel shop for POD t-shirts",
        defaultWeb: "Herzes Web — Websites, web apps & systems",
        defaultDigital: "Herzes Digital Product — Mockup layout for digital items",
        home: "Overview of all three spaces under HERZES",
        tshirt: "Shop for t-shirts — POD graphics & white/black previews",
        web: "For websites — Web design & full-stack builds",
        digital: "Digital products — Mockup space prepared for future links",
        creator: "Background of the creator behind HERZES",
        contact: "Direct channels (Email • WhatsApp • Instagram)",
      },
      hero: {
        kicker: "THREE DISTINCT SPACES UNDER ONE NAME",
        title: "HERZES — Shop, Web & Digital Products in Clear Separation",
        subtitle:
          "A clean studio & storefront hub showing how HERZES is divided into three dedicated parts so visitors can explore each one without clutter.",
        btnTshirt: "Enter Herzes Shop",
        btnWeb: "Explore Herzes Web",
        btnDigital: "View Digital Mockup",
        indexLabel: "01 — 03",
        indexText: "Shop • Web • Digital Product",
      },
      rooms: {
        kicker: "CURATED STRUCTURE",
        title: "Three Parts of HERZES",
        featuredBadge: "01 • APPAREL & POD STOREFRONT",
        shopTitle: "Herzes Shop",
        shopDesc:
          "Dedicated t-shirt and Print-on-Demand apparel space linked to the shop, with interactive white and black garment previews.",
        shopHighlight: "White & Black Mockup • 300 DPI POD • Etsy Ready",
        shopCta: "Open Herzes Shop",
        webTag: "02 • WEB & SYSTEMS",
        webTitle: "Herzes Web",
        webDesc:
          "Dedicated space for web design and development, including management systems, portals, and e-commerce builds.",
        webCta: "Open Herzes Web",
        digitalTag: "03 • DIGITAL MOCKUP",
        digitalTitle: "Herzes Digital Product",
        digitalDesc:
          "A mockup space prepared in advance for digital products, organizing categories before live links or files are added.",
        digitalCta: "Open Mockup",
      },
      creator: {
        toggleOpen: "Creator profile",
        toggleClose: "Hide creator profile",
        role: "Full-Stack Web Developer & Graphic Designer",
        name: "Supached Chailert",
        nameEn: "ศุภเชษฐ ชัยเลิศ",
        bio: "Bridging software development and graphic design across HERZES—covering Herzes Shop, Herzes Web, and upcoming Herzes Digital Product.",
        eduTitle: "Education",
        eduDegree: "Bachelor of Science (B.Sc.)",
        eduMajor: "Information Technology (IT)",
        eduTrack: "Business Intelligence Technology",
        eduFaculty: "College of Computing, Khon Kaen University",
        expTitle: "Experience & Focus",
        exp1Title: "Programmer (Full-Time)",
        exp1Desc: "Developing web applications and information systems.",
        exp2Title: "Creator @ HERZES",
        exp2Desc: "Running Herzes Shop, Herzes Web, and Herzes Digital Product mockups.",
      },
      contact: {
        kicker: "DIRECT CHANNELS",
        title: "Get in Touch",
        subtitle:
          "Working with international clients. Reach out via email, WhatsApp, or Instagram.",
        timezone: "Bangkok, Thailand (GMT+7)",
        responseTime: "Usually responds within 24 hrs",
      },
      footer: {
        rights: "All rights reserved.",
        craftedBy: "HERZES • Supached Chailert",
      },
    },
  };

  const t = content[lang];

  const getActiveHintText = () => {
    if (hoveredNav && t.navHints[hoveredNav]) {
      return t.navHints[hoveredNav];
    }
    if (activePage === "tshirt") return t.navHints.defaultTshirt;
    if (activePage === "web") return t.navHints.defaultWeb;
    if (activePage === "digital") return t.navHints.defaultDigital;
    return t.navHints.defaultHome;
  };

  return (
    <div className="herzes-app">
      {/* Navigation Bar */}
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
            <ul
              className="navbar-nav gap-1 gap-lg-2 my-2 my-lg-0 align-items-lg-center"
              onMouseLeave={() => setHoveredNav(null)}
            >
              <li className="nav-item">
                <button
                  className={`herzes-nav-btn ${activePage === "home" ? "active" : ""}`}
                  onMouseEnter={() => setHoveredNav("home")}
                  onFocus={() => setHoveredNav("home")}
                  onClick={() => navigateToPage("home")}
                >
                  {t.nav.home}
                </button>
              </li>
              <li className="nav-item">
                <button
                  className={`herzes-nav-btn ${activePage === "tshirt" ? "active" : ""}`}
                  onMouseEnter={() => setHoveredNav("tshirt")}
                  onFocus={() => setHoveredNav("tshirt")}
                  onClick={() => navigateToPage("tshirt")}
                >
                  <i className="fas fa-shirt me-1"></i>
                  {t.nav.tshirtRoom}
                </button>
              </li>
              <li className="nav-item">
                <button
                  className={`herzes-nav-btn ${activePage === "web" ? "active" : ""}`}
                  onMouseEnter={() => setHoveredNav("web")}
                  onFocus={() => setHoveredNav("web")}
                  onClick={() => navigateToPage("web")}
                >
                  <i className="fas fa-laptop-code me-1"></i>
                  {t.nav.webRoom}
                </button>
              </li>
              <li className="nav-item">
                <button
                  className={`herzes-nav-btn ${activePage === "digital" ? "active" : ""}`}
                  onMouseEnter={() => setHoveredNav("digital")}
                  onFocus={() => setHoveredNav("digital")}
                  onClick={() => navigateToPage("digital")}
                >
                  <i className="fas fa-layer-group me-1"></i>
                  {t.nav.digitalRoom}
                </button>
              </li>
              <li className="nav-item">
                <button
                  className="herzes-nav-btn"
                  style={{ fontSize: "0.84rem", opacity: 0.85 }}
                  onMouseEnter={() => setHoveredNav("creator")}
                  onFocus={() => setHoveredNav("creator")}
                  onClick={openCreatorSection}
                >
                  {t.nav.creator}
                </button>
              </li>
              <li className="nav-item">
                <button
                  className="herzes-nav-btn"
                  onMouseEnter={() => setHoveredNav("contact")}
                  onFocus={() => setHoveredNav("contact")}
                  onClick={() => scrollToHomeSection("contact")}
                >
                  {t.nav.contact}
                </button>
              </li>
            </ul>
          </div>
        </div>
      </nav>

      {/* Floating Companion Pill (Shows Contextual Guidance on Hover / Current Space) */}
      <div
        className="d-none d-md-flex align-items-center gap-2 px-3 py-2 rounded-pill shadow-sm"
        style={{
          position: "fixed",
          bottom: "22px",
          right: "22px",
          zIndex: 1040,
          backgroundColor: hoveredNav ? "var(--espresso)" : "rgba(255, 255, 255, 0.94)",
          color: hoveredNav ? "#fbf7f0" : "var(--espresso)",
          border: "1px solid var(--border-vintage)",
          backdropFilter: "blur(10px)",
          fontSize: "0.78rem",
          fontWeight: 600,
          transition: "all 0.22s ease",
          maxWidth: "360px",
        }}
      >
        <span
          className="d-inline-flex align-items-center justify-content-center rounded-circle flex-shrink-0"
          style={{
            width: "22px",
            height: "22px",
            backgroundColor: hoveredNav ? "var(--terracotta)" : "var(--terracotta-soft)",
            color: hoveredNav ? "#ffffff" : "var(--terracotta)",
            fontSize: "0.7rem",
          }}
        >
          <i
            className={`fas ${
              hoveredNav === "tshirt" || activePage === "tshirt"
                ? "fa-shirt"
                : hoveredNav === "web" || activePage === "web"
                ? "fa-laptop-code"
                : hoveredNav === "digital" || activePage === "digital"
                ? "fa-layer-group"
                : hoveredNav === "creator"
                ? "fa-user"
                : hoveredNav === "contact"
                ? "fa-envelope"
                : "fa-sparkles"
            }`}
          ></i>
        </span>
        <span className="text-truncate">{getActiveHintText()}</span>
      </div>

      {/* Page Router */}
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
          {/* Editorial Hero Split */}
          <header id="top" className="herzes-hero">
            <div className="container">
              <div className="hero-frame" data-aos="fade-up">
                <div className="row g-4 align-items-center">
                  <div className="col-lg-8 text-center text-lg-start">
                    <span className="eyebrow-badge">{t.hero.kicker}</span>
                    <h1 className="hero-title mt-3">{t.hero.title}</h1>
                    <p className="hero-subtitle mt-3 mb-0">{t.hero.subtitle}</p>

                    <div className="d-flex flex-wrap justify-content-center justify-content-lg-start gap-3 mt-4 pt-1">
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
                        onClick={() => navigateToPage("web")}
                        className="btn btn-forest"
                      >
                        <i className="fas fa-laptop-code me-2"></i>
                        {t.hero.btnWeb}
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

                  <div className="col-lg-4 text-center">
                    <div
                      className="p-4 rounded-4 mx-auto"
                      style={{
                        maxWidth: "280px",
                        backgroundColor: "rgba(255, 255, 255, 0.85)",
                        border: "1px solid var(--border-vintage)",
                      }}
                    >
                      <img
                        src="herzes-logo.png"
                        alt="HERZES Emblem"
                        className="hero-logo-emblem mb-3"
                      />
                      <div
                        className="small fw-bold"
                        style={{
                          color: "var(--terracotta)",
                          letterSpacing: "0.14em",
                        }}
                      >
                        {t.hero.indexLabel}
                      </div>
                      <div className="small fw-semibold mt-1" style={{ color: "var(--espresso)" }}>
                        {t.hero.indexText}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </header>

          <main>
            {/* Asymmetric 3-Part Editorial Grid (1 Featured Shop + 2 Secondary Spaces) */}
            <section className="studio-section pt-3">
              <div className="container">
                <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-end mb-4 gap-2" data-aos="fade-up">
                  <div>
                    <span className="eyebrow-badge">{t.rooms.kicker}</span>
                    <h2 className="section-title mt-2 mb-0">{t.rooms.title}</h2>
                  </div>
                  <div className="small text-muted">{t.hero.indexText}</div>
                </div>

                {/* Featured 01: Herzes Shop */}
                <div className="room-portal-card mb-4" data-aos="fade-up">
                  <div className="row g-4 align-items-center">
                    <div className="col-lg-8">
                      <span className="room-number-pill room-pill-tshirt mb-3">
                        <i className="fas fa-shirt"></i>
                        {t.rooms.featuredBadge}
                      </span>
                      <h3 className="room-card-title">{t.rooms.shopTitle}</h3>
                      <p className="mb-2">{t.rooms.shopDesc}</p>
                      <div
                        className="small fw-semibold"
                        style={{ color: "var(--terracotta)" }}
                      >
                        {t.rooms.shopHighlight}
                      </div>
                    </div>
                    <div className="col-lg-4 text-lg-end">
                      <button
                        type="button"
                        onClick={() => navigateToPage("tshirt")}
                        className="btn btn-terracotta w-100"
                      >
                        <span>{t.rooms.shopCta}</span>
                        <i className="fas fa-arrow-right ms-2"></i>
                      </button>
                    </div>
                  </div>
                </div>

                {/* Secondary Row: 02 Herzes Web & 03 Herzes Digital Product */}
                <div className="row g-4">
                  <div className="col-md-6" data-aos="fade-up">
                    <div className="room-portal-card h-100 d-flex flex-column">
                      <div className="mb-3">
                        <span className="room-number-pill room-pill-web">
                          <i className="fas fa-laptop-code"></i>
                          {t.rooms.webTag}
                        </span>
                      </div>
                      <h3 className="room-card-title">{t.rooms.webTitle}</h3>
                      <p className="mb-4">{t.rooms.webDesc}</p>
                      <div className="mt-auto">
                        <button
                          type="button"
                          onClick={() => navigateToPage("web")}
                          className="btn btn-forest w-100"
                        >
                          <span>{t.rooms.webCta}</span>
                          <i className="fas fa-arrow-right ms-2"></i>
                        </button>
                      </div>
                    </div>
                  </div>

                  <div className="col-md-6" data-aos="fade-up">
                    <div className="room-portal-card h-100 d-flex flex-column">
                      <div className="mb-3">
                        <span className="room-number-pill room-pill-web">
                          <i className="fas fa-layer-group"></i>
                          {t.rooms.digitalTag}
                        </span>
                      </div>
                      <h3 className="room-card-title">{t.rooms.digitalTitle}</h3>
                      <p className="mb-4">{t.rooms.digitalDesc}</p>
                      <div className="mt-auto">
                        <button
                          type="button"
                          onClick={() => navigateToPage("digital")}
                          className="btn btn-vintage-outline w-100"
                        >
                          <span>{t.rooms.digitalCta}</span>
                          <i className="fas fa-arrow-right ms-2"></i>
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* Contact Section */}
            <section id="contact" className="studio-section pt-2">
              <div className="container">
                <div className="contact-banner text-center" data-aos="fade-up">
                  <span className="eyebrow-badge">{t.contact.kicker}</span>
                  <h2 className="section-title mt-2">{t.contact.title}</h2>
                  <p className="mx-auto mb-3" style={{ maxWidth: "560px" }}>
                    {t.contact.subtitle}
                  </p>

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
                  </div>

                  <div className="d-flex justify-content-center flex-wrap gap-3 mt-4">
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
              </div>
            </section>

            {/* Quiet Creator Profile (Original Details Without Tools & Tech) */}
            <section id="creator-note" className="py-4">
              <div className="container text-center">
                <button
                  type="button"
                  className="breadcrumb-back-btn"
                  style={{ fontSize: "0.82rem", padding: "6px 14px" }}
                  onClick={() => setShowCreatorInfo((prev) => !prev)}
                >
                  <i className="fas fa-user"></i>
                  <span>{showCreatorInfo ? t.creator.toggleClose : t.creator.toggleOpen}</span>
                </button>

                {showCreatorInfo && (
                  <div
                    className="mx-auto mt-3 p-4 rounded-4 text-start"
                    style={{
                      maxWidth: "820px",
                      backgroundColor: "var(--bg-surface)",
                      border: "1px solid var(--border-vintage)",
                    }}
                  >
                    <div className="row g-4 align-items-center">
                      <div className="col-md-3 text-center">
                        <img
                          src="enjoyjune.jpg"
                          alt="Supached Chailert"
                          style={{
                            width: "104px",
                            height: "104px",
                            objectFit: "cover",
                            borderRadius: "16px",
                            border: "1.5px solid var(--border-vintage)",
                          }}
                        />
                        <div className="d-flex justify-content-center gap-2 mt-2">
                          <a
                            href="https://www.instagram.com/luk__yaaa__/"
                            target="_blank"
                            rel="noreferrer"
                            className="social-icon-btn"
                            style={{ width: "32px", height: "32px", fontSize: "0.85rem" }}
                            title="Instagram"
                          >
                            <i className="fab fa-instagram"></i>
                          </a>
                          <a
                            href="https://www.facebook.com/supached.chailoet.tatakung"
                            target="_blank"
                            rel="noreferrer"
                            className="social-icon-btn"
                            style={{ width: "32px", height: "32px", fontSize: "0.85rem" }}
                            title="Facebook"
                          >
                            <i className="fab fa-facebook-f"></i>
                          </a>
                          <a
                            href="https://www.tiktok.com/@italers"
                            target="_blank"
                            rel="noreferrer"
                            className="social-icon-btn"
                            style={{ width: "32px", height: "32px", fontSize: "0.85rem" }}
                            title="TikTok"
                          >
                            <i className="fab fa-tiktok"></i>
                          </a>
                        </div>
                      </div>

                      <div className="col-md-9">
                        <span
                          className="small fw-semibold"
                          style={{ color: "var(--terracotta)" }}
                        >
                          {t.creator.role}
                        </span>
                        <div className="d-flex flex-wrap align-items-baseline gap-2 mt-1">
                          <h4
                            className="mb-0 fw-bold"
                            style={{ color: "var(--espresso)", fontSize: "1.3rem" }}
                          >
                            {t.creator.name}
                          </h4>
                          <span className="small text-muted">({t.creator.nameEn})</span>
                        </div>
                        <p className="small mt-2 mb-3">{t.creator.bio}</p>

                        <div className="row g-2">
                          <div className="col-sm-6">
                            <div className="credential-box h-100 p-3">
                              <span className="small fw-bold text-uppercase text-muted">
                                {t.creator.eduTitle}
                              </span>
                              <h6
                                className="mt-1 fw-bold mb-1"
                                style={{ color: "var(--espresso)", fontSize: "0.9rem" }}
                              >
                                {t.creator.eduDegree}
                              </h6>
                              <p
                                className="small fw-semibold mb-0"
                                style={{ color: "var(--forest)" }}
                              >
                                {t.creator.eduMajor}
                              </p>
                              <p
                                className="small fw-semibold mb-1"
                                style={{ color: "var(--forest)" }}
                              >
                                {t.creator.eduTrack}
                              </p>
                              <p className="small mb-0">
                                <i className="fas fa-university me-1"></i>
                                {t.creator.eduFaculty}
                              </p>
                            </div>
                          </div>

                          <div className="col-sm-6">
                            <div className="credential-box h-100 p-3">
                              <span className="small fw-bold text-uppercase text-muted">
                                {t.creator.expTitle}
                              </span>
                              <div className="mt-1">
                                <div
                                  className="fw-bold small"
                                  style={{ color: "var(--espresso)" }}
                                >
                                  {t.creator.exp1Title}
                                </div>
                                <p className="small mb-2">{t.creator.exp1Desc}</p>
                                <div
                                  className="fw-bold small"
                                  style={{ color: "var(--espresso)" }}
                                >
                                  {t.creator.exp2Title}
                                </div>
                                <p className="small mb-0">{t.creator.exp2Desc}</p>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </section>
          </main>
        </>
      )}

      {/* Footer */}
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

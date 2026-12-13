import { useEffect, useState } from "react";
import "./App.css";
import HerzesWebPage from "./HerzesWebPage";
import HerzesTshirtPage from "./HerzesTshirtPage";
import HerzesDigitalPage from "./HerzesDigitalPage";

function PointingWomanUpward({ visible }) {
  return (
    <span
      className={`herzes-upward-pointer ${visible ? "is-visible" : ""}`}
      aria-hidden="true"
    >
      <img
        src="/pointing-woman.png"
        alt=""
        className="herzes-upward-img"
      />
    </span>
  );
}

function KineticLabel({ text }) {
  const chars = Array.from(text);
  return (
    <span className="kinetic-letters" aria-label={text}>
      {chars.map((char, index) => (
        <span
          key={index}
          className="kinetic-char"
          style={{
            transitionDelay: `${Math.min(index * 18, 180)}ms`,
            width: char === " " ? "0.28em" : undefined,
          }}
        >
          {char === " " ? "\u00A0" : char}
        </span>
      ))}
    </span>
  );
}

function App() {
  const [lang, setLang] = useState("en");
  const [activePage, setActivePage] = useState("home");
  const [showCreatorInfo, setShowCreatorInfo] = useState(false);
  const [hoveredKey, setHoveredKey] = useState(null);
  const [isScrolled, setIsScrolled] = useState(false);
  const [scrollRatio, setScrollRatio] = useState(0);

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

  useEffect(() => {
    let rafId = null;

    const updateEditorialMotion = () => {
      rafId = null;
      const scrollY = window.scrollY || window.pageYOffset || 0;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const progress =
        docHeight > 0 ? Math.min(Math.max(scrollY / docHeight, 0), 1) : 0;

      setIsScrolled(scrollY > 24);
      setScrollRatio(progress);

      const heroCollapse = Math.min(Math.max(scrollY / 420, 0), 1);
      document.documentElement.style.setProperty(
        "--hero-collapse",
        heroCollapse.toFixed(4)
      );

      const foldTargets = document.querySelectorAll(
        ".editorial-fold-plate, .contact-banner"
      );
      const viewportH = window.innerHeight || 1;

      foldTargets.forEach((el) => {
        const rect = el.getBoundingClientRect();
        const rawFold = Math.min(
          Math.max((viewportH * 0.22 - rect.top) / (viewportH * 0.72), 0),
          1
        );
        el.style.setProperty("--fold-progress", rawFold.toFixed(4));
      });
    };

    const handleScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateEditorialMotion);
      }
    };

    updateEditorialMotion();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll, { passive: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, [activePage, lang]);

  const navigateToPage = (page) => {
    setActivePage(page);
    setHoveredKey(null);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const openCreatorSection = () => {
    setShowCreatorInfo(true);
    setHoveredKey(null);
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
    setHoveredKey(null);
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

  const hoverProps = (key) => ({
    onMouseEnter: () => setHoveredKey(key),
    onMouseLeave: () => setHoveredKey((prev) => (prev === key ? null : prev)),
    onFocus: () => setHoveredKey(key),
    onBlur: () => setHoveredKey((prev) => (prev === key ? null : prev)),
  });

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
      hero: {
        kicker: "HERZES • SHOP, WEB & DIGITAL",
        title: "HERZES รวมสามส่วนหลักไว้ในที่เดียว ทั้งร้านเสื้อ งานเว็บ และสินค้าดิจิทัล",
        subtitle:
          "หน้าหลักสำหรับดูว่า HERZES มีอะไรบ้าง กดเลือกดูแต่ละส่วนได้ตามความสนใจ",
        btnTshirt: "เข้าสู่ Herzes Shop",
        btnWeb: "ดูผลงาน Herzes Web",
        btnDigital: "Herzes Digital Product",
        indexLabel: "01 — 03",
        indexText: "Shop • Web • Digital Product",
      },
      rooms: {
        kicker: "EXPLORE HERZES",
        title: "3 ส่วนของ HERZES",
        featuredBadge: "01 • APPAREL & POD STOREFRONT",
        shopTitle: "Herzes Shop",
        shopDesc:
          "พื้นที่สำหรับงานเสื้อยืดและลายพิมพ์ Print-on-Demand พร้อมตัวพรีวิวเสื้อสีขาวและสีดำ",
        shopHighlight: "White & Black Preview • 300 DPI POD • Etsy",
        shopCta: "เปิดหน้า Herzes Shop",
        webTag: "02 • WEB & SYSTEMS",
        webTitle: "Herzes Web",
        webDesc:
          "พื้นที่สำหรับงานออกแบบและพัฒนาระบบเว็บไซต์ ทั้งเว็บแอปพลิเคชัน ระบบจัดการ และร้านค้าออนไลน์",
        webCta: "เปิดหน้า Herzes Web",
        digitalTag: "03 • DIGITAL PRODUCT",
        digitalTitle: "Herzes Digital Product",
        digitalDesc:
          "พื้นที่สำหรับสินค้าดิจิทัลของร้าน เตรียมโครงสร้างไว้สำหรับทยอยเพิ่มไฟล์และลิงก์ในอนาคต",
        digitalCta: "เปิดหน้า Digital Product",
      },
      creator: {
        toggleOpen: "ข้อมูลผู้สร้าง HERZES",
        toggleClose: "ซ่อนข้อมูลผู้สร้าง",
        role: "นักพัฒนาเว็บไซต์ & นักออกแบบกราฟิก (Web Developer & Graphic Designer)",
        name: "ศุภเชษฐ ชัยเลิศ",
        nameEn: "Supached Chailert",
        bio: "นักพัฒนาซอฟต์แวร์และนักออกแบบที่ดูแลงานภายใต้ HERZES ทั้ง Herzes Shop, Herzes Web และ Herzes Digital Product",
        eduTitle: "ประวัติการศึกษา",
        eduDegree: "ปริญญาตรี วิทยาศาสตรบัณฑิต (วท.บ.)",
        eduMajor: "สาขาวิชาเทคโนโลยีสารสนเทศ (IT)",
        eduTrack: "Business Intelligence Technology",
        eduFaculty: "วิทยาลัยการคอมพิวเตอร์ มหาวิทยาลัยขอนแก่น",
        expTitle: "ประสบการณ์และความเชี่ยวชาญ",
        exp1Title: "Programmer (Full-Time)",
        exp1Desc: "พัฒนาระบบสารสนเทศและเว็บแอปพลิเคชัน",
        exp2Title: "Creator @ HERZES",
        exp2Desc: "ดูแล Herzes Shop, Herzes Web และ Herzes Digital Product",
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
      hero: {
        kicker: "HERZES • SHOP, WEB & DIGITAL",
        title: "HERZES — Shop, Web & Digital Products in One Place",
        subtitle:
          "A clean overview of what HERZES offers—pick a section to explore the apparel shop, web builds, or digital products.",
        btnTshirt: "Enter Herzes Shop",
        btnWeb: "Explore Herzes Web",
        btnDigital: "Herzes Digital Product",
        indexLabel: "01 — 03",
        indexText: "Shop • Web • Digital Product",
      },
      rooms: {
        kicker: "EXPLORE HERZES",
        title: "Three Parts of HERZES",
        featuredBadge: "01 • APPAREL & POD STOREFRONT",
        shopTitle: "Herzes Shop",
        shopDesc:
          "T-shirt and Print-on-Demand apparel linked to the shop, complete with interactive white and black garment previews.",
        shopHighlight: "White & Black Preview • 300 DPI POD • Etsy",
        shopCta: "Open Herzes Shop",
        webTag: "02 • WEB & SYSTEMS",
        webTitle: "Herzes Web",
        webDesc:
          "Web design and development including custom web applications, management systems, and storefront builds.",
        webCta: "Open Herzes Web",
        digitalTag: "03 • DIGITAL PRODUCT",
        digitalTitle: "Herzes Digital Product",
        digitalDesc:
          "Digital products section structured and ready to add downloadable items and links over time.",
        digitalCta: "Open Digital Product",
      },
      creator: {
        toggleOpen: "Creator profile",
        toggleClose: "Hide creator profile",
        role: "Full-Stack Web Developer & Graphic Designer",
        name: "Supached Chailert",
        nameEn: "ศุภเชษฐ ชัยเลิศ",
        bio: "Bridging software development and graphic design across HERZES—covering Herzes Shop, Herzes Web, and Herzes Digital Product.",
        eduTitle: "Education",
        eduDegree: "Bachelor of Science (B.Sc.)",
        eduMajor: "Information Technology (IT)",
        eduTrack: "Business Intelligence Technology",
        eduFaculty: "College of Computing, Khon Kaen University",
        expTitle: "Experience & Focus",
        exp1Title: "Programmer (Full-Time)",
        exp1Desc: "Developing web applications and information systems.",
        exp2Title: "Creator @ HERZES",
        exp2Desc: "Running Herzes Shop, Herzes Web, and Herzes Digital Product.",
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

  return (
    <div className="herzes-app">
      <nav
        className={`navbar navbar-expand-lg sticky-top herzes-nav ${
          isScrolled ? "is-scrolled" : ""
        }`}
      >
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
                <KineticLabel text="EN" />
              </button>
              <span className="lang-divider">/</span>
              <button
                type="button"
                className={`lang-btn ${lang === "th" ? "active" : ""}`}
                onClick={() => setLang("th")}
              >
                <KineticLabel text="TH" />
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
            <ul className="navbar-nav gap-1 gap-lg-2 my-2 my-lg-0 align-items-lg-center">
              <li className="nav-item herzes-hover-wrapper">
                <button
                  className={`kinetic-nav-btn ${activePage === "home" ? "active" : ""}`}
                  onClick={() => navigateToPage("home")}
                  {...hoverProps("nav-home")}
                >
                  <KineticLabel text={t.nav.home} />
                </button>
                <PointingWomanUpward visible={hoveredKey === "nav-home"} />
              </li>
              <li className="nav-item herzes-hover-wrapper">
                <button
                  className={`kinetic-nav-btn ${activePage === "tshirt" ? "active" : ""}`}
                  onClick={() => navigateToPage("tshirt")}
                  {...hoverProps("nav-tshirt")}
                >
                  <i className="fas fa-shirt"></i>
                  <KineticLabel text={t.nav.tshirtRoom} />
                </button>
                <PointingWomanUpward visible={hoveredKey === "nav-tshirt"} />
              </li>
              <li className="nav-item herzes-hover-wrapper">
                <button
                  className={`kinetic-nav-btn ${activePage === "web" ? "active" : ""}`}
                  onClick={() => navigateToPage("web")}
                  {...hoverProps("nav-web")}
                >
                  <i className="fas fa-laptop-code"></i>
                  <KineticLabel text={t.nav.webRoom} />
                </button>
                <PointingWomanUpward visible={hoveredKey === "nav-web"} />
              </li>
              <li className="nav-item herzes-hover-wrapper">
                <button
                  className={`kinetic-nav-btn ${activePage === "digital" ? "active" : ""}`}
                  onClick={() => navigateToPage("digital")}
                  {...hoverProps("nav-digital")}
                >
                  <i className="fas fa-layer-group"></i>
                  <KineticLabel text={t.nav.digitalRoom} />
                </button>
                <PointingWomanUpward visible={hoveredKey === "nav-digital"} />
              </li>
              <li className="nav-item herzes-hover-wrapper">
                <button
                  className="kinetic-nav-btn"
                  style={{ fontSize: "0.84rem", opacity: 0.85 }}
                  onClick={openCreatorSection}
                  {...hoverProps("nav-creator")}
                >
                  <KineticLabel text={t.nav.creator} />
                </button>
                <PointingWomanUpward visible={hoveredKey === "nav-creator"} />
              </li>
              <li className="nav-item herzes-hover-wrapper">
                <button
                  className="kinetic-nav-btn"
                  onClick={() => scrollToHomeSection("contact")}
                  {...hoverProps("nav-contact")}
                >
                  <KineticLabel text={t.nav.contact} />
                </button>
                <PointingWomanUpward visible={hoveredKey === "nav-contact"} />
              </li>
            </ul>
          </div>
        </div>

        <div className="herzes-scroll-track mt-2" aria-hidden="true">
          <div
            className="herzes-scroll-meter"
            style={{ transform: `scaleX(${scrollRatio})` }}
          />
        </div>
      </nav>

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
          <header id="top" className="herzes-hero">
            <div className="container">
              <div className="hero-frame" data-aos="fade-up">
                <div className="row g-4 align-items-center">
                  <div className="col-lg-8 text-center text-lg-start">
                    <span className="eyebrow-badge">{t.hero.kicker}</span>
                    <h1 className="hero-title mt-3">{t.hero.title}</h1>
                    <p className="hero-subtitle mt-3 mb-0">{t.hero.subtitle}</p>

                    <div className="d-flex flex-wrap justify-content-center justify-content-lg-start gap-3 mt-4 pt-1">
                      <span className="herzes-hover-wrapper">
                        <button
                          type="button"
                          onClick={() => navigateToPage("tshirt")}
                          className="btn btn-terracotta kinetic-action-btn"
                          {...hoverProps("hero-tshirt")}
                        >
                          <i className="fas fa-shirt me-2"></i>
                          <KineticLabel text={t.hero.btnTshirt} />
                        </button>
                        <PointingWomanUpward visible={hoveredKey === "hero-tshirt"} />
                      </span>
                      <span className="herzes-hover-wrapper">
                        <button
                          type="button"
                          onClick={() => navigateToPage("web")}
                          className="btn btn-forest kinetic-action-btn"
                          {...hoverProps("hero-web")}
                        >
                          <i className="fas fa-laptop-code me-2"></i>
                          <KineticLabel text={t.hero.btnWeb} />
                        </button>
                        <PointingWomanUpward visible={hoveredKey === "hero-web"} />
                      </span>
                      <span className="herzes-hover-wrapper">
                        <button
                          type="button"
                          onClick={() => navigateToPage("digital")}
                          className="btn btn-vintage-outline kinetic-action-btn"
                          {...hoverProps("hero-digital")}
                        >
                          <i className="fas fa-layer-group me-2"></i>
                          <KineticLabel text={t.hero.btnDigital} />
                        </button>
                        <PointingWomanUpward visible={hoveredKey === "hero-digital"} />
                      </span>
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

          <main className="studio-stage-shell">
            <section className="studio-section pt-3">
              <div className="container">
                <div
                  className="d-flex flex-column flex-md-row justify-content-between align-items-md-end mb-4 gap-2"
                  data-aos="fade-up"
                >
                  <div>
                    <span className="eyebrow-badge">{t.rooms.kicker}</span>
                    <h2 className="section-title mt-2 mb-0">{t.rooms.title}</h2>
                  </div>
                  <div className="small text-muted">{t.hero.indexText}</div>
                </div>

                <div className="editorial-fold-plate mb-4" data-aos="fade-up">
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
                      <span className="herzes-hover-wrapper w-100">
                        <button
                          type="button"
                          onClick={() => navigateToPage("tshirt")}
                          className="btn btn-terracotta w-100 kinetic-action-btn"
                          {...hoverProps("card-tshirt")}
                        >
                          <KineticLabel text={t.rooms.shopCta} />
                          <i className="fas fa-arrow-right ms-2"></i>
                        </button>
                        <PointingWomanUpward visible={hoveredKey === "card-tshirt"} />
                      </span>
                    </div>
                  </div>
                </div>

                <div className="row g-4">
                  <div className="col-md-6" data-aos="fade-up">
                    <div className="editorial-fold-plate h-100 d-flex flex-column">
                      <div className="mb-3">
                        <span className="room-number-pill room-pill-web">
                          <i className="fas fa-laptop-code"></i>
                          {t.rooms.webTag}
                        </span>
                      </div>
                      <h3 className="room-card-title">{t.rooms.webTitle}</h3>
                      <p className="mb-4">{t.rooms.webDesc}</p>
                      <div className="mt-auto">
                        <span className="herzes-hover-wrapper w-100">
                          <button
                            type="button"
                            onClick={() => navigateToPage("web")}
                            className="btn btn-forest w-100 kinetic-action-btn"
                            {...hoverProps("card-web")}
                          >
                            <KineticLabel text={t.rooms.webCta} />
                            <i className="fas fa-arrow-right ms-2"></i>
                          </button>
                          <PointingWomanUpward visible={hoveredKey === "card-web"} />
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="col-md-6" data-aos="fade-up">
                    <div className="editorial-fold-plate h-100 d-flex flex-column">
                      <div className="mb-3">
                        <span className="room-number-pill room-pill-web">
                          <i className="fas fa-layer-group"></i>
                          {t.rooms.digitalTag}
                        </span>
                      </div>
                      <h3 className="room-card-title">{t.rooms.digitalTitle}</h3>
                      <p className="mb-4">{t.rooms.digitalDesc}</p>
                      <div className="mt-auto">
                        <span className="herzes-hover-wrapper w-100">
                          <button
                            type="button"
                            onClick={() => navigateToPage("digital")}
                            className="btn btn-vintage-outline w-100 kinetic-action-btn"
                            {...hoverProps("card-digital")}
                          >
                            <KineticLabel text={t.rooms.digitalCta} />
                            <i className="fas fa-arrow-right ms-2"></i>
                          </button>
                          <PointingWomanUpward visible={hoveredKey === "card-digital"} />
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </section>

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
                    <span className="herzes-hover-wrapper">
                      <a
                        href="mailto:shopherzes@gmail.com"
                        className="contact-pill-btn"
                        {...hoverProps("contact-email")}
                      >
                        <i className="fas fa-envelope"></i>
                        <KineticLabel text="shopherzes@gmail.com" />
                      </a>
                      <PointingWomanUpward visible={hoveredKey === "contact-email"} />
                    </span>
                    <span className="herzes-hover-wrapper">
                      <a
                        href="https://wa.me/66993984272"
                        target="_blank"
                        rel="noreferrer"
                        className="contact-pill-btn"
                        {...hoverProps("contact-wa")}
                      >
                        <i className="fab fa-whatsapp"></i>
                        <KineticLabel text="WhatsApp: +66 99-398-4272" />
                      </a>
                      <PointingWomanUpward visible={hoveredKey === "contact-wa"} />
                    </span>
                    <span className="herzes-hover-wrapper">
                      <a
                        href="https://www.instagram.com/luk__yaaa__/"
                        target="_blank"
                        rel="noreferrer"
                        className="contact-pill-btn"
                        {...hoverProps("contact-ig")}
                      >
                        <i className="fab fa-instagram"></i>
                        <KineticLabel text="@luk__yaaa__" />
                      </a>
                      <PointingWomanUpward visible={hoveredKey === "contact-ig"} />
                    </span>
                  </div>
                </div>
              </div>
            </section>

            <section id="creator-note" className="py-4">
              <div className="container text-center">
                <span className="herzes-hover-wrapper">
                  <button
                    type="button"
                    className="breadcrumb-back-btn"
                    style={{ fontSize: "0.82rem", padding: "6px 14px" }}
                    onClick={() => setShowCreatorInfo((prev) => !prev)}
                    {...hoverProps("creator-toggle")}
                  >
                    <i className="fas fa-user"></i>
                    <KineticLabel
                      text={showCreatorInfo ? t.creator.toggleClose : t.creator.toggleOpen}
                    />
                  </button>
                  <PointingWomanUpward visible={hoveredKey === "creator-toggle"} />
                </span>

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
```[cite: 7]

---

### `src/App.css`

```css
@import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,600;0,700;1,600&family=Plus+Jakarta+Sans:wght@400;500;600;700&family=Prompt:wght@300;400;500;600;700&display=swap');

:root {
  --bg-page: #fbf7f0;
  --bg-surface: #ffffff;
  --bg-cream-tint: #f5ede0;
  --terracotta: #b84a2d;
  --terracotta-dark: #963920;
  --terracotta-soft: #f6e4de;
  --forest: #2e4d42;
  --forest-dark: #213830;
  --forest-soft: #e3ece8;
  --mustard: #c6923a;
  --espresso: #231a16;
  --text-body: #4d3f38;
  --text-muted: #7c6d65;
  --border-vintage: #e6dac8;
  --shadow-sm: 0 6px 24px rgba(35, 26, 22, 0.04);
  --shadow-md: 0 14px 34px rgba(184, 74, 45, 0.1);
}

html {
  scroll-behavior: smooth;
}

body {
  font-family: 'Plus Jakarta Sans', 'Prompt', sans-serif;
  background-color: var(--bg-page);
  color: var(--text-body);
  line-height: 1.7;
  margin: 0;
  -webkit-font-smoothing: antialiased;
}

.herzes-nav {
  background: rgba(251, 247, 240, 0.88);
  backdrop-filter: blur(16px);
  border-bottom: 1px solid var(--border-vintage);
  padding: 12px 0;
  transition: padding 0.36s cubic-bezier(0.22, 1, 0.36, 1),
              background-color 0.36s cubic-bezier(0.22, 1, 0.36, 1),
              box-shadow 0.36s cubic-bezier(0.22, 1, 0.36, 1);
}

.herzes-nav.is-scrolled {
  padding: 7px 0;
  background: rgba(251, 247, 240, 0.96);
  box-shadow: 0 10px 28px rgba(35, 26, 22, 0.07);
}

.herzes-brand {
  text-decoration: none;
  color: var(--espresso) !important;
}

.herzes-brand-logo {
  width: 44px;
  height: 44px;
  border-radius: 50%;
  object-fit: cover;
  border: 1.5px solid var(--mustard);
  background-color: #ffffff;
  transition: transform 0.36s cubic-bezier(0.22, 1, 0.36, 1),
              width 0.36s cubic-bezier(0.22, 1, 0.36, 1),
              height 0.36s cubic-bezier(0.22, 1, 0.36, 1);
}

.herzes-nav.is-scrolled .herzes-brand-logo {
  width: 36px;
  height: 36px;
}

.herzes-brand-name {
  font-family: 'Cormorant Garamond', serif;
  font-weight: 700;
  font-size: 1.35rem;
  letter-spacing: 0.12em;
  color: var(--terracotta);
  line-height: 1;
  transition: font-size 0.36s cubic-bezier(0.22, 1, 0.36, 1);
}

.herzes-nav.is-scrolled .herzes-brand-name {
  font-size: 1.18rem;
}

.herzes-brand-sub {
  font-size: 0.68rem;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--forest);
  font-weight: 600;
  transition: opacity 0.32s cubic-bezier(0.22, 1, 0.36, 1),
              max-height 0.36s cubic-bezier(0.22, 1, 0.36, 1);
  max-height: 24px;
  overflow: hidden;
}

.herzes-nav.is-scrolled .herzes-brand-sub {
  opacity: 0.72;
  max-height: 18px;
}

.herzes-scroll-track {
  position: relative;
  height: 2px;
  width: 100%;
  background: rgba(230, 218, 200, 0.45);
  overflow: hidden;
}

.herzes-scroll-meter {
  position: relative;
  height: 100%;
  width: 100%;
  transform-origin: left center;
  background: linear-gradient(90deg, var(--forest) 0%, var(--mustard) 52%, var(--terracotta) 100%);
  transition: transform 0.12s cubic-bezier(0.22, 1, 0.36, 1);
  will-change: transform;
}

.herzes-nav-btn {
  background: transparent;
  border: none;
  color: var(--text-body);
  font-size: 0.92rem;
  font-weight: 600;
  padding: 8px 16px;
  border-radius: 50px;
  cursor: pointer;
  transition: all 0.2s ease;
}

.herzes-nav-btn:hover,
.herzes-nav-btn.active {
  color: var(--terracotta);
  background-color: var(--terracotta-soft);
}

.lang-switcher {
  display: inline-flex;
  align-items: center;
  background-color: var(--bg-surface);
  border: 1px solid var(--border-vintage);
  border-radius: 50px;
  padding: 4px 10px;
}

.lang-btn {
  background: transparent;
  border: none;
  font-size: 0.8rem;
  font-weight: 700;
  color: var(--text-muted);
  padding: 2px 6px;
  cursor: pointer;
}

.lang-btn.active {
  color: var(--terracotta);
}

.lang-divider {
  color: var(--border-vintage);
  font-size: 0.8rem;
}

.btn-terracotta {
  background-color: var(--terracotta);
  color: #ffffff;
  border: 1px solid var(--terracotta);
  padding: 12px 26px;
  border-radius: 50px;
  font-weight: 600;
  font-size: 0.94rem;
  transition: all 0.22s ease;
}

.btn-terracotta:hover {
  background-color: var(--terracotta-dark);
  border-color: var(--terracotta-dark);
  color: #ffffff;
  transform: translateY(-2px);
  box-shadow: 0 8px 20px rgba(184, 74, 45, 0.25);
}

.btn-forest {
  background-color: var(--forest);
  color: #ffffff;
  border: 1px solid var(--forest);
  padding: 12px 26px;
  border-radius: 50px;
  font-weight: 600;
  font-size: 0.94rem;
  transition: all 0.22s ease;
}

.btn-forest:hover {
  background-color: var(--forest-dark);
  border-color: var(--forest-dark);
  color: #ffffff;
  transform: translateY(-2px);
  box-shadow: 0 8px 20px rgba(46, 77, 66, 0.25);
}

.btn-vintage-outline {
  background-color: var(--bg-surface);
  color: var(--espresso);
  border: 1px solid var(--border-vintage);
  padding: 12px 24px;
  border-radius: 50px;
  font-weight: 600;
  font-size: 0.92rem;
  transition: all 0.2s ease;
}

.btn-vintage-outline:hover {
  border-color: var(--terracotta);
  color: var(--terracotta);
  background-color: var(--terracotta-soft);
}

.herzes-hero {
  padding: 44px 0 36px;
  perspective: 1200px;
}

.hero-frame {
  position: relative;
  background: radial-gradient(circle at top right, #f5ead8 0%, #ffffff 55%, #f9f3e8 100%);
  border: 1px solid var(--border-vintage);
  border-radius: 28px;
  padding: 56px 36px;
  box-shadow: var(--shadow-sm);
  transform-origin: center top;
  transform:
    scale(calc(1 - var(--hero-collapse, 0) * 0.055))
    translateY(calc(var(--hero-collapse, 0) * -22px))
    rotateX(calc(var(--hero-collapse, 0) * 3.5deg));
  opacity: calc(1 - var(--hero-collapse, 0) * 0.28);
  transition: box-shadow 0.35s ease;
  will-change: transform, opacity;
}

.hero-logo-emblem {
  width: 112px;
  height: 112px;
  border-radius: 50%;
  object-fit: cover;
  border: 3px solid var(--mustard);
  padding: 3px;
  background: #ffffff;
  box-shadow: 0 10px 26px rgba(35, 26, 22, 0.08);
}

.eyebrow-badge {
  display: inline-block;
  font-size: 0.75rem;
  font-weight: 700;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--forest);
  background-color: var(--forest-soft);
  padding: 6px 16px;
  border-radius: 50px;
}

.hero-title {
  font-family: 'Cormorant Garamond', 'Prompt', serif;
  font-size: 2.9rem;
  font-weight: 700;
  color: var(--espresso);
  line-height: 1.2;
}

.hero-subtitle {
  font-size: 1.05rem;
  color: var(--text-body);
  max-width: 680px;
}

.studio-stage-shell {
  position: relative;
  perspective: 1400px;
}

.editorial-fold-plate {
  position: relative;
  background-color: var(--bg-surface);
  border: 1.5px solid var(--border-vintage);
  border-radius: 26px;
  padding: 34px;
  box-shadow: var(--shadow-sm);
  transform-origin: center top;
  transform:
    scale(calc(1 - var(--fold-progress, 0) * 0.038))
    translateY(calc(var(--fold-progress, 0) * -14px))
    rotateX(calc(var(--fold-progress, 0) * 2.8deg));
  filter: brightness(calc(1 - var(--fold-progress, 0) * 0.035));
  transition: border-color 0.25s ease, box-shadow 0.25s ease;
  will-change: transform, filter;
}

.editorial-fold-plate::before {
  content: "";
  position: absolute;
  top: 0;
  left: 28px;
  right: 28px;
  height: 1px;
  background: linear-gradient(90deg, transparent, rgba(198, 146, 58, 0.55), transparent);
  pointer-events: none;
}

.editorial-fold-plate:hover {
  border-color: var(--mustard);
  box-shadow: var(--shadow-md);
}

.room-portal-card {
  background-color: var(--bg-surface);
  border: 1.5px solid var(--border-vintage);
  border-radius: 24px;
  padding: 34px;
  transition: all 0.25s ease;
  box-shadow: var(--shadow-sm);
}

.room-portal-card:hover {
  transform: translateY(-5px);
  border-color: var(--mustard);
  box-shadow: var(--shadow-md);
}

.room-number-pill {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-size: 0.78rem;
  font-weight: 700;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  padding: 5px 14px;
  border-radius: 50px;
}

.room-pill-web {
  background-color: var(--forest-soft);
  color: var(--forest);
}

.room-pill-tshirt {
  background-color: var(--terracotta-soft);
  color: var(--terracotta);
}

.room-card-title {
  font-family: 'Cormorant Garamond', 'Prompt', serif;
  font-size: 1.85rem;
  font-weight: 700;
  color: var(--espresso);
}

.room-header-banner {
  background: linear-gradient(135deg, #ffffff 0%, #f5ede0 100%);
  border: 1px solid var(--border-vintage);
  border-radius: 24px;
  padding: 40px 32px;
  box-shadow: var(--shadow-sm);
}

.breadcrumb-back-btn {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  background-color: var(--bg-page);
  border: 1px solid var(--border-vintage);
  color: var(--espresso);
  font-size: 0.88rem;
  font-weight: 600;
  padding: 8px 18px;
  border-radius: 50px;
  cursor: pointer;
  transition: all 0.2s ease;
}

.breadcrumb-back-btn:hover {
  border-color: var(--terracotta);
  color: var(--terracotta);
}

.studio-section {
  padding: 56px 0;
}

.section-title {
  font-family: 'Cormorant Garamond', 'Prompt', serif;
  font-size: 2.3rem;
  font-weight: 700;
  color: var(--espresso);
}

.social-icon-btn {
  width: 38px;
  height: 38px;
  border-radius: 50%;
  border: 1px solid var(--border-vintage);
  background-color: #ffffff;
  color: var(--espresso);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  text-decoration: none;
  transition: all 0.2s ease;
}

.social-icon-btn:hover {
  background-color: var(--terracotta);
  color: #ffffff;
  border-color: var(--terracotta);
}

.credential-box {
  background-color: var(--bg-page);
  border: 1px solid var(--border-vintage);
  border-radius: 16px;
  padding: 20px;
}

.contact-banner {
  background: linear-gradient(135deg, #ffffff 0%, #f5ede0 100%);
  border: 1px solid var(--border-vintage);
  border-radius: 26px;
  padding: 52px 28px;
  transform-origin: center top;
  transform:
    scale(calc(1 - var(--fold-progress, 0) * 0.028))
    translateY(calc(var(--fold-progress, 0) * -10px));
  transition: box-shadow 0.3s ease;
  will-change: transform;
}

.contact-pill-btn {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  background-color: #ffffff;
  border: 1px solid var(--border-vintage);
  color: var(--espresso);
  text-decoration: none;
  padding: 12px 22px;
  border-radius: 50px;
  font-size: 0.92rem;
  font-weight: 600;
  transition: all 0.2s ease;
}

.contact-pill-btn i {
  color: var(--terracotta);
}

.contact-pill-btn:hover {
  background-color: var(--terracotta);
  color: #ffffff;
  border-color: var(--terracotta);
}

.contact-pill-btn:hover i {
  color: #ffffff;
}

.herzes-footer {
  border-top: 1px solid var(--border-vintage);
  padding: 28px 0;
  background-color: #ffffff;
}

@media (max-width: 768px) {
  .hero-title {
    font-size: 2.1rem;
  }
  .hero-frame {
    padding: 36px 20px;
  }
  .editorial-fold-plate {
    padding: 24px;
  }
}

.kinetic-nav-btn {
  position: relative;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  background: transparent;
  border: none;
  color: var(--text-body);
  font-size: 0.92rem;
  font-weight: 600;
  padding: 8px 15px;
  border-radius: 50px;
  cursor: pointer;
  transition: color 0.32s cubic-bezier(0.22, 1, 0.36, 1),
              background-color 0.32s cubic-bezier(0.22, 1, 0.36, 1);
}

.kinetic-nav-btn i {
  transition: transform 0.36s cubic-bezier(0.22, 1, 0.36, 1),
              color 0.28s cubic-bezier(0.22, 1, 0.36, 1);
}

.kinetic-nav-btn:hover i {
  transform: translateY(-1.5px);
  color: var(--terracotta);
}

.kinetic-nav-btn:hover,
.kinetic-nav-btn.active {
  color: var(--terracotta);
  background-color: rgba(184, 74, 45, 0.08);
}

.kinetic-nav-btn::after {
  content: "";
  position: absolute;
  left: 18px;
  right: 18px;
  bottom: 4px;
  height: 1.5px;
  border-radius: 99px;
  background: linear-gradient(90deg, transparent, var(--terracotta), transparent);
  transform: scaleX(0);
  transform-origin: center;
  transition: transform 0.38s cubic-bezier(0.22, 1, 0.36, 1);
}

.kinetic-nav-btn:hover::after,
.kinetic-nav-btn.active::after {
  transform: scaleX(1);
}

.kinetic-letters {
  display: inline-flex;
  align-items: center;
}

.kinetic-char {
  display: inline-block;
  transition: transform 0.36s cubic-bezier(0.22, 1, 0.36, 1),
              opacity 0.3s cubic-bezier(0.22, 1, 0.36, 1);
  will-change: transform;
}

.kinetic-nav-btn:hover .kinetic-char {
  transform: translateY(-2px);
}

.kinetic-action-btn,
.contact-pill-btn,
.breadcrumb-back-btn {
  position: relative;
}

.kinetic-action-btn::after,
.contact-pill-btn::after {
  content: "";
  position: absolute;
  left: 16%;
  right: 16%;
  bottom: 5px;
  height: 1.5px;
  border-radius: 99px;
  background: currentColor;
  opacity: 0.55;
  transform: scaleX(0);
  transform-origin: center;
  transition: transform 0.38s cubic-bezier(0.22, 1, 0.36, 1);
}

.kinetic-action-btn:hover::after,
.contact-pill-btn:hover::after {
  transform: scaleX(1);
}

.kinetic-action-btn:hover .kinetic-char,
.contact-pill-btn:hover .kinetic-char,
.breadcrumb-back-btn:hover .kinetic-char {
  transform: translateY(-1.5px);
}

.kinetic-action-btn:hover i,
.contact-pill-btn:hover i,
.breadcrumb-back-btn:hover i {
  transform: translateY(-1.5px);
  transition: transform 0.34s cubic-bezier(0.22, 1, 0.36, 1);
}

.herzes-hover-wrapper {
  position: relative;
  display: inline-flex;
}

.herzes-upward-pointer {
  position: absolute;
  top: 100%;
  left: 50%;
  transform: translate(-50%, 8px) scale(0.72);
  opacity: 0;
  pointer-events: none;
  z-index: 999;
  transition: opacity 0.34s cubic-bezier(0.22, 1, 0.36, 1),
              transform 0.42s cubic-bezier(0.22, 1, 0.36, 1);
  will-change: transform, opacity;
}

.herzes-upward-pointer.is-visible {
  opacity: 1;
  transform: translate(-50%, 3px) scale(0.82);
}

.herzes-upward-img {
  width: 30px;
  height: auto;
  display: block;
  filter: drop-shadow(0 4px 8px rgba(35, 26, 22, 0.16));
  animation: herzesPointUpSmooth 1.9s cubic-bezier(0.37, 0, 0.63, 1) infinite;
  will-change: transform;
}

@keyframes herzesPointUpSmooth {
  0%, 100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-2px);
  }
}
```[cite: 8]

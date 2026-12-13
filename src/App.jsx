import { useEffect, useRef, useState } from "react";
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
            transitionDelay: `${index * 28}ms`,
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
  const creatorCardRef = useRef(null);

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
        duration: 850,
        easing: "ease-out-cubic",
        once: true,
        offset: 32,
      });
    }
  }, [lang, activePage, showCreatorInfo]);

  useEffect(() => {
    if (!showCreatorInfo) return;
    const timer = setTimeout(() => {
      if (creatorCardRef.current) {
        creatorCardRef.current.scrollIntoView({
          behavior: "smooth",
          block: "nearest",
        });
      }
    }, 180);
    return () => clearTimeout(timer);
  }, [showCreatorInfo]);

  useEffect(() => {
    let rafId = null;
    let currentHero = 0;
    let currentProgress = 0;
    const plateValues = new WeakMap();

    const lerp = (start, end, factor) => start + (end - start) * factor;

    const tickSmoothMotion = () => {
      const scrollY = window.scrollY || window.pageYOffset || 0;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const targetProgress =
        docHeight > 0 ? Math.min(Math.max(scrollY / docHeight, 0), 1) : 0;

      const targetHero = Math.min(Math.max(scrollY / 480, 0), 1);

      currentHero = lerp(currentHero, targetHero, 0.095);
      currentProgress = lerp(currentProgress, targetProgress, 0.12);

      setIsScrolled(scrollY > 20);
      setScrollRatio(currentProgress);

      document.documentElement.style.setProperty(
        "--hero-collapse",
        currentHero.toFixed(4)
      );

      const foldTargets = document.querySelectorAll(
        ".editorial-fold-plate, .contact-banner"
      );
      const viewportH = window.innerHeight || 1;
      let anyMoving =
        Math.abs(currentHero - targetHero) > 0.0008 ||
        Math.abs(currentProgress - targetProgress) > 0.0008;

      foldTargets.forEach((el) => {
        const rect = el.getBoundingClientRect();
        const targetFold = Math.min(
          Math.max((viewportH * 0.24 - rect.top) / (viewportH * 0.82), 0),
          1
        );
        const prevFold = plateValues.get(el) ?? targetFold;
        const nextFold = lerp(prevFold, targetFold, 0.085);
        plateValues.set(el, nextFold);
        el.style.setProperty("--fold-progress", nextFold.toFixed(4));

        if (Math.abs(nextFold - targetFold) > 0.0008) {
          anyMoving = true;
        }
      });

      if (anyMoving) {
        rafId = window.requestAnimationFrame(tickSmoothMotion);
      } else {
        rafId = null;
      }
    };

    const handleScrollOrResize = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(tickSmoothMotion);
      }
    };

    tickSmoothMotion();
    window.addEventListener("scroll", handleScrollOrResize, { passive: true });
    window.addEventListener("resize", handleScrollOrResize, { passive: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", handleScrollOrResize);
      window.removeEventListener("resize", handleScrollOrResize);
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
      }, 120);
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
        btnTshirt: "Herzes Shop",
        btnWeb: "Herzes Web",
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
        shopCta: "Herzes Shop",
        webTag: "02 • WEB & SYSTEMS",
        webTitle: "Herzes Web",
        webDesc:
          "พื้นที่สำหรับงานออกแบบและพัฒนาระบบเว็บไซต์ ทั้งเว็บแอปพลิเคชัน ระบบจัดการ และร้านค้าออนไลน์",
        webCta: "Herzes Web",
        digitalTag: "03 • DIGITAL PRODUCT",
        digitalTitle: "Herzes Digital Product",
        digitalDesc:
          "พื้นที่สำหรับสินค้าดิจิทัลของร้าน เตรียมโครงสร้างไว้สำหรับทยอยเพิ่มไฟล์และลิงก์ในอนาคต",
        digitalCta: "Herzes Digital Product",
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
        btnTshirt: "Herzes Shop",
        btnWeb: "Herzes Web",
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
        shopCta: "Herzes Shop",
        webTag: "02 • WEB & SYSTEMS",
        webTitle: "Herzes Web",
        webDesc:
          "Web design and development including custom web applications, management systems, and storefront builds.",
        webCta: "Herzes Web",
        digitalTag: "03 • DIGITAL PRODUCT",
        digitalTitle: "Herzes Digital Product",
        digitalDesc:
          "Digital products section structured and ready to add downloadable items and links over time.",
        digitalCta: "Herzes Digital Product",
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

        <div className="herzes-scroll-track mt-1" aria-hidden="true">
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
                    <div className="hero-emblem-stack mx-auto">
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

                <div
                  ref={creatorCardRef}
                  className={`creator-panel-wrap ${showCreatorInfo ? "is-open" : ""}`}
                >
                  <div className="creator-panel-inner">
                    <div className="creator-profile-card mx-auto mt-3 p-4 rounded-4 text-start">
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
                  </div>
                </div>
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

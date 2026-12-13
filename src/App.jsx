import { useEffect, useState } from "react";
import "./App.css";
import HerzesWebPage from "./HerzesWebPage";
import HerzesTshirtPage from "./HerzesTshirtPage";
import HerzesDigitalPage from "./HerzesDigitalPage";

function App() {
  const [lang, setLang] = useState("en");
  const [activePage, setActivePage] = useState("home"); // "home" | "web" | "tshirt" | "digital"
  const [showCreatorInfo, setShowCreatorInfo] = useState(false);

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
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const openCreatorSection = () => {
    setShowCreatorInfo(true);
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
      hero: {
        badge: "HERZES • THREE SEPARATE SPACES",
        title: "HERZES แบ่งออกเป็น 3 ส่วนชัดเจน ทั้งร้านเสื้อ งานเว็บ และสินค้าดิจิทัล",
        subtitle:
          "หน้าหลักสำหรับดูภาพรวมว่า HERZES มีอะไรบ้าง แยกสัดส่วนแต่ละส่วนออกจากกันอย่างเป็นระเบียบ เพื่อให้กดเลือกดูได้ตรงกับสิ่งที่สนใจ",
        btnTshirt: "Herzes Shop (เสื้อยืด)",
        btnWeb: "Herzes Web (เว็บไซต์)",
        btnDigital: "Herzes Digital Product",
      },
      rooms: {
        badge: "WHAT'S INSIDE HERZES",
        title: "3 ส่วนของ HERZES แบ่งเป็นของใครของมันชัดเจน",
        subtitle:
          "แต่ละส่วนทำหน้าที่แยกกัน เพื่อความเป็นระเบียบและรองรับการขยายงานในอนาคต",
        shopTag: "01 • HERZES SHOP",
        shopTitle: "Herzes Shop",
        shopDesc:
          "โซนหลักสำหรับงานเสื้อยืดและลายพิมพ์ Print-on-Demand ที่เชื่อมกับหน้าร้านจริง พร้อมตัวพรีวิวเสื้อสีขาวและสีดำ",
        shopPoints: [
          "ลายกราฟิกเสื้อยืดสำหรับงาน POD",
          "พรีวิวตัวอย่างบนเสื้อสีขาวและสีดำ",
          "เชื่อมต่อไปยังหน้าร้านสินค้าได้โดยตรง",
        ],
        shopCta: "เข้าดู Herzes Shop",
        webTag: "02 • HERZES WEB",
        webTitle: "Herzes Web",
        webDesc:
          "โซนสำหรับงานออกแบบและพัฒนาระบบเว็บไซต์ ทั้งเว็บแอปพลิเคชัน ระบบจัดการ และร้านค้าออนไลน์ที่ทำไว้",
        webPoints: [
          "ผลงานเว็บไซต์และระบบที่พัฒนาขึ้นจริง",
          "รองรับการใช้งานหลายขนาดหน้าจอ",
          "แยกสัดส่วนชัดเจนจากโซนสินค้าหน้าร้าน",
        ],
        webCta: "เข้าดู Herzes Web",
        digitalTag: "03 • HERZES DIGITAL PRODUCT (MOCKUP)",
        digitalTitle: "Herzes Digital Product",
        digitalDesc:
          "โซนเตรียมโครงสร้างสำหรับสินค้าดิจิทัลของร้าน ทำเป็น Mockup ไว้ก่อนเพื่อจัดหมวดหมู่และรอทยอยเพิ่มของจริง",
        digitalPoints: [
          "วางโครง Mockup ไว้ให้เห็นภาพรวมของหมวด",
          "แยกห้องชัดเจนไม่ปนกับงานอื่น",
          "พร้อมใส่ลิงก์หรือไฟล์เพิ่มเติมในอนาคต",
        ],
        digitalCta: "เปิดดูหน้า Mockup",
      },
      creator: {
        toggleOpen: "ดูข้อมูลผู้สร้าง HERZES",
        toggleClose: "ซ่อนข้อมูลผู้สร้าง",
        label: "CREATOR BEHIND HERZES",
        name: "ศุภเชษฐ ชัยเลิศ",
        nameEn: "Supached Chailert",
        role: "Web Developer & Graphic Designer • B.Sc. IT (Business Intelligence Technology), Khon Kaen University",
        note: "ผู้ดูแลและพัฒนาส่วนต่างๆ ภายใต้ชื่อ HERZES ทั้งงานเว็บ งานเสื้อ POD และโครงสร้างสินค้าดิจิทัล",
      },
      contact: {
        badge: "CONTACT & SUPPORT",
        title: "ติดต่อสอบถาม",
        subtitle:
          "มีคำถามเกี่ยวกับสินค้าหรือต้องการพูดคุยเรื่องงาน สามารถติดต่อผ่านช่องทางด้านล่างได้เลย",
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
        badge: "HERZES • THREE SEPARATE SPACES",
        title: "Three Dedicated Parts Under HERZES: Shop, Web & Digital Products",
        subtitle:
          "An overview hub showing how HERZES is organized into three separate spaces so visitors can see what each part is for at a glance.",
        btnTshirt: "Herzes Shop (T-Shirts)",
        btnWeb: "Herzes Web (Websites)",
        btnDigital: "Herzes Digital Product",
      },
      rooms: {
        badge: "WHAT'S INSIDE HERZES",
        title: "How the Three Parts of HERZES Are Organized",
        subtitle:
          "Each part has its own dedicated space to keep everything clean and easy to navigate.",
        shopTag: "01 • HERZES SHOP",
        shopTitle: "Herzes Shop",
        shopDesc:
          "The t-shirt and Print-on-Demand apparel space connected to the shop, complete with interactive white and black shirt previews.",
        shopPoints: [
          "Graphic t-shirt designs for POD",
          "White & black garment mockup previews",
          "Connected with shop product listings",
        ],
        shopCta: "Explore Herzes Shop",
        webTag: "02 • HERZES WEB",
        webTitle: "Herzes Web",
        webDesc:
          "The web development space showcasing custom web applications, management systems, and storefront builds.",
        webPoints: [
          "Built web systems & applications",
          "Responsive layouts across devices",
          "Separated cleanly from the shop space",
        ],
        webCta: "Explore Herzes Web",
        digitalTag: "03 • HERZES DIGITAL PRODUCT (MOCKUP)",
        digitalTitle: "Herzes Digital Product",
        digitalDesc:
          "A mockup space set up in advance for digital products, organizing categories before real links or files are added.",
        digitalPoints: [
          "Structured as a visual mockup first",
          "Dedicated room apart from shop & web",
          "Ready for future digital product links",
        ],
        digitalCta: "View Digital Mockup",
      },
      creator: {
        toggleOpen: "Creator info",
        toggleClose: "Hide creator info",
        label: "CREATOR BEHIND HERZES",
        name: "Supached Chailert",
        nameEn: "ศุภเชษฐ ชัยเลิศ",
        role: "Web Developer & Graphic Designer • B.Sc. IT (Business Intelligence Technology), Khon Kaen University",
        note: "Building and maintaining the spaces under HERZES across web projects, POD apparel, and upcoming digital products.",
      },
      contact: {
        badge: "CONTACT & SUPPORT",
        title: "Get in Touch",
        subtitle:
          "Have a question about an item or project? Reach out directly via email or WhatsApp.",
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
            <ul className="navbar-nav gap-1 gap-lg-2 my-2 my-lg-0 align-items-lg-center">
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
                  className={`herzes-nav-btn ${activePage === "tshirt" ? "active" : ""}`}
                  onClick={() => navigateToPage("tshirt")}
                >
                  <i className="fas fa-shirt me-1"></i>
                  {t.nav.tshirtRoom}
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
                  style={{ fontSize: "0.84rem", opacity: 0.85 }}
                  onClick={openCreatorSection}
                >
                  {t.nav.creator}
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
                </div>
              </div>
            </div>
          </header>

          <main>
            {/* Three Dedicated Parts of HERZES */}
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
                  {/* 01: Herzes Shop */}
                  <div className="col-lg-4" data-aos="fade-up">
                    <div className="room-portal-card h-100 d-flex flex-column">
                      <div className="mb-3">
                        <span className="room-number-pill room-pill-tshirt">
                          <i className="fas fa-shirt"></i>
                          {t.rooms.shopTag}
                        </span>
                      </div>
                      <h3 className="room-card-title">{t.rooms.shopTitle}</h3>
                      <p>{t.rooms.shopDesc}</p>

                      <ul className="mb-4" style={{ paddingLeft: "18px" }}>
                        {t.rooms.shopPoints.map((pt, idx) => (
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
                          <span>{t.rooms.shopCta}</span>
                          <i className="fas fa-arrow-right ms-2"></i>
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* 02: Herzes Web */}
                  <div className="col-lg-4" data-aos="fade-up">
                    <div className="room-portal-card h-100 d-flex flex-column">
                      <div className="mb-3">
                        <span className="room-number-pill room-pill-web">
                          <i className="fas fa-laptop-code"></i>
                          {t.rooms.webTag}
                        </span>
                      </div>
                      <h3 className="room-card-title">{t.rooms.webTitle}</h3>
                      <p>{t.rooms.webDesc}</p>

                      <ul className="mb-4" style={{ paddingLeft: "18px" }}>
                        {t.rooms.webPoints.map((pt, idx) => (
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
                          <span>{t.rooms.webCta}</span>
                          <i className="fas fa-arrow-right ms-2"></i>
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* 03: Herzes Digital Product (Mockup) */}
                  <div className="col-lg-4" data-aos="fade-up">
                    <div className="room-portal-card h-100 d-flex flex-column">
                      <div className="mb-3">
                        <span className="room-number-pill room-pill-web">
                          <i className="fas fa-layer-group"></i>
                          {t.rooms.digitalTag}
                        </span>
                      </div>
                      <h3 className="room-card-title">{t.rooms.digitalTitle}</h3>
                      <p>{t.rooms.digitalDesc}</p>

                      <ul className="mb-4" style={{ paddingLeft: "18px" }}>
                        {t.rooms.digitalPoints.map((pt, idx) => (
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
                  <span className="eyebrow-badge">{t.contact.badge}</span>
                  <h2 className="section-title mt-2">{t.contact.title}</h2>
                  <p className="mx-auto mb-3" style={{ maxWidth: "580px" }}>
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

            {/* Compact Creator Note (Accessible via Menu or Toggle) */}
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
                      maxWidth: "680px",
                      backgroundColor: "var(--bg-surface)",
                      border: "1px solid var(--border-vintage)",
                    }}
                  >
                    <div
                      className="small fw-bold mb-1"
                      style={{ color: "var(--terracotta)", letterSpacing: "0.08em" }}
                    >
                      {t.creator.label}
                    </div>
                    <div className="d-flex flex-wrap align-items-baseline gap-2">
                      <h4 className="mb-0 fw-bold" style={{ color: "var(--espresso)" }}>
                        {t.creator.name}
                      </h4>
                      <span className="small text-muted">({t.creator.nameEn})</span>
                    </div>
                    <p className="small fw-semibold mt-1 mb-2" style={{ color: "var(--forest)" }}>
                      {t.creator.role}
                    </p>
                    <p className="small mb-3">{t.creator.note}</p>
                    <div className="d-flex gap-2">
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

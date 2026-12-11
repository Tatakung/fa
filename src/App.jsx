import { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [lang, setLang] = useState("th");
  const [activeLock, setActiveLock] = useState("web"); // "web" | "digital"

  useEffect(() => {
    if (window.AOS) {
      window.AOS.init({
        duration: 750,
        easing: "ease-out-cubic",
        once: true,
        offset: 50,
      });
    }
  }, [lang, activeLock]);

  const content = {
    th: {
      brand: "ROSE SHOP",
      brandSub: "Digital Studio & Storefront",
      nav: {
        store: "หน้าร้าน",
        founder: "เบื้องหลังผู้จัดทำ",
        contact: "ติดต่อร้านค้า",
      },
      hero: {
        badge: "DIGITAL STUDIO & CREATIVE STOREFRONT",
        title: "ยกระดับธุรกิจและไอเดียของคุณ ด้วยงานออกแบบเว็บไซต์และดิจิทัลโปรดักส์",
        subtitle:
          "ยินดีต้อนรับสู่ Rose Shop พื้นที่รวบรวมผลงานการออกแบบและพัฒนาระบบเว็บไซต์ระดับมืออาชีพ พร้อมสินค้าดิจิทัลที่สร้างสรรค์ขึ้นเพื่อตอบโจทย์การทำงานยุคใหม่",
        ctaPrimary: "เข้าชมหน้าร้าน",
        ctaSecondary: "รู้จักผู้จัดทำ",
        trust1: "ออกแบบทันสมัย ใช้งานได้จริง",
        trust2: "รองรับทุกขนาดหน้าจอ",
        trust3: "ดูแลและพัฒนาโดยผู้เชี่ยวชาญ",
      },
      showcase: {
        badge: "STOREFRONT LOCKS",
        title: "หน้าร้าน Rose Shop",
        subtitle: "เลือกเปิดดูทีละล็อกระหว่างผลงานออกแบบเว็บไซต์และดิจิทัลโปรดักส์",
        lock1Tab: "ล็อก 01 • ออกแบบเว็บไซต์",
        lock2Tab: "ล็อก 02 • ดิจิทัลโปรดักส์",
        lock1Title: "01. ออกแบบเว็บไซต์ (Web Design & Development)",
        lock1Desc:
          "ล็อกสำหรับแสดงผลงานการออกแบบและพัฒนาระบบเว็บไซต์ครบวงจร ทั้งระบบบริหารจัดการร้านค้า องค์กร และเว็บแอปพลิเคชัน",
        lock2Title: "02. ดิจิทัลโปรดักส์ (Digital Products)",
        lock2Desc:
          "ล็อกสำหรับสินค้าดิจิทัล เทมเพลต และเครื่องมือพร้อมใช้งาน กำลังเตรียมเปิดวางจำหน่ายเร็วๆ นี้",
        viewLive: "เข้าชมเว็บไซต์จริง",
        comingSoonBadge: "เร็วๆ นี้ • COMING SOON",
        comingSoonTitle: "คอลเลกชันสินค้าดิจิทัลชุดแรกของ Rose Shop",
        comingSoonText:
          "เรากำลังออกแบบและเตรียมความพร้อมสำหรับสินค้าดิจิทัลคุณภาพสูง ไม่ว่าจะเป็นเทมเพลตงานออกแบบ สื่อการเรียนรู้ และเครื่องมือช่วยเพิ่มประสิทธิภาพการทำงาน เตรียมพบกันเร็วๆ นี้",
        notifyBtn: "สอบถามหรือสั่งทำพิเศษ",
      },
      founder: {
        badge: "BEHIND THE BRAND • FOUNDER",
        title: "เบื้องหลังผู้จัดทำ",
        subtitle: "ทำความรู้จักกับผู้ก่อตั้งและนักพัฒนาที่อยู่เบื้องหลังทุกผลงานของ Rose Shop",
        role: "ผู้ก่อตั้ง & นักพัฒนาเว็บไซต์ (Founder & Full-Stack Developer)",
        name: "ศุภเชษฐ ชัยเลิศ",
        nameEn: "Supached Chailert",
        bio: "นักพัฒนาซอฟต์แวร์และนักออกแบบเว็บไซต์ที่หลงใหลในการสร้างสรรค์งานดิจิทัลที่มีความสวยงาม ใช้งานง่าย และแก้ปัญหาได้จริง ให้ความสำคัญกับทั้งโครงสร้างระบบหลังบ้านที่เสถียรและหน้าตาเว็บไซต์ที่ทันสมัยน่าเชื่อถือ",
        eduTitle: "ประวัติการศึกษา",
        eduDegree: "ปริญญาตรี วิทยาศาสตรบัณฑิต (วท.บ.)",
        eduMajor: "สาขาวิชาเทคโนโลยีสารสนเทศ (Business Intelligence Technology)",
        eduFaculty: "วิทยาลัยการคอมพิวเตอร์ มหาวิทยาลัยขอนแก่น",
        expTitle: "ประสบการณ์และความเชี่ยวชาญ",
        exp1Title: "Programmer (Full-Time)",
        exp1Desc: "พัฒนาระบบสารสนเทศและเว็บแอปพลิเคชันระดับองค์กร",
        exp2Title: "Founder @ Rose Shop",
        exp2Desc: "ออกแบบเว็บไซต์ พัฒนาระบบตามความต้องการ และสร้างสรรค์ Digital Products",
        skillsTitle: "เครื่องมือและเทคโนโลยีที่ใช้พัฒนา",
      },
      contact: {
        badge: "GET IN TOUCH",
        title: "ติดต่อ Rose Shop",
        subtitle:
          "สนใจออกแบบเว็บไซต์ สอบถามรายละเอียดงาน หรือพูดคุยเกี่ยวกับโปรเจกต์ของคุณ สามารถติดต่อได้โดยตรงผ่านช่องทางด้านล่าง",
      },
      footer: {
        rights: "สงวนลิขสิทธิ์",
        craftedBy: "ออกแบบและพัฒนาโดย ศุภเชษฐ ชัยเลิศ",
      },
    },
    en: {
      brand: "ROSE SHOP",
      brandSub: "Digital Studio & Storefront",
      nav: {
        store: "Storefront",
        founder: "Behind the Brand",
        contact: "Contact",
      },
      hero: {
        badge: "DIGITAL STUDIO & CREATIVE STOREFRONT",
        title: "Crafting Modern Websites & Thoughtful Digital Products",
        subtitle:
          "Welcome to Rose Shop — a curated digital storefront showcasing bespoke web design, full-stack web solutions, and upcoming digital products built with precision and aesthetics.",
        ctaPrimary: "Open Storefront",
        ctaSecondary: "Meet the Founder",
        trust1: "Clean & Modern Aesthetics",
        trust2: "Responsive Architecture",
        trust3: "End-to-End Development",
      },
      showcase: {
        badge: "STOREFRONT LOCKS",
        title: "Rose Shop Storefront",
        subtitle: "Switch between dedicated sections for Web Design and Digital Products",
        lock1Tab: "Lock 01 • Web Design",
        lock2Tab: "Lock 02 • Digital Products",
        lock1Title: "01. Web Design & Development",
        lock1Desc:
          "Dedicated section for custom-designed websites, business management systems, and web applications.",
        lock2Title: "02. Digital Products",
        lock2Desc:
          "Dedicated section for digital assets, templates, and resources currently in production.",
        viewLive: "Visit Live Website",
        comingSoonBadge: "COMING SOON",
        comingSoonTitle: "Rose Shop Inaugural Digital Collection",
        comingSoonText:
          "We are currently crafting our first release of high-quality digital products—including design templates, educational resources, and productivity tools. Stay tuned for the official launch.",
        notifyBtn: "Inquire / Custom Request",
      },
      founder: {
        badge: "BEHIND THE BRAND • FOUNDER",
        title: "Behind the Brand",
        subtitle: "Meet the creator and developer behind every pixel and line of code at Rose Shop",
        role: "Founder & Full-Stack Web Developer",
        name: "Supached Chailert",
        nameEn: "ศุภเชษฐ ชัยเลิศ",
        bio: "A full-stack developer and web designer dedicated to building intuitive, reliable, and visually refined digital experiences. Bridging robust backend engineering with clean, international-grade frontend aesthetics.",
        eduTitle: "Education",
        eduDegree: "Bachelor of Science (B.Sc.)",
        eduMajor: "Information Technology — Business Intelligence Technology",
        eduFaculty: "College of Computing, Khon Kaen University",
        expTitle: "Experience & Focus",
        exp1Title: "Programmer (Full-Time)",
        exp1Desc: "Building enterprise web applications and information systems.",
        exp2Title: "Founder @ Rose Shop",
        exp2Desc: "Delivering tailored web design solutions and creating digital products.",
        skillsTitle: "Tech Stack & Craftsmanship",
      },
      contact: {
        badge: "GET IN TOUCH",
        title: "Start a Conversation",
        subtitle:
          "Looking for a custom website or want to collaborate on a digital project? Reach out directly through any of the channels below.",
      },
      footer: {
        rights: "All rights reserved.",
        craftedBy: "Designed & Built by Supached Chailert",
      },
    },
  };

  const t = content[lang];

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
      link: "https://khonkaenraot.com/",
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

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="rose-shop-app">
      {/* =========================================================
          Navigation Bar
         ========================================================= */}
      <nav className="navbar navbar-expand-lg sticky-top studio-nav">
        <div className="container">
          <a
            href="#top"
            className="navbar-brand studio-logo d-flex align-items-center gap-2"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
          >
            <span className="logo-dot"></span>
            <span>{t.brand}</span>
          </a>

          <div className="d-flex align-items-center gap-2 order-lg-3">
            <div className="lang-switcher" role="group" aria-label="Language Switcher">
              <button
                type="button"
                className={`lang-btn ${lang === "th" ? "active" : ""}`}
                onClick={() => setLang("th")}
              >
                TH
              </button>
              <span className="lang-divider">/</span>
              <button
                type="button"
                className={`lang-btn ${lang === "en" ? "active" : ""}`}
                onClick={() => setLang("en")}
              >
                EN
              </button>
            </div>

            <button
              className="navbar-toggler border-0 shadow-none"
              type="button"
              data-bs-toggle="collapse"
              data-bs-target="#studioNavbar"
            >
              <span className="navbar-toggler-icon"></span>
            </button>
          </div>

          <div className="collapse navbar-collapse justify-content-center" id="studioNavbar">
            <ul className="navbar-nav gap-1 gap-lg-3 my-2 my-lg-0">
              <li className="nav-item">
                <button
                  className="studio-nav-link"
                  onClick={() => scrollToSection("storefront")}
                >
                  {t.nav.store}
                </button>
              </li>
              <li className="nav-item">
                <button
                  className="studio-nav-link"
                  onClick={() => scrollToSection("founder")}
                >
                  {t.nav.founder}
                </button>
              </li>
              <li className="nav-item">
                <button
                  className="studio-nav-link"
                  onClick={() => scrollToSection("contact")}
                >
                  {t.nav.contact}
                </button>
              </li>
            </ul>
          </div>
        </div>
      </nav>

      {/* =========================================================
          Hero Section
         ========================================================= */}
      <header id="top" className="studio-hero">
        <div className="container">
          <div className="hero-surface" data-aos="fade-up">
            <div className="row justify-content-center text-center">
              <div className="col-lg-9">
                <span className="eyebrow-pill">{t.hero.badge}</span>
                <h1 className="hero-headline mt-3">{t.hero.title}</h1>
                <p className="hero-subheadline mx-auto mt-3">{t.hero.subtitle}</p>

                <div className="d-flex flex-wrap justify-content-center gap-3 mt-4 pt-1">
                  <button
                    onClick={() => scrollToSection("storefront")}
                    className="btn btn-rose-primary"
                  >
                    {t.hero.ctaPrimary}
                    <i className="fas fa-arrow-right ms-2"></i>
                  </button>
                  <button
                    onClick={() => scrollToSection("founder")}
                    className="btn btn-rose-outline"
                  >
                    {t.hero.ctaSecondary}
                  </button>
                </div>

                <div className="hero-trust-bar d-flex flex-wrap justify-content-center gap-4 mt-5 pt-4">
                  <div className="trust-item">
                    <i className="fas fa-check-circle"></i>
                    <span>{t.hero.trust1}</span>
                  </div>
                  <div className="trust-item">
                    <i className="fas fa-check-circle"></i>
                    <span>{t.hero.trust2}</span>
                  </div>
                  <div className="trust-item">
                    <i className="fas fa-check-circle"></i>
                    <span>{t.hero.trust3}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      <main>
        {/* =========================================================
            Section 1: Storefront Separated into 2 Locks
           ========================================================= */}
        <section id="storefront" className="studio-section">
          <div className="container">
            <div className="section-heading text-center mb-4" data-aos="fade-up">
              <span className="eyebrow-text">{t.showcase.badge}</span>
              <h2 className="section-title mt-1">{t.showcase.title}</h2>
              <p className="section-subtitle mx-auto">{t.showcase.subtitle}</p>
            </div>

            {/* 2-Lock Switcher */}
            <div className="lock-switcher-wrap d-flex justify-content-center mb-5" data-aos="fade-up">
              <div className="lock-switcher" role="tablist">
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeLock === "web"}
                  className={`lock-tab-btn ${activeLock === "web" ? "active" : ""}`}
                  onClick={() => setActiveLock("web")}
                >
                  <i className="fas fa-laptop-code me-2"></i>
                  {t.showcase.lock1Tab}
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeLock === "digital"}
                  className={`lock-tab-btn ${activeLock === "digital" ? "active" : ""}`}
                  onClick={() => setActiveLock("digital")}
                >
                  <i className="fas fa-box-open me-2"></i>
                  {t.showcase.lock2Tab}
                </button>
              </div>
            </div>

            {/* LOCK 01: Web Design & Development */}
            {activeLock === "web" && (
              <div className="lock-panel" data-aos="fade-up">
                <div className="category-header mb-4">
                  <h3 className="category-title">{t.showcase.lock1Title}</h3>
                  <p className="category-desc mb-0">{t.showcase.lock1Desc}</p>
                </div>

                <div className="row g-4">
                  {webProjects.map((project) => (
                    <div className="col-md-6" key={project.id}>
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
                          <h4 className="product-title">{project.title[lang]}</h4>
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

                          <div className="mt-4 pt-2 border-top border-light-pink">
                            <a
                              href={project.link}
                              target="_blank"
                              rel="noreferrer"
                              className="product-link-btn"
                            >
                              <span>{t.showcase.viewLive}</span>
                              <i className="fas fa-arrow-up-right-from-square"></i>
                            </a>
                          </div>
                        </div>
                      </article>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* LOCK 02: Digital Products */}
            {activeLock === "digital" && (
              <div className="lock-panel" data-aos="fade-up">
                <div className="category-header mb-4">
                  <h3 className="category-title">{t.showcase.lock2Title}</h3>
                  <p className="category-desc mb-0">{t.showcase.lock2Desc}</p>
                </div>

                <div className="digital-product-placeholder">
                  <div className="row align-items-center g-4">
                    <div className="col-lg-8">
                      <span className="coming-soon-pill">
                        <i className="fas fa-sparkles me-2"></i>
                        {t.showcase.comingSoonBadge}
                      </span>
                      <h4 className="placeholder-title mt-3">
                        {t.showcase.comingSoonTitle}
                      </h4>
                      <p className="placeholder-text mb-0">
                        {t.showcase.comingSoonText}
                      </p>
                    </div>
                    <div className="col-lg-4 text-lg-end">
                      <button
                        onClick={() => scrollToSection("contact")}
                        className="btn btn-rose-outline"
                      >
                        {t.showcase.notifyBtn}
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </section>

        {/* =========================================================
            Section 2: Behind the Brand / Founder
           ========================================================= */}
        <section id="founder" className="studio-section founder-section">
          <div className="container">
            <div className="section-heading text-center mb-5" data-aos="fade-up">
              <span className="eyebrow-text">{t.founder.badge}</span>
              <h2 className="section-title mt-1">{t.founder.title}</h2>
              <p className="section-subtitle mx-auto">{t.founder.subtitle}</p>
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
                  <div className="founder-socials d-flex justify-content-center gap-2 mt-3">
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
                  <span className="founder-role-badge">{t.founder.role}</span>
                  <div className="d-flex flex-wrap align-items-baseline gap-2 mt-2">
                    <h3 className="founder-name mb-0">{t.founder.name}</h3>
                    <span className="founder-alt-name">({t.founder.nameEn})</span>
                  </div>
                  <p className="founder-bio mt-3">{t.founder.bio}</p>

                  <div className="row g-3 mt-2">
                    <div className="col-md-6">
                      <div className="credential-box h-100">
                        <div className="credential-icon">
                          <i className="fas fa-graduation-cap"></i>
                        </div>
                        <span className="credential-label">{t.founder.eduTitle}</span>
                        <h5 className="credential-heading mt-1">{t.founder.eduDegree}</h5>
                        <p className="credential-major mb-1">{t.founder.eduMajor}</p>
                        <p className="credential-org mb-0">
                          <i className="fas fa-university me-1"></i>
                          {t.founder.eduFaculty}
                        </p>
                      </div>
                    </div>

                    <div className="col-md-6">
                      <div className="credential-box h-100">
                        <div className="credential-icon">
                          <i className="fas fa-briefcase"></i>
                        </div>
                        <span className="credential-label">{t.founder.expTitle}</span>
                        <div className="mt-2">
                          <h6 className="exp-item-title mb-0">{t.founder.exp1Title}</h6>
                          <p className="exp-item-desc mb-2">{t.founder.exp1Desc}</p>
                          <h6 className="exp-item-title mb-0">{t.founder.exp2Title}</h6>
                          <p className="exp-item-desc mb-0">{t.founder.exp2Desc}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="tech-strip mt-4 pt-4">
                <div className="d-flex flex-column flex-md-row align-items-md-center justify-content-between gap-3">
                  <span className="tech-strip-label">{t.founder.skillsTitle}:</span>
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
                      "Figma",
                      "Git",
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

        {/* =========================================================
            Section 3: Contact
           ========================================================= */}
        <section id="contact" className="studio-section">
          <div className="container">
            <div className="contact-banner text-center" data-aos="fade-up">
              <span className="eyebrow-text">{t.contact.badge}</span>
              <h2 className="section-title mt-1">{t.contact.title}</h2>
              <p className="section-subtitle mx-auto mb-4">{t.contact.subtitle}</p>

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

      {/* =========================================================
          Footer
         ========================================================= */}
      <footer className="studio-footer">
        <div className="container">
          <div className="d-flex flex-column flex-md-row justify-content-between align-items-center gap-2 text-center text-md-start">
            <div>
              <span className="footer-brand">{t.brand}</span>
              <span className="footer-sep mx-2">•</span>
              <span className="small text-muted">{t.brandSub}</span>
            </div>
            <div className="small text-muted">
              &copy; {new Date().getFullYear()} {t.brand}. {t.footer.rights} — {t.footer.craftedBy}
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;

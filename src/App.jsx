import { useEffect, useState } from "react";
import "./App.css";
import { KineticText, HerzesLogoImage } from "./HerzesBrandMarks";
import HerzesWebPage from "./HerzesWebPage";
import HerzesTshirtPage from "./HerzesTshirtPage";
import HerzesDigitalPage from "./HerzesDigitalPage";

const CONTENT = {
  th: {
    brand: "HERZES",
    brandSub: "Shop • Web • Digital",
    nav: {
      home: "หน้าหลัก",
      tshirtRoom: "Herzes Shop",
      webRoom: "Herzes Web",
      digitalRoom: "Digital Product",
      creator: "ผู้สร้าง",
      contact: "ติดต่อ",
    },
    hero: {
      kicker: "CLASSIC NAVY & CHAMPAGNE • EDITORIAL INDEX",
      title: "HERZES รวมสามส่วนหลักไว้ในที่เดียว ทั้งร้านเสื้อ งานเว็บ และสินค้าดิจิทัล",
      subtitle:
        "หน้าหลักสำหรับดูว่า HERZES มีอะไรบ้าง กดเลือกดูแต่ละส่วนได้ตามความสนใจ",
      btnTshirt: "เข้าสู่ Herzes Shop",
      btnWeb: "ดูผลงาน Herzes Web",
      btnDigital: "Digital Product",
      indexLabel: "ISSUE 01 — 03",
      indexText: "Shop • Web • Digital Product",
    },
    rooms: {
      kicker: "EXPLORE HERZES",
      title: "3 ส่วนของ HERZES",
      featuredBadge: "01 • APPAREL & POD STOREFRONT",
      shopTitle: "Herzes Shop",
      shopDesc:
        "พื้นที่สำหรับงานเสื้อยืดและลายพิมพ์ Print-on-Demand พร้อมตัวพรีวิวเสื้อสีขาวและสีกรมท่า",
      shopHighlight: "White & Navy Preview • 300 DPI POD • Etsy",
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
      home: "Index",
      tshirtRoom: "Herzes Shop",
      webRoom: "Herzes Web",
      digitalRoom: "Digital Product",
      creator: "Creator",
      contact: "Contact",
    },
    hero: {
      kicker: "CLASSIC NAVY & CHAMPAGNE • EDITORIAL INDEX",
      title: "HERZES — Shop, Web & Digital Products in One Place",
      subtitle:
        "A clean overview of what HERZES offers—pick a section to explore the apparel shop, web builds, or digital products.",
      btnTshirt: "Enter Herzes Shop",
      btnWeb: "Explore Herzes Web",
      btnDigital: "Digital Product",
      indexLabel: "ISSUE 01 — 03",
      indexText: "Shop • Web • Digital Product",
    },
    rooms: {
      kicker: "EXPLORE HERZES",
      title: "Three Parts of HERZES",
      featuredBadge: "01 • APPAREL & POD STOREFRONT",
      shopTitle: "Herzes Shop",
      shopDesc:
        "T-shirt and Print-on-Demand apparel linked to the shop, complete with interactive white and navy garment previews.",
      shopHighlight: "White & Navy Preview • 300 DPI POD • Etsy",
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

export default function App() {
  const [lang, setLang] = useState("en");
  const [activePage, setActivePage] = useState("home");
  const [showCreatorInfo, setShowCreatorInfo] = useState(false);

  useEffect(() => {
    document.title = "HERZES";
    let link = document.querySelector("link[rel~='icon']");
    if (!link) {
      link = document.createElement("link");
      link.rel = "icon";
      document.head.appendChild(link);
    }
    link.type = "image/jpeg";
    link.href = "/logo.jpeg";
  }, []);

  const navigateToPage = (page) => {
    setActivePage(page);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const scrollToHomeSection = (sectionId) => {
    const runScroll = () => {
      const el = document.getElementById(sectionId);
      if (el) el.scrollIntoView({ behavior: "smooth" });
    };
    if (activePage !== "home") {
      setActivePage("home");
      setTimeout(runScroll, 80);
    } else {
      runScroll();
    }
  };

  const openCreatorSection = () => {
    setShowCreatorInfo(true);
    scrollToHomeSection("creator-note");
  };

  const t = CONTENT[lang];

  return (
    <div className="hz-shell">
      <header className="hz-nav">
        <div className="hz-container hz-nav-inner">
          <a
            href="#top"
            className="hz-brand"
            onClick={(e) => {
              e.preventDefault();
              navigateToPage("home");
            }}
          >
            <HerzesLogoImage className="hz-brand-logo" alt="HERZES" />
            <span className="hz-brand-copy">
              <span className="hz-brand-name">{t.brand}</span>
              <span className="hz-brand-sub">{t.brandSub}</span>
            </span>
          </a>

          <nav className="hz-nav-links" aria-label="Primary">
            <button
              type="button"
              className={`hz-nav-btn ${activePage === "home" ? "is-active" : ""}`}
              onClick={() => navigateToPage("home")}
            >
              <KineticText text={t.nav.home} />
            </button>
            <button
              type="button"
              className={`hz-nav-btn ${activePage === "tshirt" ? "is-active" : ""}`}
              onClick={() => navigateToPage("tshirt")}
            >
              <KineticText text={t.nav.tshirtRoom} />
            </button>
            <button
              type="button"
              className={`hz-nav-btn ${activePage === "web" ? "is-active" : ""}`}
              onClick={() => navigateToPage("web")}
            >
              <KineticText text={t.nav.webRoom} />
            </button>
            <button
              type="button"
              className={`hz-nav-btn ${activePage === "digital" ? "is-active" : ""}`}
              onClick={() => navigateToPage("digital")}
            >
              <KineticText text={t.nav.digitalRoom} />
            </button>
            <button
              type="button"
              className="hz-nav-btn"
              onClick={openCreatorSection}
            >
              <KineticText text={t.nav.creator} />
            </button>
            <button
              type="button"
              className="hz-nav-btn"
              onClick={() => scrollToHomeSection("contact")}
            >
              <KineticText text={t.nav.contact} />
            </button>
          </nav>

          <div className="hz-lang-toggle" role="group" aria-label="Language">
            <button
              type="button"
              className={`hz-lang-btn ${lang === "en" ? "is-active" : ""}`}
              onClick={() => setLang("en")}
            >
              EN
            </button>
            <span>/</span>
            <button
              type="button"
              className={`hz-lang-btn ${lang === "th" ? "is-active" : ""}`}
              onClick={() => setLang("th")}
            >
              TH
            </button>
          </div>
        </div>
      </header>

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
        <main id="top">
          <section className="hz-hero">
            <div className="hz-container hz-hero-grid">
              <div className="hz-hero-copy">
                <span className="hz-kicker">{t.hero.kicker}</span>
                <h1 className="hz-hero-title">{t.hero.title}</h1>
                <p className="hz-hero-sub">{t.hero.subtitle}</p>
                <div className="hz-hero-actions">
                  <button
                    type="button"
                    className="hz-btn-primary"
                    onClick={() => navigateToPage("tshirt")}
                  >
                    <KineticText text={t.hero.btnTshirt} />
                  </button>
                  <button
                    type="button"
                    className="hz-btn-navy"
                    onClick={() => navigateToPage("web")}
                  >
                    <KineticText text={t.hero.btnWeb} />
                  </button>
                  <button
                    type="button"
                    className="hz-ghost-btn"
                    onClick={() => navigateToPage("digital")}
                  >
                    <KineticText text={t.hero.btnDigital} />
                  </button>
                </div>
              </div>

              <div className="hz-hero-emblem-box">
                <HerzesLogoImage className="hz-hero-logo" alt="HERZES Emblem" />
                <div className="hz-emblem-meta">{t.hero.indexLabel}</div>
                <div className="hz-emblem-caption">{t.hero.indexText}</div>
              </div>
            </div>
          </section>

          <section className="hz-section">
            <div className="hz-container">
              <div className="hz-section-head">
                <div>
                  <span className="hz-kicker">{t.rooms.kicker}</span>
                  <h2 className="hz-section-title">{t.rooms.title}</h2>
                </div>
                <span className="hz-muted-meta">{t.hero.indexText}</span>
              </div>

              <div className="hz-featured-room">
                <div>
                  <span className="hz-room-num">{t.rooms.featuredBadge}</span>
                  <h3 className="hz-room-card-title">{t.rooms.shopTitle}</h3>
                  <p className="hz-card-desc">{t.rooms.shopDesc}</p>
                  <div className="hz-highlight-line">{t.rooms.shopHighlight}</div>
                </div>
                <button
                  type="button"
                  className="hz-btn-primary"
                  onClick={() => navigateToPage("tshirt")}
                >
                  <KineticText text={t.rooms.shopCta} />
                  <span>→</span>
                </button>
              </div>

              <div className="hz-two-col">
                <div className="hz-room-card">
                  <span className="hz-room-num">{t.rooms.webTag}</span>
                  <h3 className="hz-room-card-title">{t.rooms.webTitle}</h3>
                  <p className="hz-card-desc">{t.rooms.webDesc}</p>
                  <button
                    type="button"
                    className="hz-btn-navy hz-btn-block"
                    onClick={() => navigateToPage("web")}
                  >
                    <KineticText text={t.rooms.webCta} />
                    <span>→</span>
                  </button>
                </div>

                <div className="hz-room-card">
                  <span className="hz-room-num">{t.rooms.digitalTag}</span>
                  <h3 className="hz-room-card-title">{t.rooms.digitalTitle}</h3>
                  <p className="hz-card-desc">{t.rooms.digitalDesc}</p>
                  <button
                    type="button"
                    className="hz-ghost-btn hz-btn-block"
                    onClick={() => navigateToPage("digital")}
                  >
                    <KineticText text={t.rooms.digitalCta} />
                    <span>→</span>
                  </button>
                </div>
              </div>
            </div>
          </section>

          <section id="contact" className="hz-section">
            <div className="hz-container">
              <div className="hz-contact-box">
                <span className="hz-kicker">{t.contact.kicker}</span>
                <h2 className="hz-section-title">{t.contact.title}</h2>
                <p className="hz-contact-sub">{t.contact.subtitle}</p>
                <div className="hz-meta-pills">
                  <span>{t.contact.timezone}</span>
                  <span>{t.contact.responseTime}</span>
                </div>
                <div className="hz-contact-links">
                  <a href="mailto:shopherzes@gmail.com" className="hz-contact-pill">
                    <KineticText text="shopherzes@gmail.com" />
                  </a>
                  <a
                    href="https://wa.me/66993984272"
                    target="_blank"
                    rel="noreferrer"
                    className="hz-contact-pill"
                  >
                    <KineticText text="WhatsApp: +66 99-398-4272" />
                  </a>
                  <a
                    href="https://www.instagram.com/luk__yaaa__/"
                    target="_blank"
                    rel="noreferrer"
                    className="hz-contact-pill"
                  >
                    <KineticText text="@luk__yaaa__" />
                  </a>
                </div>
              </div>
            </div>
          </section>

          <section id="creator-note" className="hz-creator-wrap">
            <div className="hz-container hz-center">
              <button
                type="button"
                className="hz-ghost-btn"
                onClick={() => setShowCreatorInfo((prev) => !prev)}
              >
                <KineticText
                  text={showCreatorInfo ? t.creator.toggleClose : t.creator.toggleOpen}
                />
              </button>

              {showCreatorInfo && (
                <div className="hz-creator-card">
                  <HerzesLogoImage
                    src="/enjoyjune.jpg"
                    alt={t.creator.name}
                    className="hz-creator-avatar"
                  />
                  <div className="hz-creator-body">
                    <span className="hz-kicker">{t.creator.role}</span>
                    <h3 className="hz-creator-name">
                      {t.creator.name} <span>({t.creator.nameEn})</span>
                    </h3>
                    <p className="hz-card-desc">{t.creator.bio}</p>
                    <div className="hz-two-col">
                      <div className="hz-credential">
                        <strong>{t.creator.eduTitle}</strong>
                        <div>{t.creator.eduDegree}</div>
                        <div>{t.creator.eduMajor}</div>
                        <div>{t.creator.eduTrack}</div>
                        <div>{t.creator.eduFaculty}</div>
                      </div>
                      <div className="hz-credential">
                        <strong>{t.creator.expTitle}</strong>
                        <div>{t.creator.exp1Title} — {t.creator.exp1Desc}</div>
                        <div>{t.creator.exp2Title} — {t.creator.exp2Desc}</div>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </section>
        </main>
      )}

      <footer className="hz-footer">
        <div className="hz-container hz-footer-inner">
          <div>
            <strong>{t.brand}</strong> • <span>{t.brandSub}</span>
          </div>
          <div>
            &copy; {new Date().getFullYear()} {t.brand}. {t.footer.rights} —{" "}
            {t.footer.craftedBy}
          </div>
        </div>
      </footer>
    </div>
  );
}

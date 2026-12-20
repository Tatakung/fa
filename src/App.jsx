import React, { useState, useEffect } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Clock,
  Globe,
  Mail,
  MessageCircle,
  Instagram,
  Menu,
  X,
  User,
  GraduationCap,
  Briefcase,
  Minus,
  Plus,
} from "lucide-react";
import "./App.css";
import { KineticText, HerzesLogoImage, LOGO_SRC } from "./HerzesBrandMarks";
import HerzesTshirtPage from "./HerzesTshirtPage";
import HerzesWebPage from "./HerzesWebPage";
import HerzesDigitalPage from "./HerzesDigitalPage";
import HerzesTearReveal from "./HerzesTearReveal";
import HerzesHeroTearCard from "./HerzesHeroTearCard";

export default function App() {
  const [lang, setLang] = useState("en");
  const [activePage, setActivePage] = useState("home");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [creatorOpen, setCreatorOpen] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  useEffect(() => {
    document.title = "HERZES";
    let link = document.querySelector("link[rel~='icon']");
    if (!link) {
      link = document.createElement("link");
      link.rel = "icon";
      document.head.appendChild(link);
    }
    link.type = "image/jpeg";
    link.href = LOGO_SRC;
  }, []);

  const navigateTo = (page) => {
    setActivePage(page);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const scrollToSection = (id) => {
    setMobileMenuOpen(false);
    if (activePage !== "home") {
      setActivePage("home");
      setTimeout(() => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" }), 80);
    } else {
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    }
  };

  const openCreatorProfile = () => {
    setCreatorOpen(true);
    scrollToSection("creator-index");
  };

  const handleCopyEmail = () => {
    navigator.clipboard?.writeText("shopherzes@gmail.com").catch(() => {});
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  const copy = {
    en: {
      brand: "HERZES",
      nav: {
        home: "Overview",
        shop: "Herzes Shop",
        web: "Herzes Web",
        digital: "Digital",
        creator: "About",
        contact: "Contact",
      },
      hero: {
        eyebrow: "STUDIO & ARCHIVE",
        headline: "Custom websites, apparel drops, and digital products.",
        sub: "Three focused practices under HERZES: commissioned web development, Print-on-Demand apparel for Etsy and Printify, and ready-to-use digital goods.",
        ctaPrimary: "Explore Herzes Shop",
        ctaSecondary: "View Herzes Web",
        captionLeft: "HERZES EMBLEM",
        captionRight: "THREE PRACTICES",
      },
      pillars: {
        eyebrow: "WHAT WE DO",
        title: "Core Offerings",
        p1: {
          num: "01",
          name: "Herzes Shop",
          tag: "ETSY • PRINTIFY",
          desc: "Graphic t-shirt concepts and Print-on-Demand designs made for international storefronts.",
          cta: "Open Shop",
        },
        p2: {
          num: "02",
          name: "Herzes Web",
          tag: "WEB BUILDS",
          desc: "Tailored websites, business portals, and online stores built for clean performance.",
          cta: "See Projects",
        },
        p3: {
          num: "03",
          name: "Digital Product",
          tag: "TEMPLATES • SHEETS",
          desc: "Downloadable templates, printable worksheets, and practical digital kits.",
          cta: "Browse Digital",
        },
      },
      contact: {
        eyebrow: "GET IN TOUCH",
        title: " Inquiries & Commissions",
        sub: "Reach out for custom web builds, collaborations, or store inquiries.",
        tz: "GMT+7",
        sla: "Replies within 24h",
        copy: "Copy",
        copied: "Copied",
      },
      creator: {
        toggleOpen: "Founder Profile — Supached Chailert",
        toggleClose: "Hide Founder Profile",
        role: "Web Developer & Graphic Designer",
        name: "Supached Chailert",
        bio: "Founder behind HERZES, working across custom web development, Print-on-Demand apparel, and digital products.",
        eduLabel: "Education",
        degree: "B.Sc. Information Technology",
        track: "Business Intelligence Track",
        school: "Khon Kaen University",
        expLabel: "Practice",
        exp1: "Software & Web Development",
        exp1Sub: "Production web apps and portals",
        exp2: "HERZES",
        exp2Sub: "Apparel graphics, web builds & digital goods",
      },
      footer: "All rights reserved.",
    },
    th: {
      brand: "HERZES",
      nav: {
        home: "ภาพรวม",
        shop: "Herzes Shop",
        web: "Herzes Web",
        digital: "Digital",
        creator: "ผู้สร้าง",
        contact: "ติดต่อ",
      },
      hero: {
        eyebrow: "สตูดิโอและคลังผลงาน",
        headline: "รับทำเว็บไซต์ ลายเสื้อ POD และสินค้าดิจิทัล",
        sub: "รวม 3 งานหลักภายใต้ HERZES ทั้งรับทำเว็บไซต์ ออกแบบลายเสื้อ POD บน Etsy/Printify และสินค้าดิจิทัลพร้อมใช้",
        ctaPrimary: "ดู Herzes Shop",
        ctaSecondary: "ดู Herzes Web",
        captionLeft: "ตราสัญลักษณ์ HERZES",
        captionRight: "3 หมวดหลัก",
      },
      pillars: {
        eyebrow: "ขอบเขตงาน",
        title: "หมวดหมู่หลัก",
        p1: {
          num: "01",
          name: "Herzes Shop",
          tag: "ETSY • PRINTIFY",
          desc: "ออกแบบลายเสื้อผ้า POD สำหรับร้านค้าบน Etsy และ Printify",
          cta: "เข้าสู่ร้านเสื้อ",
        },
        p2: {
          num: "02",
          name: "Herzes Web",
          tag: "รับทำเว็บ",
          desc: "รับออกแบบและพัฒนาระบบเว็บไซต์ พอร์ทัล และร้านค้าออนไลน์",
          cta: "ดูผลงานเว็บ",
        },
        p3: {
          num: "03",
          name: "Digital Product",
          tag: "เทมเพลต • ใบงาน",
          desc: "เทมเพลต ใบงานแบบพิมพ์ได้ และชุดสินค้าดิจิทัล",
          cta: "เปิดหน้า Digital",
        },
      },
      contact: {
        eyebrow: "ติดต่อโดยตรง",
        title: "สอบถามงานและสั่งทำ",
        sub: "ติดต่อพูดคุยเรื่องทำเว็บ งานออกแบบ หรือสอบถามสินค้าได้โดยตรง",
        tz: "GMT+7",
        sla: "ตอบกลับภายใน 24 ชม.",
        copy: "คัดลอก",
        copied: "คัดลอกแล้ว",
      },
      creator: {
        toggleOpen: "ข้อมูลผู้สร้าง — ศุภเชษฐ ชัยเลิศ",
        toggleClose: "ซ่อนข้อมูลผู้สร้าง",
        role: "นักพัฒนาเว็บและนักออกแบบกราฟิก",
        name: "ศุภเชษฐ ชัยเลิศ",
        bio: "ผู้ดูแล HERZES ทั้งงานรับทำเว็บไซต์ ลายเสื้อ POD และสินค้าดิจิทัล",
        eduLabel: "การศึกษา",
        degree: "วท.บ. เทคโนโลยีสารสนเทศ",
        track: "แขนงเทคโนโลยีสารสนเทศทางธุรกิจ",
        school: "มหาวิทยาลัยขอนแก่น",
        expLabel: "การทำงาน",
        exp1: "พัฒนาเว็บและระบบงาน",
        exp1Sub: "เว็บแอปพลิเคชันและระบบใช้งานจริง",
        exp2: "HERZES",
        exp2Sub: "ลายเสื้อ POD งานเว็บ และสินค้าดิจิทัล",
      },
      footer: "สงวนลิขสิทธิ์",
    },
  }[lang];

  return (
    <div className="hz-shell">
      <header className="hz-header">
        <div className="hz-container hz-header-inner">
          <button type="button" className="hz-brand-btn" onClick={() => navigateTo("home")}>
            <HerzesLogoImage src={LOGO_SRC} alt="HERZES Emblem" className="hz-brand-logo" />
            <KineticText text={copy.brand} as="span" className="hz-brand-title" />
          </button>

          <nav className="hz-nav">
            {[
              { id: "home", label: copy.nav.home },
              { id: "tshirt", label: copy.nav.shop },
              { id: "web", label: copy.nav.web },
              { id: "digital", label: copy.nav.digital },
            ].map((item) => (
              <button
                key={item.id}
                type="button"
                className={`hz-nav-btn ${activePage === item.id ? "is-active" : ""}`}
                onClick={() => navigateTo(item.id)}
              >
                <KineticText text={item.label} />
              </button>
            ))}
            <button type="button" className="hz-nav-btn" onClick={openCreatorProfile}>
              <KineticText text={copy.nav.creator} />
            </button>
            <button type="button" className="hz-nav-btn" onClick={() => scrollToSection("contact-desk")}>
              <KineticText text={copy.nav.contact} />
            </button>
          </nav>

          <div className="hz-controls">
            <div className="hz-lang">
              <button type="button" className={lang === "en" ? "is-active" : ""} onClick={() => setLang("en")}>
                EN
              </button>
              <button type="button" className={lang === "th" ? "is-active" : ""} onClick={() => setLang("th")}>
                TH
              </button>
            </div>
            <button
              type="button"
              className="hz-menu-btn"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-label="Menu"
            >
              {mobileMenuOpen ? <X size={16} /> : <Menu size={16} />}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="hz-drawer">
            <button type="button" onClick={() => navigateTo("home")}>{copy.nav.home}</button>
            <button type="button" onClick={() => navigateTo("tshirt")}>{copy.nav.shop}</button>
            <button type="button" onClick={() => navigateTo("web")}>{copy.nav.web}</button>
            <button type="button" onClick={() => navigateTo("digital")}>{copy.nav.digital}</button>
            <button type="button" onClick={openCreatorProfile}>{copy.nav.creator}</button>
            <button type="button" onClick={() => scrollToSection("contact-desk")}>{copy.nav.contact}</button>
          </div>
        )}
      </header>

      <main key={activePage} className="hz-main hz-view-enter">
        {activePage === "home" && (
          <>
            <section className="hz-hero-section">
              <div className="hz-container hz-hero-grid" style={{ paddingLeft: 0, paddingRight: 0 }}>
                <div className="hz-hero-left">
                  <div>
                    <div className="hz-eyebrow">
                      <span className="hz-eyebrow-dot" />
                      {copy.hero.eyebrow}
                    </div>
                    <h1 className="hz-hero-title">
                      <KineticText text={copy.hero.headline} staggerMs={14} maxDelayMs={240} />
                    </h1>
                    <p className="hz-hero-sub">{copy.hero.sub}</p>
                  </div>
                  <div className="hz-hero-actions">
                    <button type="button" className="hz-btn-primary" onClick={() => navigateTo("tshirt")}>
                      <KineticText text={copy.hero.ctaPrimary} />
                      <ArrowRight size={16} color="#D4AF37" />
                    </button>
                    <button type="button" className="hz-btn-outline" onClick={() => navigateTo("web")}>
                      <KineticText text={copy.hero.ctaSecondary} />
                      <ArrowUpRight size={16} />
                    </button>
                  </div>
                </div>
                <div className="hz-hero-right">
                  <div className="hz-plate-top">
                    <span>{copy.hero.captionLeft}</span>
                    <span>01/03</span>
                  </div>
                  <HerzesHeroTearCard lang={lang} />
                    <HerzesLogoImage src={LOGO_SRC} alt="HERZES Emblem" animateAngles />
                  </div>
                  <div className="hz-plate-bottom">
                    <span>{copy.hero.captionRight}</span>
                    <span style={{ color: "#9E7B1E", fontWeight: 600 }}>SHOP • WEB • DIGITAL</span>
                  </div>
                </div>
              </div>
            </section>

            <section>
              <div className="hz-container hz-section-head">
                <div>
                  <div className="hz-kicker">{copy.pillars.eyebrow}</div>
                  <h2 className="hz-section-title">{copy.pillars.title}</h2>
                </div>
                <div style={{ fontSize: 11, letterSpacing: "0.18em", opacity: 0.55 }}>01 — 03</div>
              </div>
              <div className="hz-container hz-pillars-grid" style={{ paddingLeft: 0, paddingRight: 0 }}>
                {[
                  { data: copy.pillars.p1, page: "tshirt" },
                  { data: copy.pillars.p2, page: "web" },
                  { data: copy.pillars.p3, page: "digital" },
                ].map(({ data, page }) => (
                  <article key={data.num} className="hz-pillar-card" onClick={() => navigateTo(page)}>
                    <div>
                      <div className="hz-pillar-top">
                        <span className="hz-pillar-num">{data.num}</span>
                        <span className="hz-pillar-tag">{data.tag}</span>
                      </div>
                      <h3 className="hz-pillar-title">
                        <KineticText text={data.name} />
                      </h3>
                      <p className="hz-pillar-desc">{data.desc}</p>
                    </div>
                    <div className="hz-pillar-cta">
                      <KineticText text={data.cta} />
                      <ArrowRight size={16} />
                    </div>
                  </article>
                ))}
              </div>
            </section>

            <HerzesTearReveal lang={lang} />

            <section id="contact-desk" className="hz-contact-section">
              <div className="hz-container hz-contact-grid" style={{ paddingLeft: 0, paddingRight: 0 }}>
                <div className="hz-contact-left">
                  <div className="hz-kicker">{copy.contact.eyebrow}</div>
                  <h2 className="hz-section-title">{copy.contact.title}</h2>
                  <p className="hz-hero-sub" style={{ marginTop: 14 }}>{copy.contact.sub}</p>
                  <div className="hz-contact-meta">
                    <span>
                      <Globe size={14} color="#D4AF37" style={{ verticalAlign: "-2px", marginRight: 6 }} />
                      {copy.contact.tz}
                    </span>
                    <span>
                      <Clock size={14} color="#D4AF37" style={{ verticalAlign: "-2px", marginRight: 6 }} />
                      {copy.contact.sla}
                    </span>
                  </div>
                </div>
                <div>
                  <div className="hz-contact-row">
                    <a
                      href="mailto:shopherzes@gmail.com"
                      style={{ display: "inline-flex", alignItems: "center", gap: 10, color: "inherit", textDecoration: "none", fontWeight: 500 }}
                    >
                      <Mail size={16} />
                      <KineticText text="shopherzes@gmail.com" />
                    </a>
                    <button type="button" className="hz-copy-btn" onClick={handleCopyEmail}>
                      {copiedEmail ? <><Check size={14} />{copy.contact.copied}</> : copy.contact.copy}
                    </button>
                  </div>
                  <a href="https://wa.me/66993984272" target="_blank" rel="noreferrer" className="hz-contact-row">
                    <span style={{ display: "inline-flex", alignItems: "center", gap: 10, fontWeight: 500 }}>
                      <MessageCircle size={16} />
                      <KineticText text="WhatsApp — +66 99-398-4272" />
                    </span>
                    <ArrowUpRight size={16} />
                  </a>
                  <a href="https://www.instagram.com/luk__yaaa__/" target="_blank" rel="noreferrer" className="hz-contact-row">
                    <span style={{ display: "inline-flex", alignItems: "center", gap: 10, fontWeight: 500 }}>
                      <Instagram size={16} />
                      <KineticText text="Instagram — @luk__yaaa__" />
                    </span>
                    <ArrowUpRight size={16} />
                  </a>
                </div>
              </div>
            </section>

            <section id="creator-index" className="hz-container hz-creator-wrap">
              <button type="button" className="hz-creator-toggle" onClick={() => setCreatorOpen((v) => !v)}>
                <span style={{ display: "inline-flex", alignItems: "center", gap: 10 }}>
                  <User size={16} color="#D4AF37" />
                  <KineticText text={creatorOpen ? copy.creator.toggleClose : copy.creator.toggleOpen} />
                </span>
                {creatorOpen ? <Minus size={16} /> : <Plus size={16} />}
              </button>
              {creatorOpen && (
                <div className="hz-creator-panel">
                  <div className="hz-creator-col">
                    <div style={{ display: "flex", gap: 12, alignItems: "center", marginBottom: 12 }}>
                      <img
                        src="/enjoyjune.jpg"
                        alt={copy.creator.name}
                        style={{ width: 56, height: 56, objectFit: "cover", border: "1px solid rgba(11,31,64,0.2)" }}
                      />
                      <div>
                        <div className="hz-kicker">{copy.creator.role}</div>
                        <h3 className="hz-pillar-title" style={{ fontSize: 24, margin: 0 }}>{copy.creator.name}</h3>
                      </div>
                    </div>
                    <p className="hz-pillar-desc">{copy.creator.bio}</p>
                  </div>
                  <div className="hz-creator-col">
                    <div className="hz-pillar-tag" style={{ marginBottom: 12 }}>
                      <GraduationCap size={14} color="#D4AF37" style={{ verticalAlign: "-2px", marginRight: 6 }} />
                      {copy.creator.eduLabel}
                    </div>
                    <div style={{ fontWeight: 600, fontSize: 14 }}>{copy.creator.degree}</div>
                    <div style={{ fontSize: 13, opacity: 0.78, marginTop: 4 }}>{copy.creator.track}</div>
                    <div style={{ fontSize: 13, opacity: 0.65, marginTop: 10 }}>{copy.creator.school}</div>
                  </div>
                  <div className="hz-creator-col">
                    <div className="hz-pillar-tag" style={{ marginBottom: 12 }}>
                      <Briefcase size={14} color="#D4AF37" style={{ verticalAlign: "-2px", marginRight: 6 }} />
                      {copy.creator.expLabel}
                    </div>
                    <div style={{ marginBottom: 14 }}>
                      <div style={{ fontWeight: 600, fontSize: 14 }}>{copy.creator.exp1}</div>
                      <div style={{ fontSize: 13, opacity: 0.68 }}>{copy.creator.exp1Sub}</div>
                    </div>
                    <div>
                      <div style={{ fontWeight: 600, fontSize: 14 }}>{copy.creator.exp2}</div>
                      <div style={{ fontSize: 13, opacity: 0.68 }}>{copy.creator.exp2Sub}</div>
                    </div>
                  </div>
                </div>
              )}
            </section>
          </>
        )}

        {activePage === "tshirt" && <HerzesTshirtPage lang={lang} onNavigate={navigateTo} />}
        {activePage === "web" && <HerzesWebPage lang={lang} onNavigate={navigateTo} />}
        {activePage === "digital" && <HerzesDigitalPage lang={lang} onNavigate={navigateTo} />}
      </main>

      <footer className="hz-footer">
        <div className="hz-container hz-footer-inner">
          <div style={{ display: "inline-flex", alignItems: "center", gap: "10px", minWidth: 0 }}>
            <span
              style={{
                display: "inline-block",
                width: "24px",
                height: "24px",
                minWidth: "24px",
                maxWidth: "24px",
                minHeight: "24px",
                maxHeight: "24px",
                overflow: "hidden",
                borderRadius: "50%",
                flexShrink: 0,
              }}
            >
              <img
                src={LOGO_SRC}
                alt="HERZES"
                width={24}
                height={24}
                style={{
                  display: "block",
                  width: "24px",
                  height: "24px",
                  maxWidth: "none",
                  objectFit: "cover",
                }}
              />
            </span>
            <span className="hz-brand-title" style={{ fontSize: "20px", lineHeight: 1 }}>
              HERZES
            </span>
            <span style={{ color: "#D4AF37" }}>/</span>
            <span style={{ fontSize: "10px", letterSpacing: "0.2em", opacity: 0.72, whiteSpace: "nowrap" }}>
              SHOP • WEB • DIGITAL
            </span>
          </div>
          <div style={{ fontSize: "11px", opacity: 0.72 }}>
            &copy; {new Date().getFullYear()} {copy.brand}. {copy.footer} — Supached Chailert
          </div>
        </div>
      </footer>
    </div>
  );
}

import React, { useState, useEffect } from "react";
import {
  ArrowRight, ArrowUpRight, Check, Clock, Globe, Mail, MessageCircle,
  Instagram, Menu, X, User, GraduationCap, Briefcase, Minus, Plus,
} from "lucide-react";
import "./App.css";
import { KineticText, HerzesLogoImage, LOGO_SRC } from "./HerzesBrandMarks";
import HerzesTshirtPage from "./HerzesTshirtPage";
import HerzesWebPage from "./HerzesWebPage";
import HerzesDigitalPage from "./HerzesDigitalPage";

export default function App() {
  const [lang, setLang] = useState("en");
  const [activePage, setActivePage] = useState("home");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [creatorOpen, setCreatorOpen] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  useEffect(() => {
    document.title = "HERZES — Editorial Flagship";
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
      brand: "HERZES", indexMeta: "US & EU EDITION",
      nav: { home: "Index", shop: "Herzes Shop", web: "Herzes Web", digital: "Digital", creator: "Creator", contact: "Contact" },
      hero: {
        eyebrow: "ISSUE 01 — INTERNATIONAL BRAND & SYSTEMS HOUSE",
        headline: "Quietly authoritative craft across apparel, software, and digital goods.",
        sub: "Engineered in Bangkok for clients and collectors across the United States and Europe. Three disciplined pillars under one house mark.",
        ctaPrimary: "Explore Herzes Shop", ctaSecondary: "View Web Engineering",
        captionLeft: "FIG. 01 — CLASSIC NAVY & CHAMPAGNE GOLD", captionRight: "HERZES ARCHIVE",
      },
      pillars: {
        eyebrow: "THREE PILLARS", title: "Selected Divisions",
        p1: { num: "01", name: "Herzes Shop", tag: "POD APPAREL • ETSY × PRINTIFY", desc: "300 DPI graphic t-shirts with dual-tone garment previews in ivory white and classic navy.", cta: "Enter Shop" },
        p2: { num: "02", name: "Herzes Web", tag: "FULL-STACK • ERP & COMMERCE", desc: "Production web applications, rental ERP suites, grant portals, and API-driven storefronts.", cta: "View Case Studies" },
        p3: { num: "03", name: "Herzes Digital", tag: "TEMPLATES • PRINTABLES", desc: "Structured digital archive for UI layouts, math worksheets, and operational kits.", cta: "Open Archive" },
      },
      contact: { eyebrow: "DIRECT INQUIRIES", title: "Commission & Trade Desk", sub: "Direct communication for US & European partners, custom web builds, and wholesale inquiries.", tz: "Bangkok (GMT+7)", sla: "Response < 24h", copy: "Copy", copied: "Copied" },
      creator: {
        toggleOpen: "Creator Dossier — Supached Chailert", toggleClose: "Close Creator Dossier",
        role: "Full-Stack Web Developer & Graphic Designer", name: "Supached Chailert", nameAlt: "ศุภเชษฐ ชัยเลิศ",
        bio: "Bridging software architecture and graphic design across HERZES — covering Herzes Shop, Herzes Web, and Herzes Digital Product.",
        eduLabel: "Education", degree: "B.Sc. Information Technology (IT)", track: "Business Intelligence Technology Track", school: "College of Computing, Khon Kaen University",
        expLabel: "Experience", exp1: "Programmer (Full-Time)", exp1Sub: "Web applications & enterprise information systems", exp2: "Creator @ HERZES", exp2Sub: "Herzes Shop, Herzes Web & Digital Archive",
      },
      footer: "All rights reserved.",
    },
    th: {
      brand: "HERZES", indexMeta: "ฉบับสากล US & EU",
      nav: { home: "หน้าหลัก", shop: "Herzes Shop", web: "Herzes Web", digital: "Digital", creator: "ผู้สร้าง", contact: "ติดต่อ" },
      hero: {
        eyebrow: "ฉบับที่ 01 — แบรนด์และระบบดิจิทัลระดับสากล",
        headline: "ความประณีตที่เรียบขรึม ทั้งเสื้อผ้า ระบบเว็บ และสินค้าดิจิทัล",
        sub: "พัฒนาจากกรุงเทพฯ เพื่อลูกค้าในสหรัฐอเมริกาและยุโรป รวม 3 แกนหลักไว้ภายใต้เอกลักษณ์เดียว",
        ctaPrimary: "เข้าสู่ Herzes Shop", ctaSecondary: "ดูผลงาน Herzes Web",
        captionLeft: "ภาพที่ 01 — กรมท่าคลาสสิกและทองแชมเปญ", captionRight: "คลังผลงาน HERZES",
      },
      pillars: {
        eyebrow: "3 แกนหลัก", title: "หมวดหมู่หลักของแบรนด์",
        p1: { num: "01", name: "Herzes Shop", tag: "เสื้อ POD • ETSY × PRINTIFY", desc: "ลายเสื้อ 300 DPI พร้อมพรีวิวสลับเสื้อสีขาวและสีกรมท่า", cta: "เข้าสู่ร้านเสื้อ" },
        p2: { num: "02", name: "Herzes Web", tag: "FULL-STACK • ERP & E-COMMERCE", desc: "ระบบเว็บที่ใช้งานจริง ทั้ง ERP ร้านเช่าชุด ระบบยื่นคำร้อง และอีคอมเมิร์ซ", cta: "ดูผลงานเว็บไซต์" },
        p3: { num: "03", name: "Herzes Digital", tag: "TEMPLATES • PRINTABLES", desc: "โครงสร้างสินค้าดิจิทัลสำหรับเทมเพลต ใบงาน และชุดคู่มือ", cta: "เปิดหน้า Digital" },
      },
      contact: { eyebrow: "ช่องทางติดต่อโดยตรง", title: "ติดต่อและสอบถามงาน", sub: "รองรับลูกค้าต่างประเทศ ติดต่อผ่านอีเมล WhatsApp หรือ Instagram ได้ทันที", tz: "กรุงเทพฯ (GMT+7)", sla: "ตอบกลับภายใน 24 ชม.", copy: "คัดลอก", copied: "คัดลอกแล้ว" },
      creator: {
        toggleOpen: "ข้อมูลผู้สร้าง — ศุภเชษฐ ชัยเลิศ", toggleClose: "ซ่อนข้อมูลผู้สร้าง",
        role: "นักพัฒนาเว็บไซต์และนักออกแบบกราฟิก", name: "ศุภเชษฐ ชัยเลิศ", nameAlt: "Supached Chailert",
        bio: "ดูแลทั้งงานพัฒนาระบบและกราฟิกภายใต้ HERZES ครบทั้ง Herzes Shop, Herzes Web และ Herzes Digital Product",
        eduLabel: "การศึกษา", degree: "วท.บ. เทคโนโลยีสารสนเทศ (IT)", track: "แขนงเทคโนโลยีสารสนเทศทางธุรกิจ (BI)", school: "วิทยาลัยการคอมพิวเตอร์ มหาวิทยาลัยขอนแก่น",
        expLabel: "ประสบการณ์", exp1: "Programmer (Full-Time)", exp1Sub: "พัฒนาระบบสารสนเทศและเว็บแอปพลิเคชัน", exp2: "Creator @ HERZES", exp2Sub: "ดูแล Herzes Shop, Herzes Web และ Digital Product",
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
            <KineticText text={copy.brand} as="span" variant="lift" className="hz-brand-title" />
            <span className="hz-brand-meta">{copy.indexMeta}</span>
          </button>

          <nav className="hz-nav">
            {[
              { id: "home", label: copy.nav.home },
              { id: "tshirt", label: copy.nav.shop },
              { id: "web", label: copy.nav.web },
              { id: "digital", label: copy.nav.digital },
            ].map((item) => (
              <button key={item.id} type="button" className={`hz-nav-btn ${activePage === item.id ? "is-active" : ""}`} onClick={() => navigateTo(item.id)}>
                <KineticText text={item.label} variant="lift" />
              </button>
            ))}
            <button type="button" className="hz-nav-btn" onClick={openCreatorProfile}><KineticText text={copy.nav.creator} variant="lift" /></button>
            <button type="button" className="hz-nav-btn" onClick={() => scrollToSection("contact-desk")}><KineticText text={copy.nav.contact} variant="lift" /></button>
          </nav>

          <div className="hz-controls">
            <div className="hz-lang">
              <button type="button" className={lang === "en" ? "is-active" : ""} onClick={() => setLang("en")}>EN</button>
              <button type="button" className={lang === "th" ? "is-active" : ""} onClick={() => setLang("th")}>TH</button>
            </div>
            <button type="button" className="hz-menu-btn" onClick={() => setMobileMenuOpen((v) => !v)} aria-label="Menu">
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
                    <div className="hz-eyebrow"><span className="hz-eyebrow-dot" />{copy.hero.eyebrow}</div>
                    <h1 className="hz-hero-title"><KineticText text={copy.hero.headline} variant="lift" staggerMs={12} maxDelayMs={240} /></h1>
                    <p className="hz-hero-sub">{copy.hero.sub}</p>
                  </div>
                  <div className="hz-hero-actions">
                    <button type="button" className="hz-btn-primary" onClick={() => navigateTo("tshirt")}>
                      <KineticText text={copy.hero.ctaPrimary} variant="lift" />
                      <ArrowRight size={16} color="#D4AF37" />
                    </button>
                    <button type="button" className="hz-btn-outline" onClick={() => navigateTo("web")}>
                      <KineticText text={copy.hero.ctaSecondary} variant="lift" />
                      <ArrowUpRight size={16} />
                    </button>
                  </div>
                </div>
                <div className="hz-hero-right">
                  <div className="hz-plate-top"><span>{copy.hero.captionLeft}</span><span>01/03</span></div>
                  <div className="hz-plate-box"><HerzesLogoImage src={LOGO_SRC} alt="HERZES Emblem" /></div>
                  <div className="hz-plate-bottom"><span>{copy.hero.captionRight}</span><span style={{ color: "#D4AF37" }}>SHOP • WEB • DIGITAL</span></div>
                </div>
              </div>
            </section>

            <section>
              <div className="hz-container hz-section-head">
                <div><div className="hz-kicker">{copy.pillars.eyebrow}</div><h2 className="hz-section-title">{copy.pillars.title}</h2></div>
                <div style={{ fontSize: 11, letterSpacing: "0.18em", opacity: 0.55 }}>01 — 03 INDEX</div>
              </div>
              <div className="hz-container hz-pillars-grid" style={{ paddingLeft: 0, paddingRight: 0 }}>
                {[
                  { data: copy.pillars.p1, page: "tshirt" },
                  { data: copy.pillars.p2, page: "web" },
                  { data: copy.pillars.p3, page: "digital" },
                ].map(({ data, page }) => (
                  <article key={data.num} className="hz-pillar-card" onClick={() => navigateTo(page)}>
                    <div>
                      <div className="hz-pillar-top"><span className="hz-pillar-num">{data.num}</span><span className="hz-pillar-tag">{data.tag}</span></div>
                      <h3 className="hz-pillar-title"><KineticText text={data.name} variant="sweep" /></h3>
                      <p className="hz-pillar-desc">{data.desc}</p>
                    </div>
                    <div className="hz-pillar-cta"><span>{data.cta}</span><ArrowRight size={16} /></div>
                  </article>
                ))}
              </div>
            </section>

            <section id="contact-desk" className="hz-contact-section">
              <div className="hz-container hz-contact-grid" style={{ paddingLeft: 0, paddingRight: 0 }}>
                <div className="hz-contact-left">
                  <div className="hz-kicker">{copy.contact.eyebrow}</div>
                  <h2 className="hz-section-title">{copy.contact.title}</h2>
                  <p className="hz-hero-sub" style={{ marginTop: 14 }}>{copy.contact.sub}</p>
                  <div className="hz-contact-meta">
                    <span><Globe size={14} color="#D4AF37" style={{ verticalAlign: "-2px", marginRight: 6 }} />{copy.contact.tz}</span>
                    <span><Clock size={14} color="#D4AF37" style={{ verticalAlign: "-2px", marginRight: 6 }} />{copy.contact.sla}</span>
                  </div>
                </div>
                <div>
                  <div className="hz-contact-row">
                    <a href="mailto:shopherzes@gmail.com" style={{ display: "inline-flex", alignItems: "center", gap: 10, color: "inherit", textDecoration: "none", fontWeight: 500 }}>
                      <Mail size={16} /> shopherzes@gmail.com
                    </a>
                    <button type="button" className="hz-copy-btn" onClick={handleCopyEmail}>
                      {copiedEmail ? <><Check size={14} />{copy.contact.copied}</> : copy.contact.copy}
                    </button>
                  </div>
                  <a href="https://wa.me/66993984272" target="_blank" rel="noreferrer" className="hz-contact-row">
                    <span style={{ display: "inline-flex", alignItems: "center", gap: 10, fontWeight: 500 }}><MessageCircle size={16} /> WhatsApp — +66 99-398-4272</span>
                    <ArrowUpRight size={16} />
                  </a>
                  <a href="https://www.instagram.com/luk__yaaa__/" target="_blank" rel="noreferrer" className="hz-contact-row">
                    <span style={{ display: "inline-flex", alignItems: "center", gap: 10, fontWeight: 500 }}><Instagram size={16} /> Instagram — @luk__yaaa__</span>
                    <ArrowUpRight size={16} />
                  </a>
                </div>
              </div>
            </section>

            <section id="creator-index" className="hz-container hz-creator-wrap">
              <button type="button" className="hz-creator-toggle" onClick={() => setCreatorOpen((v) => !v)}>
                <span style={{ display: "inline-flex", alignItems: "center", gap: 10 }}><User size={16} color="#D4AF37" />{creatorOpen ? copy.creator.toggleClose : copy.creator.toggleOpen}</span>
                {creatorOpen ? <Minus size={16} /> : <Plus size={16} />}
              </button>
              {creatorOpen && (
                <div className="hz-creator-panel">
                  <div className="hz-creator-col">
                    <div style={{ display: "flex", gap: 12, alignItems: "center", marginBottom: 12 }}>
                      <img src="/enjoyjune.jpg" alt={copy.creator.name} style={{ width: 56, height: 56, objectFit: "cover", border: "1px solid rgba(11,31,64,0.2)" }} />
                      <div><div className="hz-kicker">{copy.creator.role}</div><h3 className="hz-pillar-title" style={{ fontSize: 24, margin: 0 }}>{copy.creator.name}</h3></div>
                    </div>
                    <p className="hz-pillar-desc">{copy.creator.bio}</p>
                  </div>
                  <div className="hz-creator-col">
                    <div className="hz-pillar-tag" style={{ marginBottom: 12 }}><GraduationCap size={14} color="#D4AF37" style={{ verticalAlign: "-2px", marginRight: 6 }} />{copy.creator.eduLabel}</div>
                    <div style={{ fontWeight: 600, fontSize: 14 }}>{copy.creator.degree}</div>
                    <div style={{ fontSize: 13, opacity: 0.78, marginTop: 4 }}>{copy.creator.track}</div>
                    <div style={{ fontSize: 13, opacity: 0.65, marginTop: 10 }}>{copy.creator.school}</div>
                  </div>
                  <div className="hz-creator-col">
                    <div className="hz-pillar-tag" style={{ marginBottom: 12 }}><Briefcase size={14} color="#D4AF37" style={{ verticalAlign: "-2px", marginRight: 6 }} />{copy.creator.expLabel}</div>
                    <div style={{ marginBottom: 14 }}><div style={{ fontWeight: 600, fontSize: 14 }}>{copy.creator.exp1}</div><div style={{ fontSize: 13, opacity: 0.68 }}>{copy.creator.exp1Sub}</div></div>
                    <div><div style={{ fontWeight: 600, fontSize: 14 }}>{copy.creator.exp2}</div><div style={{ fontSize: 13, opacity: 0.68 }}>{copy.creator.exp2Sub}</div></div>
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
            <span
              style={{
                fontSize: "10px",
                letterSpacing: "0.2em",
                opacity: 0.7,
                whiteSpace: "nowrap",
              }}
            >
              SHOP • WEB • DIGITAL
            </span>
          </div>
          <div style={{ fontSize: "11px", opacity: 0.7 }}>
            &copy; {new Date().getFullYear()} {copy.brand}. {copy.footer} — Supached Chailert
          </div>
        </div>
      </footer>
    </div>
  );
}

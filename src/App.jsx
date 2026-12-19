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
  ExternalLink,
  Minus,
  Plus,
} from "lucide-react";

const LOGO_SRC = "/logo.jpeg";

function KineticText({ text, as: Tag = "span", variant = "lift", staggerMs = 16, maxDelayMs = 220, className = "" }) {
  const chars = Array.from(text);
  return (
    <Tag className={`hz-kinetic hz-kinetic--${variant} ${className}`} aria-label={text}>
      {chars.map((char, idx) => (
        <span
          key={idx}
          className="hz-kinetic__char"
          style={{
            "--hz-delay": `${Math.min(idx * staggerMs, maxDelayMs)}ms`,
            width: char === " " ? "0.28em" : undefined,
          }}
        >
          {char === " " ? "\u00A0" : char}
        </span>
      ))}
    </Tag>
  );
}

function HerzesLogoImage({ src = LOGO_SRC, alt = "HERZES", className = "" }) {
  return (
    <img
      src={src}
      alt={alt}
      className={className}
      onError={(e) => {
        if (e.currentTarget.dataset.fallback) return;
        e.currentTarget.dataset.fallback = "1";
        e.currentTarget.src = LOGO_SRC;
      }}
    />
  );
}

function GarmentSilhouette({ variant = "white" }) {
  const isNavy = variant === "navy";
  return (
    <svg viewBox="0 0 320 350" className="w-56 h-60" aria-hidden="true">
      <path
        d="M105 32 L128 24 Q160 44 192 24 L215 32 L292 78 L264 132 L232 114 L232 322 Q160 330 88 322 L88 114 L56 132 L28 78 Z"
        fill={isNavy ? "#0B1F40" : "#FDFBF7"}
        stroke={isNavy ? "#D4AF37" : "#0B1F40"}
        strokeOpacity={isNavy ? "0.45" : "0.22"}
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
    </svg>
  );
}

const webProjects = [
  {
    id: 1,
    code: "WEB / 01",
    year: "2025",
    title: { th: "ระบบบริหารจัดการร้านชุดและเครื่องประดับ (ERP)", en: "Boutique & Jewelry Rental ERP System" },
    description: {
      th: [
        "ระบบจัดการสต็อกสินค้า ติดตามออเดอร์เช่าชุด ตัดชุด และออกใบเสร็จรับเงิน PDF อัตโนมัติ",
        "แดชบอร์ดสรุปรายรับ-รายจ่าย รายเดือนและรายปี พร้อมกราฟวิเคราะห์ยอดขาย",
      ],
      en: [
        "Comprehensive inventory tracking for garment rentals, tailoring orders, and automated PDF receipts.",
        "Financial dashboard visualizing monthly and annual revenue-expense analytics.",
      ],
    },
    tech: ["Laravel", "PHP", "Bootstrap", "MySQL", "Chart.js"],
    link: "https://bitit0367.cpkkuhost.com",
    images: ["/one1.png", "/one3.png", "/one44.png", "/one55.png", "/one66.png", "/one777.png", "/one878.png"],
  },
  {
    id: 2,
    code: "WEB / 02",
    year: "2025",
    title: { th: "ระบบยื่นขอรับเงินสนับสนุนเกษตรกรชาวสวนยาง (กยท. ขอนแก่น)", en: "Rubber Farmer Grant Portal (RAOT Khon Kaen)" },
    description: {
      th: [
        "แพลตฟอร์มยื่นแบบฟอร์มออนไลน์ แนบเอกสาร และติดตามสถานะคำขอแบบเรียลไทม์",
        "ระบบตรวจสอบและอนุมัติโครงการสำหรับเจ้าหน้าที่ พร้อมส่งออกเอกสาร PDF",
      ],
      en: [
        "Online grant application portal with document uploads and real-time status tracking.",
        "Administrative review and approval workflow with instant PDF report generation.",
      ],
    },
    tech: ["Laravel", "PHP", "Bootstrap", "MySQL"],
    link: "",
    images: ["/15.png"],
  },
  {
    id: 3,
    code: "WEB / 03",
    year: "2025",
    title: { th: "แพลตฟอร์มร้านค้าออนไลน์ (E-Commerce Storefront)", en: "Modern Full-Stack E-Commerce Platform" },
    description: {
      th: [
        "พัฒนาระบบหน้าร้านและ RESTful API สำหรับจัดการสินค้า ตะกร้า และคำสั่งซื้อ",
        "ยืนยันตัวตนด้วย JWT Token พร้อมระบบออกใบเสร็จรับเงินอัตโนมัติ",
      ],
      en: [
        "Full-stack storefront and RESTful API managing product catalogs, carts, and orders.",
        "Secured with JWT authentication and automated PDF invoice generation.",
      ],
    },
    tech: ["React.js", "Node.js", "Express.js", "MySQL", "Prisma ORM"],
    link: "https://ecom-shop-user.vercel.app/",
    images: ["/16.png", "/17.png", "/18.png", "/20.png", "/21.png", "/22.png"],
  },
  {
    id: 4,
    code: "WEB / 04",
    year: "2024",
    title: { th: "แพลตฟอร์มบทความและบล็อกออนไลน์ (Publishing Platform)", en: "Editorial Blog & Publishing Platform" },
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
    images: ["/joyta1.png", "/joyta2.png", "/joyta3.png"],
  },
];

const tshirtDesigns = [
  {
    id: "wanderlust-grace",
    code: "HZ-001",
    edition: "EDITION 01",
    title: { th: "Wanderlust & Grace — Silhouette Edition", en: "Wanderlust & Grace — Silhouette Edition" },
    subtitle: {
      th: "ลายผู้หญิงเดินหันข้างพร้อมเงาซ้อน 2 เฉดสี ไฟล์พิมพ์ 300 DPI",
      en: "Side-profile woman illustration with dual-tone shadow silhouette, 300 DPI print-ready.",
    },
    specs: ["Printify DTG 300 DPI", "100% Ring-Spun Cotton", "White & Navy Editions"],
    artworkImg: "/design-wanderlust.png",
    etsyUrl: "",
    defaultGarment: "white",
  },
  {
    id: "herzes-emblem-tee",
    code: "HZ-002",
    edition: "EDITION 02",
    title: { th: "HERZES Crest — Signature Graphic Tee", en: "HERZES Crest — Signature Graphic Tee" },
    subtitle: {
      th: "ลายตราประทับซิลูเอต HERZES โทนกรมท่าและทองแชมเปญ",
      en: "Signature HERZES crest graphic in classic navy and champagne gold tones.",
    },
    specs: ["Printify DTG 300 DPI", "Unisex Classic Fit", "Etsy POD Edition"],
    artworkImg: LOGO_SRC,
    etsyUrl: "",
    defaultGarment: "navy",
  },
  {
    id: "upcoming-collection-03",
    code: "HZ-003",
    edition: "DROP 03",
    title: { th: "Graphic Series — Drop 03", en: "Graphic Series — Drop 03" },
    subtitle: {
      th: "พื้นที่สำหรับลายกราฟิกชุดถัดไป เตรียมอัปโหลดและใส่ลิงก์ Etsy",
      en: "Reserved slot for upcoming graphic design release prepared for Etsy.",
    },
    specs: ["300 DPI Transparent PNG", "Printify Fulfillment", "Coming Soon"],
    artworkImg: null,
    etsyUrl: "",
    defaultGarment: "white",
  },
];

const digitalMockups = [
  {
    id: "dig-01",
    code: "DIG / 01",
    category: { th: "TEMPLATES", en: "TEMPLATES" },
    title: { th: "UI & Layout Template Pack (Mockup)", en: "UI & Layout Template Pack (Mockup)" },
    desc: { th: "ตัวอย่างการ์ดสำหรับวางเทมเพลตหน้าเว็บหรือเลย์เอาต์", en: "Placeholder module for editorial web layouts and ready-to-deploy UI systems." },
    tags: ["Mockup Preview", "Templates", "Coming Soon"],
    actionUrl: "",
  },
  {
    id: "dig-02",
    code: "DIG / 02",
    category: { th: "WORKSHEETS", en: "WORKSHEETS" },
    title: { th: "Printable Learning & Math Sheets (Mockup)", en: "Printable Learning & Math Sheets (Mockup)" },
    desc: { th: "ตัวอย่างการ์ดสำหรับวางชุดใบงาน PDF หรือสื่อการเรียนรู้", en: "Placeholder module for printable PDF math worksheets and structured study packs." },
    tags: ["Mockup Preview", "Printable PDF", "Coming Soon"],
    actionUrl: "",
  },
  {
    id: "dig-03",
    code: "DIG / 03",
    category: { th: "GUIDES & TOOLS", en: "GUIDES & TOOLS" },
    title: { th: "Digital Guides & Prompt Kits (Mockup)", en: "Digital Guides & Prompt Kits (Mockup)" },
    desc: { th: "ตัวอย่างการ์ดสำหรับวางคู่มือดิจิทัล เช็กลิสต์ หรือชุดเครื่องมือ", en: "Placeholder module for editorial guides, operational checklists, and workflow kits." },
    tags: ["Mockup Preview", "Digital Kit", "Coming Soon"],
    actionUrl: "",
  },
];

export default function App() {
  const [lang, setLang] = useState("en");
  const [activePage, setActivePage] = useState("home");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [creatorOpen, setCreatorOpen] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [garmentColors, setGarmentColors] = useState({
    "wanderlust-grace": "white",
    "herzes-emblem-tee": "navy",
    "upcoming-collection-03": "white",
  });
  const [carouselIdx, setCarouselIdx] = useState({});
  const [activeProjectModal, setActiveProjectModal] = useState(null);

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

  const stepCarousel = (id, total, delta) => {
    setCarouselIdx((prev) => ({
      ...prev,
      [id]: ((prev[id] || 0) + delta + total) % total,
    }));
  };

  const copy = {
    en: {
      brand: "HERZES",
      indexMeta: "US & EU EDITION",
      nav: { home: "Index", shop: "Herzes Shop", web: "Herzes Web", digital: "Digital", creator: "Creator", contact: "Contact" },
      hero: {
        eyebrow: "ISSUE 01 — INTERNATIONAL BRAND & SYSTEMS HOUSE",
        headline: "Quietly authoritative craft across apparel, software, and digital goods.",
        sub: "Engineered in Bangkok for clients and collectors across the United States and Europe. Three disciplined pillars under one house mark.",
        ctaPrimary: "Explore Herzes Shop",
        ctaSecondary: "View Web Engineering",
        captionLeft: "FIG. 01 — CLASSIC NAVY & CHAMPAGNE GOLD",
        captionRight: "HERZES ARCHIVE",
      },
      pillars: {
        eyebrow: "THREE PILLARS",
        title: "Selected Divisions",
        p1: { num: "01", name: "Herzes Shop", tag: "POD APPAREL • ETSY × PRINTIFY", desc: "300 DPI graphic t-shirts with dual-tone garment previews in ivory white and classic navy.", cta: "Enter Shop" },
        p2: { num: "02", name: "Herzes Web", tag: "FULL-STACK • ERP & COMMERCE", desc: "Production web applications, rental ERP suites, grant portals, and API-driven storefronts.", cta: "View Case Studies" },
        p3: { num: "03", name: "Herzes Digital", tag: "TEMPLATES • PRINTABLES", desc: "Structured digital archive for UI layouts, math worksheets, and operational kits.", cta: "Open Archive" },
      },
      shop: { back: "Return to Index", eyebrow: "DIVISION 01 / PRINT-ON-DEMAND", title: "Herzes Shop", sub: "Original 300 DPI graphic editions fulfilled via Printify for Etsy.", white: "White", navy: "Navy", buy: "Acquire on Etsy", pending: "Etsy Listing Pending", slot: "Upcoming Drop\n300 DPI" },
      web: { back: "Return to Index", eyebrow: "DIVISION 02 / WEB ENGINEERING", title: "Herzes Web", sub: "Selected full-stack systems, enterprise portals, and commerce platforms shipped to production.", live: "Live Deployment", inspect: "Inspect Dossier" },
      digital: { back: "Return to Index", eyebrow: "DIVISION 03 / DIGITAL ARCHIVE", title: "Herzes Digital Product", sub: "Editorial mockup index reserved for downloadable templates, printable worksheets, and kits.", pending: "Binding Pending", open: "Open Asset" },
      contact: { eyebrow: "DIRECT INQUIRIES", title: "Commission & Trade Desk", sub: "Direct communication for US & European partners, custom web builds, and wholesale inquiries.", tz: "Bangkok (GMT+7)", sla: "Response < 24h", copy: "Copy", copied: "Copied" },
      creator: {
        toggleOpen: "Creator Dossier — Supached Chailert",
        toggleClose: "Close Creator Dossier",
        role: "Full-Stack Web Developer & Graphic Designer",
        name: "Supached Chailert",
        nameAlt: "ศุภเชษฐ ชัยเลิศ",
        bio: "Bridging software architecture and graphic design across HERZES — covering Herzes Shop, Herzes Web, and Herzes Digital Product.",
        eduLabel: "Education",
        degree: "B.Sc. Information Technology (IT)",
        track: "Business Intelligence Technology Track",
        school: "College of Computing, Khon Kaen University",
        expLabel: "Experience",
        exp1: "Programmer (Full-Time)",
        exp1Sub: "Web applications & enterprise information systems",
        exp2: "Creator @ HERZES",
        exp2Sub: "Herzes Shop, Herzes Web & Digital Archive",
      },
      footer: "All rights reserved.",
    },
    th: {
      brand: "HERZES",
      indexMeta: "ฉบับสากล US & EU",
      nav: { home: "หน้าหลัก", shop: "Herzes Shop", web: "Herzes Web", digital: "Digital", creator: "ผู้สร้าง", contact: "ติดต่อ" },
      hero: {
        eyebrow: "ฉบับที่ 01 — แบรนด์และระบบดิจิทัลระดับสากล",
        headline: "ความประณีตที่เรียบขรึม ทั้งเสื้อผ้า ระบบเว็บ และสินค้าดิจิทัล",
        sub: "พัฒนาจากกรุงเทพฯ เพื่อลูกค้าในสหรัฐอเมริกาและยุโรป รวม 3 แกนหลักไว้ภายใต้เอกลักษณ์เดียว",
        ctaPrimary: "เข้าสู่ Herzes Shop",
        ctaSecondary: "ดูผลงาน Herzes Web",
        captionLeft: "ภาพที่ 01 — กรมท่าคลาสสิกและทองแชมเปญ",
        captionRight: "คลังผลงาน HERZES",
      },
      pillars: {
        eyebrow: "3 แกนหลัก",
        title: "หมวดหมู่หลักของแบรนด์",
        p1: { num: "01", name: "Herzes Shop", tag: "เสื้อ POD • ETSY × PRINTIFY", desc: "ลายเสื้อ 300 DPI พร้อมพรีวิวสลับเสื้อสีขาวและสีกรมท่า", cta: "เข้าสู่ร้านเสื้อ" },
        p2: { num: "02", name: "Herzes Web", tag: "FULL-STACK • ERP & E-COMMERCE", desc: "ระบบเว็บที่ใช้งานจริง ทั้ง ERP ร้านเช่าชุด ระบบยื่นคำร้อง และอีคอมเมิร์ซ", cta: "ดูผลงานเว็บไซต์" },
        p3: { num: "03", name: "Herzes Digital", tag: "TEMPLATES • PRINTABLES", desc: "โครงสร้างสินค้าดิจิทัลสำหรับเทมเพลต ใบงาน และชุดคู่มือ", cta: "เปิดหน้า Digital" },
      },
      shop: { back: "กลับหน้า Index", eyebrow: "หมวด 01 / PRINT-ON-DEMAND", title: "Herzes Shop", sub: "ผลงานลายเสื้อ 300 DPI สำหรับ Etsy ผ่าน Printify", white: "สีขาว", navy: "กรมท่า", buy: "สั่งซื้อบน Etsy", pending: "รอเชื่อมลิงก์ Etsy", slot: "ลายชุดถัดไป\n300 DPI" },
      web: { back: "กลับหน้า Index", eyebrow: "หมวด 02 / WEB ENGINEERING", title: "Herzes Web", sub: "รวมผลงานออกแบบและพัฒนาระบบเว็บไซต์ที่ใช้งานจริง", live: "เข้าชมเว็บจริง", inspect: "ดูรายละเอียด" },
      digital: { back: "กลับหน้า Index", eyebrow: "หมวด 03 / DIGITAL ARCHIVE", title: "Herzes Digital Product", sub: "หน้า Mockup สำหรับจัดหมวดหมู่สินค้าดิจิทัลก่อนผูกไฟล์หรือลิงก์จริง", pending: "รอผูกไฟล์ / ลิงก์", open: "เปิดดูสินค้า" },
      contact: { eyebrow: "ช่องทางติดต่อโดยตรง", title: "ติดต่อและสอบถามงาน", sub: "รองรับลูกค้าต่างประเทศ ติดต่อผ่านอีเมล WhatsApp หรือ Instagram ได้ทันที", tz: "กรุงเทพฯ (GMT+7)", sla: "ตอบกลับภายใน 24 ชม.", copy: "คัดลอก", copied: "คัดลอกแล้ว" },
      creator: {
        toggleOpen: "ข้อมูลผู้สร้าง — ศุภเชษฐ ชัยเลิศ",
        toggleClose: "ซ่อนข้อมูลผู้สร้าง",
        role: "นักพัฒนาเว็บไซต์และนักออกแบบกราฟิก",
        name: "ศุภเชษฐ ชัยเลิศ",
        nameAlt: "Supached Chailert",
        bio: "ดูแลทั้งงานพัฒนาระบบและกราฟิกภายใต้ HERZES ครบทั้ง Herzes Shop, Herzes Web และ Herzes Digital Product",
        eduLabel: "การศึกษา",
        degree: "วท.บ. เทคโนโลยีสารสนเทศ (IT)",
        track: "แขนงเทคโนโลยีสารสนเทศทางธุรกิจ (BI)",
        school: "วิทยาลัยการคอมพิวเตอร์ มหาวิทยาลัยขอนแก่น",
        expLabel: "ประสบการณ์",
        exp1: "Programmer (Full-Time)",
        exp1Sub: "พัฒนาระบบสารสนเทศและเว็บแอปพลิเคชัน",
        exp2: "Creator @ HERZES",
        exp2Sub: "ดูแล Herzes Shop, Herzes Web และ Digital Product",
      },
      footer: "สงวนลิขสิทธิ์",
    },
  }[lang];

  return (
    <div className="min-h-screen flex flex-col bg-[#FBF8F3] text-[#0B1F40] selection:bg-[#0B1F40] selection:text-[#D4AF37]">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;0,700;1,400&family=Noto+Sans+Thai:wght@300;400;500;600;700&family=Plus+Jakarta+Sans:wght@300;400;500;600;700&display=swap');
        .font-editorial { font-family: 'Cormorant Garamond', Georgia, serif; }
        body { font-family: 'Plus Jakarta Sans', 'Noto Sans Thai', sans-serif; background-color: #FBF8F3; color: #0B1F40; }
        .hz-kinetic { display: inline-flex; flex-wrap: wrap; align-items: baseline; position: relative; }
        .hz-kinetic__char { display: inline-block; transition: transform 380ms cubic-bezier(0.22, 1, 0.36, 1) var(--hz-delay, 0ms), color 260ms ease var(--hz-delay, 0ms); will-change: transform; }
        .group:hover .hz-kinetic--lift .hz-kinetic__char, button:hover .hz-kinetic--lift .hz-kinetic__char, a:hover .hz-kinetic--lift .hz-kinetic__char { transform: translateY(-2.5px) skewX(-2deg); }
        .group:hover .hz-kinetic--kerning .hz-kinetic__char, button:hover .hz-kinetic--kerning .hz-kinetic__char { transform: translateY(-1.5px); letter-spacing: 0.04em; }
        .hz-kinetic--sweep { padding-bottom: 2px; }
        .hz-kinetic--sweep::after { content: ""; position: absolute; left: 0; right: 0; bottom: 0; height: 1px; background: linear-gradient(90deg, #D4AF37, #0B1F40 70%, transparent); transform: scaleX(0); transform-origin: left center; transition: transform 420ms cubic-bezier(0.22, 1, 0.36, 1); }
        .group:hover .hz-kinetic--sweep::after, button:hover .hz-kinetic--sweep::after, a:hover .hz-kinetic--sweep::after { transform: scaleX(1); }
        .hz-btn-sweep { position: relative; overflow: hidden; }
        .hz-btn-sweep::after { content: ""; position: absolute; left: 0; right: 0; bottom: 0; height: 2px; background-color: #D4AF37; transform: scaleX(0); transform-origin: left center; transition: transform 360ms cubic-bezier(0.22, 1, 0.36, 1); }
        .hz-btn-sweep:hover::after { transform: scaleX(1); }
        @keyframes hzViewEnter { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: translateY(0); } }
        .hz-view-enter { animation: hzViewEnter 420ms cubic-bezier(0.22, 1, 0.36, 1) both; }
      `}</style>

      <header className="sticky top-0 z-40 bg-[#FBF8F3]/95 backdrop-blur-sm border-b border-[#0B1F40]/15">
        <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12 h-16 flex items-center justify-between">
          <button type="button" onClick={() => navigateTo("home")} className="flex items-center gap-3 text-left group">
            <HerzesLogoImage src={LOGO_SRC} alt="HERZES Emblem" className="w-8 h-8 object-cover" />
            <div className="flex items-baseline gap-2.5">
              <KineticText text={copy.brand} as="span" variant="kerning" className="font-editorial text-2xl font-semibold tracking-[0.2em] text-[#0B1F40]" />
              <span className="hidden sm:inline-block text-[10px] tracking-[0.22em] uppercase text-[#0B1F40]/55 border-l border-[#0B1F40]/20 pl-2.5">
                {copy.indexMeta}
              </span>
            </div>
          </button>

          <nav className="hidden lg:flex items-center gap-8 text-xs tracking-[0.14em] uppercase">
            {[
              { id: "home", label: copy.nav.home },
              { id: "tshirt", label: copy.nav.shop },
              { id: "web", label: copy.nav.web },
              { id: "digital", label: copy.nav.digital },
            ].map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => navigateTo(item.id)}
                className={`py-1 relative group ${
                  activePage === item.id
                    ? "text-[#0B1F40] font-semibold after:content-[''] after:absolute after:left-0 after:right-0 after:-bottom-[19px] after:h-[2px] after:bg-[#D4AF37]"
                    : "text-[#0B1F40]/65 hover:text-[#0B1F40]"
                }`}
              >
                <KineticText text={item.label} variant="lift" staggerMs={16} />
              </button>
            ))}
            <button type="button" onClick={openCreatorProfile} className="text-[#0B1F40]/65 hover:text-[#0B1F40] group">
              <KineticText text={copy.nav.creator} variant="lift" staggerMs={16} />
            </button>
            <button type="button" onClick={() => scrollToSection("contact-desk")} className="text-[#0B1F40]/65 hover:text-[#0B1F40] group">
              <KineticText text={copy.nav.contact} variant="lift" staggerMs={16} />
            </button>
          </nav>

          <div className="flex items-center gap-3">
            <div className="inline-flex border border-[#0B1F40]/25 text-[11px] tracking-[0.15em] uppercase">
              <button type="button" onClick={() => setLang("en")} className={`px-2.5 py-1 ${lang === "en" ? "bg-[#0B1F40] text-[#FBF8F3]" : "text-[#0B1F40]/70"}`}>EN</button>
              <button type="button" onClick={() => setLang("th")} className={`px-2.5 py-1 border-l border-[#0B1F40]/25 ${lang === "th" ? "bg-[#0B1F40] text-[#FBF8F3]" : "text-[#0B1F40]/70"}`}>TH</button>
            </div>
            <button type="button" onClick={() => setMobileMenuOpen((v) => !v)} className="lg:hidden p-1.5 border border-[#0B1F40]/25 text-[#0B1F40]">
              {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-[#0B1F40]/15 bg-[#FBF8F3] px-5 py-4 space-y-2 text-xs tracking-[0.14em] uppercase">
            <button type="button" onClick={() => navigateTo("home")} className="block w-full text-left py-2">{copy.nav.home}</button>
            <button type="button" onClick={() => navigateTo("tshirt")} className="block w-full text-left py-2">{copy.nav.shop}</button>
            <button type="button" onClick={() => navigateTo("web")} className="block w-full text-left py-2">{copy.nav.web}</button>
            <button type="button" onClick={() => navigateTo("digital")} className="block w-full text-left py-2">{copy.nav.digital}</button>
            <button type="button" onClick={openCreatorProfile} className="block w-full text-left py-2">{copy.nav.creator}</button>
            <button type="button" onClick={() => scrollToSection("contact-desk")} className="block w-full text-left py-2">{copy.nav.contact}</button>
          </div>
        )}
      </header>

      <main key={activePage} className="flex-grow hz-view-enter">
        {activePage === "home" && (
          <>
            <section className="border-b border-[#0B1F40]/15">
              <div className="max-w-[1380px] mx-auto grid grid-cols-1 lg:grid-cols-12">
                <div className="lg:col-span-7 px-5 sm:px-8 lg:px-12 py-14 sm:py-20 lg:py-24 lg:border-r border-[#0B1F40]/15 flex flex-col justify-between">
                  <div>
                    <div className="inline-flex items-center gap-2 text-[11px] tracking-[0.22em] uppercase text-[#0B1F40]/70 mb-8">
                      <span className="w-2 h-2 bg-[#D4AF37]" />
                      {copy.hero.eyebrow}
                    </div>
                    <h1 className="font-editorial text-4xl sm:text-6xl lg:text-[4.25rem] font-normal leading-[1.03] text-[#0B1F40] max-w-2xl group">
                      <KineticText text={copy.hero.headline} variant="kerning" staggerMs={12} maxDelayMs={260} />
                    </h1>
                    <p className="mt-7 text-sm sm:text-base text-[#0B1F40]/70 max-w-xl">{copy.hero.sub}</p>
                  </div>
                  <div className="mt-12 pt-8 border-t border-[#0B1F40]/12 flex flex-wrap gap-4">
                    <button type="button" onClick={() => navigateTo("tshirt")} className="hz-btn-sweep group px-7 py-3.5 bg-[#0B1F40] text-[#FBF8F3] text-xs tracking-[0.18em] uppercase inline-flex items-center gap-3">
                      <KineticText text={copy.hero.ctaPrimary} variant="lift" />
                      <ArrowRight className="w-4 h-4 text-[#D4AF37]" />
                    </button>
                    <button type="button" onClick={() => navigateTo("web")} className="hz-btn-sweep group px-7 py-3.5 border border-[#0B1F40]/30 text-[#0B1F40] text-xs tracking-[0.18em] uppercase inline-flex items-center gap-3">
                      <KineticText text={copy.hero.ctaSecondary} variant="lift" />
                      <ArrowUpRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                <div className="lg:col-span-5 bg-[#0B1F40] text-[#FBF8F3] px-5 sm:px-8 lg:px-12 py-14 sm:py-20 flex flex-col justify-between">
                  <div className="flex items-center justify-between text-[10px] tracking-[0.24em] uppercase text-[#D4AF37]">
                    <span>{copy.hero.captionLeft}</span>
                    <span>01/03</span>
                  </div>
                  <div className="my-12 flex items-center justify-center">
                    <div className="w-52 h-52 sm:w-60 sm:h-60 border border-[#D4AF37]/45 p-4 bg-[#FBF8F3]">
                      <HerzesLogoImage src={LOGO_SRC} alt="HERZES Emblem" className="w-full h-full object-cover" />
                    </div>
                  </div>
                  <div className="flex items-center justify-between pt-6 border-t border-[#FBF8F3]/15 text-[11px] tracking-[0.2em] uppercase text-[#FBF8F3]/75">
                    <span>{copy.hero.captionRight}</span>
                    <span className="text-[#D4AF37]">SHOP • WEB • DIGITAL</span>
                  </div>
                </div>
              </div>
            </section>

            <section className="border-b border-[#0B1F40]/15">
              <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12 py-10 flex flex-col sm:flex-row sm:items-end justify-between border-b border-[#0B1F40]/15">
                <div>
                  <div className="text-[10px] tracking-[0.25em] uppercase text-[#B8952B] font-semibold">{copy.pillars.eyebrow}</div>
                  <h2 className="font-editorial text-3xl sm:text-4xl text-[#0B1F40] mt-1">{copy.pillars.title}</h2>
                </div>
                <div className="text-[11px] tracking-[0.18em] uppercase text-[#0B1F40]/55">01 — 03 INDEX</div>
              </div>

              <div className="max-w-[1380px] mx-auto grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[#0B1F40]/15">
                {[
                  { data: copy.pillars.p1, page: "tshirt" },
                  { data: copy.pillars.p2, page: "web" },
                  { data: copy.pillars.p3, page: "digital" },
                ].map(({ data, page }) => (
                  <article key={data.num} onClick={() => navigateTo(page)} className="group cursor-pointer p-7 sm:p-10 lg:p-12 flex flex-col justify-between bg-[#FBF8F3] hover:bg-white transition-colors">
                    <div>
                      <div className="flex items-center justify-between mb-10">
                        <span className="font-editorial text-4xl text-[#0B1F40] group-hover:text-[#B8952B]">{data.num}</span>
                        <span className="text-[10px] tracking-[0.2em] uppercase text-[#0B1F40]/60">{data.tag}</span>
                      </div>
                      <h3 className="font-editorial text-3xl text-[#0B1F40] mb-3">
                        <KineticText text={data.name} variant="sweep" staggerMs={18} />
                      </h3>
                      <p className="text-sm text-[#0B1F40]/70">{data.desc}</p>
                    </div>
                    <div className="mt-10 pt-5 border-t border-[#0B1F40]/12 flex items-center justify-between text-xs tracking-[0.18em] uppercase">
                      <KineticText text={data.cta} variant="lift" staggerMs={14} />
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 group-hover:text-[#D4AF37] transition-all" />
                    </div>
                  </article>
                ))}
              </div>
            </section>

            <section id="contact-desk" className="border-b border-[#0B1F40]/15">
              <div className="max-w-[1380px] mx-auto grid grid-cols-1 lg:grid-cols-12">
                <div className="lg:col-span-5 px-5 sm:px-8 lg:px-12 py-12 sm:py-16 lg:border-r border-[#0B1F40]/15">
                  <div className="text-[10px] tracking-[0.25em] uppercase text-[#B8952B] font-semibold">{copy.contact.eyebrow}</div>
                  <h2 className="font-editorial text-3xl sm:text-5xl text-[#0B1F40] mt-2">{copy.contact.title}</h2>
                  <p className="text-sm text-[#0B1F40]/70 mt-4 max-w-md">{copy.contact.sub}</p>
                  <div className="flex flex-wrap gap-4 mt-7 text-[11px] tracking-[0.16em] uppercase text-[#0B1F40]/65">
                    <span className="inline-flex items-center gap-1.5"><Globe className="w-3.5 h-3.5 text-[#D4AF37]" />{copy.contact.tz}</span>
                    <span className="inline-flex items-center gap-1.5"><Clock className="w-3.5 h-3.5 text-[#D4AF37]" />{copy.contact.sla}</span>
                  </div>
                </div>
                <div className="lg:col-span-7 divide-y divide-[#0B1F40]/15">
                  <div className="px-5 sm:px-8 lg:px-12 py-6 flex flex-wrap items-center justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <Mail className="w-4 h-4 text-[#0B1F40]/60" />
                      <a href="mailto:shopherzes@gmail.com" className="text-sm sm:text-base font-medium text-[#0B1F40]">shopherzes@gmail.com</a>
                    </div>
                    <button type="button" onClick={handleCopyEmail} className="px-3.5 py-1.5 border border-[#0B1F40]/25 text-[11px] tracking-[0.16em] uppercase inline-flex items-center gap-1.5">
                      {copiedEmail ? <><Check className="w-3.5 h-3.5" />{copy.contact.copied}</> : copy.contact.copy}
                    </button>
                  </div>
                  <a href="https://wa.me/66993984272" target="_blank" rel="noreferrer" className="px-5 sm:px-8 lg:px-12 py-6 flex items-center justify-between hover:bg-white">
                    <span className="inline-flex items-center gap-3 text-sm sm:text-base font-medium"><MessageCircle className="w-4 h-4 text-[#0B1F40]/60" />WhatsApp — +66 99-398-4272</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                  <a href="https://www.instagram.com/luk__yaaa__/" target="_blank" rel="noreferrer" className="px-5 sm:px-8 lg:px-12 py-6 flex items-center justify-between hover:bg-white">
                    <span className="inline-flex items-center gap-3 text-sm sm:text-base font-medium"><Instagram className="w-4 h-4 text-[#0B1F40]/60" />Instagram — @luk__yaaa__</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </section>

            <section id="creator-index" className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12 py-10">
              <button type="button" onClick={() => setCreatorOpen((v) => !v)} className="w-full py-4 border-b border-[#0B1F40]/20 flex items-center justify-between text-xs tracking-[0.2em] uppercase">
                <span className="inline-flex items-center gap-2.5"><User className="w-4 h-4 text-[#D4AF37]" />{creatorOpen ? copy.creator.toggleClose : copy.creator.toggleOpen}</span>
                {creatorOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
              </button>
              {creatorOpen && (
                <div className="grid grid-cols-1 lg:grid-cols-12 border-b border-x border-[#0B1F40]/15 bg-white">
                  <div className="lg:col-span-4 p-8 lg:border-r border-[#0B1F40]/15">
                    <div className="flex items-center gap-3 mb-4">
                      <img src="/enjoyjune.jpg" alt={copy.creator.name} className="w-14 h-14 object-cover border border-[#0B1F40]/20" />
                      <div>
                        <div className="text-[10px] tracking-[0.24em] uppercase text-[#B8952B] font-semibold">{copy.creator.role}</div>
                        <h3 className="font-editorial text-2xl">{copy.creator.name}</h3>
                      </div>
                    </div>
                    <p className="text-sm text-[#0B1F40]/75">{copy.creator.bio}</p>
                  </div>
                  <div className="lg:col-span-4 p-8 lg:border-r border-[#0B1F40]/15">
                    <div className="inline-flex items-center gap-2 text-[10px] tracking-[0.24em] uppercase text-[#0B1F40]/60 mb-4"><GraduationCap className="w-3.5 h-3.5 text-[#D4AF37]" />{copy.creator.eduLabel}</div>
                    <div className="font-medium text-sm">{copy.creator.degree}</div>
                    <div className="text-xs text-[#0B1F40]/75 mt-1">{copy.creator.track}</div>
                    <div className="text-xs text-[#0B1F40]/60 mt-3">{copy.creator.school}</div>
                  </div>
                  <div className="lg:col-span-4 p-8 space-y-4">
                    <div className="inline-flex items-center gap-2 text-[10px] tracking-[0.24em] uppercase text-[#0B1F40]/60"><Briefcase className="w-3.5 h-3.5 text-[#D4AF37]" />{copy.creator.expLabel}</div>
                    <div><div className="font-medium text-sm">{copy.creator.exp1}</div><div className="text-xs text-[#0B1F40]/65">{copy.creator.exp1Sub}</div></div>
                    <div><div className="font-medium text-sm">{copy.creator.exp2}</div><div className="text-xs text-[#0B1F40]/65">{copy.creator.exp2Sub}</div></div>
                  </div>
                </div>
              )}
            </section>
          </>
        )}

        {activePage === "tshirt" && (
          <section className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12 py-12">
            <button type="button" onClick={() => navigateTo("home")} className="text-xs tracking-[0.18em] uppercase inline-flex items-center gap-2 mb-8">
              <ArrowLeft className="w-4 h-4" />{copy.shop.back}
            </button>
            <div className="border border-[#0B1F40]/15 bg-white p-8 sm:p-10 mb-10">
              <div className="text-[10px] tracking-[0.25em] uppercase text-[#B8952B] font-semibold">{copy.shop.eyebrow}</div>
              <h1 className="font-editorial text-4xl sm:text-5xl mt-2">{copy.shop.title}</h1>
              <p className="text-sm text-[#0B1F40]/70 mt-3 max-w-2xl">{copy.shop.sub}</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 border-t border-l border-[#0B1F40]/15">
              {tshirtDesigns.map((item) => {
                const variant = garmentColors[item.id] || item.defaultGarment;
                return (
                  <article key={item.id} className="border-r border-b border-[#0B1F40]/15 bg-white flex flex-col">
                    <div className={`relative h-80 flex items-center justify-center border-b border-[#0B1F40]/15 ${variant === "navy" ? "bg-[#0B1F40]" : "bg-[#F4EFE6]"}`}>
                      <span className="absolute top-4 left-4 text-[10px] tracking-[0.2em] uppercase px-2.5 py-1 bg-[#0B1F40] text-[#FBF8F3]">{item.code}</span>
                      <GarmentSilhouette variant={variant} />
                      {item.artworkImg ? (
                        <HerzesLogoImage src={item.artworkImg} alt={item.title[lang]} className="absolute w-24 h-24 object-contain" />
                      ) : (
                        <div className="absolute border border-dashed border-[#D4AF37] text-[#D4AF37] px-4 py-3 text-xs text-center whitespace-pre-line">{copy.shop.slot}</div>
                      )}
                      <div className="absolute bottom-4 right-4 flex items-center gap-2 bg-[#FBF8F3] border border-[#0B1F40]/20 px-3 py-1.5 text-[11px]">
                        <button type="

import React from "react";
import { ArrowLeft, ExternalLink } from "lucide-react";
import { KineticText } from "./HerzesBrandMarks";

const DIGITAL_MOCKUPS = [
  {
    id: "dig-01",
    code: "DIG / 01",
    category: { th: "TEMPLATES", en: "TEMPLATES" },
    title: {
      th: "UI & Layout Template Pack (Mockup)",
      en: "UI & Layout Template Pack (Mockup)",
    },
    desc: {
      th: "ตัวอย่างการ์ดสำหรับวางเทมเพลตหน้าเว็บหรือเลย์เอาต์พร้อมใช้งาน เดี๋ยวค่อยอัปโหลดไฟล์หรือลิงก์จริงมาใส่ทีหลัง",
      en: "Placeholder module for editorial web layouts and ready-to-deploy UI systems. Live assets can be attached anytime.",
    },
    tags: ["Mockup Preview", "Templates", "Coming Soon"],
    actionUrl: "",
  },
  {
    id: "dig-02",
    code: "DIG / 02",
    category: { th: "WORKSHEETS", en: "WORKSHEETS" },
    title: {
      th: "Printable Learning & Math Sheets (Mockup)",
      en: "Printable Learning & Math Sheets (Mockup)",
    },
    desc: {
      th: "ตัวอย่างการ์ดสำหรับวางชุดใบงาน PDF หรือสื่อการเรียนรู้แบบพิมพ์ได้ เตรียมโครงหน้าตาไว้ให้เห็นภาพรวมก่อน",
      en: "Placeholder module for printable PDF math worksheets and structured study packs.",
    },
    tags: ["Mockup Preview", "Printable PDF", "Coming Soon"],
    actionUrl: "",
  },
  {
    id: "dig-03",
    code: "DIG / 03",
    category: { th: "GUIDES & TOOLS", en: "GUIDES & TOOLS" },
    title: {
      th: "Digital Guides & Prompt Kits (Mockup)",
      en: "Digital Guides & Prompt Kits (Mockup)",
    },
    desc: {
      th: "ตัวอย่างการ์ดสำหรับวางคู่มือดิจิทัล เช็กลิสต์ หรือชุดเครื่องมือช่วยทำงาน เมื่อพร้อมเปิดขายค่อยใส่ลิงก์ได้ทันที",
      en: "Placeholder module for editorial guides, operational checklists, and workflow kits.",
    },
    tags: ["Mockup Preview", "Digital Kit", "Coming Soon"],
    actionUrl: "",
  },
];

export default function HerzesDigitalPage({ lang, onNavigate }) {
  const copy = {
    en: {
      back: "Return to Index",
      eyebrow: "DIVISION 03 / DIGITAL ARCHIVE",
      title: "Herzes Digital Product",
      sub: "Editorial mockup index reserved for downloadable templates, printable worksheets, and kits.",
      status: "ARCHIVE MOCKUP — READY FOR FILE & LINK BINDING",
      pending: "Binding Pending",
      open: "Open Asset",
    },
    th: {
      back: "กลับหน้า Index",
      eyebrow: "หมวด 03 / DIGITAL ARCHIVE",
      title: "Herzes Digital Product",
      sub: "หน้า Mockup สำหรับจัดหมวดหมู่สินค้าดิจิทัลก่อนผูกไฟล์หรือลิงก์จริง",
      status: "MOCKUP — พร้อมเชื่อมต่อไฟล์และลิงก์",
      pending: "รอผูกไฟล์ / ลิงก์",
      open: "เปิดดูสินค้า",
    },
  }[lang];

  return (
    <section className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12 py-12">
      <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
        <button
          type="button"
          onClick={() => onNavigate("home")}
          className="text-xs tracking-[0.18em] uppercase inline-flex items-center gap-2 group"
        >
          <ArrowLeft className="w-4 h-4" />
          <KineticText text={copy.back} variant="lift" />
        </button>
        <div className="flex items-center gap-3 text-xs tracking-[0.16em] uppercase">
          <button
            type="button"
            onClick={() => onNavigate("tshirt")}
            className="px-3.5 py-1.5 border border-[#0B1F40]/25 hover:border-[#0B1F40]"
          >
            Herzes Shop
          </button>
          <button
            type="button"
            onClick={() => onNavigate("web")}
            className="px-3.5 py-1.5 border border-[#0B1F40]/25 hover:border-[#0B1F40]"
          >
            Herzes Web
          </button>
        </div>
      </div>

      <div className="border border-[#0B1F40]/15 bg-white p-8 sm:p-10 mb-10">
        <div className="text-[10px] tracking-[0.25em] uppercase text-[#B8952B] font-semibold">
          {copy.eyebrow}
        </div>
        <h1 className="font-editorial text-4xl sm:text-5xl mt-2">{copy.title}</h1>
        <p className="text-sm text-[#0B1F40]/70 mt-3 max-w-2xl">{copy.sub}</p>
        <div className="mt-5 inline-block text-[10px] tracking-[0.2em] uppercase px-3 py-1.5 border border-[#D4AF37] bg-[#FBF8F3]">
          {copy.status}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 border-t border-l border-[#0B1F40]/15">
        {DIGITAL_MOCKUPS.map((item) => (
          <article
            key={item.id}
            className="border-r border-b border-[#0B1F40]/15 bg-white p-7 flex flex-col"
          >
            <div className="text-[10px] tracking-[0.2em] uppercase text-[#B8952B] font-semibold">
              {item.code} • {item.category[lang]}
            </div>
            <h2 className="font-editorial text-2xl mt-2">{item.title[lang]}</h2>
            <p className="text-sm text-[#0B1F40]/70 mt-2">{item.desc[lang]}</p>
            <div className="flex flex-wrap gap-1.5 mt-4">
              {item.tags.map((tag, i) => (
                <span
                  key={i}
                  className="text-[10px] tracking-[0.12em] uppercase px-2 py-0.5 border border-[#0B1F40]/15"
                >
                  {tag}
                </span>
              ))}
            </div>
            <div className="mt-auto pt-6">
              {item.actionUrl ? (
                <a
                  href={item.actionUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="w-full py-3 bg-[#0B1F40] text-[#FBF8F3] text-xs tracking-[0.18em] uppercase flex items-center justify-center gap-2"
                >
                  {copy.open}
                  <ExternalLink className="w-3.5 h-3.5 text-[#D4AF37]" />
                </a>
              ) : (
                <div className="w-full py-3 border border-dashed border-[#0B1F40]/25 text-center text-xs text-[#0B1F40]/55">
                  {copy.pending}
                </div>
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

import React, { useState } from "react";
import { ArrowLeft, ExternalLink } from "lucide-react";
import {
  KineticText,
  HerzesLogoImage,
  GarmentSilhouette,
  LOGO_SRC,
} from "./HerzesBrandMarks";

const TSHIRT_DESIGNS = [
  {
    id: "wanderlust-grace",
    code: "HZ-001",
    edition: "EDITION 01",
    title: {
      th: "Wanderlust & Grace — Silhouette Edition",
      en: "Wanderlust & Grace — Silhouette Edition",
    },
    subtitle: {
      th: "ลายผู้หญิงเดินหันข้างพร้อมเงาซ้อน 2 เฉดสี ไฟล์พิมพ์ความละเอียด 300 DPI",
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
    title: {
      th: "HERZES Crest — Signature Graphic Tee",
      en: "HERZES Crest — Signature Graphic Tee",
    },
    subtitle: {
      th: "ลายตราประทับซิลูเอต HERZES โทนกรมท่าและทองแชมเปญ พิมพ์คมชัด",
      en: "Signature circular HERZES crest graphic in classic navy and champagne gold tones.",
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
    title: {
      th: "Graphic Series — Drop 03",
      en: "Graphic Series — Drop 03",
    },
    subtitle: {
      th: "พื้นที่สำหรับลายกราฟิกชุดถัดไป เตรียมอัปโหลดและใส่ลิงก์สินค้า Etsy",
      en: "Reserved slot for upcoming graphic design release prepared for Etsy.",
    },
    specs: ["300 DPI Transparent PNG", "Printify Fulfillment", "Coming Soon"],
    artworkImg: null,
    etsyUrl: "",
    defaultGarment: "white",
  },
];

export default function HerzesTshirtPage({ lang, onNavigate }) {
  const [garmentColors, setGarmentColors] = useState({
    "wanderlust-grace": "white",
    "herzes-emblem-tee": "navy",
    "upcoming-collection-03": "white",
  });

  const copy = {
    en: {
      back: "Return to Index",
      eyebrow: "DIVISION 01 / PRINT-ON-DEMAND",
      title: "Herzes Shop",
      sub: "Original 300 DPI graphic editions fulfilled via Printify for Etsy. Switch garment finishes to inspect contrast.",
      white: "White",
      navy: "Navy",
      buy: "Acquire on Etsy",
      pending: "Etsy Listing Pending",
      slot: "Upcoming Drop\n300 DPI",
    },
    th: {
      back: "กลับหน้า Index",
      eyebrow: "หมวด 01 / PRINT-ON-DEMAND",
      title: "Herzes Shop",
      sub: "ผลงานลายเสื้อ 300 DPI สำหรับ Etsy ผ่าน Printify กดสลับสีเสื้อเพื่อดูคอนทราสต์ได้",
      white: "สีขาว",
      navy: "กรมท่า",
      buy: "สั่งซื้อบน Etsy",
      pending: "รอเชื่อมลิงก์ Etsy",
      slot: "ลายชุดถัดไป\n300 DPI",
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
            onClick={() => onNavigate("web")}
            className="px-3.5 py-1.5 border border-[#0B1F40]/25 hover:border-[#0B1F40]"
          >
            Herzes Web
          </button>
          <button
            type="button"
            onClick={() => onNavigate("digital")}
            className="px-3.5 py-1.5 border border-[#0B1F40]/25 hover:border-[#0B1F40]"
          >
            Digital
          </button>
        </div>
      </div>

      <div className="border border-[#0B1F40]/15 bg-white p-8 sm:p-10 mb-10">
        <div className="text-[10px] tracking-[0.25em] uppercase text-[#B8952B] font-semibold">
          {copy.eyebrow}
        </div>
        <h1 className="font-editorial text-4xl sm:text-5xl mt-2">{copy.title}</h1>
        <p className="text-sm text-[#0B1F40]/70 mt-3 max-w-2xl">{copy.sub}</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 border-t border-l border-[#0B1F40]/15">
        {TSHIRT_DESIGNS.map((item) => {
          const variant = garmentColors[item.id] || item.defaultGarment;
          return (
            <article
              key={item.id}
              className="border-r border-b border-[#0B1F40]/15 bg-white flex flex-col"
            >
              <div
                className={`relative h-80 flex items-center justify-center border-b border-[#0B1F40]/15 ${
                  variant === "navy" ? "bg-[#0B1F40]" : "bg-[#F4EFE6]"
                }`}
              >
                <span className="absolute top-4 left-4 text-[10px] tracking-[0.2em] uppercase px-2.5 py-1 bg-[#0B1F40] text-[#FBF8F3]">
                  {item.code}
                </span>
                <GarmentSilhouette variant={variant} />
                {item.artworkImg ? (
                  <HerzesLogoImage
                    src={item.artworkImg}
                    alt={item.title[lang]}
                    className="absolute w-24 h-24 object-contain"
                  />
                ) : (
                  <div className="absolute border border-dashed border-[#D4AF37] text-[#D4AF37] px-4 py-3 text-xs text-center whitespace-pre-line">
                    {copy.slot}
                  </div>
                )}
                <div className="absolute bottom-4 right-4 flex items-center gap-2 bg-[#FBF8F3] border border-[#0B1F40]/20 px-3 py-1.5 text-[11px]">
                  <button
                    type="button"
                    onClick={() =>
                      setGarmentColors((p) => ({ ...p, [item.id]: "white" }))
                    }
                    className={variant === "white" ? "font-bold underline" : "opacity-65"}
                  >
                    {copy.white}
                  </button>
                  <span>/</span>
                  <button
                    type="button"
                    onClick={() =>
                      setGarmentColors((p) => ({ ...p, [item.id]: "navy" }))
                    }
                    className={variant === "navy" ? "font-bold underline" : "opacity-65"}
                  >
                    {copy.navy}
                  </button>
                </div>
              </div>

              <div className="p-6 flex-grow flex flex-col">
                <div className="text-[10px] tracking-[0.2em] uppercase text-[#B8952B] font-semibold">
                  {item.edition}
                </div>
                <h2 className="font-editorial text-2xl mt-1">{item.title[lang]}</h2>
                <p className="text-sm text-[#0B1F40]/70 mt-2">{item.subtitle[lang]}</p>
                <div className="flex flex-wrap gap-1.5 mt-4">
                  {item.specs.map((spec, i) => (
                    <span
                      key={i}
                      className="text-[10px] tracking-[0.12em] uppercase px-2 py-0.5 border border-[#0B1F40]/15"
                    >
                      {spec}
                    </span>
                  ))}
                </div>
                <div className="mt-auto pt-6">
                  {item.etsyUrl ? (
                    <a
                      href={item.etsyUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="w-full py-3 bg-[#0B1F40] text-[#FBF8F3] text-xs tracking-[0.18em] uppercase flex items-center justify-center gap-2"
                    >
                      {copy.buy}
                      <ExternalLink className="w-3.5 h-3.5 text-[#D4AF37]" />
                    </a>
                  ) : (
                    <div className="w-full py-3 border border-dashed border-[#0B1F40]/25 text-center text-xs text-[#0B1F40]/55">
                      {copy.pending}
                    </div>
                  )}
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}

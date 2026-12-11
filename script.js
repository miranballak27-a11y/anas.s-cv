const htmlEl = document.documentElement;
const stageEl = document.querySelector(".stage");
const avatarRing = document.querySelector(".avatar-ring");
const langSwitch = document.querySelector(".lang-switch");
const langPill = document.querySelector(".lang-pill");
const langButtons = document.querySelectorAll(".lang-btn[data-lang]");
const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
const erbilClock = document.getElementById("erbilClock");
const scrollProgress = document.getElementById("scrollProgress");

// Interactive Top Scroll Progress Line
function updateScrollProgress() {
  if (!scrollProgress) return;
  const scrollTop = window.scrollY || document.documentElement.scrollTop;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  const pct = docHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)) : 0;
  scrollProgress.style.width = `${pct.toFixed(2)}%`;
}
window.addEventListener("scroll", updateScrollProgress, { passive: true });
window.addEventListener("resize", updateScrollProgress, { passive: true });
updateScrollProgress();

// Live Erbil clock
function updateClock() {
  if (!erbilClock) return;
  const now = new Date();
  const formatted = new Intl.DateTimeFormat("en-US", {
    timeZone: "Asia/Baghdad",
    hour: "2-digit",
    minute: "2-digit",
    hour12: true
  }).format(now);
  const lang = htmlEl.lang;
  const city = lang === "ckb" ? "هەولێر" : lang === "ar" ? "أربيل" : "Erbil";
  erbilClock.innerHTML = `${city} · <span dir="ltr">${formatted}</span>`;
}
updateClock();
setInterval(updateClock, 30000);

// Print / Save PDF buttons
function triggerPrint() {
  window.print();
}
document.getElementById("printTopBtn")?.addEventListener("click", triggerPrint);
document.getElementById("printCardBtn")?.addEventListener("click", triggerPrint);

// Experience filter tabs
const filterTabs = document.querySelectorAll(".filter-tab");
const tierBoxes = document.querySelectorAll(".tier-box[data-tags]");
filterTabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    const filter = tab.getAttribute("data-filter") || "all";
    filterTabs.forEach((t) => {
      t.classList.remove("active");
      t.setAttribute("aria-selected", "false");
    });
    tab.classList.add("active");
    tab.setAttribute("aria-selected", "true");
    tierBoxes.forEach((box) => {
      const tags = (box.getAttribute("data-tags") || "").split(" ");
      box.classList.toggle("is-hidden", filter !== "all" && !tags.includes(filter));
    });
  });
});

// Rich Interactive Skill Inspector
const skillDetails = {
  en: {
    marketing: {
      badge: "Growth & Operations",
      title: "Marketing Manager & Page Manager",
      desc: "I run social pages from scratch: planning content, launching paid ads, and replying to every DM and comment until it becomes a booking.",
      bullets: [
        "Set up and manage Facebook, Instagram, and TikTok paid ad campaigns.",
        "Write ad copy and test creative hooks to lower cost per message.",
        "Handle direct customer support and follow-ups so inquiries turn into sales."
      ],
      tags: ["Paid Ads", "Page Growth", "Customer Support"]
    },
    ae: {
      badge: "Motion Design",
      title: "Adobe After Effects",
      desc: "Motion graphics and animated ads built for social feeds and paid campaigns.",
      bullets: [
        "Kinetic typography and animated captions in English, Kurdish, and Arabic.",
        "Logo reveals, UI promo animations, and 3D camera transitions.",
        "Visual effects, glow, motion blur, and compositing for commercial reels."
      ],
      tags: ["Motion Graphics", "Kinetic Type", "Ad Hooks"]
    },
    pr: {
      badge: "Video Editing",
      title: "Adobe Premiere Pro",
      desc: "Video editing built for social reels, travel promos, and commercial ads.",
      bullets: [
        "Beat-synced cuts and storytelling for 9:16 vertical and 16:9 videos.",
        "Voiceover cleanup, SFX layering, and balanced music mixing.",
        "Color correction, LUT grading, and export presets for Instagram & TikTok."
      ],
      tags: ["Reels & Shorts", "Color & Audio", "Commercial Cuts"]
    },
    ps: {
      badge: "Graphic Design",
      title: "Adobe Photoshop",
      desc: "Social visuals, promotional posters, and brand graphics built for mobile feeds.",
      bullets: [
        "High-contrast promotional flyers, travel packages, and carousel posts.",
        "Photo retouching, background cutouts, lighting fixes, and compositing.",
        "Thumbnails and cover frames designed for mobile click-through."
      ],
      tags: ["Ad Posters", "Retouching", "Thumbnails"]
    },
    office: {
      badge: "Office & Operations",
      title: "Microsoft Word & Excel",
      desc: "Daily business numbers, client documents, and shipment records kept structured.",
      bullets: [
        "Microsoft Excel: booking trackers, ad spend & profit sheets, and China-to-Kurdistan shipment tables.",
        "Microsoft Word: formatted travel itineraries, client proposals, invoices, and business letters."
      ],
      tags: ["Excel Sheets", "Word Docs", "Tracking & Budgets"]
    },
    ai: {
      badge: "Practical Tooling",
      title: "AI Tools & Workflows",
      desc: "Daily use for Kurdish, Arabic, and English ad copy variants, voiceover drafts, visual concepts, and faster DM reply templates.",
      bullets: [
        "Drafting multilingual ad scripts and testing campaign angles.",
        "Preparing voiceover drafts and visual concepts for commercial reels.",
        "Structuring quick-reply templates so client inquiries get answered fast."
      ],
      tags: ["Ad Copy", "Voiceover Drafts", "Reply Speed"]
    }
  },
  ckb: {
    marketing: {
      badge: "گەشەپێدان و بەڕێوەبردن",
      title: "بەڕێوەبەری بازاڕکردن و بەڕێوەبەری پەیج",
      desc: "پەیجەکان لە سفرەوە بەڕێوەدەبەم: پلاندانانی ناوەڕۆک، ڕیکلامی پارەدراو و وەڵامدانەوەی نامەکان تا دەبنە حجز.",
      bullets: [
        "دروستکردن و بەڕێوەبردنی کەمپینی ڕیکلامی پارەدراو لە فەیسبووک، ئینستاگرام و تیکتۆک.",
        "نووسینی تێکستی ڕیکلام و تاقیکردنەوەی بیرۆکەی جیاواز بۆ کەمکردنەوەی تێچووی هەر نامەیەک.",
        "پاڵپشتی ڕاستەوخۆی کڕیاران و بەدواداچوون بۆ ئەوەی پرسیارەکان ببنە فرۆشتن."
      ],
      tags: ["ڕیکلامی پارەدراو", "گەشەی پەیج", "پاڵپشتی کڕیاران"]
    },
    ae: {
      badge: "مۆشن دیزاین",
      title: "ئەدۆبی ئافتەر ئیفێکتس (After Effects)",
      desc: "مۆشن گرافیک و ڕیکلامی جوڵاو بۆ سۆشیال میدیا و کەمپینی ڕیکلامی.",
      bullets: [
        "تایتڵی جوڵاو و ژێرنووسی ڕێک بە زمانی کوردی، عەرەبی و ئینگلیزی.",
        "ئەنیمەیشنی لۆگۆ، ڕیکلامی ئەپ و جوڵەی کامێرای ٣D.",
        "ئیفێکتی بینراو، ڕووناکی و مۆشن بلەر بۆ ڤیدیۆی بازرگانی."
      ],
      tags: ["مۆشن گرافیک", "تایتڵی جوڵاو", "ڕیکلام"]
    },
    pr: {
      badge: "مۆنتاژی ڤیدیۆ",
      title: "ئەدۆبی پریمیەر پرۆ (Premiere Pro)",
      desc: "مۆنتاژی ڤیدیۆ بۆ ڕیڵز، ڤیدیۆی گەشتیاری و ڕیکلامە بازرگانییەکان.",
      bullets: [
        "ڕێکخستنی خێرایی بڕین و گونجاندن لەگەڵ ڕیتمی میوزیک بۆ ڤیدیۆی 9:16 و 16:9.",
        "پاککردنەوەی دەنگ، دانانی ساوند ئیفێکت و میکسکردنی میوزیک.",
        "ڕەنگکردن و ئێکسپۆرتکردنی کوالێتی بەرز بۆ ئینستاگرام و تیکتۆک."
      ],
      tags: ["ڕیڵز و شۆرتس", "ڕەنگ و دەنگ", "مۆنتاژی بازرگانی"]
    },
    ps: {
      badge: "دیزاینی گرافیک",
      title: "ئەدۆبی فۆتۆشۆپ (Photoshop)",
      desc: "دیزاینی وێنەی ڕیکلام، پۆستەر و گرافیکی سۆشیال میدیا بۆ فیدی مۆبایل.",
      bullets: [
        "پۆستەری ڕیکلام، پاکێجی گەشتیاری و پۆستی کارۆسێڵ بۆ سۆشیال میدیا.",
        "دەستکاریکردنی وێنە، لابردنی باکگراوند و ڕێکخستنی ڕووناکی.",
        "دروستکردنی تامبنێڵ و وێنەی سەرنجڕاکێش بۆ فیدی مۆبایل."
      ],
      tags: ["پۆستەری ڕیکلام", "دەستکاری وێنە", "دیزاینی پەیج"]
    },
    office: {
      badge: "ئۆفیس و ڕێکخستن",
      title: "مایکرۆسۆفت وۆرد و ئێکسڵ (Word & Excel)",
      desc: "ڕێکخستنی حیساباتی ڕۆژانە، بەڵگەنامەی کڕیاران و تۆمارەکانی گواستنەوە.",
      bullets: [
        "Excel: خشتەی حجزەکان، بودجەی ڕیکلام و قازانج، و لیستی بارەکانی چین بۆ کوردستان.",
        "Word: ئامادەکردنی بەرنامەی گەشت، ئۆفەرەکان، پسوڵە و نووسراوی فەرمی."
      ],
      tags: ["ئێکسڵ", "وۆرد", "بودجە و حیسابات"]
    },
    ai: {
      badge: "ئامرازی پراکتیکی",
      title: "زیرەکی دەستکرد (AI)",
      desc: "بەکارهێنانی ڕۆژانە بۆ نووسینی تێکستی ڕیکلام بە کوردی، عەرەبی و ئینگلیزی، دەنگ و خێراکردنی وەڵامدانەوە.",
      bullets: [
        "ئامادەکردنی سکریپتی ڕیکلام و بیرۆکەی کەمپین بە سێ زمان.",
        "ئامادەکردنی دەنگ و بیرۆکەی وێنە بۆ ڕیڵزی بازرگانی.",
        "ڕێکخستنی قاڵبی وەڵامدانەوەی خێرا بۆ نامەی کڕیارەکان."
      ],
      tags: ["تێکستی ڕیکلام", "دەنگ و بیرۆکە", "وەڵامدانەوەی خێرا"]
    }
  },
  ar: {
    marketing: {
      badge: "النمو والعمليات",
      title: "مدير تسويق ومدير صفحات",
      desc: "أدير صفحات التواصل الاجتماعي من الصفر: تخطيط المحتوى، إطلاق الإعلانات الممولة، والرد على كل رسالة وتعليق حتى تتحول إلى حجز.",
      bullets: [
        "إعداد وإدارة حملات الإعلانات الممولة على فيسبوك وإنستغرام وتيك توك.",
        "كتابة نصوص إعلانية واضحة واختبار أفكار إبداعية لتقليل تكلفة الرسالة.",
        "تقديم دعم مباشر للعملاء والمتابعة المستمرة لتحويل الاستفسارات إلى مبيعات."
      ],
      tags: ["إعلانات ممولة", "نمو الصفحات", "دعم العملاء"]
    },
    ae: {
      badge: "موشن جرافيك",
      title: "أدوبي أفتر إفكتس (After Effects)",
      desc: "تصميم موشن جرافيك وإعلانات متحركة مخصصة لمنصات التواصل والحملات المدفوعة.",
      bullets: [
        "تحريك النصوص والترجمة الاحترافية بالعربية والكردية والإنجليزية.",
        "تحريك الشعارات، إعلانات التطبيقات، وانتقالات الكاميرا ثلاثية الأبعاد.",
        "مؤثرات بصرية وإضاءة وضبابية حركة للريلز التجاري."
      ],
      tags: ["موشن جرافيك", "نصوص متحركة", "إعلانات"]
    },
    pr: {
      badge: "مونتاج الفيديو",
      title: "أدوبي بريمير برو (Premiere Pro)",
      desc: "مونتاج فيديو سريع ودقيق للريلز، الفيديوهات السياحية، والإعلانات التجارية.",
      bullets: [
        "تقطيع متزامن مع الإيقاع وسرد بصري لمقاسات 9:16 العمودية و16:9.",
        "تنقية التعليق الصوتي، إضافة المؤثرات الصوتية، وموازنة الموسيقى.",
        "تصحيح الألوان وتصدير بجودة عالية لإنستغرام وتيك توك."
      ],
      tags: ["ريلز وشورتس", "ألوان وصوت", "مونتاج تجاري"]
    },
    ps: {
      badge: "تصميم جرافيك",
      title: "أدوبي فوتوشوب (Photoshop)",
      desc: "تصميم بوسترات إعلانية ومواد بصرية لصفحات التواصل الاجتماعي.",
      bullets: [
        "تصميم منشورات العروض السياحية والكاروسيل والبوسترات عالية التباين.",
        "تعديل الصور، تفريغ الخلفيات، ومعالجة الإضاءة والدمج البصري.",
        "تصميم صور مصغرة وأغلفة تجذب الانتباه على شاشات الهواتف."
      ],
      tags: ["بوسترات إعلانية", "معالجة صور", "تصميم صفحات"]
    },
    office: {
      badge: "الأوفيس والعمليات",
      title: "مايكروسوفت وورد وإكسل (Word & Excel)",
      desc: "تنظيم الحسابات اليومية، مستندات العملاء، وجداول تتبع الشحنات بدقة.",
      bullets: [
        "Excel: جداول الحجوزات، ميزانيات الإعلانات والأرباح، ومتابعة شحنات الصين إلى كردستان.",
        "Word: إعداد برامج الرحلات، عروض الأسعار، الفواتير، والمراسلات الرسمية."
      ],
      tags: ["جداول إكسل", "مستندات وورد", "تتبع وميزانيات"]
    },
    ai: {
      badge: "أدوات عملية",
      title: "أدوات وسير عمل الذكاء الاصطناعي",
      desc: "استخدام يومي لصياغة نصوص الإعلانات بالعربية والكردية والإنجليزية، مسودات التعليق الصوتي، الأفكار البصرية، وتسريع الرد على العملاء.",
      bullets: [
        "صياغة نصوص إعلانية متعددة اللغات واختبار زوايا الحملة.",
        "إعداد مسودات التعليق الصوتي والأفكار البصرية للريلز التجاري.",
        "بناء قوالب ردود سريعة للإجابة على استفسارات العملاء دون تأخير."
      ],
      tags: ["نصوص إعلانية", "أفكار وصوت", "سرعة الرد"]
    }
  }
};

const skillIcons = {
  marketing: `<svg viewBox="0 0 34 34" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="0.75" y="0.75" width="32.5" height="32.5" rx="7.5" fill="#0B1F24" stroke="#3FE8D6" stroke-opacity="0.4" stroke-width="1.2"/><path d="M9 15.5H12.5L20.5 11V23L12.5 18.5H9C8.17 18.5 7.5 17.83 7.5 17C7.5 16.17 8.17 15.5 9 15.5Z" stroke="#3FE8D6" stroke-width="1.7" stroke-linejoin="round"/><path d="M12.5 18.5L14 23.5" stroke="#3FE8D6" stroke-width="1.7" stroke-linecap="round"/><path d="M23.5 13.5C24.8 14.5 25.5 15.7 25.5 17C25.5 18.3 24.8 19.5 23.5 20.5" stroke="#8FF5E8" stroke-width="1.7" stroke-linecap="round"/><path d="M26 11.2C27.8 12.7 28.8 14.8 28.8 17C28.8 19.2 27.8 21.3 26 22.8" stroke="#3FE8D6" stroke-opacity="0.55" stroke-width="1.5" stroke-linecap="round"/></svg>`,
  ae: `<svg viewBox="0 0 34 34" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="0.75" y="0.75" width="32.5" height="32.5" rx="7.5" fill="#00005B" stroke="#9999FF" stroke-opacity="0.45" stroke-width="1.2"/><text x="17" y="22" text-anchor="middle" fill="#9999FF" font-family="Plus Jakarta Sans, Arial, sans-serif" font-size="14.5" font-weight="800" letter-spacing="-0.4">Ae</text></svg>`,
  pr: `<svg viewBox="0 0 34 34" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="0.75" y="0.75" width="32.5" height="32.5" rx="7.5" fill="#00005B" stroke="#9999FF" stroke-opacity="0.45" stroke-width="1.2"/><text x="17" y="22" text-anchor="middle" fill="#9999FF" font-family="Plus Jakarta Sans, Arial, sans-serif" font-size="14.5" font-weight="800" letter-spacing="-0.4">Pr</text></svg>`,
  ps: `<svg viewBox="0 0 34 34" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="0.75" y="0.75" width="32.5" height="32.5" rx="7.5" fill="#001E36" stroke="#31A8FF" stroke-opacity="0.45" stroke-width="1.2"/><text x="17" y="22" text-anchor="middle" fill="#31A8FF" font-family="Plus Jakarta Sans, Arial, sans-serif" font-size="14.5" font-weight="800" letter-spacing="-0.4">Ps</text></svg>`,
  office: `<svg viewBox="0 0 34 34" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="1" y="2" width="20" height="20" rx="5" fill="#185ABD"/><text x="11" y="16" text-anchor="middle" fill="#FFFFFF" font-family="Plus Jakarta Sans, Arial, sans-serif" font-size="11.5" font-weight="800">W</text><rect x="13" y="12" width="20" height="20" rx="5" fill="#107C41" stroke="#0A0F18" stroke-width="1.6"/><text x="23" y="26" text-anchor="middle" fill="#FFFFFF" font-family="Plus Jakarta Sans, Arial, sans-serif" font-size="11.5" font-weight="800">X</text></svg>`,
  ai: `<svg viewBox="0 0 34 34" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="0.75" y="0.75" width="32.5" height="32.5" rx="7.5" fill="#131126" stroke="#A89AF5" stroke-opacity="0.45" stroke-width="1.2"/><path d="M17 7.5L19.1 14.9L26.5 17L19.1 19.1L17 26.5L14.9 19.1L7.5 17L14.9 14.9L17 7.5Z" fill="#A89AF5" fill-opacity="0.22" stroke="#A89AF5" stroke-width="1.5" stroke-linejoin="round"/><circle cx="24.5" cy="9.5" r="1.7" fill="#3FE8D6"/><circle cx="9.5" cy="24.5" r="1.4" fill="#3FE8D6" fill-opacity="0.75"/></svg>`
};

let activeSkillKey = "marketing";
const skillRows = document.querySelectorAll(".link-row[data-skill]");
const detailBox = document.getElementById("skillDetail");
const drawerBadge = document.getElementById("drawerBadge");
const drawerIcon = document.getElementById("drawerIcon");
const drawerTitle = document.getElementById("drawerTitle");
const drawerDesc = document.getElementById("drawerDesc");
const drawerList = document.getElementById("drawerList");
const drawerTags = document.getElementById("drawerTags");

function updateSkillDrawer() {
  const langKey = skillDetails[htmlEl.lang] ? htmlEl.lang : "en";
  const isRtl = langKey === "ckb" || langKey === "ar";
  const item = skillDetails[langKey][activeSkillKey];
  if (!item) return;

  detailBox?.classList.add("is-updating");
  if (drawerBadge) {
    drawerBadge.textContent = item.badge;
    drawerBadge.setAttribute("dir", isRtl ? "rtl" : "ltr");
  }
  if (drawerIcon) drawerIcon.innerHTML = skillIcons[activeSkillKey] || "";
  if (drawerTitle) {
    drawerTitle.textContent = item.title;
    drawerTitle.setAttribute("dir", isRtl ? "rtl" : "ltr");
  }
  if (drawerDesc) {
    drawerDesc.textContent = item.desc;
    drawerDesc.setAttribute("dir", isRtl ? "rtl" : "ltr");
  }
  if (drawerList) {
    const dirAttr = isRtl ? ' dir="rtl"' : "";
    drawerList.innerHTML = item.bullets.map((b) => `<li${dirAttr}>${b}</li>`).join("");
  }
  if (drawerTags) {
    const dirAttr = isRtl ? ' dir="rtl"' : "";
    drawerTags.innerHTML = item.tags.map((t) => `<span${dirAttr}>${t}</span>`).join("");
  }
  setTimeout(() => detailBox?.classList.remove("is-updating"), 140);
}

skillRows.forEach((row) => {
  row.addEventListener("click", () => {
    skillRows.forEach((r) => {
      r.classList.remove("active");
      r.setAttribute("aria-pressed", "false");
    });
    row.classList.add("active");
    row.setAttribute("aria-pressed", "true");
    activeSkillKey = row.getAttribute("data-skill") || "marketing";
    updateSkillDrawer();
  });
});

// Expandable Accordions
document.querySelectorAll(".accordion-item .acc-head").forEach((head) => {
  head.addEventListener("click", () => {
    const item = head.closest(".accordion-item");
    if (!item) return;
    const isOpen = item.classList.toggle("is-open");
    head.setAttribute("aria-expanded", String(isOpen));
    const icon = head.querySelector(".acc-plus");
    if (icon) icon.textContent = isOpen ? "−" : "+";
  });
});

// Trilingual Translator: English (en), Sorani Kurdish (ckb), Standard Arabic (ar)
const translations = {
  en: {
    printBtn: "Print PDF",
    locationPill: "Erbil, Iraq",
    heroName: 'Anas Heewa <span class="grad-cyan">Mahmoud</span>',
    heroLead: 'Founder of <strong class="gold-text">Gala Tourism</strong><br />Marketing &amp; Page Manager · Customer Support',
    heroBio: "In Erbil's tourism sector since 2023. I run Gala Tourism end to end: Meta &amp; TikTok ad campaigns, motion reels, trip bookings, and direct client support, alongside commercial freight sourcing from China to the Kurdistan Region.",
    callBtn: "Call +964 751 781 9424",
    whatsappBtn: "WhatsApp",
    emailBtn: "Email",
    foot1: "Kurdish · English · Arabic · Direct Calls &amp; WhatsApp",
    cue1: "Experience &amp; Ventures",
    expKicker: "Track Record",
    expTitle: 'Work &amp; <span class="grad-gold">Experience</span>',
    tabAll: "All",
    tabTourism: "Tourism",
    tabMarketing: "Marketing",
    tabLogistics: "Logistics",
    galaDate: "2026 – Present",
    galaTitle: "Gala Tourism",
    galaRole: "Founder · Erbil, Iraq",
    galaDesc: "Independent travel agency in Erbil: I run Meta and TikTok ad campaigns, shoot and edit promo reels, quote itineraries, and handle traveler bookings and support directly.",
    galaB1: "Manage social media pages, ad budgets, and creative reels from concept to launch.",
    galaB2: "Handle direct traveler inquiries, trip coordination, and after-sales support.",
    tagMM: "Marketing Manager",
    tagPM: "Page Manager",
    tagCS: "Customer Support",
    tourismTitle: "Tourism, Page Marketing &amp; Ads",
    tourismDate: "2023 – Present",
    tourismDesc: "Over three years in tourism operations, social page growth, paid advertising, and direct customer support, turning social inquiries into confirmed bookings.",
    tourismB1: "Produced promotional video edits and motion graphics for active brand pages.",
    tourismB2: "Managed client communication and trip bookings across the Kurdistan Region.",
    logTitle: "Cross-Border Logistics",
    logDate: "China → Kurdistan",
    logDesc: "Sourced commercial goods in China, coordinated factory and supplier orders with freight forwarders, and tracked cargo through customs to Kurdistan delivery.",
    logB1: "Tracked shipments, delivery schedules, and customs arrival from factory to Erbil.",
    foot2: "Gala Tourism · Tourism since 2023 · Logistics",
    cue2: "Skills &amp; Creative Stack",
    skillsKicker: "Creative &amp; Tech",
    skillsTitle: 'Skills &amp; <span class="grad-violet">Craft</span>',
    sk1Title: "Marketing Manager &amp; Page Manager",
    sk1Meta: "Paid Ads · Page Growth · Customer Support",
    sk2Title: "Adobe After Effects",
    sk2Meta: "Motion Graphics &amp; Animated Ads",
    sk3Title: "Adobe Premiere Pro",
    sk3Meta: "Video Editing &amp; Commercial Reels",
    sk4Title: "Adobe Photoshop",
    sk4Meta: "Social Visuals &amp; Brand Graphics",
    sk6Title: "Microsoft Word &amp; Excel",
    sk6Meta: "Proposals, Tracking &amp; Budgets",
    sk5Title: "AI Tools &amp; Workflows",
    sk5Meta: "Ad Copy, Voiceovers &amp; Reply Speed",
    foot3: "Adobe Creative Cloud · Microsoft Office · Paid Ads",
    cue3: "Capabilities &amp; Logistics",
    capKicker: "Operations",
    capTitle: 'Workflow &amp; <span class="grad-amber">Execution</span>',
    acc1Title: "China → Kurdistan Logistics",
    acc1Body: "Supplier verification and factory pricing → freight consolidation and route tracking → customs clearance and final delivery in Erbil.",
    acc2Title: "Social Pages &amp; Paid Advertising",
    acc2Body: "Creative hook scripting and reel editing → Meta &amp; TikTok campaign targeting → daily comment and DM follow-up until booking.",
    acc3Title: "Tourism &amp; Customer Support",
    acc3Body: "Itinerary quoting and hotel/flight coordination → booking confirmation → direct WhatsApp support before, during, and after the trip.",
    foot4: "China Sourcing · Paid Ads · Direct Travel Ops",
    cue4: "Languages, Contact &amp; PDF",
    contactKicker: "Languages &amp; Connect",
    contactTitle: 'Direct Contact <span class="grad-cyan">&amp; PDF</span>',
    langEn: "English",
    langKu: "Kurdish",
    langAr: "Iraqi Arabic",
    langFluent: "Fluent",
    langFluent2: "Fluent",
    langConv: "Conversational",
    phoneLabel: "Phone",
    emailLabel: "Email",
    pdfTitle: "Print / Save CV as PDF",
    pdfSub: "Saves an A4 print-ready version directly from your browser.",
    pdfBtn: "Print / Save PDF File",
    waCta: "Message on WhatsApp",
    foot5: "Anas Heewa Mahmoud · Erbil, Iraq"
  },
  ckb: {
    printBtn: "چاپکردنی PDF",
    locationPill: "هەولێر، عێراق",
    heroName: 'ئەنەس هیوا <span class="grad-cyan">مەحمود</span>',
    heroLead: 'دامەزرێنەری <strong class="gold-text">گەلا تووریزم</strong><br />بەڕێوەبەری بازاڕکردن و پەیج · پاڵپشتی کڕیاران',
    heroBio: "لە ساڵی ٢٠٢٣ەوە لە کەرتی گەشتیاریی هەولێر کاردەکەم. گەلا تووریزم بە شێوەیەکی سەربەخۆ بەڕێوەدەبەم: کەمپینی ڕیکلامی فەیسبووک و تیکتۆک، مۆشن گرافیک، ڕێکخستنی گەشت و وەڵامدانەوەی ڕاستەوخۆی گەشتیاران، لەگەڵ هاوردەکردنی کاڵا لە چینەوە بۆ هەرێمی کوردستان.",
    callBtn: 'پەیوەندی: <span dir="ltr">+964 751 781 9424</span>',
    whatsappBtn: "واتساپ",
    emailBtn: "ئیمەیڵ",
    foot1: "کوردی · ئینگلیزی · عەرەبی · ئامادەم بۆ پەیوەندی و واتساپ",
    cue1: "ئەزموون و کارەکان",
    expKicker: "ئەزموونی کار",
    expTitle: 'کار و <span class="grad-gold">ئەزموون</span>',
    tabAll: "هەمووی",
    tabTourism: "گەشتیاری",
    tabMarketing: "بازاڕکردن",
    tabLogistics: "لۆجستیک",
    galaDate: "٢٠٢٦ – ئێستا",
    galaTitle: "گەلا تووریزم (Gala Tourism)",
    galaRole: "دامەزرێنەر · هەولێر، عێراق",
    galaDesc: "کۆمپانیای گەشتیاریی سەربەخۆ لە هەولێر: کەمپینی ڕیکلامی مێتا و تیکتۆک بەڕێوەدەبەم، ڕیڵزی ڕیکلامی دروستدەکەم، بەرنامەی گەشت ئامادەدەکەم و ڕاستەوخۆ حجز و پاڵپشتی گەشتیاران دەکەم.",
    galaB1: "بەڕێوەبردنی پەیجەکانی سۆشیال میدیا، بودجەی ڕیکلام و بەرهەمهێنانی ڤیدیۆی ڕیکلامی.",
    galaB2: "وەڵامدانەوەی ڕاستەوخۆی گەشتیاران، ڕێکخستنی حجزەکان و پاڵپشتی دوای گەشت.",
    tagMM: "بەڕێوەبەری بازاڕکردن",
    tagPM: "بەڕێوەبەری پەیج",
    tagCS: "پاڵپشتی کڕیاران",
    tourismTitle: "گەشتیاری، بەڕێوەبردنی پەیج و ڕیکلام",
    tourismDate: "٢٠٢٣ – ئێستا",
    tourismDesc: "زیاتر لە سێ ساڵ ئەزموون لە گەشتیاری، گەشەپێدانی پەیج، ڕیکلامی پارەدراو و پاڵپشتی کڕیاران بۆ گۆڕینی پەیوەندییەکان بۆ حجزی دڵنیا.",
    tourismB1: "ئامادەکردنی مۆنتاژی ڤیدیۆ و مۆشن گرافیک بۆ پەیجە چالاکەکان.",
    tourismB2: "بەڕێوەبردنی پەیوەندی کڕیاران و ڕێکخستنی گەشتەکان لە هەرێمی کوردستان.",
    logTitle: "لۆجستیک و هاوردەکردن",
    logDate: "چین ← کوردستان",
    logDesc: "دۆزینەوەی کاڵای بازرگانی لە چین، هەماهەنگی لەگەڵ کارگە و کۆمپانیاکانی گواستنەوە، و بەدواداچوونی گەیشتنی بار لە گومرگەوە تا هەولێر.",
    logB1: "بەدواداچوونی بارەکان، خشتەی گەیشتن و ڕادەستکردن لە کارگەوە تا هەولێر.",
    foot2: "گەلا تووریزم · گەشتیاری لە ٢٠٢٣ەوە · لۆجستیک",
    cue2: "لێهاتوویی و ئامرازەکان",
    skillsKicker: "تەکنەلۆژیا و داهێنان",
    skillsTitle: 'لێهاتوویی و <span class="grad-violet">پسپۆڕی</span>',
    sk1Title: "بەڕێوەبەری بازاڕکردن و بەڕێوەبەری پەیج",
    sk1Meta: "ڕیکلامی پارەدراو · گەشەی پەیج · پاڵپشتی کڕیاران",
    sk2Title: "ئەدۆبی ئافتەر ئیفێکتس (After Effects)",
    sk2Meta: "مۆشن گرافیک و ڕیکلامی جوڵاو",
    sk3Title: "ئەدۆبی پریمیەر پرۆ (Premiere Pro)",
    sk3Meta: "مۆنتاژی ڤیدیۆ و ڕیڵزی بازرگانی",
    sk4Title: "ئەدۆبی فۆتۆشۆپ (Photoshop)",
    sk4Meta: "دیزاینی سۆشیال میدیا و گرافیک",
    sk6Title: "مایکرۆسۆفت وۆرد و ئێکسڵ (Word & Excel)",
    sk6Meta: "بەڵگەنامە، خشتە و بودجە",
    sk5Title: "زیرەکی دەستکرد (AI)",
    sk5Meta: "تێکستی ڕیکلام، دەنگ و خێرایی وەڵامدانەوە",
    foot3: "ئەدۆبی · مایکرۆسۆفت ئۆفیس · ڕیکلامی پارەدراو",
    cue3: "توانا و لۆجستیک",
    capKicker: "بەڕێوەبردن",
    capTitle: 'شێوازی <span class="grad-amber">کارکردن</span>',
    acc1Title: "لۆجستیکی چین ← کوردستان",
    acc1Body: "دڵنیابوون لە دابینکەر و نرخی کارگە ← کۆکردنەوەی بار و بەدواداچوونی ڕێگا ← گومرگ و گەیاندنی کۆتایی بۆ هەولێر.",
    acc2Title: "پەیجی سۆشیال میدیا و ڕیکلامی پارەدراو",
    acc2Body: "ئامادەکردنی سکریپت و مۆنتاژی ڕیڵز ← ئامانجگرتنی کەمپین لە مێتا و تیکتۆک ← بەدواداچوونی ڕۆژانەی کۆمێنت و نامە تا حجز.",
    acc3Title: "گەشتیاری و پاڵپشتی کڕیاران",
    acc3Body: "ئامادەکردنی نرخ و هەماهەنگی هوتێل و فڕۆکە ← دڵنیاکردنەوەی حجز ← پاڵپشتی ڕاستەوخۆ لە واتساپ پێش، لە کاتی و دوای گەشت.",
    foot4: "هاوردەکردن لە چین · ڕیکلامی پارەدراو · گەشتیاری",
    cue4: "زمانەکان، پەیوەندی و PDF",
    contactKicker: "زمانەکان و پەیوەندی",
    contactTitle: 'پەیوەندی <span class="grad-cyan">و PDF</span>',
    langEn: "ئینگلیزی",
    langKu: "کوردی",
    langAr: "عەرەبی عێراقی",
    langFluent: "تەواو پاراو",
    langFluent2: "تەواو پاراو",
    langConv: "ئاستی مامناوەند",
    phoneLabel: "ژمارەی مۆبایل",
    emailLabel: "ئیمەیڵ",
    pdfTitle: "چاپکردن / پاشەکەوتکردنی CV وەک PDF",
    pdfSub: "نوسخەیەکی ئامادەی چاپ بە قەبارەی A4 ڕاستەوخۆ لە وێبگەڕەکەتەوە پاشەکەوت دەکات.",
    pdfBtn: "چاپکردن / دابەزاندنی PDF",
    waCta: "نامە بنێرە لە واتساپ",
    foot5: "ئەنەس هیوا مەحمود · هەولێر، عێراق"
  },
  ar: {
    printBtn: "طباعة PDF",
    locationPill: "أربيل، العراق",
    heroName: 'أنس هيوا <span class="grad-cyan">محمود</span>',
    heroLead: 'مؤسس <strong class="gold-text">غالا للسياحة (Gala Tourism)</strong><br />مدير تسويق وصفحات · دعم العملاء',
    heroBio: "أعمل في قطاع السياحة في أربيل منذ عام 2023. أدير شركة غالا للسياحة بشكل مستقل: حملات إعلانات ميتا وتيك توك، فيديوهات الموشن، تنظيم الرحلات وحجوزاتها، والدعم المباشر للعملاء، إلى جانب استيراد البضائع والشحن التجاري من الصين إلى إقليم كردستان.",
    callBtn: 'اتصال: <span dir="ltr">+964 751 781 9424</span>',
    whatsappBtn: "واتساب",
    emailBtn: "البريد الإلكتروني",
    foot1: "الكردية · الإنجليزية · العربية · متاح للاتصال المباشر والواتساب",
    cue1: "الخبرات والمشاريع",
    expKicker: "السجل المهني",
    expTitle: 'العمل <span class="grad-gold">والخبرة</span>',
    tabAll: "الكل",
    tabTourism: "السياحة",
    tabMarketing: "التسويق",
    tabLogistics: "اللوجستيك",
    galaDate: "2026 – الحاضر",
    galaTitle: "غالا للسياحة (Gala Tourism)",
    galaRole: "المؤسس · أربيل، العراق",
    galaDesc: "شركة سفر وسياحة مستقلة في أربيل: أدير حملات إعلانات ميتا وتيك توك، أصور وأمنتج فيديوهات ترويجية، أعدّ عروض الرحلات، وأتولى حجوزات المسافرين ودعمهم مباشرة.",
    galaB1: "إدارة صفحات التواصل الاجتماعي، ميزانيات الإعلانات، وإنتاج الريلز الإعلاني من الفكرة إلى النشر.",
    galaB2: "الرد المباشر على استفسارات المسافرين، تنسيق الرحلات، وخدمة ما بعد البيع.",
    tagMM: "مدير تسويق",
    tagPM: "مدير صفحات",
    tagCS: "دعم العملاء",
    tourismTitle: "السياحة وإدارة الصفحات والإعلانات",
    tourismDate: "2023 – الحاضر",
    tourismDesc: "أكثر من ثلاث سنوات في العمليات السياحية، تنمية صفحات التواصل الاجتماعي، الإعلانات الممولة، والدعم المباشر لتحويل الاستفسارات إلى حجوزات مؤكدة.",
    tourismB1: "إنتاج مونتاج الفيديو والموشن جرافيك الترويجي للصفحات التجارية النشطة.",
    tourismB2: "إدارة التواصل مع العملاء وتنسيق حجوزات الرحلات في إقليم كردستان.",
    logTitle: "اللوجستيك والشحن الدولي",
    logDate: "الصين ← كردستان",
    logDesc: "تأمين البضائع التجارية في الصين، تنسيق طلبات المصانع والموردين مع شركات الشحن، ومتابعة الشحنات عبر الجمارك حتى التسليم في إقليم كردستان.",
    logB1: "متابعة الشحنات، مواعيد التسليم، والتخليص من المصنع حتى الوصول إلى أربيل.",
    foot2: "غالا للسياحة · السياحة منذ 2023 · اللوجستيك",
    cue2: "المهارات والأدوات",
    skillsKicker: "الإبداع والتقنية",
    skillsTitle: 'المهارات <span class="grad-violet">والاحتراف</span>',
    sk1Title: "مدير تسويق ومدير صفحات",
    sk1Meta: "إعلانات ممولة · نمو الصفحات · دعم العملاء",
    sk2Title: "أدوبي أفتر إفكتس (After Effects)",
    sk2Meta: "موشن جرافيك وإعلانات متحركة",
    sk3Title: "أدوبي بريمير برو (Premiere Pro)",
    sk3Meta: "مونتاج الفيديو والريلز التجاري",
    sk4Title: "أدوبي فوتوشوب (Photoshop)",
    sk4Meta: "تصميم السوشيال ميديا والجرافيك",
    sk6Title: "مايكروسوفت وورد وإكسل (Word & Excel)",
    sk6Meta: "العروض، التتبع والميزانيات",
    sk5Title: "أدوات الذكاء الاصطناعي (AI)",
    sk5Meta: "نصوص الإعلانات، الصوت وسرعة الرد",
    foot3: "أدوبي كريتيف كلاود · مايكروسوفت أوفيس · الإعلانات الممولة",
    cue3: "القدرات واللوجستيك",
    capKicker: "العمليات",
    capTitle: 'آلية <span class="grad-amber">التنفيذ</span>',
    acc1Title: "اللوجستيك: الصين ← كردستان",
    acc1Body: "التحقق من الموردين وأسعار المصانع ← تجميع الشحنات وتتبع المسار ← التخليص الجمركي والتسليم النهائي في أربيل.",
    acc2Title: "صفحات التواصل والإعلانات الممولة",
    acc2Body: "كتابة الخطاف الإعلاني ومونتاج الريلز ← استهداف حملات ميتا وتيك توك ← المتابعة اليومية للتعليقات والرسائل حتى إتمام الحجز.",
    acc3Title: "السياحة ودعم العملاء",
    acc3Body: "تسعير برامج الرحلات وتنسيق الفنادق والطيران ← تأكيد الحجز ← دعم مباشر عبر واتساب قبل الرحلة وأثناءها وبعدها.",
    foot4: "الاستيراد من الصين · الإعلانات الممولة · عمليات السياحة",
    cue4: "اللغات، التواصل و PDF",
    contactKicker: "اللغات والتواصل",
    contactTitle: 'التواصل المباشر <span class="grad-cyan">و PDF</span>',
    langEn: "الإنجليزية",
    langKu: "الكردية",
    langAr: "العربية العراقية",
    langFluent: "طلاقة تامة",
    langFluent2: "طلاقة تامة",
    langConv: "مستوى محادثة",
    phoneLabel: "رقم الهاتف",
    emailLabel: "البريد الإلكتروني",
    pdfTitle: "طباعة / حفظ السيرة الذاتية كـ PDF",
    pdfSub: "يحفظ نسخة جاهزة للطباعة بمقاس A4 مباشرة من متصفحك.",
    pdfBtn: "طباعة / حفظ ملف PDF",
    waCta: "راسلني عبر واتساب",
    foot5: "أنس هيوا محمود · أربيل، العراق"
  }
};

let langFadeTimer = null;
let avatarTimer = null;

function positionLangPill(animate = true) {
  if (!langSwitch || !langPill) return;
  const activeBtn = langSwitch.querySelector(".lang-btn.active");
  if (!activeBtn) return;

  const switchRect = langSwitch.getBoundingClientRect();
  const btnRect = activeBtn.getBoundingClientRect();
  if (btnRect.width <= 0) return;

  const offsetX = btnRect.left - switchRect.left - langSwitch.clientLeft;
  const useTransition = animate && !prefersReducedMotion.matches;

  if (!useTransition) langPill.classList.add("no-transition");
  langPill.style.width = `${btnRect.width.toFixed(2)}px`;
  langPill.style.transform = `translateX(${offsetX.toFixed(2)}px)`;
  langPill.classList.add("is-ready");

  if (!useTransition) {
    void langPill.offsetWidth;
    langPill.classList.remove("no-transition");
  }
}

function applyLanguage(lang, animate = true) {
  const validLang = translations[lang] ? lang : "en";
  const isRtl = validLang === "ckb" || validLang === "ar";

  langButtons.forEach((btn) => {
    const isActive = btn.getAttribute("data-lang") === validLang;
    btn.classList.toggle("active", isActive);
    btn.setAttribute("aria-pressed", String(isActive));
  });

  const shouldAnimate = animate && !prefersReducedMotion.matches;
  positionLangPill(shouldAnimate);

  const swapContent = () => {
    htmlEl.lang = validLang;
    htmlEl.dir = "ltr";
    const dict = translations[validLang];
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (key && dict[key] !== undefined) {
        el.innerHTML = dict[key];
        el.setAttribute("dir", isRtl ? "rtl" : "ltr");
      }
    });
    updateSkillDrawer();
    updateClock();
    positionLangPill(shouldAnimate);
  };

  if (!shouldAnimate) {
    swapContent();
    return;
  }

  if (langFadeTimer) clearTimeout(langFadeTimer);
  if (avatarTimer) clearTimeout(avatarTimer);

  stageEl?.classList.add("is-lang-fading");

  if (avatarRing) {
    avatarRing.classList.remove("is-switching");
    void avatarRing.offsetWidth;
    avatarRing.classList.add("is-switching");
    avatarTimer = setTimeout(() => {
      avatarRing.classList.remove("is-switching");
    }, 780);
  }

  langFadeTimer = setTimeout(() => {
    swapContent();
    stageEl?.classList.remove("is-lang-fading");
  }, 160);
}

langButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    const targetLang = btn.getAttribute("data-lang") || "en";
    if (targetLang === htmlEl.lang) return;
    applyLanguage(targetLang, true);
  });
});

window.addEventListener("resize", () => positionLangPill(false));
document.fonts?.ready?.then(() => positionLangPill(false));
positionLangPill(false);

updateSkillDrawer();

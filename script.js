const htmlEl = document.documentElement;
const langToggle = document.getElementById("langToggle");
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
  const isKu = htmlEl.lang === "ckb";
  erbilClock.textContent = isKu ? `هەولێر · ${formatted}` : `Erbil · ${formatted}`;
}
updateClock();
setInterval(updateClock, 30000);

// Cursor ambient spotlight
const cursorGlow = document.getElementById("cursorGlow");
window.addEventListener("pointermove", (e) => {
  if (!cursorGlow) return;
  cursorGlow.style.left = `${e.clientX}px`;
  cursorGlow.style.top = `${e.clientY}px`;
});

// Subtle 3D tilt on desktop cards
if (window.matchMedia("(pointer: fine)").matches) {
  document.querySelectorAll(".tilt-card").forEach((card) => {
    card.addEventListener("mousemove", (e) => {
      const rect = card.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      card.style.transform = `perspective(900px) rotateX(${(-y * 2.5).toFixed(2)}deg) rotateY(${(x * 2.5).toFixed(2)}deg) scale(1.012)`;
    });
    card.addEventListener("mouseleave", () => {
      card.style.transform = "";
    });
  });
}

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
    filterTabs.forEach((t) => t.classList.remove("active"));
    tab.classList.add("active");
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
      desc: "I run social pages from scratch—planning content, launching paid ads, and replying to every DM and comment until it becomes a booking.",
      bullets: [
        "Set up and manage Facebook, Instagram, and TikTok paid ad campaigns.",
        "Write clear ad copy and test creative hooks to lower cost per message.",
        "Handle direct customer support and follow-ups so inquiries turn into sales."
      ],
      tags: ["Paid Ads", "Page Growth", "Customer Support"]
    },
    ae: {
      badge: "Motion Design",
      title: "Adobe After Effects",
      desc: "I build eye-catching motion graphics and animated ads that stop people from scrolling.",
      bullets: [
        "Kinetic typography and clean animated captions in English, Kurdish, and Arabic.",
        "Logo reveals, UI/app promo animations, and smooth 3D camera transitions.",
        "Visual effects, glow, motion blur, and clean compositing for commercial reels."
      ],
      tags: ["Motion Graphics", "Kinetic Type", "Ad Hooks"]
    },
    pr: {
      badge: "Video Editing",
      title: "Adobe Premiere Pro",
      desc: "Fast, clean video editing built for social reels, travel promos, and commercial ads.",
      bullets: [
        "Tight pacing, beat-synced cuts, and storytelling for 9:16 vertical and 16:9 videos.",
        "Voiceover cleanup, SFX layering, and balanced music mixing.",
        "Color correction, LUT grading, and sharp export settings for Instagram & TikTok."
      ],
      tags: ["Reels & Shorts", "Color & Audio", "Commercial Cuts"]
    },
    ps: {
      badge: "Graphic Design",
      title: "Adobe Photoshop",
      desc: "Designing clean visuals, ad posters, and social media graphics that match the brand.",
      bullets: [
        "High-contrast promotional flyers, travel packages, and carousel posts.",
        "Photo retouching, background cutouts, lighting fixes, and compositing.",
        "Thumbnails and cover frames built to get clicks on mobile feeds."
      ],
      tags: ["Ad Posters", "Retouching", "Thumbnails"]
    },
    office: {
      badge: "Office & Operations",
      title: "Microsoft Word & Excel",
      desc: "Organizing daily business numbers, client documents, and shipment records cleanly.",
      bullets: [
        "Microsoft Excel: booking trackers, ad spend & profit sheets, and China-to-Kurdistan shipment tables.",
        "Microsoft Word: formatted travel itineraries, client proposals, invoices, and business letters.",
        "Clear, structured reporting for day-to-day tourism and logistics operations."
      ],
      tags: ["Excel Sheets", "Word Docs", "Tracking & Budgets"]
    },
    ai: {
      badge: "Practical Tooling",
      title: "AI Tools & Workflows",
      desc: "Using modern AI tools every day to work faster across ads, video production, and support.",
      bullets: [
        "Speeding up ad scriptwriting, campaign ideas, and multilingual copy.",
        "Generating voiceovers, visual concepts, and quick edits for social content.",
        "Automating repetitive tasks so more time goes to clients and strategy."
      ],
      tags: ["Ad Concepts", "Content Speed", "Automation"]
    }
  },
  ckb: {
    marketing: {
      badge: "گەشەپێدان و بەڕێوەبردن",
      title: "بەڕێوەبەری بازاڕکردن و بەڕێوەبەری پەیج",
      desc: "پەیجەکان لە سفرەوە بەڕێوەدەبەم—پلاندانانی ناوەڕۆک، ڕیکلامی پارەدراو و وەڵامدانەوەی نامەکان تا دەبنە حجز.",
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
      desc: "دروستکردنی مۆشن گرافیک و ڕیکلامی جوڵاوی سەرنجڕاکێش کە بینەر ڕادەگرێت.",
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
      desc: "مۆنتاژی خێرا و پاک بۆ ڕیڵز، ڤیدیۆی گەشتیاری و ڕیکلامە بازرگانییەکان.",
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
      desc: "دیزاینکردنی وێنەی ڕیکلام، پۆستەر و گرافیکی سۆشیال میدیا بە ستایلێکی پرۆفیشناڵ.",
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
        "Word: ئامادەکردنی بەرنامەی گەشت، ئۆفەرەکان، پسوڵە و نووسراوی فەرمی.",
        "ڕێکخستنی داتا و ڕاپۆرتی ڕۆژانە بۆ کارەکانی گەشتیاری و لۆجستیک."
      ],
      tags: ["ئێکسڵ", "وۆرد", "بودجە و حیسابات"]
    },
    ai: {
      badge: "ئامرازە مۆدێرنەکان",
      title: "زیرەکی دەستکرد (AI)",
      desc: "بەکارهێنانی ئامرازەکانی AI ڕۆژانە بۆ خێراکردنی کاری ڕیکلام، ناوەڕۆک و وەڵامدانەوە.",
      bullets: [
        "خێراکردنی نووسینی سکریپتی ڕیکلام و بیرۆکەی کەمپینەکان.",
        "دروستکردنی دەنگ، بیرۆکەی وێنە و یارمەتیدان لە بەرهەمهێنانی ناوەڕۆک.",
        "ڕێکخستنی کارە دووبارەکان بۆ ئەوەی کاتی زیاتر بۆ کڕیارەکان بمێنێتەوە."
      ],
      tags: ["بیرۆکەی ڕیکلام", "خێراکردنی کار", "زیرەکی دەستکرد"]
    }
  }
};

let activeSkillKey = "marketing";
const skillRows = document.querySelectorAll(".link-row[data-skill]");
const detailBox = document.getElementById("skillDetail");
const drawerBadge = document.getElementById("drawerBadge");
const drawerTitle = document.getElementById("drawerTitle");
const drawerDesc = document.getElementById("drawerDesc");
const drawerList = document.getElementById("drawerList");
const drawerTags = document.getElementById("drawerTags");

function updateSkillDrawer() {
  const langKey = htmlEl.lang === "ckb" ? "ckb" : "en";
  const item = skillDetails[langKey][activeSkillKey];
  if (!item) return;

  detailBox?.classList.add("is-updating");
  if (drawerBadge) drawerBadge.textContent = item.badge;
  if (drawerTitle) drawerTitle.textContent = item.title;
  if (drawerDesc) drawerDesc.textContent = item.desc;
  if (drawerList) {
    drawerList.innerHTML = item.bullets.map((b) => `<li>${b}</li>`).join("");
  }
  if (drawerTags) {
    drawerTags.innerHTML = item.tags.map((t) => `<span>${t}</span>`).join("");
  }
  setTimeout(() => detailBox?.classList.remove("is-updating"), 140);
}

skillRows.forEach((row) => {
  row.addEventListener("click", () => {
    skillRows.forEach((r) => r.classList.remove("active"));
    row.classList.add("active");
    activeSkillKey = row.getAttribute("data-skill") || "marketing";
    updateSkillDrawer();
  });
});

// Expandable Accordions
document.querySelectorAll(".accordion-item").forEach((item) => {
  item.addEventListener("click", () => {
    const isOpen = item.classList.toggle("is-open");
    item.setAttribute("aria-expanded", String(isOpen));
    const icon = item.querySelector(".acc-plus");
    if (icon) icon.textContent = isOpen ? "−" : "+";
  });
});

// Formal Sorani Kurdish (ckb) <-> English Translator
const translations = {
  en: {
    printBtn: "Print PDF",
    locationPill: "Erbil, Iraq",
    heroName: 'Anas Heewa <span class="grad-cyan">Mahmoud</span>',
    heroLead: 'Entrepreneur · Founder of <strong class="gold-text">Gala Tourism</strong><br />Marketing Manager · Page Manager · Customer Support',
    heroBio: "Working in tourism since 2023 and running Gala Tourism independently in Erbil—handling page marketing, paid ad campaigns, motion graphics, trip operations, and customer support, alongside cross-border logistics from China to the Kurdistan Region.",
    callBtn: "Call +964 751 781 9424",
    whatsappBtn: "WhatsApp",
    emailBtn: "Email Me",
    foot1: "Anas Heewa Mahmoud — Erbil, Kurdistan Region",
    cue1: "Experience & Ventures",
    expKicker: "Track Record",
    expTitle: 'Work &amp; <span class="grad-gold">Experience</span>',
    expSub: "Filter by area to explore my roles in tourism, marketing, and logistics.",
    tabAll: "All",
    tabTourism: "Tourism",
    tabMarketing: "Marketing",
    tabLogistics: "Logistics",
    galaDate: "2026 — Present",
    galaTitle: "Gala Tourism",
    galaRole: "Founder · Erbil, Iraq",
    galaDesc: "Running my own tourism business independently—acting as Marketing Manager, Page Manager, and Customer Support while managing bookings, trip planning, and paid ad campaigns.",
    galaB1: "Manage social media pages, ad budgets, and creative reels end to end.",
    galaB2: "Handle direct traveler inquiries, trip coordination, and after-sales support.",
    tagMM: "Marketing Manager",
    tagPM: "Page Manager",
    tagCS: "Customer Support",
    tourismTitle: "Tourism, Page Marketing & Ads",
    tourismDate: "2023 — Present",
    tourismDesc: "Three+ years in tourism operations, social page growth, paid advertising, and direct customer support—converting social inquiries into confirmed bookings.",
    tourismB1: "Produced promotional video edits and motion graphics for active brand pages.",
    tourismB2: "Managed client communication and booking pipelines across the Kurdistan Region.",
    logTitle: "Cross-Border Logistics",
    logDate: "China → Kurdistan",
    logDesc: "Coordinated supplier communication, product sourcing, and freight shipping to import commercial goods from China into the Kurdistan Region.",
    logB1: "Tracked shipments, delivery schedules, and fulfillment from factory to arrival.",
    foot2: "Gala Tourism · Tourism since 2023 · Logistics",
    cue2: "Skills & Creative Stack",
    skillsKicker: "Creative & Tech",
    skillsTitle: 'Skills &amp; <span class="grad-violet">Craft</span>',
    skillsSub: "Tap any skill row to inspect how I use it in real work.",
    sk1Title: "Marketing Manager & Page Manager",
    sk1Meta: "Paid Ads · Page Growth · Customer Support",
    sk2Title: "Adobe After Effects",
    sk2Meta: "Motion Graphics & Animated Ads",
    sk3Title: "Adobe Premiere Pro",
    sk3Meta: "Video Editing & Commercial Reels",
    sk4Title: "Adobe Photoshop",
    sk4Meta: "Social Visuals & Brand Graphics",
    sk6Title: "Microsoft Word & Excel",
    sk6Meta: "Proposals, Tracking & Budgets",
    sk5Title: "AI Tools & Workflows",
    sk5Meta: "Faster Content, Ads & Support",
    foot3: "Adobe Creative Cloud · Microsoft Office · Paid Ads",
    cue3: "Capabilities & Logistics",
    capKicker: "Operations",
    capTitle: 'How I <span class="grad-amber">Deliver</span>',
    capSub: "Tap any item below to expand details.",
    acc1Title: "China → Kurdistan Logistics",
    acc1Body: "Sourcing products in China, coordinating suppliers, managing freight routes, and tracking deliveries all the way to the Kurdistan Region.",
    acc2Title: "Social Pages & Paid Advertising",
    acc2Body: "Building ad creatives, launching targeted campaigns, managing daily page content, and optimizing conversion from comments and DMs.",
    acc3Title: "Tourism & Customer Support",
    acc3Body: "Planning itineraries, managing traveler bookings, and providing responsive customer support before, during, and after every trip.",
    foot4: "End-to-End Execution",
    cue4: "Languages, Contact & PDF",
    contactKicker: "Languages & Connect",
    contactTitle: 'Let\'s <span class="grad-cyan">Work Together</span>',
    langEn: "English",
    langKu: "Kurdish",
    langAr: "Iraqi Arabic",
    langFluent: "Fluent",
    langFluent2: "Fluent",
    phoneLabel: "Phone",
    emailLabel: "Email",
    pdfTitle: "Print / Save CV as PDF",
    pdfSub: "Export a clean, formatted PDF copy of this CV directly from your browser.",
    pdfBtn: "Print / Save PDF File",
    waCta: "Message on WhatsApp",
    foot5: "Anas Heewa Mahmoud · Erbil, Iraq"
  },
  ckb: {
    printBtn: "چاپکردنی PDF",
    locationPill: "هەولێر، عێراق",
    heroName: 'ئەنەس هیوا <span class="grad-cyan">مەحمود</span>',
    heroLead: 'کارساز · دامەزرێنەری <strong class="gold-text">گەلا تووریزم</strong><br />بەڕێوەبەری بازاڕکردن · بەڕێوەبەری پەیج · پاڵپشتی کڕیاران',
    heroBio: "لە ساڵی ٢٠٢٣ەوە لە بواری گەشتیاریدا کاردەکەم و ئێستا لە هەولێر بە شێوەیەکی سەربەخۆ گەلا تووریزم بەڕێوەدەبەم—بەرپرسیارم لە بازاڕکردنی پەیجەکان، ڕیکلامی پارەدراو، مۆشن گرافیک، ڕێکخستنی گەشتەکان و پاڵپشتی کڕیاران، هاوشانی ئەزموونی لۆجستیک و هێنانی کاڵا لە چینەوە بۆ هەرێمی کوردستان.",
    callBtn: "پەیوەندی: 9424 781 751 964+",
    whatsappBtn: "واتساپ",
    emailBtn: "ئیمەیڵ",
    foot1: "ئەنەس هیوا مەحمود — هەولێر، هەرێمی کوردستان",
    cue1: "ئەزموون و کارەکان",
    expKicker: "ئەزموونی کار",
    expTitle: 'کار و <span class="grad-gold">ئەزموون</span>',
    expSub: "بەپێی بوار فلتەر بکە بۆ بینینی ڕۆڵەکانم لە گەشتیاری، بازاڕکردن و لۆجستیک.",
    tabAll: "هەمووی",
    tabTourism: "گەشتیاری",
    tabMarketing: "بازاڕکردن",
    tabLogistics: "لۆجستیک",
    galaDate: "٢٠٢٦ — ئێستا",
    galaTitle: "گەلا تووریزم (Gala Tourism)",
    galaRole: "دامەزرێنەر · هەولێر، عێراق",
    galaDesc: "بەڕێوەبردنی کارە گەشتیارییەکەم بە شێوەیەکی سەربەخۆ—کارکردن وەک بەڕێوەبەری بازاڕکردن، بەڕێوەبەری پەیج و پاڵپشتی کڕیاران لەگەڵ ڕێکخستنی گەشت و کەمپینی ڕیکلام.",
    galaB1: "بەڕێوەبردنی تەواوی پەیجەکانی سۆشیال میدیا، بودجەی ڕیکلام و بەرهەمهێنانی ڤیدیۆی ڕیکلامی.",
    galaB2: "وەڵامدانەوەی ڕاستەوخۆی گەشتیاران، ڕێکخستنی حجزەکان و پاڵپشتی بەردەوام.",
    tagMM: "بەڕێوەبەری بازاڕکردن",
    tagPM: "بەڕێوەبەری پەیج",
    tagCS: "پاڵپشتی کڕیاران",
    tourismTitle: "گەشتیاری، بەڕێوەبردنی پەیج و ڕیکلام",
    tourismDate: "٢٠٢٣ — ئێستا",
    tourismDesc: "زیاتر لە ٣ ساڵ ئەزموون لە بەڕێوەبردنی گەشتیاری، گەشەپێدانی پەیج، ڕیکلامی پارەدراو و پاڵپشتی کڕیاران بۆ گۆڕینی پەیوەندییەکان بۆ حجز.",
    tourismB1: "ئامادەکردنی مۆنتاژی ڤیدیۆ و مۆشن گرافیکی پرۆفیشناڵ بۆ پەیجەکان.",
    tourismB2: "بەڕێوەبردنی پەیوەندی کڕیاران و ڕێکخستنی گەشتەکان لە هەرێمی کوردستان.",
    logTitle: "لۆجستیک و هاوردەکردن",
    logDate: "چین ← کوردستان",
    logDesc: "ڕێکخستنی پەیوەندی لەگەڵ دابینکەران، دۆزینەوەی کاڵا و گواستنەوەی بار لە چینەوە بۆ هەرێمی کوردستان.",
    logB1: "بەدواداچوونی بارەکان، خشتەی گەیشتن و ڕادەستکردن لە کارگەوە تا گەیشتن.",
    foot2: "گەلا تووریزم · گەشتیاری لە ٢٠٢٣ەوە · لۆجستیک",
    cue2: "لێهاتوویی و ئامرازەکان",
    skillsKicker: "تەکنەلۆژیا و داهێنان",
    skillsTitle: 'لێهاتوویی و <span class="grad-violet">پسپۆڕی</span>',
    skillsSub: "کلیک لەسەر هەر لێهاتووییەک بکە بۆ بینینی وردەکارییەکان.",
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
    sk5Title: "شارەزایی لە زیرەکی دەستکرد (AI)",
    sk5Meta: "خێراکردنی ناوەڕۆک، ڕیکلام و پاڵپشتی",
    foot3: "ئەدۆبی · مایکرۆسۆفت ئۆفیس · ڕیکلامی پارەدراو",
    cue3: "توانا و لۆجستیک",
    capKicker: "بەڕێوەبردن",
    capTitle: 'چۆن <span class="grad-amber">کاردەکەم</span>',
    capSub: "کلیک لەسەر هەر بەشێک بکە بۆ بینینی زانیاری زیاتر.",
    acc1Title: "لۆجستیکی چین ← کوردستان",
    acc1Body: "دۆزینەوەی کاڵا لە چین، هەماهەنگی لەگەڵ دابینکەران، بەڕێوەبردنی هێڵەکانی گواستنەوە و بەدواداچوونی گەیشتنی بار بۆ هەرێمی کوردستان.",
    acc2Title: "پەیجی سۆشیال میدیا و ڕیکلامی پارەدراو",
    acc2Body: "دروستکردنی ناوەڕۆکی ڕیکلام، دەستپێکردنی کەمپینی ئامانجدار، بەڕێوەبردنی ڕۆژانەی پەیج و وەڵامدانەوەی نامەکان.",
    acc3Title: "گەشتیاری و پاڵپشتی کڕیاران",
    acc3Body: "پلاندانانی گەشت، بەڕێوەبردنی حجزەکان و دابینکردنی پاڵپشتی خێرا بۆ گەشتیاران پێش گەشت، لە کاتی گەشت و دوای گەشت.",
    foot4: "جێبەجێکردنی تەواو",
    cue4: "زمانەکان، پەیوەندی و PDF",
    contactKicker: "زمانەکان و پەیوەندی",
    contactTitle: 'با <span class="grad-cyan">پێکەوە کاربکەین</span>',
    langEn: "ئینگلیزی",
    langKu: "کوردی",
    langAr: "عەرەبی عێراقی",
    langFluent: "تەواو پاراو",
    langFluent2: "تەواو پاراو",
    phoneLabel: "ژمارەی مۆبایل",
    emailLabel: "ئیمەیڵ",
    pdfTitle: "چاپکردن / پاشەکەوتکردنی CV وەک PDF",
    pdfSub: "نوسخەیەکی پاک و ڕێکخراوی PDF ڕاستەوخۆ لە وێبگەڕەکەتەوە دابەزێنە یان چاپی بکە.",
    pdfBtn: "چاپکردن / دابەزاندنی PDF",
    waCta: "نامە بنێرە لە واتساپ",
    foot5: "ئەنەس هیوا مەحمود · هەولێر، عێراق"
  }
};

function applyLanguage(lang) {
  const isKu = lang === "ckb";
  htmlEl.lang = isKu ? "ckb" : "en";
  htmlEl.dir = isKu ? "rtl" : "ltr";
  if (langToggle) {
    langToggle.textContent = isKu ? "English" : "کوردی (سۆرانی)";
  }
  const dict = translations[lang];
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (key && dict[key] !== undefined) {
      el.innerHTML = dict[key];
    }
  });
  updateSkillDrawer();
  updateClock();
}

langToggle?.addEventListener("click", () => {
  const next = htmlEl.lang === "ckb" ? "en" : "ckb";
  applyLanguage(next);
});

updateSkillDrawer();

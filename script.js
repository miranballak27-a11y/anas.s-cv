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
  const ratio = docHeight > 0 ? Math.min(1, Math.max(0, scrollTop / docHeight)) : 0;
  scrollProgress.style.transform = `scaleX(${ratio.toFixed(4)})`;
}
window.addEventListener("scroll", updateScrollProgress, { passive: true });
window.addEventListener("resize", updateScrollProgress, { passive: true });
updateScrollProgress();

// Smooth Scroll Reveal (L2/L3)
function initScrollReveal() {
  const targets = document.querySelectorAll(".reveal");
  if (!targets.length) return;
  if (prefersReducedMotion.matches || !("IntersectionObserver" in window)) {
    targets.forEach((el) => el.classList.add("in-view"));
    return;
  }
  const obs = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("in-view");
        obs.unobserve(entry.target);
      });
    },
    { threshold: 0.12 }
  );
  targets.forEach((el) => obs.observe(el));
}
initScrollReveal();

// Subtle Pointer Spotlight on Cards (rAF-throttled)
function initCardSpotlights() {
  if (prefersReducedMotion.matches) return;
  document.querySelectorAll(".card-wrap").forEach((card) => {
    let rafId = 0;
    card.addEventListener(
      "pointermove",
      (e) => {
        if (e.pointerType !== "mouse" || rafId) return;
        rafId = requestAnimationFrame(() => {
          const rect = card.getBoundingClientRect();
          card.style.setProperty("--mx", `${(e.clientX - rect.left).toFixed(1)}px`);
          card.style.setProperty("--my", `${(e.clientY - rect.top).toFixed(1)}px`);
          rafId = 0;
        });
      },
      { passive: true }
    );
  });
}
initCardSpotlights();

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

// Live job tenure timers (years, months, days, HH:MM:SS)
const timerStrings = {
  en: { label: "Live in field", done: "Duration", y: "y", m: "m", d: "d" },
  ckb: { label: "ماوەی کارکردن", done: "ماوە", y: "س", m: "م", d: "ڕ" },
  ar: { label: "مدة العمل", done: "المدة", y: "س", m: "ش", d: "ي" }
};

function computeCalendarDiff(startDate, nowDate) {
  if (nowDate <= startDate) {
    return { years: 0, months: 0, days: 0, hours: 0, minutes: 0, seconds: 0 };
  }
  let years = nowDate.getFullYear() - startDate.getFullYear();
  let months = nowDate.getMonth() - startDate.getMonth();
  let days = nowDate.getDate() - startDate.getDate();
  let hours = nowDate.getHours() - startDate.getHours();
  let minutes = nowDate.getMinutes() - startDate.getMinutes();
  let seconds = nowDate.getSeconds() - startDate.getSeconds();

  if (seconds < 0) {
    seconds += 60;
    minutes -= 1;
  }
  if (minutes < 0) {
    minutes += 60;
    hours -= 1;
  }
  if (hours < 0) {
    hours += 24;
    days -= 1;
  }
  if (days < 0) {
    const prevMonthDays = new Date(nowDate.getFullYear(), nowDate.getMonth(), 0).getDate();
    days += prevMonthDays;
    months -= 1;
  }
  if (months < 0) {
    months += 12;
    years -= 1;
  }
  return { years, months, days, hours, minutes, seconds };
}

function updateJobTimers() {
  const timers = document.querySelectorAll(".job-timer[data-start]");
  if (!timers.length) return;
  const now = new Date();
  const lang = timerStrings[htmlEl.lang] ? htmlEl.lang : "en";
  const isRtl = lang === "ckb" || lang === "ar";
  const t = timerStrings[lang];
  const pad2 = (n) => String(n).padStart(2, "0");

  timers.forEach((box) => {
    const startRaw = box.getAttribute("data-start");
    if (!startRaw) return;
    const start = new Date(startRaw);
    if (Number.isNaN(start.getTime())) return;

    const endRaw = box.getAttribute("data-end");
    const end = endRaw ? new Date(endRaw) : now;
    const isCompleted = Boolean(endRaw && !Number.isNaN(end.getTime()));

    const diff = computeCalendarDiff(start, isCompleted ? end : now);
    const labelEl = box.querySelector("[data-timer-label]");
    const valEl = box.querySelector("[data-timer-value]");
    box.setAttribute("dir", isRtl ? "rtl" : "ltr");
    if (labelEl) labelEl.textContent = isCompleted ? t.done : t.label;
    if (valEl) {
      const chips = [];
      if (diff.years > 0) chips.push(`<span class="jt-chip"><strong>${diff.years}</strong>${t.y}</span>`);
      if (diff.months > 0 || !isCompleted) chips.push(`<span class="jt-chip"><strong>${diff.months}</strong>${t.m}</span>`);
      if (!isCompleted || diff.days > 0) chips.push(`<span class="jt-chip"><strong>${diff.days}</strong>${t.d}</span>`);
      if (isCompleted) {
        valEl.innerHTML = chips.join("");
      } else {
        const hms = `<span class="jt-hms" dir="ltr">${pad2(diff.hours)}:${pad2(diff.minutes)}:<span class="jt-sec">${pad2(diff.seconds)}</span></span>`;
        valEl.innerHTML = `${chips.join("")}${hms}`;
      }
    }
  });
}
updateJobTimers();
setInterval(updateJobTimers, 1000);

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
        "Microsoft Word: formatted travel itineraries, client proposals, invoices, and business letters.",
        "Organize client contact lists, supplier quotes, and weekly operational checklists."
      ],
      tags: ["Excel Sheets", "Word Docs", "Tracking & Budgets"]
    },
    ai: {
      badge: "Practical Tooling",
      title: "AI Tools & Workflows",
      desc: "Daily workflow powered by Claude Code, Antigravity, Google Gemini, and ChatGPT Codex for automation, multilingual ad copy, and rapid execution.",
      bullets: [
        "Building automations, landing pages, and content workflows with Claude Code, Antigravity, and ChatGPT Codex.",
        "Using Google Gemini for multilingual Kurdish, Arabic, and English ad scripts, research, and campaign angles.",
        "Drafting voiceover scripts, visual concepts, and quick-reply templates so client inquiries move faster."
      ],
      tags: ["Claude Code", "Antigravity", "Google Gemini", "ChatGPT Codex"]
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
        "Word: ئامادەکردنی بەرنامەی گەشت، ئۆفەرەکان، پسوڵە و نووسراوی فەرمی.",
        "ڕێکخستنی لیستی زانیاری کڕیاران، نرخی دابینکەرەکان و پشکنینی هەفتانەی کارەکان."
      ],
      tags: ["ئێکسڵ", "وۆرد", "بودجە و حیسابات"]
    },
    ai: {
      badge: "ئامرازی پراکتیکی",
      title: "زیرەکی دەستکرد (AI)",
      desc: "بەکارهێنانی ڕۆژانەی Claude Code، Antigravity، Google Gemini و ChatGPT Codex بۆ ئۆتۆمەیشن، تێکستی ڕیکلام بە سێ زمان و جێبەجێکردنی خێرا.",
      bullets: [
        "دروستکردنی ئۆتۆمەیشن، پەڕەی وێب و سیستەمی کارکردن لەگەڵ Claude Code، Antigravity و ChatGPT Codex.",
        "بەکارهێنانی Google Gemini بۆ سکریپتی ڕیکلام بە کوردی، عەرەبی و ئینگلیزی و توێژینەوەی کەمپین.",
        "ئامادەکردنی دەقی دەنگ، بیرۆکەی وێنە و قاڵبی وەڵامدانەوەی خێرا بۆ نامەی کڕیاران."
      ],
      tags: ["Claude Code", "Antigravity", "Google Gemini", "ChatGPT Codex"]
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
        "Word: إعداد برامج الرحلات، عروض الأسعار، الفواتير، والمراسلات الرسمية.",
        "تنظيم قوائم بيانات العملاء، عروض أسعار الموردين، وجداول المتابعة الأسبوعية."
      ],
      tags: ["جداول إكسل", "مستندات وورد", "تتبع وميزانيات"]
    },
    ai: {
      badge: "أدوات عملية",
      title: "أدوات وسير عمل الذكاء الاصطناعي",
      desc: "سير عمل يومي يعتمد على Claude Code وAntigravity وGoogle Gemini وChatGPT Codex للأتمتة، صياغة الإعلانات متعددة اللغات، وسرعة التنفيذ.",
      bullets: [
        "بناء الأتمتة وصفحات الويب وسير العمل باستخدام Claude Code وAntigravity وChatGPT Codex.",
        "استخدام Google Gemini لصياغة نصوص إعلانية بالكردية والعربية والإنجليزية وبحث زوايا الحملات.",
        "إعداد مسودات التعليق الصوتي والأفكار البصرية وقوالب الرد السريع لاستفسارات العملاء."
      ],
      tags: ["Claude Code", "Antigravity", "Google Gemini", "ChatGPT Codex"]
    }
  }
};

const skillCards = document.querySelectorAll(".skill-card[data-skill]");

function renderSkillCards() {
  const langKey = skillDetails[htmlEl.lang] ? htmlEl.lang : "en";
  const isRtl = langKey === "ckb" || langKey === "ar";
  const dirValue = isRtl ? "rtl" : "ltr";
  const dirAttr = isRtl ? ' dir="rtl"' : "";

  skillCards.forEach((card) => {
    const key = card.getAttribute("data-skill");
    const item = key ? skillDetails[langKey][key] : null;
    if (!item) return;

    const badgeEl = card.querySelector("[data-skill-badge]");
    const descEl = card.querySelector("[data-skill-desc]");
    const bulletsEl = card.querySelector("[data-skill-bullets]");
    const tagsEl = card.querySelector("[data-skill-tags]");

    if (badgeEl) {
      badgeEl.textContent = item.badge;
      badgeEl.setAttribute("dir", dirValue);
    }
    if (descEl) {
      descEl.textContent = item.desc;
      descEl.setAttribute("dir", dirValue);
    }
    if (bulletsEl) {
      bulletsEl.innerHTML = item.bullets.map((b) => `<li${dirAttr}>${b}</li>`).join("");
    }
    if (tagsEl) {
      tagsEl.innerHTML = item.tags.map((t) => `<span${dirAttr}>${t}</span>`).join("");
    }
  });
}

skillCards.forEach((card) => {
  const trigger = card.querySelector(".skill-trigger");
  if (!trigger) return;

  trigger.addEventListener("click", () => {
    const wasExpanded = card.classList.contains("is-expanded");
    skillCards.forEach((other) => {
      other.classList.remove("is-expanded");
      other.querySelector(".skill-trigger")?.setAttribute("aria-expanded", "false");
    });

    if (!wasExpanded) {
      card.classList.add("is-expanded");
      trigger.setAttribute("aria-expanded", "true");
    }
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
    locationPill: "Erbil, Iraqi Kurdistan",
    heroName: 'Anas Heewa <span class="grad-cyan">Mahmoud</span>',
    heroLead: 'Founder of <strong class="gold-text">Gala Tourism</strong>',
    heroBio: "I'm Anas Heewa Mahmoud from Erbil, Iraqi Kurdistan. I'm an entrepreneur who speaks Kurdish and English fluently along with Iraqi Arabic, and I run Gala Tourism. Feel free to reach me directly by phone or email.",
    callBtn: "Call +964 751 781 9424",
    emailBtn: 'Email · <span dir="ltr">anasheewa@gmail.com</span>',
    foot1: "Kurdish · English · Arabic · Direct Calls &amp; Email",
    cue1: "Experience &amp; Ventures",
    expKicker: "Track Record",
    expTitle: 'Work &amp; <span class="grad-gold">Experience</span>',
    tabAll: "All",
    tabTourism: "Tourism",
    tabMarketing: "Marketing",
    tabLogistics: "Logistics",
    tabMedia: "Media",
    galaDate: "2023 – Present",
    galaTitle: "Gala Tourism",
    galaRole: "Founder · Choman, Iraq",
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
    shkarTitle: "Shkar Real Estate",
    shkarDate: "2025 – Feb 2026",
    shkarDesc: "Cameraman and Video Editor: filmed property walkthroughs, architectural tours, and promotional real-estate reels, editing high-converting social campaigns in Premiere Pro and After Effects.",
    shkarB1: "Shot on-site property footage, stabilized walkthroughs, and aerial/interior showcases.",
    shkarB2: "Edited color-graded reels, motion graphics, and Arabic/Kurdish property promos.",
    tagCam: "Cameraman",
    tagVid: "Video Editor",
    logTitle: "Cross-Border Logistics",
    logDate: "2024 – 2025 · China → Kurdistan",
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
    sk5Meta: "Claude Code · Antigravity · Gemini · Codex",
    foot3: "Adobe Creative Cloud · Microsoft Office · Paid Ads",
    cue3: "Capabilities &amp; Logistics",
    capKicker: "Operations",
    capTitle: 'Workflow &amp; <span class="grad-amber">Execution</span>',
    acc1Title: "China → Kurdistan Logistics",
    acc1Body: "Supplier verification and factory pricing → freight consolidation and route tracking → customs clearance and final delivery in Erbil.",
    acc2Title: "Social Pages &amp; Paid Advertising",
    acc2Body: "Creative hook scripting and reel editing → Meta &amp; TikTok campaign targeting → daily comment and DM follow-up until booking.",
    acc3Title: "Tourism &amp; Customer Support",
    acc3Body: "Marketing villas on social media → helping tourists book their cabin, villa, or tourism places in Choman → direct phone and email support before, during, and after their stay.",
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
    foot5: "Anas Heewa Mahmoud · Erbil, Iraqi Kurdistan",
    cue5: "Kurdistan",
    kurdKicker: "Homeland",
    kurdTitle: 'Kurdistan <span class="grad-gold">Flag</span>',
    kurdFoot: "Erbil · Choman · Iraqi Kurdistan"
  },
  ckb: {
    printBtn: "چاپکردنی PDF",
    locationPill: "هەولێر، کوردستانی عێراق",
    heroName: 'ئەنەس هیوا <span class="grad-cyan">مەحمود</span>',
    heroLead: 'دامەزرێنەری <strong class="gold-text">گەلا تووریزم</strong>',
    heroBio: "من ئەنەس هیوا مەحمودم لە هەولێر، کوردستانی عێراق. وەک خاوەنکارێک بە ڕەوانی بە کوردی و ئینگلیزی و هەروەها عەرەبی عێراقی قسە دەکەم و گەلا تووریزم بەڕێوەدەبەم. دەتوانن ڕاستەوخۆ لە ڕێگەی تەلەفۆن یان ئیمەیڵەوە پەیوەندیم پێوە بکەن.",
    callBtn: 'پەیوەندی: <span dir="ltr">+964 751 781 9424</span>',
    emailBtn: 'ئیمەیڵ · <span dir="ltr">anasheewa@gmail.com</span>',
    foot1: "کوردی · ئینگلیزی · عەرەبی · پەیوەندی ڕاستەوخۆ و ئیمەیڵ",
    cue1: "ئەزموون و کارەکان",
    expKicker: "ئەزموونی کار",
    expTitle: 'کار و <span class="grad-gold">ئەزموون</span>',
    tabAll: "هەمووی",
    tabTourism: "گەشتیاری",
    tabMarketing: "بازاڕکردن",
    tabLogistics: "لۆجستیک",
    tabMedia: "میدیا",
    galaDate: "٢٠٢٣ – ئێستا",
    galaTitle: "گەلا تووریزم (Gala Tourism)",
    galaRole: "دامەزرێنەر · چۆمان، عێراق",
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
    shkarTitle: "خانووبەرەی شکار (Shkar Real Estate)",
    shkarDate: "٢٠٢٥ – شوباتی ٢٠٢٦",
    shkarDesc: "وێنەگر و مۆنتێری ڤیدیۆ: وێنەگرتنی پڕۆژە و یەکەکانی نیشتەجێبوون، گەشتی ناوەوەی خانووبەرە و ئامادەکردنی ڕیڵزی ڕیکلامی بە پرێمیەر پرۆ و ئافتەر ئیفێکتس.",
    shkarB1: "وێنەگرتنی مەیدانی بۆ خانووبەرە و دیمەنە ناوەکی و دەرەکییەکان.",
    shkarB2: "مۆنتاژ، ڕەنگکردن (Color Grading)، مۆشن گرافیک و ڕیکلامی کوردی و عەرەبی.",
    tagCam: "وێنەگر (Cameraman)",
    tagVid: "مۆنتێری ڤیدیۆ",
    logTitle: "لۆجستیک و هاوردەکردن",
    logDate: "٢٠٢٤ – ٢٠٢٥ · چین ← کوردستان",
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
    sk5Meta: "Claude Code · Antigravity · Gemini · Codex",
    foot3: "ئەدۆبی · مایکرۆسۆفت ئۆفیس · ڕیکلامی پارەدراو",
    cue3: "توانا و لۆجستیک",
    capKicker: "بەڕێوەبردن",
    capTitle: 'شێوازی <span class="grad-amber">کارکردن</span>',
    acc1Title: "لۆجستیکی چین ← کوردستان",
    acc1Body: "دڵنیابوون لە دابینکەر و نرخی کارگە ← کۆکردنەوەی بار و بەدواداچوونی ڕێگا ← گومرگ و گەیاندنی کۆتایی بۆ هەولێر.",
    acc2Title: "پەیجی سۆشیال میدیا و ڕیکلامی پارەدراو",
    acc2Body: "ئامادەکردنی سکریپت و مۆنتاژی ڕیڵز ← ئامانجگرتنی کەمپین لە مێتا و تیکتۆک ← بەدواداچوونی ڕۆژانەی کۆمێنت و نامە تا حجز.",
    acc3Title: "گەشتیاری و پاڵپشتی کڕیاران",
    acc3Body: "بەبازاڕکردنی ڤێلا و کابینەکان لە سۆشیال میدیا ← یارمەتیدانی گەشتیاران بۆ حجزکردنی کابینە، ڤێلا و شوێنە گەشتیارییەکانی چۆمان ← پاڵپشتی ڕاستەوخۆ لە ڕێگەی تەلەفۆن و ئیمەیڵ پێش، لە کاتی و دوای مانەوە.",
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
    foot5: "ئەنەس هیوا مەحمود · هەولێر، کوردستانی عێراق",
    cue5: "کوردستان",
    kurdKicker: "نیشتمان",
    kurdTitle: 'ئاڵای <span class="grad-gold">کوردستان</span>',
    kurdFoot: "هەولێر · چۆمان · کوردستانی عێراق"
  },
  ar: {
    printBtn: "طباعة PDF",
    locationPill: "أربيل، كردستان العراق",
    heroName: 'أنس هيوا <span class="grad-cyan">محمود</span>',
    heroLead: 'مؤسس <strong class="gold-text">غالا للسياحة (Gala Tourism)</strong>',
    heroBio: "أنا أنس هيوا محمود من أربيل، كردستان العراق. رائد أعمال أتحدث الكردية والإنجليزية بطلاقة إلى جانب العربية العراقية، وأدير شركة غالا للسياحة. يسعدني تواصلكم المباشر معي عبر الهاتف أو البريد الإلكتروني.",
    callBtn: 'اتصال: <span dir="ltr">+964 751 781 9424</span>',
    emailBtn: 'البريد الإلكتروني · <span dir="ltr">anasheewa@gmail.com</span>',
    foot1: "الكردية · الإنجليزية · العربية · متاح للاتصال المباشر والبريد الإلكتروني",
    cue1: "الخبرات والمشاريع",
    expKicker: "السجل المهني",
    expTitle: 'العمل <span class="grad-gold">والخبرة</span>',
    tabAll: "الكل",
    tabTourism: "السياحة",
    tabMarketing: "التسويق",
    tabLogistics: "اللوجستيك",
    tabMedia: "الإعلام",
    galaDate: "2023 – الحاضر",
    galaTitle: "غالا للسياحة (Gala Tourism)",
    galaRole: "المؤسس · جومان، العراق",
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
    shkarTitle: "شکار العقارية (Shkar Real Estate)",
    shkarDate: "2025 – فبراير 2026",
    shkarDesc: "مصور ومونتير فيديو: تصوير الجولات العقارية والمشاريع السكنية وإنتاج ريلز إعلانية احترافية باستخدام بريمير برو وأفتر إفكتس.",
    shkarB1: "تصوير ميداني للعقارات وجولات داخلية وخارجية بثبات عالٍ.",
    shkarB2: "مونتاج وتصحيح ألوان وموشن جرافيك وإعلانات عقارية بالعربية والكردية.",
    tagCam: "مصور فيديو",
    tagVid: "مونتير فيديو",
    logTitle: "اللوجستيك والشحن الدولي",
    logDate: "2024 – 2025 · الصين ← كردستان",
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
    sk5Meta: "Claude Code · Antigravity · Gemini · Codex",
    foot3: "أدوبي كريتيف كلاود · مايكروسوفت أوفيس · الإعلانات الممولة",
    cue3: "القدرات واللوجستيك",
    capKicker: "العمليات",
    capTitle: 'آلية <span class="grad-amber">التنفيذ</span>',
    acc1Title: "اللوجستيك: الصين ← كردستان",
    acc1Body: "التحقق من الموردين وأسعار المصانع ← تجميع الشحنات وتتبع المسار ← التخليص الجمركي والتسليم النهائي في أربيل.",
    acc2Title: "صفحات التواصل والإعلانات الممولة",
    acc2Body: "كتابة الخطاف الإعلاني ومونتاج الريلز ← استهداف حملات ميتا وتيك توك ← المتابعة اليومية للتعليقات والرسائل حتى إتمام الحجز.",
    acc3Title: "السياحة ودعم العملاء",
    acc3Body: "تسويق الفلل والكبائن على وسائل التواصل الاجتماعي ← مساعدة السياح في حجز الكابينة أو الفيلا والأماكن السياحية في جومان ← دعم مباشر عبر الهاتف والبريد الإلكتروني قبل الإقامة وأثناءها وبعدها.",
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
    foot5: "أنس هيوا محمود · أربيل، كردستان العراق",
    cue5: "كردستان",
    kurdKicker: "الوطن",
    kurdTitle: 'علم <span class="grad-gold">كردستان</span>',
    kurdFoot: "أربيل · جومان · كردستان العراق"
  }
};

const typedRoles = {
  en: ["Marketing Manager", "Page Manager", "Customer Support", "Motion Designer", "Paid Ads Specialist"],
  ckb: ["بەڕێوەبەری بازاڕکردن", "بەڕێوەبەری پەیج", "پاڵپشتی کڕیاران", "دیزاینەری مۆشن", "ڕیکلامی پارەدراو"],
  ar: ["مدير التسويق", "مدير الصفحات", "دعم العملاء", "مصمم موشن جرافيك", "أخصائي الإعلانات"]
};

const typedRoleEl = document.getElementById("typedRole");
const typedLineEl = typedRoleEl?.closest(".lead-typed-line");
let typeTimer = null;
let typeSessionId = 0;

function startTypewriter(lang) {
  typeSessionId += 1;
  if (typeTimer) {
    clearTimeout(typeTimer);
    typeTimer = null;
  }
  if (!typedRoleEl) return;

  const validLang = typedRoles[lang] ? lang : "en";
  const roles = typedRoles[validLang];
  const isRtl = validLang === "ckb" || validLang === "ar";
  if (typedLineEl) typedLineEl.setAttribute("dir", isRtl ? "rtl" : "ltr");

  if (prefersReducedMotion.matches) {
    typedRoleEl.textContent = roles.join(" · ");
    return;
  }

  let roleIndex = 0;
  let charIndex = 0;
  let isDeleting = false;
  const session = typeSessionId;

  const tick = () => {
    if (session !== typeSessionId) return;
    const current = roles[roleIndex];

    if (!isDeleting) {
      charIndex += 1;
      typedRoleEl.textContent = current.slice(0, charIndex);
      if (charIndex >= current.length) {
        isDeleting = true;
        typeTimer = setTimeout(tick, 1400);
        return;
      }
      typeTimer = setTimeout(tick, 65);
      return;
    }

    charIndex -= 1;
    typedRoleEl.textContent = current.slice(0, charIndex);
    if (charIndex <= 0) {
      isDeleting = false;
      roleIndex = (roleIndex + 1) % roles.length;
      typeTimer = setTimeout(tick, 220);
      return;
    }
    typeTimer = setTimeout(tick, 35);
  };

  typedRoleEl.textContent = "";
  typeTimer = setTimeout(tick, 240);
}

let langFadeTimer = null;
let langEnterTimer = null;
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
    renderSkillCards();
    startTypewriter(validLang);
    updateClock();
    updateJobTimers();
    positionLangPill(shouldAnimate);
  };

  if (!shouldAnimate) {
    swapContent();
    return;
  }

  if (langFadeTimer) clearTimeout(langFadeTimer);
  if (langEnterTimer) clearTimeout(langEnterTimer);
  if (avatarTimer) clearTimeout(avatarTimer);

  stageEl?.classList.remove("is-lang-entering");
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
    if (stageEl) {
      void stageEl.offsetWidth;
      stageEl.classList.add("is-lang-entering");
      langEnterTimer = setTimeout(() => {
        stageEl.classList.remove("is-lang-entering");
      }, 720);
    }
  }, 230);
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

renderSkillCards();
startTypewriter(htmlEl.lang || "en");
prefersReducedMotion.addEventListener?.("change", () => {
  startTypewriter(htmlEl.lang || "en");
});

// 60fps Waving Kurdistan Flag Renderer
function initKurdistanFlag() {
  const canvas = document.getElementById("kurdistanFlag");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  const W = canvas.width;
  const H = canvas.height;
  const flagW = 640;
  const flagH = 360;
  const padX = (W - flagW) / 2;
  const padY = (H - flagH) / 2;

  const off = document.createElement("canvas");
  off.width = flagW;
  off.height = flagH;
  const octx = off.getContext("2d");

  const stripeH = flagH / 3;
  octx.fillStyle = "#ED2024";
  octx.fillRect(0, 0, flagW, stripeH);
  octx.fillStyle = "#FFFFFF";
  octx.fillRect(0, stripeH, flagW, stripeH);
  octx.fillStyle = "#278E43";
  octx.fillRect(0, stripeH * 2, flagW, stripeH);

  const cx = flagW / 2;
  const cy = flagH / 2;
  const rays = 21;
  const outerR = flagH * 0.24;
  const innerR = flagH * 0.115;

  octx.fillStyle = "#FEBD11";
  octx.beginPath();
  for (let i = 0; i < rays * 2; i++) {
    const angle = (i * Math.PI) / rays - Math.PI / 2;
    const r = i % 2 === 0 ? outerR : innerR;
    const px = cx + Math.cos(angle) * r;
    const py = cy + Math.sin(angle) * r;
    if (i === 0) octx.moveTo(px, py);
    else octx.lineTo(px, py);
  }
  octx.closePath();
  octx.fill();

  octx.beginPath();
  octx.arc(cx, cy, innerR * 0.96, 0, Math.PI * 2);
  octx.fill();

  let startTime = null;
  function renderFrame(ts) {
    if (!startTime) startTime = ts;
    const t = prefersReducedMotion.matches ? 0 : (ts - startTime) * 0.0028;

    ctx.clearRect(0, 0, W, H);

    const poleGrad = ctx.createLinearGradient(padX - 10, 0, padX - 2, 0);
    poleGrad.addColorStop(0, "rgba(255,255,255,0.22)");
    poleGrad.addColorStop(0.5, "rgba(255,255,255,0.7)");
    poleGrad.addColorStop(1, "rgba(255,255,255,0.18)");
    ctx.fillStyle = poleGrad;
    ctx.beginPath();
    ctx.roundRect(padX - 8, padY - 12, 6, flagH + 34, 3);
    ctx.fill();

    ctx.fillStyle = "#ffd60a";
    ctx.beginPath();
    ctx.arc(padX - 5, padY - 15, 6, 0, Math.PI * 2);
    ctx.fill();

    const slices = 160;
    const sliceW = flagW / slices;
    for (let i = 0; i < slices; i++) {
      const u = i / slices;
      const sx = u * flagW;
      const amp = 4 + u * 16;
      const wave1 = Math.sin(u * 6.5 - t * 1.45);
      const wave2 = Math.sin(u * 12.0 - t * 2.1) * 0.25;
      const dy = (wave1 + wave2) * amp;
      const slope = Math.cos(u * 6.5 - t * 1.45);

      ctx.drawImage(off, sx, 0, sliceW + 1, flagH, padX + sx, padY + dy, sliceW + 1, flagH);

      if (slope > 0) {
        ctx.fillStyle = `rgba(255, 255, 255, ${(slope * 0.13 * (0.3 + u * 0.7)).toFixed(3)})`;
        ctx.fillRect(padX + sx, padY + dy, sliceW + 1, flagH);
      } else {
        ctx.fillStyle = `rgba(0, 0, 0, ${(-slope * 0.22 * (0.3 + u * 0.7)).toFixed(3)})`;
        ctx.fillRect(padX + sx, padY + dy, sliceW + 1, flagH);
      }
    }

    if (!prefersReducedMotion.matches) {
      requestAnimationFrame(renderFrame);
    }
  }

  requestAnimationFrame(renderFrame);
}
initKurdistanFlag();

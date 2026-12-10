const yearEl = document.getElementById("year");
if (yearEl) {
  yearEl.textContent = new Date().getFullYear();
}

// Live Erbil, Iraq clock
const clockEl = document.getElementById("erbilClock");
function updateClock() {
  if (!clockEl) return;
  const now = new Date();
  const formatted = new Intl.DateTimeFormat("en-US", {
    timeZone: "Asia/Baghdad",
    hour: "2-digit",
    minute: "2-digit",
    hour12: true
  }).format(now);
  clockEl.textContent = `Erbil · ${formatted}`;
}
updateClock();
setInterval(updateClock, 30000);

// Print / Save PDF
document.getElementById("printBtn")?.addEventListener("click", () => {
  window.print();
});

// Cursor ambient spotlight
const cursorGlow = document.getElementById("cursorGlow");
window.addEventListener("pointermove", (e) => {
  if (!cursorGlow) return;
  cursorGlow.style.left = `${e.clientX}px`;
  cursorGlow.style.top = `${e.clientY}px`;
});

// Interactive 3D tilt on cards (desktop)
if (window.matchMedia("(pointer: fine)").matches) {
  document.querySelectorAll(".tilt-card").forEach((card) => {
    card.addEventListener("mousemove", (e) => {
      const rect = card.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      card.style.transform = `perspective(900px) rotateX(${(-y * 4).toFixed(2)}deg) rotateY(${(x * 4).toFixed(2)}deg) translateY(-2px)`;
    });
    card.addEventListener("mouseleave", () => {
      card.style.transform = "";
    });
  });
}

// Interactive language selector
const langPills = document.querySelectorAll(".lang-pill");
const langReadout = document.getElementById("langReadout");
langPills.forEach((pill) => {
  pill.addEventListener("click", () => {
    langPills.forEach((p) => p.classList.remove("active"));
    pill.classList.add("active");
    if (langReadout) {
      langReadout.textContent = pill.getAttribute("data-lang") || "";
    }
  });
});

// Experience filter tabs
const tabBtns = document.querySelectorAll(".tab-btn");
const expCards = document.querySelectorAll(".exp-card");
tabBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    const filter = btn.getAttribute("data-filter") || "all";
    tabBtns.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");

    expCards.forEach((card) => {
      const tags = (card.getAttribute("data-tags") || "").split(" ");
      card.classList.toggle("is-hidden", filter !== "all" && !tags.includes(filter));
    });
  });
});

// Interactive skill inspector
const skillDetails = {
  ads: {
    kicker: "Growth & Campaigns",
    title: "Page Marketing & Paid Ads",
    desc: "I manage social pages end to end—building ad creatives, running paid campaigns, testing hooks, and handling DMs and customer support to turn attention into real bookings."
  },
  ae: {
    kicker: "Motion Design",
    title: "Adobe After Effects",
    desc: "Building clean motion graphics, kinetic typography, animated promos, and social-first visual hooks for brands and tourism campaigns."
  },
  pr: {
    kicker: "Video Post-Production",
    title: "Adobe Premiere Pro",
    desc: "Fast, high-retention video editing, pacing, audio syncing, and color finishing for reels, ads, and promotional storytelling."
  },
  ps: {
    kicker: "Visual Design",
    title: "Adobe Photoshop",
    desc: "Designing ad visuals, thumbnails, social posts, and clean brand graphics tailored for mobile feeds."
  },
  ai: {
    kicker: "Modern Tooling",
    title: "Applied AI Workflows",
    desc: "Using AI tools daily to accelerate content production, campaign ideation, and fast customer support."
  },
  tourism: {
    kicker: "Gala Tourism · Since 2023",
    title: "Tourism Operations & Customer Support",
    desc: "Handling travelers directly from first message to trip completion—planning itineraries, managing bookings, and solving issues on the spot."
  },
  logistics: {
    kicker: "China → Kurdistan Region",
    title: "Cross-Border Logistics & Imports",
    desc: "Coordinating suppliers, freight shipping, and delivery timelines to bring goods smoothly from China to the Kurdistan Region."
  }
};

const skillChips = document.querySelectorAll(".skill-chip");
const panelKicker = document.getElementById("panelKicker");
const panelTitle = document.getElementById("panelTitle");
const panelDesc = document.getElementById("panelDesc");

skillChips.forEach((chip) => {
  chip.addEventListener("click", () => {
    const key = chip.getAttribute("data-skill");
    const data = skillDetails[key];
    if (!data) return;

    skillChips.forEach((c) => c.classList.remove("active"));
    chip.classList.add("active");

    if (panelKicker) panelKicker.textContent = data.kicker;
    if (panelTitle) panelTitle.textContent = data.title;
    if (panelDesc) panelDesc.textContent = data.desc;
  });
});

// Scroll reveal
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
      }
    });
  },
  { threshold: 0.12 }
);
document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));

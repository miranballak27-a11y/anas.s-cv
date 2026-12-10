const root = document.documentElement;
const themeToggle = document.getElementById("themeToggle");
const printBtn = document.getElementById("printBtn");
const copyEmailBtn = document.getElementById("copyEmailBtn");
const toast = document.getElementById("toast");
const yearEl = document.getElementById("year");

if (yearEl) {
  yearEl.textContent = new Date().getFullYear();
}

const savedTheme = localStorage.getItem("cv-theme");
const initialTheme = savedTheme === "light" || savedTheme === "dark" ? savedTheme : "dark";
root.setAttribute("data-theme", initialTheme);
if (themeToggle) {
  themeToggle.textContent = initialTheme === "dark" ? "Light" : "Dark";
}

themeToggle?.addEventListener("click", () => {
  const current = root.getAttribute("data-theme") === "dark" ? "dark" : "light";
  const next = current === "dark" ? "light" : "dark";
  root.setAttribute("data-theme", next);
  localStorage.setItem("cv-theme", next);
  themeToggle.textContent = next === "dark" ? "Light" : "Dark";
});

printBtn?.addEventListener("click", () => {
  window.print();
});

copyEmailBtn?.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText("anasheewa@gmail.com");
    toast?.classList.add("show");
    setTimeout(() => toast?.classList.remove("show"), 2000);
  } catch {
    window.location.href = "mailto:anasheewa@gmail.com";
  }
});

// Experience filter tabs
const filterBtns = document.querySelectorAll(".filter-btn");
const roleItems = document.querySelectorAll(".role-item");

filterBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    const filter = btn.getAttribute("data-filter") || "all";
    filterBtns.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");

    roleItems.forEach((item) => {
      const tags = (item.getAttribute("data-tags") || "").split(" ");
      const visible = filter === "all" || tags.includes(filter);
      item.classList.toggle("is-hidden", !visible);
    });
  });
});

// Expandable capability cards
const expandables = document.querySelectorAll(".work-item.expandable");

expandables.forEach((card) => {
  const toggle = () => {
    const isOpen = card.classList.toggle("is-open");
    card.setAttribute("aria-expanded", String(isOpen));
  };
  card.addEventListener("click", toggle);
  card.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      toggle();
    }
  });
});

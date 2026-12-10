const root = document.documentElement;
const themeToggle = document.getElementById("themeToggle");
const printBtn = document.getElementById("printBtn");
const yearEl = document.getElementById("year");

if (yearEl) {
  yearEl.textContent = new Date().getFullYear();
}

const savedTheme = localStorage.getItem("cv-theme");
if (savedTheme === "light" || savedTheme === "dark") {
  root.setAttribute("data-theme", savedTheme);
  if (themeToggle) {
    themeToggle.textContent = savedTheme === "dark" ? "Light Mode" : "Dark Mode";
  }
}

themeToggle?.addEventListener("click", () => {
  const current = root.getAttribute("data-theme") === "light" ? "light" : "dark";
  const next = current === "dark" ? "light" : "dark";
  root.setAttribute("data-theme", next);
  localStorage.setItem("cv-theme", next);
  themeToggle.textContent = next === "dark" ? "Light Mode" : "Dark Mode";
});

printBtn?.addEventListener("click", () => {
  window.print();
});

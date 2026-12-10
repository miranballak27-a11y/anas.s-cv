const skillRows = document.querySelectorAll(".link-row");
const detailBox = document.getElementById("skillDetail");

skillRows.forEach((row) => {
  row.addEventListener("click", () => {
    skillRows.forEach((r) => r.classList.remove("active"));
    row.classList.add("active");
    const text = row.getAttribute("data-detail");
    if (detailBox && text) {
      detailBox.textContent = text;
    }
  });
});

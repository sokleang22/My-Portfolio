"use strict";
/* gallery.js — gallery page: category filter (clicking a picture opens it larger, see shared.js) */
if (document.body.dataset.page !== "home") shell();
const box = $("#gal"),
  cats = ["All", ...new Set(GALLERY.map((g) => g.cat))];
const filters = $("#filters");
if (box && filters) {
  filters.innerHTML = cats
    .map((c, i) => `<button${i ? "" : ' class="on"'}>${c}</button>`)
    .join("");
  filters.onclick = (e) => {
    const b = e.target.closest("button");
    if (!b) return;
    $$("button", filters).forEach((x) => x.classList.toggle("on", x === b));
    gallery(
      box,
      b.textContent === "All"
        ? GALLERY
        : GALLERY.filter((g) => g.cat === b.textContent),
    );
  };
  gallery(box, GALLERY);
}
reveal();

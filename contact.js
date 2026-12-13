"use strict";
/* contact.js — contact page: inquiry form, copy email, contact links */
if (document.body.dataset.page !== "home") shell();
const cf = $("#cform");
if (cf) {
  cf.innerHTML = formHTML();
  wireForm($(".frm", cf));
}
const contactLinks = $("#clinks");
if (contactLinks) {
  contactLinks.innerHTML =
    `<button class="card" data-copy><i class="fa-solid fa-envelope"></i> <b>${CONFIG.email}</b><br><span class="mut sm">Select to copy</span></button>` +
    SOCIAL.map(
      ([t, h, i]) =>
        `<a class="card" href="${h}" target="_blank" rel="noopener"><i class="${i}"></i> <b>${t}</b><br><span class="mut sm">Opens in a new tab</span></a>`,
    ).join("");
}
document.addEventListener("click", (e) => {
  if (e.target.closest("[data-copy]"))
    navigator.clipboard.writeText(CONFIG.email).then(
      () => toast("Email copied"),
      () => toast("Copy failed. Email: " + CONFIG.email),
    );
});
reveal();

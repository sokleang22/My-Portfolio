"use strict";
/* shared.js — used by every page: helpers, header, footer, background, scroll reveal, popup, forms, gallery.
   Load order on each page: config.js, shared.js, then the page's own file. */
const $ = (s, r = document) => r.querySelector(s),
  $$ = (s, r = document) => [...r.querySelectorAll(s)];
const SOCIAL = [
  ["Telegram", CONFIG.telegram, "fa-brands fa-telegram"],
  ["TikTok", CONFIG.tiktok, "fa-brands fa-tiktok"],
  ["GitHub", CONFIG.github, "fa-brands fa-github"],
  ["LinkedIn", CONFIG.linkedin, "fa-brands fa-linkedin"],
].filter((s) => s[1]);

/* ---------- shared header, footer, background ---------- */
function shell() {
  document.body.insertAdjacentHTML(
    "afterbegin",
    '<i class="blob b1"></i><i class="blob b2"></i><i id="glow"></i>',
  );
  for (let i = 0; i < 16; i++) {
    const d = document.createElement("i");
    d.className = "dot";
    d.style.cssText = `left:${Math.random() * 100}%;animation-delay:${-Math.random() * 10}s;animation-duration:${8 + Math.random() * 8}s`;
    document.body.append(d);
  }
  const here = location.pathname.split("/").pop() || "portfolio.html";
  const isHome = document.body.dataset.page === "home";
  const navHref = (file) =>
    isHome
      ? {
          "portfolio.html": "#home",
          "services.html": "#services",
          "gallery.html": "#gallery",
          "contact.html": "#contact",
        }[file] || file
      : file;
  $("#nav").outerHTML =
    `<header class="nav"><a class="logo" href="${navHref("portfolio.html")}">RYOMETO<b>.</b></a>
    <button class="burger" aria-label="Menu" aria-expanded="false"><i class="fa-solid fa-bars"></i></button>
    <nav class="links">${NAV.map(([h, t]) => `<a href="${navHref(h)}"${(!isHome && h === here) || (isHome && h === "portfolio.html") ? ' class="on"' : ""}>${t}</a>`).join("")}</nav></header>`;
  const burger = $(".burger"),
    links = $(".links");
  burger.onclick = () =>
    burger.setAttribute("aria-expanded", links.classList.toggle("open"));
  if (isHome) {
    const sectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          links
            .querySelectorAll("a")
            .forEach((link) =>
              link.classList.toggle(
                "on",
                link.getAttribute("href") === `#${entry.target.id}`,
              ),
            );
        });
      },
      { rootMargin: "-20% 0px -65% 0px" },
    );
    ["home", "services", "gallery", "contact"].forEach((id) => {
      const section = document.getElementById(id);
      if (section) sectionObserver.observe(section);
    });
  }
  document.body.insertAdjacentHTML(
    "beforeend",
    `<footer class="foot"><div><a class="logo" href="${navHref("portfolio.html")}">RYOMETO<b>.</b></a>
    <p class="mut">Building websites, landing pages and creative edits, one project at a time.</p></div>
    <div class="fl">${NAV.map(([h, t]) => `<a href="${navHref(h)}">${t}</a>`).join("")}<a href="hub.html">RyometoHub</a></div>
    <div class="fl">${SOCIAL.map(([t, h, i]) => `<a href="${h}" target="_blank" rel="noopener"><i class="${i}"></i> ${t}</a>`).join("")}</div>
    <p class="mut sm full">© ${new Date().getFullYear()} ${CONFIG.name}</p></footer>
    <button id="top" aria-label="Back to top"><i class="fa-solid fa-arrow-up"></i></button><div id="toast" role="status"></div>`,
  );
  const top = $("#top"),
    glow = $("#glow");
  top.onclick = () => scrollTo({ top: 0, behavior: "smooth" });
  addEventListener(
    "scroll",
    () => top.classList.toggle("show", scrollY > 400),
    { passive: true },
  );
  addEventListener("pointermove", (e) => {
    glow.style.left = e.clientX + "px";
    glow.style.top = e.clientY + "px";
  });
}
function toast(m) {
  const t = $("#toast");
  t.textContent = m;
  t.classList.add("show");
  setTimeout(() => t.classList.remove("show"), 2200);
}

/* ---------- scroll reveal, skill bars, counters ---------- */
function count(el) {
  const n = +el.dataset.n,
    step = Math.max(1, Math.round(n / 30));
  let c = 0;
  const t = setInterval(() => {
    c = Math.min(n, c + step);
    el.textContent = c;
    if (c === n) clearInterval(t);
  }, 40);
}
function reveal() {
  const io = new IntersectionObserver(
    (es) =>
      es.forEach((e) => {
        if (!e.isIntersecting) return;
        const t = e.target;
        t.classList.add("on");
        if (t.dataset.n) count(t);
        if (t.dataset.lv) t.style.setProperty("--w", t.dataset.lv + "%");
        io.unobserve(t);
      }),
    { threshold: 0.15 },
  );
  $$(".rv,[data-n],[data-lv]").forEach((e, i) => {
    e.style.transitionDelay = (i % 5) * 60 + "ms";
    io.observe(e);
  });
}
/* ---------- modal ---------- */
function modal(html) {
  let v = $(".veil");
  if (!v) {
    v = document.createElement("div");
    v.className = "veil";
    v.innerHTML = '<div class="box" role="dialog" aria-modal="true"></div>';
    document.body.append(v);
    v.addEventListener("click", (e) => {
      if (e.target === v || e.target.closest("[data-x]")) shut();
    });
    addEventListener("keydown", (e) => {
      if (e.key === "Escape") shut();
    });
  }
  const b = $(".box", v);
  b.innerHTML = html;
  v.classList.add("open");
  document.body.style.overflow = "hidden";
  const f = $("button,input,a", b);
  if (f) f.focus();
  return b;
}
function shut() {
  const v = $(".veil");
  if (v) v.classList.remove("open");
  document.body.style.overflow = "";
}

/* ---------- project inquiry form ---------- */
function formHTML(pre) {
  return `<form class="frm" novalidate>
    <label>Name<input name="name" autocomplete="name"></label>
    <label>Email<input name="email" type="email" autocomplete="email"></label>
    <label>Service<select name="service">${SERVICES.map((s) => `<option${s.id === pre ? " selected" : ""}>${s.title}</option>`).join("")}</select></label>
    <label>Preferred deadline<input name="deadline" type="date"></label>
    <label class="full">Budget (optional)<input name="budget" placeholder="For example: $100"></label>
    <label class="full">Project description<textarea name="msg" rows="4"></textarea></label>
    <p class="err" role="alert"></p>
    <div class="row full"><button class="btn" type="submit">Send by email</button><a class="btn ghost" href="${CONFIG.telegram}" target="_blank" rel="noopener">Message on Telegram</a></div></form>`;
}
function wireForm(f) {
  f.onsubmit = (e) => {
    e.preventDefault();
    const v = Object.fromEntries(new FormData(f)),
      er = $(".err", f);
    er.className = "err";
    if (v.name.trim().length < 2) {
      er.textContent = "Enter your name.";
      return;
    }
    if (!/^\S+@\S+\.\S+$/.test(v.email)) {
      er.textContent = "Enter a valid email address, like name@example.com.";
      return;
    }
    if (v.msg.trim().length < 10) {
      er.textContent = "Describe your project in at least 10 characters.";
      return;
    }
    const body = `Name: ${v.name}\nEmail: ${v.email}\nService: ${v.service}\nBudget: ${v.budget || "-"}\nDeadline: ${v.deadline || "-"}\n\n${v.msg}`;
    location.href = `mailto:${CONFIG.email}?subject=${encodeURIComponent("Project inquiry: " + v.service)}&body=${encodeURIComponent(body)}`;
    er.className = "err ok";
    er.textContent =
      "Your email app should open with this message ready. Nothing is sent until you press Send there.";
  };
}

/* ---------- pictures + gallery (used by the services and gallery pages) ---------- */
const pic = (x) =>
  `<div class="pic"><span>Add your image:<br>${x.img}</span><img src="${x.img}" alt="${x.title}" loading="lazy" onerror="this.remove()"></div>`;
function gallery(box, items) {
  box.innerHTML = items.length
    ? items
        .map(
          (g) =>
            `<button class="gi" ${g.projectId ? `data-gallery-project="${g.projectId}"` : `data-g="${GALLERY.indexOf(g)}"`} aria-label="${g.projectId ? `Preview ${g.title} website` : `Open ${g.title}`}">${pic(g)}<span class="cap">${g.title}${g.projectId ? " · Live website" : ""}</span></button>`,
        )
        .join("")
    : '<p class="mut">No work in this category yet.</p>';
}
document.addEventListener("click", (e) => {
  const liveProject = e.target.closest("[data-gallery-project]");
  if (liveProject) {
    const p = PROJECTS.find((project) => project.id === liveProject.dataset.galleryProject);
    if (!p) return;
    let url;
    try {
      url = new URL(p.liveUrl, location.href);
      if (!/^https?:$/.test(url.protocol)) return;
    } catch {
      return;
    }
    const safeUrl = url.href.replace(/&/g, "&amp;").replace(/\"/g, "&quot;");
    modal(`<div class="bh"><div><h3>${p.title}</h3><small class="mut">Scroll inside the preview to explore the website.</small></div><div class="r"><a class="btn ghost sm" href="${safeUrl}" target="_blank" rel="noopener noreferrer">Open full website</a><button class="btn ghost sm" data-x>Close</button></div></div><div class="gallery-live-frame"><iframe src="${safeUrl}" title="${p.title} live website preview" loading="lazy" referrerpolicy="strict-origin-when-cross-origin"></iframe></div><p class="mut sm">If the website host blocks the preview, use “Open full website”.</p>`);
    return;
  }
  // open a gallery picture larger
  const b = e.target.closest("[data-g]");
  if (!b) return;
  const g = GALLERY[b.dataset.g];
  modal(
    `<div class="bh"><div><h3>${g.title}</h3><small class="mut">${g.cat}</small></div><button class="btn ghost sm" data-x>Close</button></div><div class="lbx">${pic(g)}</div>`,
  );
});

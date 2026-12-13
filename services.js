"use strict";
/* services.js — services page: service cards, example previews, picture slider, project form */
/* ---------- services grid ---------- */
function services() {
  const g = $("#svc");
  if (!g) return;
  const label = {
    ready: "Available",
    learning: "Learning",
    soon: "Coming soon",
  };
  g.innerHTML = SERVICES.map(
    (
      s,
    ) => `<article class="card rv"><span class="st ${s.status}">${label[s.status]}</span>
    <div class="ic"><i class="fa-solid ${s.icon}"></i></div><h3>${s.title}</h3><p class="mut">${s.desc}</p>
    <div class="tags">${s.tools.map((t) => `<span>${t}</span>`).join("")}</div>
    <div class="row"><button class="btn ghost sm" data-ex="${s.id}">View Example</button><button class="btn sm" data-ask="${s.id}">Discuss a Project</button></div></article>`,
  ).join("");
}

function renderProjects() {
  const grid = $("#projects");
  if (!grid || !Array.isArray(PROJECTS) || !PROJECTS.length) return;
  grid.innerHTML = PROJECTS.map((p) => `<article class="card project-card">
    <button class="project-cover" type="button" data-project="${p.id}" aria-label="Preview ${p.title}">
      <img src="${p.cover}" alt="${p.title} website cover" loading="lazy" onerror="this.closest('.project-cover').classList.add('missing'); this.remove()">
      <span><i class="fa-solid fa-arrow-up-right-from-square"></i> Preview website</span>
    </button>
    <div class="project-info"><h3>${p.title}</h3><p class="mut">${p.description}</p>
      <div class="tags">${p.tools.map((t) => `<span>${t}</span>`).join("")}</div>
      <button class="btn sm" type="button" data-project="${p.id}">Scroll through the website</button>
    </div>
  </article>`).join("");
}

function projectPreview(id) {
  const p = PROJECTS.find((item) => item.id === id);
  if (!p) return;
  let url;
  try {
    url = new URL(p.liveUrl, location.href);
    if (!/^https?:$/.test(url.protocol)) throw new Error("Unsupported URL");
  } catch {
    return;
  }
  const safeUrl = url.href.replace(/&/g, "&amp;").replace(/"/g, "&quot;");
  const b = modal(`<div class="bh"><div><h3>${p.title}</h3><small class="mut">Scroll inside the preview to explore the full page.</small></div>
    <div class="r"><button class="btn ghost sm" data-project-size="desktop" aria-label="Desktop preview"><i class="fa-solid fa-desktop"></i></button>
    <button class="btn ghost sm" data-project-size="mobile" aria-label="Mobile preview"><i class="fa-solid fa-mobile-screen"></i></button>
    <a class="btn ghost sm" href="${safeUrl}" target="_blank" rel="noopener noreferrer">Open full website</a>
    <button class="btn ghost sm" data-x>Close</button></div></div>
    <div class="live-frame"><iframe src="${safeUrl}" title="${p.title} live website preview" loading="lazy" referrerpolicy="strict-origin-when-cross-origin" allow="fullscreen"></iframe></div>
    <p class="mut sm live-note">If the preview is blocked by the website host, use “Open full website”.</p>`);
  const frame = $(".live-frame", b);
  $$('[data-project-size]', b).forEach((button) => button.onclick = () => {
    frame.classList.toggle("mobile", button.dataset.projectSize === "mobile");
  });
}

/* ---------- sample project previews (fictional content) ---------- */
const PRODUCTS = [
  ["Linen Shirt", "$24", "Tops"],
  ["Denim Jacket", "$58", "Outerwear"],
  ["Canvas Tote", "$18", "Accessories"],
  ["Wool Cap", "$15", "Accessories"],
  ["Cotton Tee", "$16", "Tops"],
  ["Rain Coat", "$64", "Outerwear"],
];
function demo(d) {
  const c = `style="--c:${d.color || "#17181a"}"`;
  if (d.type === "site")
    return `<div ${c}><div class="ms-nav"><b>${d.brand}</b><span>${d.items.map((i) => `<a data-go="${i}">${i}</a>`).join("")}</span></div>
    <section class="ms-hero"><h3>${d.tag}</h3><p>Sample content for a fictional client. Replace it with real words and photos.</p><button class="btn sm" data-go="${d.items[d.items.length - 1]}">Get in touch</button></section>
    ${d.items.map((i) => `<section class="ms-sec" data-sec="${i}"><h4>${i}</h4><p class="mut">A short description for the ${i} section goes here.</p><div class="ms-cards"><i></i><i></i><i></i></div></section>`).join("")}</div>`;
  if (d.type === "store")
    return `<div ${c}><div class="ms-nav"><b>${d.brand}</b><span><a data-go="Shop">Shop</a><a data-go="Visit">Visit</a></span></div>
    <section class="ms-hero"><h3>${d.tag}</h3><p>Browse, search and filter, just like a real product page.</p></section>
    <section class="ms-sec" data-sec="Shop"><div class="chips">${["All", "Tops", "Outerwear", "Accessories"].map((x, i) => `<button data-cat="${x}"${i ? "" : ' class="on"'}>${x}</button>`).join("")}</div>
    <input class="q" placeholder="Search products" aria-label="Search products"><div class="pg"></div><p class="mut sm" style="margin-top:.8rem">Online payment and real orders need extra integration.</p></section>
    <section class="ms-sec" data-sec="Visit"><h4>Visit the shop</h4><p class="mut">Sample address and opening hours.</p></section></div>`;
  if (d.type === "ui")
    return `<div ${c}><div class="ms-nav"><b>${d.brand}</b><span><a data-go="Tabs">Tabs</a><a data-go="FAQ">FAQ</a><a data-go="Form">Form</a></span></div>
    <section class="ms-hero"><h3>Interactive pages built with HTML, CSS and JavaScript</h3><p>Everything here runs in the browser. Try the buttons, tabs and form.</p><button class="btn sm" data-like>Likes: <b>0</b></button></section>
    <section class="ms-sec" data-sec="Tabs"><h4>Tabs</h4><div class="chips">${["Design", "Code", "Launch"].map((t, i) => `<button data-tab="${i}"${i ? "" : ' class="on"'}>${t}</button>`).join("")}</div><p class="tabp mut">${UI_TABS[0]}</p></section>
    <section class="ms-sec"><h4>Theme switch</h4><label class="sw"><input type="checkbox" data-dark> Dark card</label><div class="uicard"><b>Sample card</b><p>Flip the switch to change this card’s theme.</p></div></section>
    <section class="ms-sec" data-sec="FAQ"><h4>FAQ</h4><details open><summary>What is a frontend website?</summary><p class="mut">The part people see and use in the browser: layout, colours, buttons and animation.</p></details><details><summary>Will it work on a phone?</summary><p class="mut">Yes. Pages adapt to phones, tablets and desktops.</p></details></section>
    <section class="ms-sec" data-sec="Form"><h4>Form with validation</h4><form class="nl" data-nl novalidate><input class="q" type="email" placeholder="you@example.com" aria-label="Email address"><button class="btn sm">Subscribe</button></form><small class="nlm mut"></small></section></div>`;
  if (d.type === "photo")
    return `<div class="zoom"><div class="zstage" tabindex="0" aria-label="Poster viewer. Scroll to zoom, drag to move."><img alt="" draggable="false"><div class="zmsg" hidden></div><div class="zhint">Scroll to zoom. Drag to move. Double-click to zoom in.</div></div>
    <div class="zbar"><button data-z="-" aria-label="Zoom out">−</button><span class="zv">100%</span><button data-z="+" aria-label="Zoom in">+</button><button data-z="0">Reset</button></div>
    <div class="zthumbs">${d.images.map((s, i) => `<button data-zi="${i}" aria-label="Poster ${i + 1}"><img src="${s}" alt="" onerror="this.remove()"></button>`).join("")}</div></div>`;
  if (d.type === "video")
    return `<div class="vid">${d.src ? `<video controls preload="metadata" src="${d.src}"${d.poster ? ` poster="${d.poster}"` : ""}></video>` : "<p>No sample video yet.<br>Set <code>demo.src</code> for this service in portfolio.js.</p>"}</div>`;
  return '<div class="vid"><p>Example coming soon. I will add it once I have built it.</p></div>';
}
const UI_TABS = [
  "Pick colours, fonts and spacing so the page feels like your brand.",
  "Clean HTML, CSS and JavaScript that works on phones and desktops.",
  "Put the files on any web host and share the link.",
];

/* ---------- poster viewer: scroll or pinch to zoom, drag to move, double-click to zoom ---------- */
function zoomer(vw, images) {
  const st = $(".zstage", vw),
    im = $("img", st),
    zv = $(".zv", vw),
    msg = $(".zmsg", vw),
    pts = new Map();
  let s = 1,
    x = 0,
    y = 0,
    d0 = 0;
  const draw = () => {
    im.style.transform = `translate(-50%,-50%) translate(${x}px,${y}px) scale(${s})`;
    zv.textContent = Math.round(s * 100) + "%";
  };
  const zoom = (n, px = 0, py = 0) => {
    // px, py: point to zoom around, measured from the viewer's centre
    n = Math.min(8, Math.max(1, n));
    x = px - ((px - x) * n) / s;
    y = py - ((py - y) * n) / s;
    s = n;
    if (s === 1) x = y = 0;
    draw();
  };
  const at = (e) => {
    const r = st.getBoundingClientRect();
    return [e.clientX - r.left - r.width / 2, e.clientY - r.top - r.height / 2];
  };
  const dist = () => {
    const [a, b] = [...pts.values()];
    return Math.hypot(a[0] - b[0], a[1] - b[1]);
  };
  st.addEventListener(
    "wheel",
    (e) => {
      e.preventDefault();
      zoom(s * (e.deltaY < 0 ? 1.15 : 1 / 1.15), ...at(e));
    },
    { passive: false },
  );
  st.ondblclick = (e) => zoom(s > 1 ? 1 : 2.5, ...at(e));
  st.onpointerdown = (e) => {
    st.setPointerCapture(e.pointerId);
    pts.set(e.pointerId, [e.clientX, e.clientY]);
    if (pts.size === 2) d0 = dist() / s;
  };
  st.onpointermove = (e) => {
    const p = pts.get(e.pointerId);
    if (!p) return;
    pts.set(e.pointerId, [e.clientX, e.clientY]);
    if (pts.size === 2) {
      const [a, b] = [...pts.values()],
        r = st.getBoundingClientRect(); // pinch on touch screens
      zoom(
        dist() / d0,
        (a[0] + b[0]) / 2 - r.left - r.width / 2,
        (a[1] + b[1]) / 2 - r.top - r.height / 2,
      );
    } else if (s > 1) {
      x += e.clientX - p[0];
      y += e.clientY - p[1];
      draw();
    } // drag to move
  };
  st.onpointerup = st.onpointercancel = (e) => pts.delete(e.pointerId);
  st.onkeydown = (e) => {
    if (e.key === "+" || e.key === "=") zoom(s * 1.4);
    else if (e.key === "-") zoom(s / 1.4);
    else if (e.key === "0") zoom(1);
  };
  $$("[data-z]", vw).forEach(
    (b) =>
      (b.onclick = () =>
        zoom(
          b.dataset.z === "0" ? 1 : b.dataset.z === "+" ? s * 1.4 : s / 1.4,
        )),
  );
  const load = (i) => {
    s = 1;
    x = y = 0;
    draw();
    im.hidden = true;
    msg.hidden = true;
    im.onload = () => {
      im.hidden = false;
      msg.hidden = true;
    };
    im.onerror = () => {
      im.hidden = true;
      msg.hidden = false;
      msg.textContent = "Add your poster here: " + images[i];
    };
    im.src = images[i];
    im.alt = "Poster " + (i + 1);
    $$("[data-zi]", vw).forEach((b, j) => b.classList.toggle("on", j === i));
  };
  $$("[data-zi]", vw).forEach((b) => (b.onclick = () => load(+b.dataset.zi)));
  load(0);
}

function preview(id) {
  const s = SERVICES.find((x) => x.id === id),
    d = s.demo,
    web = /^(site|store|ui)$/.test(d.type);
  const b =
    modal(`<div class="bh"><div><h3>${s.title}</h3><small class="mut">Sample project with fictional content, not client work</small></div>
    <div class="r">${web ? '<button class="btn ghost sm" data-m="0" aria-label="Desktop view"><i class="fa-solid fa-desktop"></i></button><button class="btn ghost sm" data-m="1" aria-label="Mobile view"><i class="fa-solid fa-mobile-screen"></i></button>' : ""}
    ${d.url ? `<a class="btn ghost sm" href="${d.url}" target="_blank" rel="noopener">Open full demo</a>` : ""}
    <button class="btn sm" data-ask="${s.id}">Discuss this project</button><button class="btn ghost sm" data-x>Back to portfolio</button></div></div>
    <div class="frame"><div class="fbar"><i></i><i></i><i></i></div><div class="view${d.type === "photo" ? " tall" : ""}">${demo(d)}</div></div>`);
  const fr = $(".frame", b),
    vw = $(".view", b);
  $$("[data-m]", b).forEach(
    (x) => (x.onclick = () => fr.classList.toggle("m", x.dataset.m === "1")),
  );
  vw.addEventListener("click", (e) => {
    // in-preview navigation
    const a = e.target.closest("[data-go]");
    if (!a) return;
    const t = $(`[data-sec="${a.dataset.go}"]`, vw);
    if (t) vw.scrollTo({ top: t.offsetTop - 50, behavior: "smooth" });
  });
  if (d.type === "store") {
    let cat = "All";
    const q = $(".q", vw),
      pg = $(".pg", vw);
    const paint = () => {
      const t = q.value.toLowerCase();
      const r = PRODUCTS.filter(
        (p) =>
          (cat === "All" || p[2] === cat) && p[0].toLowerCase().includes(t),
      );
      pg.innerHTML = r.length
        ? r
            .map(
              (p) =>
                `<div><i></i><b>${p[0]}</b><br><span class="mut">${p[1]}</span></div>`,
            )
            .join("")
        : '<p class="mut">No products match. Try another filter.</p>';
    };
    $$("[data-cat]", vw).forEach(
      (x) =>
        (x.onclick = () => {
          cat = x.dataset.cat;
          $$("[data-cat]", vw).forEach((y) =>
            y.classList.toggle("on", y === x),
          );
          paint();
        }),
    );
    q.oninput = paint;
    paint();
  }
  if (d.type === "ui") {
    $$("[data-tab]", vw).forEach(
      (t) =>
        (t.onclick = () => {
          $$("[data-tab]", vw).forEach((x) =>
            x.classList.toggle("on", x === t),
          );
          $(".tabp", vw).textContent = UI_TABS[t.dataset.tab];
        }),
    );
    const lk = $("[data-like] b", vw);
    $("[data-like]", vw).onclick = () => (lk.textContent = +lk.textContent + 1);
    $("[data-dark]", vw).onchange = (e) =>
      $(".uicard", vw).classList.toggle("dk", e.target.checked);
    const f = $("[data-nl]", vw);
    f.onsubmit = (e) => {
      e.preventDefault();
      $(".nlm", vw).textContent = /^\S+@\S+\.\S+$/.test($("input", f).value)
        ? "Looks good! (Sample form, nothing is sent.)"
        : "Please enter a valid email address.";
    };
  }
  if (d.type === "photo") zoomer(vw, d.images);
}

function inquiry(id) {
  const b = modal(
    '<div class="bh"><h3>Discuss a project</h3><button class="btn ghost sm" data-x>Close</button></div>' +
      formHTML(id),
  );
  wireForm($(".frm", b));
}

/* ---------- picture slider (auto-slides, arrows, dots, or scroll/swipe) ---------- */
function slider() {
  const s = $("#slider");
  if (!s) return;
  s.innerHTML = `<div class="track" tabindex="0">${SLIDES.map((x) => `<figure>${pic(x)}<figcaption><b>${x.title}</b><span>${x.cat}</span></figcaption></figure>`).join("")}</div>
    <button class="sl prev" aria-label="Previous picture"><i class="fa-solid fa-chevron-left"></i></button>
    <button class="sl next" aria-label="Next picture"><i class="fa-solid fa-chevron-right"></i></button>
    <div class="dots">${SLIDES.map((_, i) => `<button aria-label="Picture ${i + 1}"></button>`).join("")}</div>`;
  const tr = $(".track", s),
    n = SLIDES.length;
  let i = 0,
    hold = false,
    w;
  const dots = () =>
    $$(".dots button", s).forEach((d, j) => d.classList.toggle("on", j === i));
  const go = (k) => {
    i = (k + n) % n;
    tr.scrollTo({ left: i * tr.clientWidth, behavior: "smooth" });
    dots();
  };
  tr.addEventListener(
    "scroll",
    () => {
      i = Math.round(tr.scrollLeft / tr.clientWidth);
      dots();
    },
    { passive: true },
  );
  $(".prev", s).onclick = () => go(i - 1);
  $(".next", s).onclick = () => go(i + 1);
  $$(".dots button", s).forEach((d, j) => (d.onclick = () => go(j)));
  s.onmouseenter = s.onfocusin = () => (hold = true);
  s.onmouseleave = s.onfocusout = () => (hold = false);
  s.addEventListener(
    "touchstart",
    () => {
      hold = true;
      clearTimeout(w);
      w = setTimeout(() => (hold = false), 6000);
    },
    { passive: true },
  );
  if (!matchMedia("(prefers-reduced-motion:reduce)").matches)
    setInterval(() => {
      if (!hold) go(i + 1);
    }, 4000);
  dots();
}

/* ---------- start ---------- */
document.addEventListener("click", (e) => {
  const project = e.target.closest("[data-project]");
  if (project) {
    projectPreview(project.dataset.project);
    return;
  }
  const x = e.target.closest("[data-ex],[data-ask]");
  if (!x) return;
  if (x.dataset.ex) preview(x.dataset.ex);
  else inquiry(x.dataset.ask);
});
if (document.body.dataset.page !== "home") shell();
services();
renderProjects();
slider();
if ($("#gal") && !$("#filters")) gallery($("#gal"), GALLERY.slice(0, 6));
reveal();

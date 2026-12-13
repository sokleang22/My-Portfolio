"use strict";
/* portfolio.js — home page: typing animation and CV button */
function typing() {
  const el = $("#type");
  if (!el) return;
  const R = [
    "Frontend Developer",
    "Web Designer",
    "Video Editor",
    "Creative Problem Solver",
  ];
  let i = 0,
    j = 0,
    del = false;
  (function t() {
    const w = R[i];
    j += del ? -1 : 1;
    el.textContent = w.slice(0, j);
    let ms = del ? 40 : 80;
    if (!del && j === w.length) {
      del = true;
      ms = 1400;
    } else if (del && j === 0) {
      del = false;
      i = (i + 1) % R.length;
      ms = 300;
    }
    setTimeout(t, ms);
  })();
}

const cv = $("#cv");
if (cv && CONFIG.cv) {
  cv.href = CONFIG.cv;
  cv.hidden = false;
}
shell();
typing();
reveal();

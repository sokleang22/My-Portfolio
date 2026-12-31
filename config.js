/* config.js — everything you edit: contact details, services, menu, slider and gallery pictures */
"use strict";
/* ===== EDIT THESE ===== */
const CONFIG = {
  name: "Ryometo",
  email: "sokleangkun400@gmail.com", // used by the contact form (opens your email app) and Copy email
  telegram: "https://t.me/sokleang22",
  tiktok: "https://tiktok.com/@___anime.sl.edit",
  github: "https://github.com/sokleang22",
  linkedin: "", // leave empty to hide
  cv: "", // e.g. 'cv.pdf' — shows a Download CV button when set
};
// status: 'ready' | 'learning' | 'soon' — only mark "ready" what you can really deliver.
// demo.url = full live demo link (optional). Posters: demo.images = your poster files (visitors can zoom in on them). Video: demo.src = video path.
const SERVICES = [
  {
    id: "portfolio",
    icon: "fa-user-astronaut",
    title: "Personal Portfolio Website",
    status: "ready",
    tools: ["HTML", "CSS", "JavaScript"],
    desc: "A portfolio for developers, designers, students and job seekers: introduction, skills, projects, CV and contact details.",
    demo: {
      type: "site",
      brand: "Alex Rivera",
      tag: "Student and frontend developer",
      color: "#17181a",
      items: ["About", "Skills", "Projects", "Contact"],
    },
  },
  {
    id: "company",
    icon: "fa-building",
    title: "Company Introduction Website",
    status: "ready",
    tools: ["HTML", "CSS", "JavaScript"],
    desc: "Introduce a business online with Home, About Us, Services, Gallery and Contact sections.",
    demo: {
      type: "site",
      brand: "Nova Studio",
      tag: "We help local brands grow",
      color: "#0d9488",
      items: ["About Us", "Services", "Gallery", "Contact"],
    },
  },
  {
    id: "frontend",
    icon: "fa-code",
    title: "Frontend Website Development",
    status: "ready",
    tools: ["HTML", "CSS", "JavaScript"],
    desc: "Responsive, interactive interfaces: landing pages, dashboards, product pages and business sites.",
    demo: { type: "ui", brand: "Pixel UI", color: "#4f46e5" },
  },
  // {
  //   id: "video",
  //   icon: "fa-film",
  //   title: "Video Editing",
  //   status: "ready",
  //   tools: ["Transitions", "Subtitles", "Music", "Color"],
  //   desc: "Edits for social media, YouTube, ads and personal projects, with text, effects and colour adjustments.",
  //   demo: {
  //     type: "video",
  //     src: "video/content video.mp4",
  //     poster: "image/Screenshot 2026-11-27 093539.png",
  //   },
  // },
  {
    id: "photo",
    icon: "fa-image",
    title: "Photo Editing and Poster Design",
    status: "ready",
    tools: ["Posters", "Thumbnails", "Retouching"],
    desc: "Photo editing and custom posters for your page, shop or event: social media graphics, thumbnails, and colour and lighting fixes.",
    demo: {
      type: "photo",
      images: ["image/Untitled-1.jpg", "image/Untitled-2.jpg"],
    },
  },
  {
    id: "landing",
    icon: "fa-rocket",
    title: "Landing Page Design",
    status: "ready",
    tools: ["HTML", "CSS", "JavaScript"],
    desc: "Focused pages for a product, service or event: clear headline, strong call to action, modern layout.",
    demo: {
      type: "site",
      brand: "Brewly",
      tag: "Coffee subscriptions, delivered",
      color: "#b45309",
      items: ["Features", "Pricing", "FAQ", "Sign up"],
    },
  },
  {
    id: "store",
    icon: "fa-shop",
    title: "Small Business Product Showcase",
    status: "ready",
    tools: ["HTML", "CSS", "JavaScript"],
    desc: "A website for a clothing, accessory or coffee shop with product photos, prices, search and filters. Online payment and real orders need extra integration.",
    demo: {
      type: "store",
      brand: "Loom & Thread",
      tag: "Everyday clothing, fictional shop",
      color: "#9f1239",
    },
  },
  {
    id: "ui",
    icon: "fa-pen-ruler",
    title: "Website UI and Page Design",
    status: "ready",
    tools: ["Layout", "Typography", "Colour"],
    desc: "Modern About, Contact, service and dashboard pages, or a fresh look for an existing site.",
    demo: {
      type: "site",
      brand: "Fieldnote",
      tag: "A cleaner layout for an existing site",
      color: "#1d4ed8",
      items: ["About", "Pricing", "Contact"],
    },
  },
  {
    id: "fullstack",
    icon: "fa-server",
    title: "Full-Stack Systems and Websites",
    status: "soon",
    tools: ["Frontend", "Backend", "Database"],
    desc: "Complete systems with a frontend, a backend and a database, such as logins, admin panels and online ordering. Coming soon while I learn.",
    demo: { type: "soon" },
  },
  {
    id: "other",
    icon: "fa-wand-magic-sparkles",
    title: "Other Creative Digital Projects",
    status: "soon",
    tools: ["JavaScript", "UI"],
    desc: "Music player interfaces, link pages, interactive galleries and small JavaScript apps. Added as I learn.",
    demo: { type: "soon" },
  },
];

// Website projects: the cover is a thumbnail; the liveUrl is shown in a scrollable preview.
// Replace liveUrl with your Vercel/Netlify URL when you publish the project.
const PROJECTS = [
  {
    id: "coffee-store",
    title: "Coffee store",
    description: "A coffee shop website built to showcase the store and its products.",
    cover: "image/web1.png",
    liveUrl: "https://coffee-storee.vercel.app/",
    tools: ["HTML", "CSS", "JavaScript"],
  },
  {
    id: "",
    title: "",
    description: "",
    cover: "",
    liveUrl: "",
    tools: ["HTML", "CSS", "JavaScript"],
  },
  {
    id: "login-register-page",
    title: "Login and Register Page",
    description: "A simple login and registration page for a web application.",
    cover: "image/web3.png",
    liveUrl: "https://login-register-page-liard.vercel.app/",
    tools: ["HTML", "CSS", "JavaScript"],
  },
  {
    id: "Coffee-store",
    title: "Coffee store",
    description: "A coffee shop website built to showcase the store and its products.",
    cover: "image/web4.png",
    liveUrl: "https://my-coffee-store-dusky.vercel.app/",
    tools: ["HTML", "CSS", "JavaScript"],
  },
  {
    id: "Bio Link",
    title: "Bio Link Page",
    description: "A modern, responsive Bio Link Landing Website that brings all your social media, portfolio, projects, and contact links together in one stylish, customizable, and interactive digital profile.",
    cover: "image/web5.png",
    liveUrl: "https://bio-link-landing-page.vercel.app/",
    tools: ["HTML", "CSS", "JavaScript"],
  },
  {
    id: "Ryometo-Coffee-store",
    title: "Coffee Store Landing Page",
    description: "A stylish coffee shop website featuring handcrafted coffee, delicious treats, premium beverages, and a cozy atmosphere.",
    cover: "image/web6.png",
    liveUrl: "https://ryometo-coffee-ryometo-coffee.vercel.app/",
    tools: ["HTML", "CSS", "JavaScript"],
  },
];

// Top menu: [file, label]
const NAV = [
  ["portfolio.html", "Home"],
  ["services.html", "Services"],
  ["gallery.html", "Gallery"],
  ["contact.html", "Contact"],
];

/* Pictures for the services slider and the gallery.
   Put your image files in these folders (images/slides and images/work) and use the same file names,
   or change the names below. Until a file exists, a grey box shows its path.
   cat = the filter name on the Gallery page (Posters, Websites, Photos, Video). */
const SLIDES = [
  { img: "image/web2.png", title: "School Website", cat: "Websites" },
  { img: "image/web1.png", title: "Coffee Website", cat: "Websites" },
  { img: "image/web4.png", title: "Coffee Website", cat: "Websites" },
  { img: "image/web3.png", title: "Login Register", cat: "Websites" },
];
const GALLERY = [
  { img: "image/Untitled-1.jpg", title: "Website", cat: "Posters" },
  { img: "image/Untitled-2.jpg", title: "Poster 2", cat: "Posters" },
  { img: "images/work/poster-3.jpg", title: "Poster 3", cat: "Posters" },
  ...PROJECTS.map((project) => ({
    img: project.cover,
    title: project.title,
    cat: "Websites",
    projectId: project.id,
  })),
  // { img: "images/work/photo-1.jpg", title: "Photo edit 1", cat: "Photos" },
  // { img: "images/work/video-1.jpg", title: "Video thumbnail", cat: "Video" },
];

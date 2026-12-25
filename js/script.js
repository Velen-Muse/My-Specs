// Add your results here: { game: "Name", settings: "1080p High", result: "your figure" }
const benchmarks = [];

// Replace "Add details later" with your hardware
const setup = {
  Monitors: "", Keyboard: "", Mouse: "", Headset: "",
  Cooling: "", "PC case": "", "Power supply": ""
};

const $ = (s) => document.querySelector(s);
const make = (tag, text) => Object.assign(document.createElement(tag), { textContent: text });

const rows = benchmarks.length ? benchmarks : [{ game: "No results added yet", settings: "—", result: "—" }];
rows.forEach((b) => {
  const tr = make("tr", "");
  tr.append(make("td", b.game), make("td", b.settings), make("td", b.result));
  $("#bench").append(tr);
});

Object.entries(setup).forEach(([name, detail]) => {
  const card = make("article", "");
  card.className = detail ? "card" : "card later";
  card.append(make("h3", name), make("p", detail || "Add details later"));
  $("#gear").append(card);
});

$("#year").textContent = new Date().getFullYear();

// Mobile menu
const menu = $("#menu"), nav = $("#nav");
const setMenu = (open) => {
  nav.classList.toggle("open", open);
  menu.setAttribute("aria-expanded", open);
  menu.textContent = open ? "Close" : "Menu";
};
menu.addEventListener("click", () => setMenu(!nav.classList.contains("open")));
nav.addEventListener("click", (e) => { if (e.target.matches("a")) setMenu(false); });
document.addEventListener("keydown", (e) => { if (e.key === "Escape") setMenu(false); });

// Theme (dark by default, choice remembered)
const theme = $("#theme");
const setTheme = (light) => {
  document.documentElement.dataset.theme = light ? "light" : "dark";
  theme.textContent = light ? "Dark mode" : "Light mode";
  theme.setAttribute("aria-pressed", light);
};
let saved;
try { saved = localStorage.getItem("theme"); } catch {}
setTheme(saved === "light");
theme.addEventListener("click", () => {
  const light = document.documentElement.dataset.theme !== "light";
  setTheme(light);
  try { localStorage.setItem("theme", light ? "light" : "dark"); } catch {}
});

// Active nav link and back-to-top
const sections = [...document.querySelectorAll("main section")];
const onScroll = () => {
  let current = sections[0].id;
  sections.forEach((s) => { if (s.getBoundingClientRect().top < innerHeight * 0.4) current = s.id; });
  if (innerHeight + scrollY >= document.body.scrollHeight - 5) current = "about";
  nav.querySelectorAll("a").forEach((a) => a.classList.toggle("active", a.hash === "#" + current));
  $("#top").classList.toggle("show", scrollY > 600);
};
addEventListener("scroll", onScroll, { passive: true });
onScroll();

// Scroll reveal
if ("IntersectionObserver" in window) {
  document.documentElement.classList.add("js");
  const seen = new IntersectionObserver((entries) => entries.forEach((e) => {
    if (e.isIntersecting) { e.target.classList.add("in"); seen.unobserve(e.target); }
  }), { threshold: 0.1 });
  document.querySelectorAll("h2, .card, .scroll, .about").forEach((el) => {
    el.classList.add("reveal");
    seen.observe(el);
  });
}

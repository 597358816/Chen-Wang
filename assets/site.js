const filters = document.querySelector(".filters");
const buttons = [...filters.querySelectorAll("button")];
const extraPapers = document.querySelectorAll(".paper.extra");

function selectView(view) {
  for (const paper of extraPapers) paper.hidden = view !== "all";
  for (const button of buttons) {
    button.setAttribute("aria-pressed", String(button.dataset.view === view));
  }
}

for (const button of buttons) {
  button.addEventListener("click", () => selectView(button.dataset.view));
}
selectView("selected");
filters.hidden = false;

const sectionLinks = [...document.querySelectorAll('nav a[href^="#"]')];
const sections = sectionLinks.map(link => document.querySelector(link.hash));
let scheduled = false;
function markCurrentSection() {
  const threshold = document.querySelector("header").offsetHeight + 35;
  const current = sections.filter(section => section.getBoundingClientRect().top <= threshold).pop() || sections[0];
  for (const link of sectionLinks) {
    if (link.hash === "#" + current.id) link.setAttribute("aria-current", "location");
    else link.removeAttribute("aria-current");
  }
  scheduled = false;
}
function scheduleUpdate() {
  if (scheduled) return;
  scheduled = true;
  requestAnimationFrame(markCurrentSection);
}
window.addEventListener("scroll", scheduleUpdate, { passive: true });
window.addEventListener("resize", scheduleUpdate);
window.addEventListener("load", scheduleUpdate);
markCurrentSection();

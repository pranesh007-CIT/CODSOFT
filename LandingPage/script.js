const $ = s => document.querySelector(s);
const $$ = s => Array.from(document.querySelectorAll(s));

const darkBtn = $("#darkModeBtn");
darkBtn.addEventListener("click", () => {
  document.body.classList.toggle("dark");
  darkBtn.textContent = document.body.classList.contains("dark") ? "☀️ Light Mode" : "🌙 Dark Mode";
});

const mobileNavBtn = $("#mobileNavBtn");
mobileNavBtn.addEventListener("click", () => {
  const nav = document.querySelector(".main-nav");
  if (!nav) return;
  nav.style.display = nav.style.display === "flex" ? "none" : "flex";
  nav.style.flexDirection = "column";
  nav.style.position = "absolute";
  nav.style.right = "18px";
  nav.style.top = "64px";
  nav.style.background = "rgba(0,0,0,0.95)";
  nav.style.padding = "12px";
  nav.style.borderRadius = "8px";
});

const track = document.querySelector(".slider-track");
const slides = $$(".slide");
const prevBtn = $("#prevBtn");
const nextBtn = $("#nextBtn");
const dotsContainer = $("#dots");
let idx = 0;
const N = slides.length;

for (let i = 0; i < N; i++) {
  const d = document.createElement("button");
  d.className = "dot";
  d.type = "button";
  d.addEventListener("click", () => goTo(i));
  dotsContainer.appendChild(d);
}
const dots = $$(".dot");
function updateDots() {
  dots.forEach((d, i) => d.classList.toggle("active", i === idx));
}

function render() {
  track.style.transform = `translateX(${-idx * 100}%)`;
  updateDots();
}
function next() { idx = (idx + 1) % N; render(); }
function prev() { idx = (idx - 1 + N) % N; render(); }
function goTo(i) { idx = i; render(); }

nextBtn.addEventListener("click", next);
prevBtn.addEventListener("click", prev);

let autoplay = setInterval(next, 5000);
["mouseenter", "focusin"].forEach(ev => track.addEventListener(ev, () => clearInterval(autoplay)));
["mouseleave", "focusout"].forEach(ev => track.addEventListener(ev, () => autoplay = setInterval(next, 5000)));

render();

const form = $("#testForm");
const formMsg = $("#formMsg");
form.addEventListener("submit", (e) => {
  e.preventDefault();
  const name = $("#name").value.trim();
  const email = $("#email").value.trim();
  const phone = $("#phone").value.trim();
  const model = $("#model").value;

  if (!name || !email || !phone || !model) {
    formMsg.style.color = "#b00020";
    formMsg.textContent = "Please complete all fields.";
    return;
  }

  formMsg.style.color = "#07842c";
  formMsg.textContent = `Thanks ${name.split(" ")[0]} — we received your request for ${model}. We'll contact you soon.`;
  form.reset();
});

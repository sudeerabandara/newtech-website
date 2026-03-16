
// SLIDER
function initSlider() {
  const slides = document.querySelectorAll(".slide");
  const dots = document.querySelectorAll(".dot");
  if (!slides.length) return;
  let cur = 0;
  function go(n) {
    slides[cur].classList.remove("active");
    if(dots[cur]) dots[cur].classList.remove("active");
    cur = (n + slides.length) % slides.length;
    slides[cur].classList.add("active");
    if(dots[cur]) dots[cur].classList.add("active");
  }
  document.querySelector(".slider-prev")?.addEventListener("click", () => go(cur - 1));
  document.querySelector(".slider-next")?.addEventListener("click", () => go(cur + 1));
  dots.forEach((d, i) => d.addEventListener("click", () => go(i)));
  setInterval(() => go(cur + 1), 4500);
}

// WISHLIST TOGGLE
document.addEventListener("click", e => {
  const btn = e.target.closest(".product-wishlist");
  if (btn) { btn.classList.toggle("active"); btn.innerHTML = btn.classList.contains("active") ? "♥" : "♡"; }
});

// QTY BUTTONS
document.addEventListener("click", e => {
  const btn = e.target.closest(".qty-btn");
  if (!btn) return;
  const inp = btn.parentElement.querySelector(".qty-input");
  if (!inp) return;
  let v = parseInt(inp.value) || 1;
  if (btn.dataset.action === "plus") v++;
  else if (btn.dataset.action === "minus" && v > 1) v--;
  inp.value = v;
});

// TABS
document.addEventListener("click", e => {
  const tab = e.target.closest(".custom-tab");
  if (!tab) return;
  const group = tab.closest(".custom-tabs");
  group.querySelectorAll(".custom-tab").forEach(t => t.classList.remove("active"));
  tab.classList.add("active");
  const target = tab.dataset.tab;
  document.querySelectorAll(".tab-content-panel").forEach(p => { p.style.display = p.id === target ? "block" : "none"; });
});

// PRICE RANGE
const priceRange = document.getElementById("priceRange");
const priceVal = document.getElementById("priceVal");
if (priceRange && priceVal) priceRange.addEventListener("input", () => { priceVal.textContent = "LKR " + parseInt(priceRange.value).toLocaleString(); });

// CART REMOVE
document.addEventListener("click", e => { const btn = e.target.closest(".remove-item"); if (btn) btn.closest(".cart-item")?.remove(); });

// TOAST
function showToast(msg) {
  const t = document.createElement("div");
  t.style.cssText = "position:fixed;bottom:20px;right:20px;z-index:9999;background:var(--success);color:#fff;padding:.75rem 1.2rem;border-radius:8px;font-family:Syne,sans-serif;font-weight:600;box-shadow:0 4px 20px rgba(0,0,0,.2);transition:all .3s";
  t.textContent = msg;
  document.body.appendChild(t);
  setTimeout(() => t.remove(), 2500);
}
document.addEventListener("click", e => { if (e.target.closest(".btn-cart")) showToast("Added to cart! 🛒"); });

// ADMIN SEARCH
const adminSearch = document.getElementById("adminSearch");
if (adminSearch) adminSearch.addEventListener("input", function() {
  const q = this.value.toLowerCase();
  document.querySelectorAll("#adminTable tbody tr").forEach(r => { r.style.display = r.textContent.toLowerCase().includes(q) ? "" : "none"; });
});

document.addEventListener("DOMContentLoaded", initSlider);

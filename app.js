// ── CART & WATCHLIST STATE ──
let cart = JSON.parse(localStorage.getItem('nt_cart') || '[]');
let watchlist = JSON.parse(localStorage.getItem('nt_watch') || '[]');

function saveState() {
  localStorage.setItem('nt_cart', JSON.stringify(cart));
  localStorage.setItem('nt_watch', JSON.stringify(watchlist));
  updateBadges();
}

function updateBadges() {
  document.querySelectorAll('.cart-badge').forEach(b => b.textContent = cart.reduce((s,i)=>s+i.qty,0));
  document.querySelectorAll('.watch-badge').forEach(b => b.textContent = watchlist.length);
}

function addToCart(id, name, price, icon) {
  const existing = cart.find(i=>i.id===id);
  if (existing) existing.qty++;
  else cart.push({id, name, price, icon, qty:1});
  saveState();
  showToast(`${name} added to cart!`);
}

function addToWatchlist(id, name, price, icon) {
  if (!watchlist.find(i=>i.id===id)) {
    watchlist.push({id, name, price, icon});
    saveState();
    showToast(`${name} added to watchlist!`);
  }
}

function showToast(msg) {
  const t = document.createElement('div');
  t.className = 'toast-custom';
  t.innerHTML = `<i class="bi bi-check-circle me-2"></i>${msg}`;
  document.body.appendChild(t);
  setTimeout(()=>t.remove(), 2800);
}

// ── SEARCH SUGGESTIONS ──
const products = [
  'iPhone 15 Pro', 'Samsung Galaxy S24', 'MacBook Air M3', 'Dell XPS 15',
  'Sony WH-1000XM5', 'iPad Pro 12.9', 'LG OLED TV 55"', 'Canon EOS R50',
  'PlayStation 5', 'Xbox Series X', 'AirPods Pro', 'Logitech MX Master 3'
];

function initSearch() {
  const inputs = document.querySelectorAll('.search-bar');
  inputs.forEach(input => {
    const wrap = input.parentElement;
    let dropdown;
    input.addEventListener('input', function() {
      if (dropdown) dropdown.remove();
      const val = this.value.toLowerCase();
      if (!val) return;
      const matches = products.filter(p=>p.toLowerCase().includes(val)).slice(0,5);
      if (!matches.length) return;
      dropdown = document.createElement('div');
      dropdown.style.cssText='position:absolute;top:100%;left:0;right:0;background:#111827;border:1px solid #1e2d45;border-radius:8px;z-index:999;margin-top:4px;overflow:hidden';
      matches.forEach(m=>{
        const d=document.createElement('div');
        d.style.cssText='padding:.6rem 1rem;cursor:pointer;font-size:.9rem;color:#e8eaf0;transition:background .15s';
        d.textContent=m;
        d.onmouseenter=()=>d.style.background='#1a2235';
        d.onmouseleave=()=>d.style.background='';
        d.onclick=()=>{input.value=m;dropdown.remove();};
        dropdown.appendChild(d);
      });
      wrap.style.position='relative';
      wrap.appendChild(dropdown);
    });
    document.addEventListener('click', e=>{ if(!wrap.contains(e.target) && dropdown) dropdown.remove(); });
  });
}

document.addEventListener('DOMContentLoaded', () => {
  updateBadges();
  initSearch();
});

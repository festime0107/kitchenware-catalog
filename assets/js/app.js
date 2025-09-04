// --- KONFIGURIMI ---
const CONFIG = {
  whatsappNumber: '+355670000000', // NDRYSHOJE ME NUMRIN TËND
  currency: 'ALL',
  locale: 'sq-AL'
};

// --- TE DHENAT DEMO ---
const PRODUCTS = [
  {
    id: 'P001',
    title: 'Set pjata Opal 18 copë',
    brand: 'Aristo',
    category: 'Pjata',
    price: 1499,
    oldPrice: 1999,
    inStock: true,
    sku: 'OP18',
    image: 'assets/img/placeholder.png',
    description: 'Set pjata opal, rezistente. 6 pjata të shtruara, 6 të thella, 6 ëmbëlsire.'
  },
  {
    id: 'P002',
    title: 'Tenxhere çeliku 24cm me kapak',
    brand: 'Sonifer',
    category: 'Tenxhere',
    price: 2199,
    oldPrice: null,
    inStock: true,
    sku: 'TX24',
    image: 'assets/img/placeholder.png',
    description: 'Tenxhere inox 24cm, e përshtatshme për çdo sobë.'
  },
  {
    id: 'P003',
    title: 'Tigan Granit 28cm',
    brand: 'Blaumann',
    category: 'Tiganë',
    price: 1799,
    oldPrice: 2099,
    inStock: false,
    sku: 'TG28',
    image: 'assets/img/placeholder.png',
    description: 'Veshje graniti anti-ngjitëse, dorezë e rehatshme.'
  },
  {
    id: 'P004',
    title: 'Set thika kuzhine 6 copë',
    brand: 'Royalty Line',
    category: 'Aksesorë',
    price: 1299,
    oldPrice: null,
    inStock: true,
    sku: 'TK06',
    image: 'assets/img/placeholder.png',
    description: 'Set thika për çdo përdorim, me mprehës.'
  },
  {
    id: 'P005',
    title: 'Gotat kristal 6 copë',
    brand: 'Pasabahce',
    category: 'Gotë',
    price: 899,
    oldPrice: 1099,
    inStock: true,
    sku: 'GK06',
    image: 'assets/img/placeholder.png',
    description: 'Set gotash elegante për pijet tuaja.'
  },
  {
    id: 'P006',
    title: 'Mulli kafeje elektrik 300W',
    brand: 'Korkmaz',
    category: 'Elektro',
    price: 1990,
    oldPrice: 2390,
    inStock: true,
    sku: 'MK300',
    image: 'assets/img/placeholder.png',
    description: 'Bluan kafen shpejt dhe në mënyrë të njëtrajtshme.'
  },
  {
    id: 'P007',
    title: 'Shtrydhëse agrumesh 700W 4 në 1',
    brand: 'Aristo',
    category: 'Elektro',
    price: 4490,
    oldPrice: 4990,
    inStock: true,
    sku: 'AJ04C',
    image: 'assets/img/placeholder.png',
    description: 'Shtrydhje, grirje e thjeshtë dhe funksione të tjera praktike.'
  },
  {
    id: 'P008',
    title: 'Set tenxhere 8 copë me veshje',
    brand: 'Berlinger Haus',
    category: 'Tenxhere',
    price: 7990,
    oldPrice: 9990,
    inStock: true,
    sku: 'ST08',
    image: 'assets/img/placeholder.png',
    description: 'Set me madhësi të ndryshme, kapakë xhami.'
  }
];

// --- GJENDJA ---
let state = {
  search: '',
  category: '',
  brand: '',
  minPrice: '',
  maxPrice: '',
  inStockOnly: false,
  sort: 'relevance',
  cart: loadCart()
};

// --- UTILITARE ---
const fmt = new Intl.NumberFormat(CONFIG.locale, { style: 'currency', currency: CONFIG.currency });
const $ = (sel) => document.querySelector(sel);
const grid = $('#grid');
const searchInput = $('#searchInput');
const categorySelect = $('#categorySelect');
const brandSelect = $('#brandSelect');
const sortSelect = $('#sortSelect');
const minPrice = $('#minPrice');
const maxPrice = $('#maxPrice');
const inStockOnly = $('#inStockOnly');
const clearFilters = $('#clearFilters');
const cartPanel = $('#cartPanel');
const toggleCart = $('#toggleCart');
const closeCart = $('#closeCart');
const cartItems = $('#cartItems');
const cartCount = $('#cartCount');
const cartTotal = $('#cartTotal');
const sendWhatsApp = $('#sendWhatsApp');
const clearCartBtn = $('#clearCart');
const toast = $('#toast');

function showToast(msg) {
  toast.textContent = msg;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 1600);
}

function loadCart() {
  try {
    return JSON.parse(localStorage.getItem('kw_cart')) || [];
  } catch(e) { return []; }
}

function saveCart() {
  localStorage.setItem('kw_cart', JSON.stringify(state.cart));
  updateCartUI();
}

function addToCart(product, qty) {
  const existing = state.cart.find(x => x.id === product.id);
  if (existing) existing.qty += qty;
  else state.cart.push({ id: product.id, title: product.title, sku: product.sku, price: product.price, image: product.image, qty });
  saveCart();
  showToast('U shtua në porosi');
}

function removeFromCart(id) {
  state.cart = state.cart.filter(x => x.id !== id);
  saveCart();
}

function updateQty(id, qty) {
  const it = state.cart.find(x => x.id === id);
  if (!it) return;
  it.qty = Math.max(1, qty);
  saveCart();
}

function updateCartUI() {
  cartItems.innerHTML = '';
  let count = 0, total = 0;
  for (const it of state.cart) {
    count += it.qty;
    total += it.price * it.qty;
    const el = document.createElement('div');
    el.className = 'cart-item';
    el.innerHTML = `
      <img src="${it.image}" alt="">
      <div>
        <div class="title">${it.title}</div>
        <div class="muted">SKU: ${it.sku}</div>
        <div class="muted">${fmt.format(it.price)} × 
          <input type="number" min="1" value="${it.qty}" style="width:64px; background:#0b0c10; color:#e5e7eb; border:1px solid #1f2937; border-radius:8px; padding:4px 6px;"/>
        </div>
      </div>
      <div style="display:grid; gap:6px; align-items:center;">
        <button class="icon-btn" title="Hiq">&times;</button>
      </div>
    `;
    const qtyInput = el.querySelector('input');
    qtyInput.addEventListener('input', e => updateQty(it.id, parseInt(e.target.value || '1', 10)));
    el.querySelector('button').addEventListener('click', () => removeFromCart(it.id));
    cartItems.appendChild(el);
  }
  cartCount.textContent = String(count);
  cartTotal.textContent = fmt.format(total);
}

function openCart() { cartPanel.classList.add('open'); cartPanel.setAttribute('aria-hidden', 'false'); }
function closeCartPanel() { cartPanel.classList.remove('open'); cartPanel.setAttribute('aria-hidden', 'true'); }

toggleCart.addEventListener('click', openCart);
closeCart.addEventListener('click', closeCartPanel);
clearCartBtn.addEventListener('click', () => { state.cart = []; saveCart(); });

sendWhatsApp.addEventListener('click', () => {
  if (!state.cart.length) { showToast('Lista e porosisë është bosh'); return; }
  const lines = state.cart.map((it, idx) => `${idx+1}) ${it.title} (SKU: ${it.sku}) × ${it.qty} = ${fmt.format(it.price * it.qty)}`);
  const total = state.cart.reduce((s, it) => s + it.price * it.qty, 0);
  const msg = `Përshëndetje! Dua të porosis këto produkte:%0A%0A${encodeURIComponent(lines.join('%0A'))}%0A%0ATotali: ${encodeURIComponent(fmt.format(total))}%0AEmri:%0AAdresa:%0AQyteti:%0ATel:`;
  const url = `https://wa.me/${CONFIG.whatsappNumber.replace(/[^+\d]/g,'')}?text=${msg}`;
  window.open(url, '_blank');
});

// --- FILTRIMI & RENDITJA ---
function uniqueOf(arr, key) {
  return [...new Set(arr.map(x => x[key]).filter(Boolean))].sort((a,b) => a.localeCompare(b));
}

function applyFilters(list) {
  return list.filter(p => {
    if (state.search && !(`${p.title} ${p.brand} ${p.category} ${p.sku}`.toLowerCase().includes(state.search))) return false;
    if (state.category && p.category !== state.category) return false;
    if (state.brand && p.brand !== state.brand) return false;
    if (state.inStockOnly && !p.inStock) return false;
    if (state.minPrice !== '' && p.price < Number(state.minPrice)) return false;
    if (state.maxPrice !== '' && p.price > Number(state.maxPrice)) return false;
    return true;
  }).sort((a, b) => {
    switch (state.sort) {
      case 'priceAsc': return a.price - b.price;
      case 'priceDesc': return b.price - a.price;
      case 'titleAsc': return a.title.localeCompare(b.title);
      case 'titleDesc': return b.title.localeCompare(a.title);
      default: return 0;
    }
  });
}

// --- RENDER ---
function renderOptions() {
  const cats = [''].concat(uniqueOf(PRODUCTS, 'category'));
  const brands = [''].concat(uniqueOf(PRODUCTS, 'brand'));
  categorySelect.innerHTML = cats.map(c => `<option value="${c}">${c || 'Të gjitha kategoritë'}</option>`).join('');
  brandSelect.innerHTML = brands.map(b => `<option value="${b}">${b || 'Të gjitha brandet'}</option>`).join('');
}

function renderGrid(list) {
  grid.innerHTML = '';
  if (!list.length) {
    grid.innerHTML = `<div class="card" style="grid-column:1/-1;">S’u gjet asnjë produkt.</div>`;
    return;
  }
  for (const p of list) {
    const card = document.createElement('article');
    card.className = 'card-product';
    const badge = p.inStock ? (p.oldPrice ? '<span class="badge warn">OFERTË</span>' : '') : '<span class="badge out">S’KA STOK</span>';
    card.innerHTML = `
      <div class="thumb">
        <img loading="lazy" src="${p.image || 'assets/img/placeholder.png'}" alt="${p.title}">
        ${badge}
      </div>
      <div class="content">
        <div class="title">${p.title}</div>
        <div class="meta">
          <span>Brand: ${p.brand}</span>
          <span>Kategori: ${p.category}</span>
          <span>SKU: ${p.sku}</span>
        </div>
        <div class="price">
          <span class="now">${fmt.format(p.price)}</span>
          ${p.oldPrice ? `<span class="old">${fmt.format(p.oldPrice)}</span>` : ''}
        </div>
        <div class="controls-card">
          <div class="qty">
            <input type="number" min="1" value="1" />
          </div>
          <div style="display:flex; gap:8px; justify-content:flex-end;">
            <button class="btn ghost whatsapp">WhatsApp</button>
            <button class="btn add">Shto</button>
          </div>
        </div>
      </div>
    `;
    const qtyInput = card.querySelector('input[type="number"]');
    const addBtn = card.querySelector('.btn.add');
    const waBtn = card.querySelector('.btn.whatsapp');
    addBtn.addEventListener('click', () => addToCart(p, parseInt(qtyInput.value || '1', 10)));
    waBtn.addEventListener('click', () => {
      if (!p.inStock) { showToast('Produkti nuk është në stok'); return; }
      const q = Math.max(1, parseInt(qtyInput.value || '1', 10));
      const line = `${p.title} (SKU: ${p.sku}) × ${q} = ${fmt.format(p.price * q)}`;
      const msg = `Përshëndetje! Dua të porosis:%0A${encodeURIComponent(line)}%0A%0AEmri:%0AAdresa:%0AQyteti:%0ATel:`;
      const url = `https://wa.me/${CONFIG.whatsappNumber.replace(/[^+\d]/g,'')}?text=${msg}`;
      window.open(url, '_blank');
    });
    grid.appendChild(card);
  }
}

// --- EVENTE ---
searchInput.addEventListener('input', e => { state.search = e.target.value.trim().toLowerCase(); renderGrid(applyFilters(PRODUCTS)); });
categorySelect.addEventListener('change', e => { state.category = e.target.value; renderGrid(applyFilters(PRODUCTS)); });
brandSelect.addEventListener('change', e => { state.brand = e.target.value; renderGrid(applyFilters(PRODUCTS)); });
sortSelect.addEventListener('change', e => { state.sort = e.target.value; renderGrid(applyFilters(PRODUCTS)); });
minPrice.addEventListener('input', e => { state.minPrice = e.target.value; renderGrid(applyFilters(PRODUCTS)); });
maxPrice.addEventListener('input', e => { state.maxPrice = e.target.value; renderGrid(applyFilters(PRODUCTS)); });
inStockOnly.addEventListener('change', e => { state.inStockOnly = e.target.checked; renderGrid(applyFilters(PRODUCTS)); });
clearFilters.addEventListener('click', () => {
  state = { ...state, search: '', category: '', brand: '', minPrice: '', maxPrice: '', inStockOnly: false, sort: 'relevance' };
  searchInput.value = '';
  categorySelect.value = '';
  brandSelect.value = '';
  minPrice.value = '';
  maxPrice.value = '';
  inStockOnly.checked = false;
  sortSelect.value = 'relevance';
  renderGrid(applyFilters(PRODUCTS));
});

// --- INIT ---
renderOptions();
renderGrid(applyFilters(PRODUCTS));
updateCartUI();

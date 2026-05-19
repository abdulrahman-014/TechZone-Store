// === DATA ===
const products = [
  // Apple
  { id: 1, name: "iPhone 16 Pro Max", brand: "apple", category: "flagship", emoji: "📱", price: 54999, oldPrice: 59999, specs: ["6.9\" OLED", "48MP", "256GB", "A18 Pro"], rating: 4.9, reviews: 342, badge: ["جديد", "🔥 رائج"], isNew: true },
  { id: 2, name: "iPhone 16", brand: "apple", category: "flagship", emoji: "📱", price: 37999, oldPrice: 41999, specs: ["6.1\" OLED", "48MP", "128GB", "A18"], rating: 4.8, reviews: 218, badge: ["جديد"] },
  { id: 3, name: "iPhone 15 Plus", brand: "apple", category: "flagship", emoji: "📱", price: 28999, oldPrice: 34999, specs: ["6.7\" OLED", "12MP", "256GB", "A16"], rating: 4.7, reviews: 189, badge: ["عرض"] },
  { id: 4, name: "iPhone 14", brand: "apple", category: "midrange", emoji: "📱", price: 22999, oldPrice: null, specs: ["6.1\" OLED", "12MP", "128GB", "A15"], rating: 4.6, reviews: 456, badge: [] },
  // Samsung
  { id: 5, name: "Galaxy S25 Ultra", brand: "samsung", category: "flagship", emoji: "📱", price: 51999, oldPrice: 56999, specs: ["6.9\" Dynamic", "200MP", "256GB", "Snapdragon 8 Elite"], rating: 4.9, reviews: 287, badge: ["جديد", "عرض"] },
  { id: 6, name: "Galaxy S25+", brand: "samsung", category: "flagship", emoji: "📱", price: 39999, oldPrice: null, specs: ["6.7\" Dynamic", "50MP", "256GB", "Exynos 2500"], rating: 4.8, reviews: 165, badge: ["جديد"] },
  { id: 7, name: "Galaxy A55", brand: "samsung", category: "midrange", emoji: "📱", price: 14999, oldPrice: 16999, specs: ["6.6\" Super AMOLED", "50MP", "128GB", "Exynos 1480"], rating: 4.5, reviews: 398, badge: ["عرض"] },
  { id: 8, name: "Galaxy A25", brand: "samsung", category: "budget", emoji: "📱", price: 7999, oldPrice: null, specs: ["6.5\" Super AMOLED", "50MP", "128GB", "Exynos 1280"], rating: 4.3, reviews: 521, badge: [] },
  // Xiaomi
  { id: 9, name: "Xiaomi 14 Ultra", brand: "xiaomi", category: "flagship", emoji: "📱", price: 47999, oldPrice: 52999, specs: ["6.73\" LTPO OLED", "50MP Leica", "512GB", "Snapdragon 8 Gen 3"], rating: 4.8, reviews: 134, badge: ["جديد", "عرض"] },
  { id: 10, name: "Redmi Note 13 Pro", brand: "xiaomi", category: "midrange", emoji: "📱", price: 11999, oldPrice: 13999, specs: ["6.67\" AMOLED", "200MP", "256GB", "Helio G99-Ultra"], rating: 4.6, reviews: 612, badge: ["🔥 رائج"] },
  { id: 11, name: "Redmi 13C", brand: "xiaomi", category: "budget", emoji: "📱", price: 4999, oldPrice: 5999, specs: ["6.74\" IPS", "50MP", "128GB", "Helio G85"], rating: 4.2, reviews: 789, badge: ["عرض"] },
  // Huawei
  { id: 12, name: "Huawei Pura 70 Pro", brand: "huawei", category: "flagship", emoji: "📱", price: 44999, oldPrice: null, specs: ["6.8\" LTPO OLED", "50MP", "512GB", "Kirin 9010"], rating: 4.7, reviews: 98, badge: ["جديد"] },
  { id: 13, name: "Huawei Nova 12", brand: "huawei", category: "midrange", emoji: "📱", price: 15999, oldPrice: 17999, specs: ["6.7\" OLED", "50MP", "256GB", "Snapdragon 778G"], rating: 4.5, reviews: 203, badge: ["عرض"] },
  // OPPO
  { id: 14, name: "OPPO Find X8 Pro", brand: "oppo", category: "flagship", emoji: "📱", price: 43999, oldPrice: 47999, specs: ["6.78\" LTPO OLED", "50MP Hasselblad", "256GB", "Dimensity 9400"], rating: 4.8, reviews: 87, badge: ["جديد", "عرض"] },
  { id: 15, name: "OPPO Reno 12 Pro", brand: "oppo", category: "midrange", emoji: "📱", price: 16999, oldPrice: null, specs: ["6.7\" OLED", "50MP", "256GB", "Dimensity 7300-Energy"], rating: 4.5, reviews: 167, badge: [] },
  // Realme
  { id: 16, name: "Realme GT 7 Pro", brand: "realme", category: "flagship", emoji: "📱", price: 29999, oldPrice: 33999, specs: ["6.78\" LTPO OLED", "50MP", "256GB", "Snapdragon 8 Elite"], rating: 4.7, reviews: 112, badge: ["عرض", "🔥 رائج"] },
  { id: 17, name: "Realme C67", brand: "realme", category: "budget", emoji: "📱", price: 5499, oldPrice: 6499, specs: ["6.72\" IPS", "108MP", "128GB", "Helio G88"], rating: 4.3, reviews: 445, badge: ["عرض"] },
];

let cart = JSON.parse(localStorage.getItem('tz_cart') || '[]');
let wishlist = new Set(JSON.parse(localStorage.getItem('tz_wishlist') || '[]'));
let currentFilter = 'all';
let currentBrand = 'all';
let searchQuery = '';

// === INIT ===
document.addEventListener('DOMContentLoaded', () => {
  renderProducts();
  updateCartUI();
  setupNavScroll();
  setupSearch();
});

// === NAVBAR ===
function setupNavScroll() {
  window.addEventListener('scroll', () => {
    const nav = document.getElementById('mainNav');
    nav.classList.toggle('scrolled', window.scrollY > 50);
  });
}

// === SEARCH ===
function setupSearch() {
  const input = document.getElementById('searchInput');
  input.addEventListener('input', e => {
    searchQuery = e.target.value.toLowerCase().trim();
    renderProducts();
  });
}

// === RENDER PRODUCTS ===
function renderProducts() {
  const grid = document.getElementById('productsGrid');
  let filtered = products.filter(p => {
    const matchBrand = currentBrand === 'all' || p.brand === currentBrand;
    const matchCat = currentFilter === 'all' || p.category === currentFilter ||
      (currentFilter === 'offer' && p.oldPrice);
    const matchSearch = !searchQuery ||
      p.name.toLowerCase().includes(searchQuery) ||
      p.brand.toLowerCase().includes(searchQuery) ||
      p.specs.some(s => s.toLowerCase().includes(searchQuery));
    return matchBrand && matchCat && matchSearch;
  });

  if (filtered.length === 0) {
    grid.innerHTML = `<div class="col-12 text-center py-5">
      <div style="font-size:3rem">🔍</div>
      <h5 class="mt-3 text-muted">لا توجد نتائج لبحثك</h5>
      <p class="text-muted">جرب كلمات بحث مختلفة</p>
    </div>`;
    return;
  }

  grid.innerHTML = filtered.map((p, i) => productCardHTML(p, i)).join('');
}

function productCardHTML(p, i) {
  const discount = p.oldPrice ? Math.round((1 - p.price / p.oldPrice) * 100) : 0;
  const starsHTML = '★'.repeat(Math.floor(p.rating)) + (p.rating % 1 ? '½' : '') + '☆'.repeat(5 - Math.ceil(p.rating));
  const badges = [...p.badge];
  if (discount > 0) badges.unshift(`خصم ${discount}%`);
  const inWishlist = wishlist.has(p.id);

  return `
    <div class="col-xl-3 col-lg-4 col-md-6" style="animation-delay: ${i * 0.07}s">
      <div class="product-card h-100">
        <div class="product-img-wrap" onclick="openModal(${p.id})">
          <div class="product-emoji">${p.emoji}</div>
          <div class="product-badge-wrap">
            ${badges.map((b, bi) => `<span class="${bi === 0 && p.oldPrice ? 'badge-offer' : bi === 1 ? 'badge-hot' : 'badge-new'}">${b}</span>`).join('')}
          </div>
          <button class="wishlist-btn ${inWishlist ? 'active' : ''}" onclick="event.stopPropagation(); toggleWishlist(${p.id}, this)">
            ${inWishlist ? '❤️' : '🤍'}
          </button>
        </div>
        <div class="product-info">
          <div class="product-brand">${brandName(p.brand)}</div>
          <div class="product-name" onclick="openModal(${p.id})">${p.name}</div>
          <div class="product-specs">
            ${p.specs.slice(0,3).map(s => `<span class="spec-tag">${s}</span>`).join('')}
          </div>
          <div class="product-rating">
            <span class="stars">${'★'.repeat(Math.floor(p.rating))}${'☆'.repeat(5 - Math.floor(p.rating))}</span>
            <span class="rating-num">${p.rating} (${p.reviews})</span>
          </div>
          <div class="product-price-row">
            <div class="price-wrap">
              ${p.oldPrice ? `<span class="price-old">${p.oldPrice.toLocaleString()} ج</span>` : ''}
              <span class="price-new">${p.price.toLocaleString()} ج</span>
            </div>
            <button class="btn-add-cart" onclick="addToCart(${p.id})">+ سلة</button>
          </div>
        </div>
      </div>
    </div>
  `;
}

function brandName(b) {
  const names = { apple: 'Apple', samsung: 'Samsung', xiaomi: 'Xiaomi', huawei: 'Huawei', oppo: 'OPPO', realme: 'Realme' };
  return names[b] || b;
}

// === FILTERS ===
function filterProducts(cat, btn) {
  currentFilter = cat;
  document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  renderProducts();
}

function filterBrand(brand) {
  currentBrand = brand;
  document.querySelectorAll('.brand-item').forEach(b => b.classList.remove('active'));
  const items = document.querySelectorAll('.brand-item');
  const brandMap = ['all', 'apple', 'samsung', 'xiaomi', 'huawei', 'oppo', 'realme'];
  const idx = brandMap.indexOf(brand);
  if (idx >= 0) items[idx]?.classList.add('active');
  renderProducts();
  document.getElementById('products').scrollIntoView({ behavior: 'smooth' });
}

// === WISHLIST ===
function toggleWishlist(id, btn) {
  if (wishlist.has(id)) {
    wishlist.delete(id);
    btn.innerHTML = '🤍';
    btn.classList.remove('active');
    showToast('تم الإزالة من المفضلة');
  } else {
    wishlist.add(id);
    btn.innerHTML = '❤️';
    btn.classList.add('active');
    showToast('تم الإضافة للمفضلة ❤️');
  }
  localStorage.setItem('tz_wishlist', JSON.stringify([...wishlist]));
}

// === CART ===
function addToCart(id) {
  const product = products.find(p => p.id === id);
  const existing = cart.find(c => c.id === id);
  if (existing) {
    existing.qty++;
  } else {
    cart.push({ ...product, qty: 1 });
  }
  saveCart();
  updateCartUI();
  showToast(`✅ تم إضافة "${product.name}" للسلة`);
  // Animate cart button
  const cartBtn = document.querySelector('.btn-cart');
  cartBtn.style.transform = 'scale(1.3)';
  setTimeout(() => cartBtn.style.transform = '', 300);
}

function removeFromCart(id) {
  cart = cart.filter(c => c.id !== id);
  saveCart();
  updateCartUI();
  renderCart();
}

function changeQty(id, delta) {
  const item = cart.find(c => c.id === id);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) removeFromCart(id);
  else { saveCart(); updateCartUI(); renderCart(); }
}

function clearCart() {
  cart = [];
  saveCart();
  updateCartUI();
  renderCart();
  showToast('تم مسح السلة');
}

function saveCart() {
  localStorage.setItem('tz_cart', JSON.stringify(cart));
}

function updateCartUI() {
  const total = cart.reduce((s, c) => s + c.qty, 0);
  document.getElementById('cartCount').textContent = total;
  document.getElementById('cartCount').style.display = total > 0 ? 'flex' : 'none';
}

function renderCart() {
  const container = document.getElementById('cartItems');
  const footer = document.getElementById('cartFooter');

  if (cart.length === 0) {
    container.innerHTML = `<div class="empty-cart text-center py-5"><div style="font-size:3rem">🛒</div><p class="text-muted mt-2">سلة المشتريات فارغة</p></div>`;
    footer.style.display = 'none';
    return;
  }

  footer.style.display = 'block';
  const total = cart.reduce((s, c) => s + c.price * c.qty, 0);
  document.getElementById('cartTotal').textContent = total.toLocaleString() + ' ج';

  container.innerHTML = cart.map(item => `
    <div class="cart-item">
      <div class="cart-item-emoji">${item.emoji}</div>
      <div class="cart-item-info">
        <div class="cart-item-name">${item.name}</div>
        <div class="cart-item-price">${(item.price * item.qty).toLocaleString()} ج</div>
      </div>
      <div class="cart-item-controls">
        <button class="qty-btn" onclick="changeQty(${item.id}, -1)">−</button>
        <span class="qty-num">${item.qty}</span>
        <button class="qty-btn" onclick="changeQty(${item.id}, 1)">+</button>
        <button class="remove-btn" onclick="removeFromCart(${item.id})">🗑️</button>
      </div>
    </div>
  `).join('');
}

function toggleCart() {
  const sidebar = document.getElementById('cartSidebar');
  const overlay = document.getElementById('cartOverlay');
  const isOpen = sidebar.classList.contains('open');
  if (!isOpen) renderCart();
  sidebar.classList.toggle('open');
  overlay.classList.toggle('open');
  document.body.style.overflow = isOpen ? '' : 'hidden';
}

function checkout() {
  if (cart.length === 0) return;
  const total = cart.reduce((s, c) => s + c.price * c.qty, 0);
  showToast(`🎉 تم تأكيد طلبك! المبلغ الإجمالي: ${total.toLocaleString()} ج`);
  clearCart();
  toggleCart();
}

// === MODAL ===
function openModal(id) {
  const p = products.find(pr => pr.id === id);
  if (!p) return;
  const discount = p.oldPrice ? Math.round((1 - p.price / p.oldPrice) * 100) : 0;

  document.getElementById('modalBody').innerHTML = `
    <div class="row g-4">
      <div class="col-md-5">
        <div class="modal-product-img">${p.emoji}</div>
        ${p.badge.map(b => `<span class="badge me-1 mb-2" style="background:var(--primary); font-size:0.85rem; padding:6px 12px; border-radius:50px">${b}</span>`).join('')}
        ${discount > 0 ? `<span class="badge mb-2" style="background:#22c55e; font-size:0.85rem; padding:6px 12px; border-radius:50px">خصم ${discount}%</span>` : ''}
      </div>
      <div class="col-md-7">
        <div style="font-size:0.8rem; font-weight:700; color:var(--primary); text-transform:uppercase; margin-bottom:8px">${brandName(p.brand)}</div>
        <h3 style="font-weight:900; margin-bottom:12px">${p.name}</h3>
        <div style="display:flex; align-items:center; gap:8px; margin-bottom:16px">
          <span style="color:#fbbf24; font-size:1rem">${'★'.repeat(Math.floor(p.rating))}${'☆'.repeat(5-Math.floor(p.rating))}</span>
          <span style="font-size:0.85rem; color:#666">${p.rating} – (${p.reviews} تقييم)</span>
        </div>
        <div style="margin-bottom:20px">
          <h6 style="font-weight:700; margin-bottom:8px">المواصفات:</h6>
          <div style="display:flex; flex-wrap:wrap; gap:8px">
            ${p.specs.map(s => `<span style="background:#f0f4ff; color:#333; padding:6px 14px; border-radius:8px; font-size:0.85rem; font-weight:600">${s}</span>`).join('')}
          </div>
        </div>
        <div style="margin-bottom:24px">
          ${p.oldPrice ? `<div style="color:#999; text-decoration:line-through; font-size:0.9rem">${p.oldPrice.toLocaleString()} ج</div>` : ''}
          <div style="font-size:2rem; font-weight:900; color:var(--primary)">${p.price.toLocaleString()} ج</div>
          ${p.oldPrice ? `<div style="color:#22c55e; font-size:0.85rem; font-weight:700">وفر ${(p.oldPrice - p.price).toLocaleString()} ج</div>` : ''}
        </div>
        <div style="display:flex; gap:12px; flex-wrap:wrap">
          <button class="btn btn-primary-custom" style="flex:1" onclick="addToCart(${p.id}); bootstrap.Modal.getInstance(document.getElementById('productModal')).hide()">🛒 أضف للسلة</button>
          <button class="btn btn-outline-custom" style="border-color:var(--primary); color:var(--primary)" onclick="toggleWishlist(${p.id}, this)">🤍 المفضلة</button>
        </div>
        <div style="margin-top:16px; padding:12px; background:#f0f8ff; border-radius:10px; font-size:0.82rem; color:#555">
          ✅ ضمان رسمي سنة &nbsp;|&nbsp; 🚚 توصيل خلال 48 ساعة &nbsp;|&nbsp; ↩️ إرجاع 14 يوم
        </div>
      </div>
    </div>
  `;
  new bootstrap.Modal(document.getElementById('productModal')).show();
}

// === TOAST ===
let toastTimer;
function showToast(msg) {
  const toast = document.getElementById('toastMsg');
  toast.textContent = msg;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 3000);
}

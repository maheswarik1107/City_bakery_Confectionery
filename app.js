/* ===== CITY BAKERY & CONFECTIONERY - app.js ===== */

/* ========== ADD-ONS DATA ========== */
const ADDONS = [
  { id: 'addon-photo', name: 'Photo Print', desc: 'Custom photo printed on your cake', price: 150 },
  { id: 'addon-design', name: 'Artistic Design', desc: 'Custom hand-crafted artistic decoration', price: 200 },
  { id: 'addon-step', name: 'Step/Tier Styling', desc: 'Multi-tier step cake presentation', price: 200 },
  { id: 'addon-shape', name: 'Custom Shape', desc: 'Heart, car, letter or any custom shape', price: 200 },
  { id: 'addon-garnish', name: 'Choco Garnish', desc: 'Premium chocolate garnish & decorations', price: 100 },
  { id: 'addon-fondant', name: 'Fondant Figures', desc: 'Handmade fondant characters & shapes', price: 300 },
];

/* ========== PRODUCT DATA ========== */
const PRODUCTS = [
  // CLASSIC CAKES
  { id: 1, name: 'Vanilla', cat: 'classic', desc: 'Light, airy classic vanilla eggless cake', img: 'gallery/Vanilla Cream Cake.webp', prices: [{ label: '500gm', val: 300 }, { label: '1kg', val: 550 }] },
  { id: 2, name: 'Black Forest', cat: 'classic', desc: 'Dark chocolate with cherries & fresh cream', img: 'gallery/Black Forest Cake.webp', prices: [{ label: '500gm', val: 300 }, { label: '1kg', val: 550 }] },
  { id: 3, name: 'Strawberry', cat: 'classic', desc: 'Fresh cream with luscious strawberries', img: 'gallery/Strawberry Cake.webp', prices: [{ label: '500gm', val: 350 }, { label: '1kg', val: 700 }], badge: 'Popular' },
  { id: 4, name: 'Mango', cat: 'classic', desc: 'Tropical mango with fresh cream layers', img: 'gallery/Mango Cream Cake.webp', prices: [{ label: '500gm', val: 350 }, { label: '1kg', val: 700 }] },
  { id: 5, name: 'Pineapple', cat: 'classic', desc: 'Refreshing pineapple chunks with silky cream', img: '', prices: [{ label: '500gm', val: 350 }, { label: '1kg', val: 700 }] },
  { id: 6, name: 'White Forest', cat: 'classic', desc: 'White chocolate with cherries & cream', img: 'gallery/White Forest Cake.webp', prices: [{ label: '500gm', val: 350 }, { label: '1kg', val: 700 }] },
  { id: 7, name: 'Blueberry', cat: 'classic', desc: 'Bursting blueberries in silky cream', img: 'gallery/Blueberry Cake.webp', prices: [{ label: '500gm', val: 400 }, { label: '1kg', val: 800 }] },
  { id: 8, name: 'Butterscotch', cat: 'classic', desc: 'Classic butterscotch with nutty crunch', img: 'gallery/Butterscotch Cake.webp', prices: [{ label: '500gm', val: 400 }, { label: '1kg', val: 800 }], badge: 'Bestseller' },
  { id: 9, name: 'Rasmalai', cat: 'classic', desc: 'Unique fusion of rasmalai & cream', img: 'gallery/Rasamalai Cake.webp', prices: [{ label: '500gm', val: 400 }, { label: '1kg', val: 800 }] },
  { id: 10, name: 'Choco Truffle', cat: 'classic', desc: 'Silky smooth chocolate truffle ganache', img: 'gallery/Choco Truffle.webp', prices: [{ label: '500gm', val: 400 }, { label: '1kg', val: 800 }] },
  { id: 11, name: 'Choco Oreo', cat: 'classic', desc: 'Chocolate cake crowned with Oreos', img: 'gallery/Choco Oreo.webp', prices: [{ label: '500gm', val: 400 }, { label: '1kg', val: 800 }], badge: 'Bestseller' },
  { id: 12, name: 'Black Currant', cat: 'classic', desc: 'Tangy-sweet black currant fresh cream cake', img: '', prices: [{ label: '500gm', val: 400 }, { label: '1kg', val: 800 }] },
  { id: 13, name: 'Caramel', cat: 'classic', desc: 'Smooth golden caramel cream delight', img: '', prices: [{ label: '500gm', val: 400 }, { label: '1kg', val: 800 }] },
  { id: 14, name: 'Oreo Cream', cat: 'classic', desc: 'Creamy vanilla base loaded with Oreo cookies', img: '', prices: [{ label: '500gm', val: 400 }, { label: '1kg', val: 800 }] },

  // PREMIUM CAKES
  { id: 15, name: 'Choco Fudge', cat: 'premium', desc: 'Dense, rich chocolate fudge layers', img: 'gallery/Choco Fudge Cake.webp', prices: [{ label: '500gm', val: 500 }, { label: '1kg', val: 900 }], badge: 'Fav' },
  { id: 16, name: 'Choco Almond', cat: 'premium', desc: 'Rich chocolate with toasted almonds', img: 'gallery/Choco Almond.webp', prices: [{ label: '500gm', val: 500 }, { label: '1kg', val: 900 }] },
  { id: 17, name: 'Honey Almond', cat: 'premium', desc: 'Natural honey glaze with crunchy almonds', img: '', prices: [{ label: '500gm', val: 500 }, { label: '1kg', val: 900 }] },
  { id: 18, name: 'Red Velvet', cat: 'premium', desc: 'Iconic red velvet with cream cheese frosting', img: 'gallery/Red Velvet Cake.webp', prices: [{ label: '500gm', val: 500 }, { label: '1kg', val: 900 }], badge: 'Premium' },
  { id: 19, name: 'Brownie Blast', cat: 'premium', desc: 'Fudgy brownie chunks in every bite', img: 'gallery/Brownie Blast Cake.webp', prices: [{ label: '500gm', val: 500 }, { label: '1kg', val: 900 }] },
  { id: 20, name: 'Cherry Chocolate', cat: 'premium', desc: 'Rich chocolate layered with sweet cherries', img: '', prices: [{ label: '500gm', val: 500 }, { label: '1kg', val: 900 }] },
  { id: 21, name: 'Choco Chips', cat: 'premium', desc: 'Moist cake loaded with choco chips', img: 'gallery/Choco Chips Cake.webp', prices: [{ label: '500gm', val: 550 }, { label: '1kg', val: 900 }], badge: 'Bestseller' },
  { id: 22, name: 'Choco Scotch', cat: 'premium', desc: 'Chocolate meets butterscotch heaven', img: 'gallery/Choco Scotch.webp', prices: [{ label: '500gm', val: 550 }, { label: '1kg', val: 1100 }] },
  { id: 23, name: 'Choco Crisps', cat: 'premium', desc: 'Velvety chocolate with crunchy crisps', img: '', prices: [{ label: '500gm', val: 550 }, { label: '1kg', val: 1100 }] },
  { id: 24, name: 'Fresh Fruit Cake', cat: 'premium', desc: 'Seasonal fresh fruits on cream base', img: 'gallery/Mixed Fruit Cake.webp', prices: [{ label: '500gm', val: 550 }, { label: '1kg', val: 1100 }] },
  { id: 25, name: 'Arabian Delight', cat: 'premium', desc: 'Rich dry-fruit & dates inspired cake', img: '', prices: [{ label: '500gm', val: 550 }, { label: '1kg', val: 1100 }] },
  { id: 26, name: 'Red Cherry', cat: 'premium', desc: 'Luscious red cherries layered in fresh cream', img: '', prices: [{ label: '500gm', val: 550 }, { label: '1kg', val: 1100 }] },
  { id: 27, name: 'Berry Blast', cat: 'premium', desc: 'Vibrant medley of fresh mixed berries', img: '', prices: [{ label: '500gm', val: 550 }, { label: '1kg', val: 1100 }] },

  // GOURMET CAKES
  { id: 28, name: 'Choco Kit Kat', cat: 'gourmet', desc: 'Wrapped in Kit Kat bars all around', img: 'gallery/Choco Kit Kat.webp', prices: [{ label: '500gm', val: 600 }, { label: '1kg', val: 1150 }], badge: 'Trending' },
  { id: 29, name: 'Tiramisu', cat: 'gourmet', desc: 'Classic espresso & mascarpone layered cake', img: '', prices: [{ label: '500gm', val: 650 }, { label: '1kg', val: 1250 }] },
  { id: 30, name: 'Pista Delight', cat: 'gourmet', desc: 'Creamy roasted pistachio gourmet cake', img: '', prices: [{ label: '500gm', val: 650 }, { label: '1kg', val: 1250 }] },
  { id: 31, name: 'White Chocolate Truffle', cat: 'gourmet', desc: 'Silky Belgian-style white chocolate ganache', img: '', prices: [{ label: '500gm', val: 650 }, { label: '1kg', val: 1250 }] },
  { id: 32, name: 'Cadbury Cake', cat: 'gourmet', desc: 'Rich Cadbury dairy milk chocolate indulgence', img: '', prices: [{ label: '500gm', val: 650 }, { label: '1kg', val: 1250 }] },

  // SIGNATURE LUXURY CAKES
  { id: 33, name: 'Ferrero Rocher', cat: 'signature-luxury', desc: 'Luxury hazelnut chocolate topped with Ferrero Rocher', img: '', prices: [{ label: '500gm', val: 840 }, { label: '1kg', val: 1680 }] },
  { id: 34, name: 'Lotus Biscoff', cat: 'signature-luxury', desc: 'Caramelized Lotus Biscoff spread & biscuit crunch', img: '', prices: [{ label: '500gm', val: 840 }, { label: '1kg', val: 1680 }] },
  { id: 35, name: 'Nutella Chocolate', cat: 'signature-luxury', desc: 'Loaded with rich Nutella hazelnut chocolate', img: '', prices: [{ label: '500gm', val: 840 }, { label: '1kg', val: 1680 }] },
  { id: 36, name: 'Kesar Pista', cat: 'signature-luxury', desc: 'Royal saffron & pistachio infused luxury cake', img: '', prices: [{ label: '500gm', val: 840 }, { label: '1kg', val: 1680 }] },
  { id: 37, name: 'Hazelnut Crunch', cat: 'signature-luxury', desc: 'Roasted hazelnut praline with crisp chocolate layers', img: '', prices: [{ label: '500gm', val: 840 }, { label: '1kg', val: 1680 }] },
  { id: 38, name: 'Strawberry Cheesecake', cat: 'signature-luxury', desc: 'Velvety cheesecake topped with fresh strawberry compote', img: '', prices: [{ label: '500gm', val: 700 }, { label: '1kg', val: 1350 }] },
  { id: 39, name: 'Blueberry Cheesecake', cat: 'signature-luxury', desc: 'Creamy cheesecake finished with blueberry glaze', img: '', prices: [{ label: '500gm', val: 700 }, { label: '1kg', val: 1350 }] },
  { id: 40, name: 'Kunafa Pistachio Choco Cake', cat: 'signature-luxury', desc: 'Crispy kunafa, pistachio cream & rich chocolate', img: '', prices: [{ label: '500gm', val: 800 }, { label: '1kg', val: 1600 }] },
  { id: 41, name: 'Tres Leches Cake', cat: 'signature-luxury', desc: 'Ultra-moist three-milk sponge with whipped cream', img: '', prices: [{ label: '500gm', val: 700 }, { label: '1kg', val: 1350 }] },
];

const TESTIMONIALS = [
  { name: "Priya S.", initial: "P", type: "Birthday Cake", rating: 5, text: "Ordered a custom photo cake for my daughter's birthday. The design was perfect, the cream was so fresh and the delivery was exactly on time. Will always order from City Bakery!" },
  { name: "Ramesh K.", initial: "R", type: "Wedding Cake", rating: 5, text: "Our 3-tier wedding cake was absolutely stunning! Everyone at the reception couldn't stop complimenting it. The taste matched the look - incredible. Thank you City Bakery!" },
  { name: "Divya M.", initial: "D", type: "Daily Order", rating: 5, text: "I order cakes from City Bakery almost every week. The butterscotch cake is the best in Chennai - perfectly moist and creamy. Love this place!" },
  { name: "Arun T.", initial: "A", type: "Anniversary Cake", rating: 5, text: "Surprised my wife with a choco fudge cake for our anniversary. She was in tears! The cake was moist, not too sweet, and beautifully decorated. Highly recommend!" },
  { name: "Meera L.", initial: "M", type: "Corporate Order", rating: 4, text: "Ordered for our office event. Everything was delivered fresh and on time. The team appreciated the variety and quality. Will definitely order again for our next event." },
  { name: "Karthik B.", initial: "K", type: "Regular Customer", rating: 5, text: "The Red Velvet cake from City Bakery is unmatched in the whole of Chennai. The cream cheese frosting is perfect. My go-to bakery for all celebrations!" }
];

const GALLERY_IMGS = [
  'gallery/gallery1.webp',
  'gallery/gallery2.webp',
  'gallery/gallery3.webp',
  'gallery/gallery4.webp',
  'gallery/gallery5.webp',
  'gallery/gallery6.webp',
  'gallery/gallery7.webp',
  'gallery/gallery8.webp',
  'gallery/gallery9.webp',
  'gallery/gallery10.webp',
  'gallery/gallery11.webp',
  'gallery/gallery12.webp',
  'gallery/gallery13.webp',
  'gallery/gallery14.webp',
  'gallery/gallery15.webp',
  'gallery/gallery16.webp',
  'gallery/gallery17.webp',
  'gallery/gallery18.webp'
];

/* ========== STATE ========== */
let cart = JSON.parse(localStorage.getItem('cb_cart') || '[]');
let currentFilter = 'all';
let displayedCount = 10;
let testimonialIndex = 0;
let selectedBranch = 'Neelankarai';

/* ========== INIT ========== */
document.addEventListener('DOMContentLoaded', () => {
  setTimeout(() => {
    const loader = document.getElementById('pageLoader');
    if (loader) loader.style.display = 'none';
  }, 2800);
  initApp();
});

function initApp() {
  if (!localStorage.getItem('cb_branch')) {
    document.getElementById('locationPopup').style.display = 'flex';
  } else {
    selectedBranch = localStorage.getItem('cb_branch');
    document.getElementById('selectedBranchLabel').textContent = selectedBranch;
    document.getElementById('mobileBranchLabel').textContent = selectedBranch;
    document.getElementById('locationPopup').style.display = 'none';
  }
  renderProducts();
  renderBestSellers();
  renderGallery();
  renderTestimonials();
  updateCartUI();
  startTestimonialCarousel();
  setupScrollAnimations();
  setupNavHighlight();
  setupDateInputMin();
}

/* ========== LOCATION ========== */
function selectBranch(name) {
  selectedBranch = name;
  localStorage.setItem('cb_branch', name);
  document.getElementById('selectedBranchLabel').textContent = name;
  document.getElementById('mobileBranchLabel').textContent = name;
  document.getElementById('locationPopup').style.display = 'none';
  showToast(`Branch set to ${name}`, 'success');
}
function useCurrentLocation() {
  if (navigator.geolocation) {
    navigator.geolocation.getCurrentPosition(
      () => selectBranch('Neelankarai'),
      () => showToast('Could not detect location. Please select manually.', 'error')
    );
  } else {
    showToast('Geolocation not supported. Please select manually.', 'error');
  }
}
function toggleLocationDropdown() {
  const dd = document.getElementById('locationDropdown');
  dd.classList.toggle('open');
}
function changeBranch(e, name) {
  e.stopPropagation();
  selectedBranch = name;
  localStorage.setItem('cb_branch', name);
  document.getElementById('selectedBranchLabel').textContent = name;
  document.getElementById('mobileBranchLabel').textContent = name;
  document.getElementById('locationDropdown').classList.remove('open');
  showToast(`Branch changed to ${name}`, 'success');
}
document.addEventListener('click', (e) => {
  const sel = document.querySelector('.location-selector');
  if (sel && !sel.contains(e.target)) {
    document.getElementById('locationDropdown').classList.remove('open');
  }
});

/* ========== MOBILE MENU ========== */
function closeMobileMenu() {
  document.getElementById('mobileNav').classList.remove('open');
  document.getElementById('mobileNavOverlay').classList.remove('open');
}
document.getElementById('hamburgerBtn').addEventListener('click', () => {
  document.getElementById('mobileNav').classList.add('open');
  document.getElementById('mobileNavOverlay').classList.add('open');
});

/* ========== SEARCH ========== */
function toggleSearch() {
  const bar = document.getElementById('searchBarContainer');
  bar.classList.toggle('open');
  if (bar.classList.contains('open')) {
    setTimeout(() => document.getElementById('searchInput').focus(), 100);
  } else {
    document.getElementById('searchResults').innerHTML = '';
    document.getElementById('searchInput').value = '';
  }
}
function renderProductImage(img, name, className) {
  return img
    ? `<img class="${className}" src="${img}" alt="${name}" loading="lazy">`
    : `<div class="${className} product-img-blank" aria-hidden="true"></div>`;
}

function handleSearch(val) {
  const res = document.getElementById('searchResults');
  if (!val.trim()) { res.innerHTML = ''; return; }
  const matches = PRODUCTS.filter(p =>
    p.name.toLowerCase().includes(val.toLowerCase()) ||
    p.desc.toLowerCase().includes(val.toLowerCase()) ||
    p.cat.toLowerCase().includes(val.toLowerCase())
  ).slice(0, 6);
  if (!matches.length) {
    res.innerHTML = '<div class="search-result-item"><div class="search-result-info"><strong>No results found</strong><span>Try different keywords</span></div></div>';
    return;
  }
  res.innerHTML = matches.map(p => `
    <div class="search-result-item" onclick="openProductModal(${p.id}); toggleSearch();">
      ${renderProductImage(p.img, p.name, 'search-result-img')}
      <div class="search-result-info">
        <strong>${p.name}</strong>
        <span>from ₹${p.prices[0].val}</span>
      </div>
    </div>`).join('');
}

/* ========== FILTER TABS ========== */
function filterTab(el, cat) {
  document.querySelectorAll('.filter-tab').forEach(t => t.classList.remove('active'));
  el.classList.add('active');
  currentFilter = cat;
  displayedCount = 10;
  renderProducts();
}

/* ========== RENDER PRODUCTS ========== */
function renderProducts() {
  let filtered = currentFilter === 'all' ? PRODUCTS : PRODUCTS.filter(p => p.cat === currentFilter);
  const toShow = filtered.slice(0, displayedCount);
  document.getElementById('productsGrid').innerHTML = toShow.map(p => productCardHTML(p)).join('');
  const btn = document.getElementById('loadMoreBtn');
  btn.style.display = filtered.length > displayedCount ? 'inline-block' : 'none';
}
function loadMore() {
  displayedCount += 8;
  renderProducts();
}

/* ========== RENDER BEST SELLERS ========== */
function renderBestSellers() {
  const bs = PRODUCTS.filter(p => p.badge === 'Bestseller' || p.badge === 'Popular' || p.badge === 'Fav').slice(0, 8);
  document.getElementById('bestSellersGrid').innerHTML = bs.map(p => productCardHTML(p)).join('');
}

/* ========== PRODUCT CARD HTML ========== */
function productCardHTML(p) {
  const price = p.prices[0];
  const badgeClassMap = {
    'Popular': 'badge-popular', 'Bestseller': 'badge-bestseller', 'Premium': 'badge-premium',
    'Special': 'badge-special', 'Fav': 'badge-fav', 'Trending': 'badge-trending',
    'Hit!': 'badge-hit', 'Custom': 'badge-custom'
  };
  const badgeClass = badgeClassMap[p.badge] || 'badge-popular';

  const sizeButtons = p.prices.length > 1
    ? `<div class="product-sizes">${p.prices.map((s, i) => `<button class="size-btn${i === 0 ? ' active' : ''}" onclick="selectSize(this, ${p.id}, '${s.label}', ${s.val})">${s.label}</button>`).join('')}</div>`
    : `<div class="product-sizes"><button class="size-btn active" style="pointer-events:none;cursor:default;">${p.prices[0].label}</button></div>`;

  return `
    <div class="product-card fade-up" id="pc-${p.id}">
      <div class="product-img-wrap">
        ${renderProductImage(p.img, p.name, 'product-img')}
        ${p.badge ? `<span class="product-badge ${badgeClass}">${p.badge}</span>` : ''}
      </div>
      <div class="product-body">
        <div class="product-name">${p.name}</div>
        <div class="product-meta-row">
          <div class="product-price">
            
            <span class="price-current price-${p.id}">₹${price.val}</span>
          </div>
          ${sizeButtons}
        </div>
        <div class="product-actions">
          <div class="qty-wrap">
            <button class="qty-btn" onclick="changeQty('qty-${p.id}', -1)">−</button>
            <input class="qty-val" id="qty-${p.id}" aria-label="Quantity" value="1" min="1" max="10" readonly>
            <button class="qty-btn" onclick="changeQty('qty-${p.id}', 1)">+</button>
          </div>
          <div class="product-actions-btns">
            <button class="btn-view" onclick="openProductModal(${p.id})">Customise</button>
            <button class="btn-add" onclick="addToCartFromCard(${p.id})">+ Cart</button>
          </div>
        </div>
      </div>
    </div>`;
}

/* ========== SIZE SELECT ========== */
function selectSize(btn, id, label, val) {
  const card = btn.closest('.product-card');
  card.querySelectorAll('.size-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  btn.dataset.activePrice = val;
  btn.dataset.activeLabel = label;
  document.querySelectorAll(`.price-${id}`).forEach(el => {
    el.textContent = `₹${val}`;
  });
}

function getActiveSize(id) {
  const card = document.getElementById(`pc-${id}`);
  const activeBtn = card ? card.querySelector('.size-btn.active') : null;
  const p = PRODUCTS.find(p => p.id === id);
  if (activeBtn && activeBtn.dataset.activePrice) {
    return { label: activeBtn.textContent, val: parseInt(activeBtn.dataset.activePrice) };
  }
  return { label: p.prices[0].label, val: p.prices[0].val };
}

/* ========== QUANTITY ========== */
function changeQty(inputId, delta) {
  const input = document.getElementById(inputId);
  const val = parseInt(input.value) + delta;
  if (val >= 1 && val <= 10) input.value = val;
}

/* ========== ADD TO CART ========== */
function addToCartFromCard(id) {
  const p = PRODUCTS.find(p => p.id === id);
  const qtyInput = document.getElementById(`qty-${id}`);
  const qty = qtyInput ? parseInt(qtyInput.value) : 1;
  const { label, val } = getActiveSize(id);
  addToCart(p, label, val, qty, []);
}

function addToCart(product, label, val, qty = 1, addons = []) {
  const addonKey = addons.map(a => a.id).sort().join('+');
  const key = `${product.id}-${label}${addonKey ? '-' + addonKey : ''}`;
  const addonTotal = addons.reduce((s, a) => s + a.price, 0);
  const totalPrice = val + addonTotal;
  const existing = cart.find(c => c.key === key);
  if (existing) {
    existing.qty = Math.min(existing.qty + qty, 10);
  } else {
    cart.push({ key, id: product.id, name: product.name, img: product.img, size: label, price: totalPrice, basePrice: val, addons, qty });
  }
  saveCart();
  updateCartUI();
  showToast(`🛒 ${product.name} added to cart!`, 'success');
}

function removeFromCart(key) {
  cart = cart.filter(c => c.key !== key);
  saveCart();
  updateCartUI();
  renderCartItems();
  showToast('Item removed from cart', 'info');
}

function updateCartQty(key, delta) {
  const item = cart.find(c => c.key === key);
  if (!item) return;
  item.qty = Math.max(1, Math.min(item.qty + delta, 10));
  saveCart();
  updateCartUI();
  renderCartItems();
}

function saveCart() { localStorage.setItem('cb_cart', JSON.stringify(cart)); }
function getCartTotal() { return cart.reduce((s, c) => s + c.price * c.qty, 0); }
function getCartCount() { return cart.reduce((s, c) => s + c.qty, 0); }

function updateCartUI() {
  const count = getCartCount();
  document.getElementById('cartBadge').textContent = count;
  document.getElementById('mbbBadge').textContent = count;
  renderCartItems();
}

function renderCartItems() {
  const container = document.getElementById('cartItems');
  const footer = document.getElementById('cartFooter');
  const empty = document.getElementById('cartEmpty');
  if (!cart.length) {
    empty.style.display = 'block';
    footer.style.display = 'none';
    return;
  }
  empty.style.display = 'none';
  footer.style.display = 'block';
  const itemsHTML = cart.map(c => {
    const addonLine = c.addons && c.addons.length
      ? `<div class="cart-item-addons">${c.addons.map(a => `+${a.name}`).join(', ')}</div>`
      : '';
    return `
      <div class="cart-item">
        ${renderProductImage(c.img, c.name, 'cart-item-img')}
        <div class="cart-item-info">
          <div class="cart-item-name">${c.name}</div>
          <div class="cart-item-size">${c.size}</div>
          ${addonLine}
          <div class="cart-item-price">₹${(c.price * c.qty).toLocaleString()}</div>
          <div class="cart-item-controls">
            <button class="cart-qty-btn" onclick="updateCartQty('${c.key}', -1)">−</button>
            <span class="cart-qty-num">${c.qty}</span>
            <button class="cart-qty-btn" onclick="updateCartQty('${c.key}', 1)">+</button>
            <button class="cart-remove" onclick="removeFromCart('${c.key}')">✕ Remove</button>
          </div>
        </div>
      </div>`;
  }).join('');
  const emptyEl = empty.cloneNode(true);
  container.innerHTML = itemsHTML;
  container.prepend(emptyEl);
  document.getElementById('cartTotal').textContent = `₹${getCartTotal().toLocaleString()}`;
}

/* ========== CART TOGGLE ========== */
function toggleCart() {
  document.getElementById('cartSidebar').classList.toggle('open');
  document.getElementById('cartOverlay').classList.toggle('open');
}

/* ========== CHECKOUT ========== */
function proceedToCheckout() {
  if (!cart.length) { showToast('Your cart is empty!', 'error'); return; }
  document.getElementById('cartSidebar').classList.remove('open');
  document.getElementById('cartOverlay').classList.remove('open');
  const summary = document.getElementById('checkoutSummary');
  summary.innerHTML = `<div class="checkout-summary-title">Order Summary</div>` +
    cart.map(c => {
      const addonNote = c.addons && c.addons.length ? ` + ${c.addons.map(a => a.name).join(', ')}` : '';
      return `<div class="checkout-summary-item"><span>${c.name} (${c.size})${addonNote} × ${c.qty}</span><span>₹${(c.price * c.qty).toLocaleString()}</span></div>`;
    }).join('') +
    `<div class="checkout-summary-item"><span>Total</span><span>₹${getCartTotal().toLocaleString()}</span></div>`;
  document.getElementById('checkoutTotal').textContent = `₹${getCartTotal().toLocaleString()}`;
  document.getElementById('checkoutOverlay').classList.add('open');
}

function closeCheckout() {
  document.getElementById('checkoutOverlay').classList.remove('open');
}

function toggleAddressField(radio) {
  document.getElementById('addressFieldGroup').style.display = radio.value === 'home' ? 'flex' : 'none';
}

function placeOrderWhatsApp() {
  const name = document.getElementById('coName').value.trim();
  const phone = document.getElementById('coPhone').value.trim();
  const deliveryType = document.querySelector('input[name="deliveryType"]:checked').value;
  const address = document.getElementById('coAddress').value.trim();
  const branch = document.getElementById('coBranch').value;
  const date = document.getElementById('coDate').value;
  const time = document.getElementById('coTime').value;
  const message = document.getElementById('coMessage').value.trim();
  if (!name || !phone) { showToast('Please fill in your name and phone number.', 'error'); return; }
  if (deliveryType === 'home' && !address) { showToast('Please enter your delivery address.', 'error'); return; }
  if (!date) { showToast('Please select a delivery date.', 'error'); return; }
  let msg = `🎂 *City Bakery & Confectionery - New Order*\n\n`;
  msg += `👤 *Customer:* ${name}\n📞 *Phone:* ${phone}\n\n`;
  msg += `📦 *ORDER ITEMS:*\n`;
  cart.forEach(c => {
    const addonNote = c.addons && c.addons.length ? `\n   Add-ons: ${c.addons.map(a => `${a.name} (+₹${a.price})`).join(', ')}` : '';
    msg += `• ${c.name} (${c.size}) × ${c.qty} = ₹${(c.price * c.qty).toLocaleString()}${addonNote}\n`;
  });
  msg += `\n💰 *Total: ₹${getCartTotal().toLocaleString()}*\n\n`;
  msg += `🚚 *Delivery Type:* ${deliveryType === 'home' ? 'Home Delivery' : 'Store Pickup'}\n`;
  if (deliveryType === 'home') msg += `📍 *Address:* ${address}\n`;
  msg += `🏪 *Branch:* ${branch}\n`;
  msg += `📅 *Date:* ${date}\n⏰ *Time:* ${time}\n`;
  if (message) msg += `📝 *Special Instructions:* ${message}\n`;
  msg += `\n_Ordered via City Bakery Website_`;
  window.open(`https://wa.me/917373730309?text=${encodeURIComponent(msg)}`, '_blank');
  closeCheckout();
  cart = [];
  saveCart();
  updateCartUI();
  showToast('🎉 Order sent via WhatsApp! We will confirm soon.', 'success');
}

function orderViaWhatsApp() {
  if (!cart.length) { showToast('Your cart is empty!', 'error'); return; }
  let msg = `🎂 *City Bakery & Confectionery - Quick Order*\n\n📦 *Items:*\n`;
  cart.forEach(c => {
    const addonNote = c.addons && c.addons.length ? ` [${c.addons.map(a => a.name).join(', ')}]` : '';
    msg += `• ${c.name} (${c.size})${addonNote} × ${c.qty} = ₹${(c.price * c.qty).toLocaleString()}\n`;
  });
  msg += `\n💰 *Total: ₹${getCartTotal().toLocaleString()}*\n\n_Please confirm delivery details._`;
  window.open(`https://wa.me/917373730309?text=${encodeURIComponent(msg)}`, '_blank');
}

/* ========== PRODUCT MODAL — with add-ons ========== */
function openProductModal(id) {
  const p = PRODUCTS.find(p => p.id === id);
  if (!p) return;

  const addonsHTML = `
    <div class="modal-addons-section">
      <div class="modal-addons-title">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="16"/><line x1="8" y1="12" x2="16" y2="12"/></svg>
        Customise Your Cake
        <span class="modal-addons-subtitle">Optional add-ons</span>
      </div>
      <div class="modal-addons-list">
        ${ADDONS.map(a => `
          <label class="addon-row" for="addon-${id}-${a.id}">
            <input type="checkbox" id="addon-${id}-${a.id}" class="addon-checkbox"
              data-price="${a.price}" data-name="${a.name}" data-addon-id="${a.id}"
              onchange="updateModalPrice(${id}, ${p.prices[0].val})">
            <div class="addon-info">
              <span class="addon-name">${a.name}</span>
              <span class="addon-desc">${a.desc}</span>
            </div>
            <span class="addon-price">+₹${a.price}</span>
          </label>`).join('')}
      </div>
    </div>`;

  document.getElementById('productModalInner').innerHTML = `
    ${renderProductImage(p.img, p.name, 'modal-img')}
    <div class="modal-info">
      <div class="modal-name">${p.name}</div>
      <div class="modal-desc">${p.desc}</div>
      ${p.prices.length > 1 ? `
      <div>
        <div class="modal-size-label">Select Size</div>
        <div class="product-sizes">
          ${p.prices.map((s, i) => `
            <button class="size-btn${i === 0 ? ' active' : ''}" data-base="${s.val}"
              onclick="modalSelectSize(this, '${s.label}', ${s.val}, ${p.id})">${s.label} — ₹${s.val}</button>`).join('')}
        </div>
      </div>` : ''}
      ${addonsHTML}
      <div class="modal-price-row">
        <div>
          <div class="modal-price-label">Total Price</div>
          <div class="modal-price">
            <span class="price-current" id="modal-price-${p.id}">₹${p.prices[0].val}</span>
          </div>
        </div>
        <div class="qty-wrap">
          <button class="qty-btn" onclick="changeQty('modal-qty-${p.id}', -1)">−</button>
          <input class="qty-val" id="modal-qty-${p.id}" aria-label="Quantity" value="1" min="1" max="10" readonly>
          <button class="qty-btn" onclick="changeQty('modal-qty-${p.id}', 1)">+</button>
        </div>
      </div>
      <button class="btn-primary full-width modal-add-cart-btn" onclick="modalAddToCart(${p.id})">
        Add to Cart
      </button>
    </div>`;

  document.getElementById('productModalOverlay').classList.add('open');
}

function updateModalPrice(id, fallbackBase) {
  const activeSize = document.querySelector('#productModalInner .size-btn.active');
  const base = activeSize ? parseInt(activeSize.dataset.base || fallbackBase) : fallbackBase;
  const addonTotal = Array.from(document.querySelectorAll(`#productModalInner .addon-checkbox:checked`))
    .reduce((s, cb) => s + parseInt(cb.dataset.price), 0);
  document.getElementById(`modal-price-${id}`).textContent = `₹${(base + addonTotal).toLocaleString()}`;
}

function modalSelectSize(btn, label, val, id) {
  btn.closest('.product-sizes').querySelectorAll('.size-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  updateModalPrice(id, val);
}

function modalAddToCart(id) {
  const p = PRODUCTS.find(p => p.id === id);
  const qtyEl = document.getElementById(`modal-qty-${id}`);
  const qty = qtyEl ? parseInt(qtyEl.value) : 1;
  const activeBtn = document.querySelector('#productModalInner .size-btn.active');
  const sizeLabel = activeBtn ? activeBtn.textContent.split(' — ')[0].trim() : p.prices[0].label;
  const baseVal = activeBtn ? parseInt(activeBtn.dataset.base || p.prices[0].val) : p.prices[0].val;
  const selectedAddons = Array.from(document.querySelectorAll('#productModalInner .addon-checkbox:checked'))
    .map(cb => ({ id: cb.dataset.addonId, name: cb.dataset.name, price: parseInt(cb.dataset.price) }));
  addToCart(p, sizeLabel, baseVal, qty, selectedAddons);
  closeProductModal();
}

function closeProductModal() {
  document.getElementById('productModalOverlay').classList.remove('open');
}

/* ========== GALLERY ========== */
function renderGallery() {
  document.getElementById('galleryGrid').innerHTML = GALLERY_IMGS.map((img, i) => `
    <div class="gallery-item" onclick="openLightbox('${img}')">
      <img src="${img}" alt="Gallery ${i + 1}" loading="lazy">
    </div>`).join('');
}
function openLightbox(src) {
  document.getElementById('lightboxImg').src = src;
  document.getElementById('lightbox').classList.add('open');
}
function closeLightbox() {
  document.getElementById('lightbox').classList.remove('open');
}

/* ========== TESTIMONIALS ========== */
function getTestimonialsPerPage() {
  return window.innerWidth < 768 ? 1 : 3;
}

function renderTestimonials() {
  const track = document.getElementById('testimonialsTrack');
  track.innerHTML = TESTIMONIALS.map(t => `
    <div class="testimonial-card">
      <div class="test-stars">${'⭐'.repeat(t.rating)}</div>
      <div class="test-text">"${t.text}"</div>
      <div class="test-author">
        <div class="test-avatar">${t.initial}</div>
        <div><div class="test-name">${t.name}</div><div class="test-type">${t.type}</div></div>
      </div>
    </div>`).join('');

  const dots = document.getElementById('testimonialDots');
  const perPage = getTestimonialsPerPage();
  const pages = Math.ceil(TESTIMONIALS.length / perPage);
  dots.innerHTML = Array.from({ length: pages }, (_, i) =>
    `<button class="dot${i === 0 ? ' active' : ''}" aria-label="Go to testimonial page ${i + 1}" onclick="goToTestimonial(${i})"></button>`
  ).join('');
}

function startTestimonialCarousel() {
  setInterval(() => {
    const perPage = getTestimonialsPerPage();
    const pages = Math.ceil(TESTIMONIALS.length / perPage);
    goToTestimonial((testimonialIndex + 1) % pages);
  }, 5000);
}

function goToTestimonial(idx) {
  testimonialIndex = idx;
  const cards = document.querySelectorAll('.testimonial-card');
  const cardWidth = cards[0] ? cards[0].offsetWidth + 24 : 0;
  const perPage = getTestimonialsPerPage();
  document.getElementById('testimonialsTrack').style.transform = `translateX(-${idx * perPage * cardWidth}px)`;
  document.querySelectorAll('#testimonialDots .dot').forEach((d, i) => d.classList.toggle('active', i === idx));
}

window.addEventListener('resize', () => {
  renderTestimonials();
  goToTestimonial(0);
});

/* ========== CUSTOM ORDER ========== */
function submitCustomOrder() {
  const name = document.getElementById('customName').value.trim();
  const phone = document.getElementById('customPhone').value.trim();
  const type = document.getElementById('customType').value;
  const weight = document.getElementById('customWeight').value;
  const date = document.getElementById('customDate').value;
  const msg = document.getElementById('customMsg').value.trim();
  if (!name || !phone) { showToast('Please fill in your name and phone.', 'error'); return; }
  let wa = `🎨 *Custom Cake Order - City Bakery*\n\n`;
  wa += `👤 *Name:* ${name}\n📞 *Phone:* ${phone}\n`;
  if (type) wa += `🎂 *Type:* ${type}\n`;
  if (weight) wa += `⚖️ *Weight:* ${weight}\n`;
  if (date) wa += `📅 *Date:* ${date}\n`;
  if (msg) wa += `📝 *Details:* ${msg}\n`;
  window.open(`https://wa.me/917373730309?text=${encodeURIComponent(wa)}`, '_blank');
  showToast('Custom order sent via WhatsApp!', 'success');
}

/* ========== TOAST ========== */
function showToast(message, type = 'success') {
  const container = document.getElementById('toastContainer');
  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  toast.textContent = message;
  container.appendChild(toast);
  setTimeout(() => toast.remove(), 3000);
}

/* ========== SCROLL ANIMATIONS ========== */
function setupScrollAnimations() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) { entry.target.classList.add('visible'); observer.unobserve(entry.target); }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });
  document.querySelectorAll('.fade-up').forEach(el => observer.observe(el));
}

const observerMutator = new MutationObserver(() => {
  document.querySelectorAll('.fade-up:not(.visible)').forEach(el => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); observer.unobserve(e.target); } });
    }, { threshold: 0.05 });
    observer.observe(el);
  });
});
observerMutator.observe(document.body, { childList: true, subtree: true });

/* ========== NAV HIGHLIGHT ========== */
function setupNavHighlight() {
  const sections = document.querySelectorAll('section[id], div[id]');
  const navLinks = document.querySelectorAll('.nav-link');
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        navLinks.forEach(link => {
          link.classList.toggle('active', link.getAttribute('href') === '#' + entry.target.id);
        });
      }
    });
  }, { threshold: 0.3 });
  sections.forEach(s => observer.observe(s));
}

/* ========== DATE MIN ========== */
function setupDateInputMin() {
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  const dateStr = tomorrow.toISOString().split('T')[0];
  ['coDate', 'customDate'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.min = dateStr;
  });
}

/* ========== HEADER SCROLL ========== */
window.addEventListener('scroll', () => {
  const header = document.getElementById('mainHeader');
  header.style.boxShadow = window.scrollY > 10 ? '0 4px 20px rgba(120,60,30,0.12)' : '0 2px 15px rgba(120,60,30,0.08)';
});

/* ========== KEYBOARD NAV ========== */
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') {
    closeMobileMenu();
    closeProductModal();
    closeCheckout();
    closeLightbox();
    const cartSidebar = document.getElementById('cartSidebar');
    if (cartSidebar.classList.contains('open')) toggleCart();
    const searchBar = document.getElementById('searchBarContainer');
    if (searchBar.classList.contains('open')) toggleSearch();
  }
});
function goToCategory(filterValue) {
  window.location.hash = '#products';
  setTimeout(() => {
    const tabs = document.querySelectorAll('.filter-tab');
    tabs.forEach(tab => {
      if (tab.getAttribute('onclick').includes(`'${filterValue}'`)) {
        tab.click();
      }
    });
  }, 150);
}
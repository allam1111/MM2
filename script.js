// Loading Screen
window.addEventListener('load', () => {
  setTimeout(() => {
    const loader = document.getElementById('loading-screen');
    loader.style.opacity = '0';
    setTimeout(() => {
      loader.style.visibility = 'hidden';
      document.querySelectorAll('.reveal-text').forEach(el => el.classList.add('active'));
    }, 800);
  }, 500);
});

// Countdown
const timerEl = document.getElementById('countdown-timer');
let hours = 24, minutes = 0, seconds = 0;
setInterval(() => {
  if (seconds > 0) seconds--;
  else {
    if (minutes > 0) { minutes--; seconds = 59; }
    else {
      if (hours > 0) { hours--; minutes = 59; seconds = 59; }
    }
  }
  timerEl.innerText = `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
}, 1000);

// Navbar Scroll
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  if (window.scrollY > 50) navbar.classList.add('scrolled');
  else navbar.classList.remove('scrolled');
});

// Theme Toggle
const themeBtn = document.getElementById('theme-btn');
const htmlEl = document.documentElement;
themeBtn.addEventListener('click', () => {
  const currentTheme = htmlEl.getAttribute('data-theme');
  const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
  htmlEl.setAttribute('data-theme', newTheme);
  themeBtn.innerHTML = newTheme === 'dark' ? '<i class="fa-regular fa-moon"></i>' : '<i class="fa-regular fa-sun"></i>';
});

// Parallax Effect
const heroVideo = document.querySelector('.hero-video-wrapper');
window.addEventListener('scroll', () => {
  const scrollPos = window.scrollY;
  if (scrollPos < window.innerHeight) {
    heroVideo.style.transform = `translateY(${scrollPos * 0.5}px)`;
  }
});

// Mock Products using src images
const products = [
  { id: 1, name: "Oversized Black Hoodie", price: 120, img1: "./src/1.jpeg", img2: "./src/2.jpeg" },
  { id: 2, name: "Techwear Cargo Pants", price: 150, img1: "./src/3.jpeg", img2: "./src/4.jpeg", oldPrice: 180 },
  { id: 3, name: "Graphic Heavy Tee", price: 65, img1: "./src/5.jpeg", img2: "./src/6.jpeg" },
  { id: 4, name: "Street Puffer Jacket", price: 250, img1: "./src/7.jpeg", img2: "./src/8.jpeg" },
  { id: 5, name: "Distressed Denim", price: 110, img1: "./src/9.jpeg", img2: "./src/10.jpeg" },
  { id: 6, name: "Utility Vest", price: 95, img1: "./src/11.jpeg", img2: "./src/12.jpeg", oldPrice: 120 },
  { id: 7, name: "Acid Wash Crewneck", price: 85, img1: "./src/13.jpeg", img2: "./src/14.jpeg" },
  { id: 8, name: "Oversized Flannel", price: 75, img1: "./src/15.jpeg", img2: "./src/16.jpeg" }
];

const grid = document.getElementById('product-grid');
const collectionsGrid = document.getElementById('collections-grid');
const saleGrid = document.getElementById('sale-grid');

const modal = document.getElementById('quick-view-modal-backdrop');
const qvImg = document.getElementById('qv-img');
const qvName = document.getElementById('qv-name');
const qvPrice = document.getElementById('qv-price');

const createCard = (p) => {
  const card = document.createElement('div');
  card.className = 'product-card reveal-card';
  card.innerHTML = `
    <div class="product-image-container">
      <img src="${p.img1}" alt="${p.name}" class="product-image" data-img1="${p.img1}" data-img2="${p.img2}">
      <div class="product-actions">
        <button class="action-btn wishlist-btn"><i class="fa-regular fa-heart"></i></button>
      </div>
      ${p.oldPrice ? '<div class="sale-badge">SALE</div>' : ''}
    </div>
    <div class="product-info">
      <h3 class="product-name">${p.name}</h3>
      <div class="product-price">
        ${p.oldPrice ? `<span class="old-price">$${p.oldPrice}</span>` : ''}
        <span class="current-price">$${p.price}</span>
      </div>
    </div>
  `;
  card.addEventListener('click', (e) => {
    if (e.target.closest('.wishlist-btn') || e.target.closest('.product-actions')) return;
    if(qvImg) qvImg.src = p.img1;
    if(qvName) qvName.innerText = p.name;
    if(qvPrice) qvPrice.innerText = `$${p.price}`;
    if(modal) modal.classList.remove('hidden');
  });
  return card;
};

if(grid) products.slice(0,4).forEach(p => grid.appendChild(createCard(p)));
if(collectionsGrid) products.slice(4,8).forEach(p => collectionsGrid.appendChild(createCard(p)));
if(saleGrid) products.filter(p => p.oldPrice).forEach(p => saleGrid.appendChild(createCard(p)));

// Reveal Cards on Scroll
const revealCards = document.querySelectorAll('.reveal-card');
const revealOnScroll = () => {
  const windowHeight = window.innerHeight;
  revealCards.forEach(card => {
    const cardTop = card.getBoundingClientRect().top;
    if (cardTop < windowHeight - 50) {
      card.classList.add('show');
    }
  });
};
window.addEventListener('scroll', revealOnScroll);
revealOnScroll();

// Image Swap on Hover
document.querySelectorAll('.product-image').forEach(img => {
  img.addEventListener('mouseenter', () => img.src = img.getAttribute('data-img2'));
  img.addEventListener('mouseleave', () => img.src = img.getAttribute('data-img1'));
});

// Wishlist Logic & Modal
let wishlistItems = [];
const wishlistBadge = document.getElementById('wishlist-count');
const wishlistModal = document.getElementById('wishlist-modal-backdrop');
const closeWishlistBtn = document.getElementById('close-wishlist-btn');
const navWishlistBtn = document.getElementById('nav-wishlist-btn');
const wishlistItemsContainer = document.getElementById('wishlist-items-container');
const emptyWishlistMsg = document.getElementById('empty-wishlist-msg');

if (navWishlistBtn && wishlistModal) {
  navWishlistBtn.addEventListener('click', () => {
    wishlistModal.classList.remove('hidden');
  });
}
if (closeWishlistBtn) {
  closeWishlistBtn.addEventListener('click', () => wishlistModal.classList.add('hidden'));
}
if (wishlistModal) {
  wishlistModal.addEventListener('click', (e) => {
    if (e.target === wishlistModal) wishlistModal.classList.add('hidden');
  });
}

const renderWishlistItems = () => {
  if (!wishlistItemsContainer || !emptyWishlistMsg) return;
  wishlistItemsContainer.innerHTML = '';
  if (wishlistItems.length === 0) {
    emptyWishlistMsg.style.display = 'block';
    wishlistItemsContainer.appendChild(emptyWishlistMsg);
  } else {
    emptyWishlistMsg.style.display = 'none';
    wishlistItems.forEach((item, index) => {
      const itemEl = document.createElement('div');
      itemEl.style.display = 'flex';
      itemEl.style.alignItems = 'center';
      itemEl.style.marginBottom = '1rem';
      itemEl.style.gap = '1rem';
      itemEl.innerHTML = `
        <img src="${item.img}" style="width: 50px; height: 50px; object-fit: cover; border-radius: 5px;">
        <div style="flex: 1;">
          <h4 style="font-size: 1rem; margin-bottom: 0.2rem;">${item.name}</h4>
          <div style="font-weight: bold;">$${item.price}</div>
        </div>
      `;
      wishlistItemsContainer.appendChild(itemEl);
    });
  }
  
  if (wishlistBadge) {
    wishlistBadge.innerText = wishlistItems.length;
    if (wishlistItems.length > 0) {
      wishlistBadge.classList.add('show');
      wishlistBadge.style.transform = 'scale(1.5)';
      setTimeout(() => wishlistBadge.style.transform = 'scale(1)', 200);
    } else {
      wishlistBadge.classList.remove('show');
    }
  }
};

document.addEventListener('click', (e) => {
  const btn = e.target.closest('.wishlist-btn');
  if (btn) {
    e.stopPropagation();
    const card = btn.closest('.product-card');
    if (!card) return;
    
    const name = card.querySelector('.product-name').innerText;
    const priceStr = card.querySelector('.current-price').innerText.replace('$', '');
    const price = parseFloat(priceStr) || 0;
    const img = card.querySelector('.product-image').src;
    
    btn.classList.toggle('active');
    const icon = btn.querySelector('i');
    
    if (btn.classList.contains('active')) {
      icon.classList.remove('fa-regular');
      icon.classList.add('fa-solid');
      wishlistItems.push({ name, price, img });
      showToast('Added to Wishlist!');
    } else {
      icon.classList.remove('fa-solid');
      icon.classList.add('fa-regular');
      wishlistItems = wishlistItems.filter(item => item.name !== name);
      showToast('Removed from Wishlist');
    }
    renderWishlistItems();
  }
});

// Quick View Modal Close
const closeModalBtn = document.getElementById('close-modal-btn');
if (closeModalBtn) {
  closeModalBtn.addEventListener('click', () => modal.classList.add('hidden'));
}

closeModalBtn.addEventListener('click', () => modal.classList.add('hidden'));
modal.addEventListener('click', (e) => {
  if (e.target === modal) modal.classList.add('hidden');
});

// Instagram Feed
const instaFeed = document.getElementById('insta-feed');
if (instaFeed) {
  [1, 3, 5, 7, 9, 11].forEach(num => {
    const div = document.createElement('div');
    div.className = 'feed-item';
    div.innerHTML = `<img src="./src/${num}.jpeg" alt="Instagram Feed">`;
    instaFeed.appendChild(div);
  });
}

// Toast Notification System
const showToast = (message, type = 'success') => {
  const container = document.getElementById('toast-container');
  if (!container) return;
  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  toast.innerHTML = `<i class="fa-solid ${type === 'success' ? 'fa-check-circle' : 'fa-circle-exclamation'}"></i> ${message}`;
  container.appendChild(toast);
  
  setTimeout(() => {
    toast.style.animation = 'fadeOut 0.3s ease forwards';
    setTimeout(() => toast.remove(), 300);
  }, 3000);
};

// Navbar Links Scroll
document.querySelectorAll('.nav-links a').forEach(link => {
  link.addEventListener('click', (e) => {
    e.preventDefault();
    const targetId = link.getAttribute('href').replace('#', '');
    const targetEl = document.getElementById(targetId);
    if(targetEl) targetEl.scrollIntoView({behavior: 'smooth'});
  });
});

// Shop The Drop Button
const shopBtn = document.getElementById('shop-drop-btn');
if(shopBtn) {
  shopBtn.addEventListener('click', () => {
    const target = document.getElementById('new');
    if(target) target.scrollIntoView({behavior: 'smooth'});
  });
}

// Cart Logic & Modal
const cartModal = document.getElementById('cart-modal-backdrop');
const closeCartBtn = document.getElementById('close-cart-btn');
const navCartBtn = document.getElementById('nav-cart-btn');
const cartItemsContainer = document.getElementById('cart-items-container');
const emptyCartMsg = document.getElementById('empty-cart-msg');
const cartTotalPriceEl = document.getElementById('cart-total-price');
const checkoutBtn = document.getElementById('checkout-btn');

let cartItems = [];
let cartTotal = 0;
const cartBadge = document.getElementById('cart-count');

if (navCartBtn && cartModal) {
  navCartBtn.addEventListener('click', () => {
    cartModal.classList.remove('hidden');
  });
}
if (closeCartBtn) {
  closeCartBtn.addEventListener('click', () => cartModal.classList.add('hidden'));
}
if (cartModal) {
  cartModal.addEventListener('click', (e) => {
    if (e.target === cartModal) cartModal.classList.add('hidden');
  });
}

const renderCartItems = () => {
  if (!cartItemsContainer || !emptyCartMsg || !cartTotalPriceEl) return;
  
  cartItemsContainer.innerHTML = '';
  if (cartItems.length === 0) {
    emptyCartMsg.style.display = 'block';
    cartItemsContainer.appendChild(emptyCartMsg);
  } else {
    emptyCartMsg.style.display = 'none';
    cartItems.forEach((item, index) => {
      const itemEl = document.createElement('div');
      itemEl.style.display = 'flex';
      itemEl.style.alignItems = 'center';
      itemEl.style.marginBottom = '1rem';
      itemEl.style.gap = '1rem';
      itemEl.innerHTML = `
        <img src="${item.img}" style="width: 50px; height: 50px; object-fit: cover; border-radius: 5px;">
        <div style="flex: 1;">
          <h4 style="font-size: 1rem; margin-bottom: 0.2rem;">${item.name}</h4>
          <p style="font-size: 0.8rem; color: #888;">Size: ${item.size}</p>
        </div>
        <div style="font-weight: bold;">$${item.price}</div>
        <button class="action-btn" style="width: 30px; height: 30px; display:flex; justify-content:center; align-items:center;" onclick="removeCartItem(${index})"><i class="fa-solid fa-trash" style="font-size:0.8rem;"></i></button>
      `;
      cartItemsContainer.appendChild(itemEl);
    });
  }
  cartTotalPriceEl.innerText = cartTotal;
  
  if (cartBadge) {
    cartBadge.innerText = cartItems.length;
    if (cartItems.length > 0) {
      cartBadge.classList.add('show');
      cartBadge.style.transform = 'scale(1.5)';
      setTimeout(() => cartBadge.style.transform = 'scale(1)', 200);
    } else {
      cartBadge.classList.remove('show');
    }
  }
};

window.removeCartItem = (index) => {
  cartTotal -= cartItems[index].price;
  cartItems.splice(index, 1);
  renderCartItems();
};

const updateCart = (price, name, size, img) => {
  cartItems.push({ price, name, size, img });
  cartTotal += price;
  renderCartItems();
};

if (checkoutBtn) {
  checkoutBtn.addEventListener('click', () => {
    const nameInput = document.getElementById('checkout-name').value;
    if (cartItems.length === 0) {
      showToast('Your cart is empty', 'error');
      return;
    }
    if (!nameInput.trim()) {
      showToast('Please enter your name', 'error');
      return;
    }
    showToast(`Order Confirmed for ${nameInput}! We will contact you soon.`);
    cartItems = [];
    cartTotal = 0;
    renderCartItems();
    cartModal.classList.add('hidden');
    document.getElementById('checkout-name').value = '';
    document.getElementById('checkout-address').value = '';
  });
}

// Size Selection
let selectedSize = null;
document.querySelectorAll('.size-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.size-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    selectedSize = btn.innerText;
  });
});

// Add to Cart in Modal
const addToCartBtn = document.querySelector('.add-to-cart-btn');
if (addToCartBtn) {
  addToCartBtn.addEventListener('click', () => {
    if (!selectedSize) {
      showToast('Please select a size first.', 'error');
      return;
    }
    const priceStr = qvPrice ? qvPrice.innerText.replace('$', '') : '0';
    const price = parseFloat(priceStr) || 0;
    const productName = qvName ? qvName.innerText : 'Product';
    const productImg = qvImg ? qvImg.src : '';
    
    updateCart(price, productName, selectedSize, productImg);
    showToast(`Added ${productName} (Size: ${selectedSize}) to Cart!`);
    if (modal) modal.classList.add('hidden');
    // Reset size
    document.querySelectorAll('.size-btn').forEach(b => b.classList.remove('active'));
    selectedSize = null;
  });
}

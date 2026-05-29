/**
 * @copyright 2026 REM
 * @license Apache-2.0
 */

'use strict';

// add event on multiple elements
const addEventOnElem = function (elements, eventType, callback) {
  for (let i = 0; i < elements.length; i++) {
    elements[i].addEventListener(eventType, callback);
  }
}

const $header = document.querySelector('[data-header]');
const $navbar = document.querySelector('[data-navbar]');
const $navToggler = document.querySelectorAll('[data-nav-toggler]');
const $overlay = document.querySelector('[data-overlay]');
const $dropdownToggler = document.querySelector('[data-dropdown-toggler]');
const $dropdown = document.querySelector('[data-dropdown]');
const $cartToggler = document.querySelector('[data-cart-toggler]');
const $cartModal = document.querySelector('[data-cart-modal]');
const $backTopBtn = document.querySelector('[data-back-top]');
const $cartCount = document.querySelector('[data-cart-count]');
const $filterLinks = document.querySelectorAll('[data-filter-link]');
const $productGrid = document.querySelector('[data-product-grid]');
const $productCards = document.querySelectorAll('[data-category]');
const $filterTitle = document.querySelector('[data-filter-title]');
const $filterDescription = document.querySelector('[data-filter-description]');
const $filterCount = document.querySelector('[data-filter-count]');

const filterCopy = {
  all: {
    title: 'New Arrivals',
    description: 'Fresh drops in perfumes, horology, ready-to-wear, accessories, and limited offers.',
  },
  perfume: {
    title: 'Perfume Collection',
    description: 'Signature fragrances with polished bottles, long-lasting notes, and luxury presentation.',
  },
  watches: {
    title: 'Watch Collection',
    description: 'Premium timepieces selected for refined styling, sharp details, and everyday elegance.',
  },
  clothing: {
    title: 'Clothing Atelier',
    description: 'Tailored clothing, soft textures, and modern silhouettes for a luxury wardrobe.',
  },
  accessories: {
    title: 'Accessories Edit',
    description: 'Purses, sets, watches, and finishing details that complete the REM look.',
  },
  sale: {
    title: 'Private Sale',
    description: 'Curated markdowns with premium photos, limited pricing, and boutique styling.',
  },
};

function openCart() {
  $cartModal.classList.add('active');
  document.body.classList.add('cart-open');
}

function closeCart() {
  $cartModal.classList.remove('active');
  document.body.classList.remove('cart-open');
}

const toggleNavbar = function () {
  $navbar.classList.toggle('active');
  $overlay.classList.toggle('active');
  document.body.classList.toggle('active');
}

addEventOnElem($navToggler, 'click', toggleNavbar);

// element toggle function
const toggleElem = function (elem) {
  elem.classList.toggle('active');
}

// toggle dropdown
$dropdownToggler.addEventListener('click', function () {
  toggleElem($dropdown);
});

// toggle cart
$cartToggler.addEventListener('click', function (event) {
  event.stopPropagation();
  if ($cartModal.classList.contains('active')) {
    closeCart();
  } else {
    openCart();
  }
});

document.addEventListener('click', function (event) {
  if ($dropdown && !$dropdown.contains(event.target) && !$dropdownToggler.contains(event.target)) {
    $dropdown.classList.remove('active');
  }

  if ($cartModal && $cartModal.classList.contains('active') && !$cartModal.contains(event.target) && !$cartToggler.contains(event.target)) {
    closeCart();
  }
});

document.addEventListener('keydown', function (event) {
  if (event.key === 'Escape') {
    $dropdown.classList.remove('active');
    closeCart();
    $navbar.classList.remove('active');
    $overlay.classList.remove('active');
    document.body.classList.remove('active');
  }
});

// header active when windows scrollY 50px
const activeHeader = function () {
  window.scrollY > 50 ? $header.classList.add('active') : $header.classList.remove('active');
  window.scrollY > 450 ? $backTopBtn.classList.add('active') : $backTopBtn.classList.remove('active');
}

window.addEventListener('scroll', activeHeader);

$backTopBtn.addEventListener('click', function () {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

const $navLinks = document.querySelectorAll('.navbar-link[href^="#"]');
const $sections = document.querySelectorAll('main section[id], main div[id], footer[id]');

function activeSectionOnScroll() {
  let currentSection = '';

  for (let i = 0; i < $sections.length; i++) {
    const sectionTop = $sections[i].offsetTop - 130;
    const sectionBottom = sectionTop + $sections[i].offsetHeight;

    if (window.scrollY >= sectionTop && window.scrollY < sectionBottom) {
      currentSection = $sections[i].id;
    }
  }

  for (let i = 0; i < $navLinks.length; i++) {
    const href = $navLinks[i].getAttribute('href');
    $navLinks[i].classList.toggle('active-link', href === `#${currentSection}`);
  }
}

window.addEventListener('scroll', activeSectionOnScroll);
activeSectionOnScroll();

// Custom slider

const $sliderContainers = document.querySelectorAll('[data-slider-container]');

function sliderInitial($sliderContainer) {
  const $slider = $sliderContainer.querySelector('[data-slider]');
  const $prevBtn = $sliderContainer.querySelector('[data-prev-btn]');
  const $nextBtn = $sliderContainer.querySelector('[data-next-btn]');

  function nextSlide() {
    $slider.appendChild($slider.firstElementChild);
  }
  $nextBtn.addEventListener('click', nextSlide);

  function prevSlide() {
    $slider.prepend($slider.lastElementChild);
  }
  $prevBtn.addEventListener('click', prevSlide);

  let autoSlideIntervalId;

  function autoSlide() {
    clearInterval(autoSlideIntervalId);
    autoSlideIntervalId = setInterval(function () {
      nextSlide();
    }, 2000);
  }

  autoSlide();

  function deleteAutoSliding() {
    clearInterval(autoSlideIntervalId);
  }

  // Stop auto sliding when mouseover
  $slider.addEventListener('mouseover', deleteAutoSliding);
  $prevBtn.addEventListener('mouseover', deleteAutoSliding);
  $nextBtn.addEventListener('mouseover', deleteAutoSliding);

  // Resume auto sliding when mouseout
  $slider.addEventListener('mouseout', autoSlide);
  $prevBtn.addEventListener('mouseout', autoSlide);
  $nextBtn.addEventListener('mouseout', autoSlide);

  let touchStartX = 0;
  let touchEndX = 0;

  $slider.addEventListener('touchstart', function (event) {
    touchStartX = event.changedTouches[0].screenX;
    deleteAutoSliding();
  }, { passive: true });

  $slider.addEventListener('touchend', function (event) {
    touchEndX = event.changedTouches[0].screenX;
    if (touchStartX - touchEndX > 30) nextSlide();
    if (touchEndX - touchStartX > 30) prevSlide();
    autoSlide();
  }, { passive: true });
}

for (let i = 0; i < $sliderContainers.length; i++) {
  sliderInitial($sliderContainers[i]);
}

document.addEventListener('visibilitychange', function () {
  if (document.hidden) return;

  for (let i = 0; i < $sliderContainers.length; i++) {
    const $nextBtn = $sliderContainers[i].querySelector('[data-next-btn]');
    if ($nextBtn) $nextBtn.dispatchEvent(new Event('mouseout'));
  }
});

// placeholder links → shop section (not cart buttons)
const $placeholderLinks = document.querySelectorAll('a[href="#"]');
for (let i = 0; i < $placeholderLinks.length; i++) {
  $placeholderLinks[i].setAttribute('href', '#latest');
}

function setProductFilter(filter) {
  const activeFilter = filter || 'all';
  let visibleCount = 0;

  for (let i = 0; i < $productCards.length; i++) {
    const categories = ($productCards[i].dataset.category || '').split(' ');
    const isVisible = activeFilter === 'all' || categories.indexOf(activeFilter) !== -1;
    $productCards[i].classList.toggle('is-hidden', !isVisible);
    if (isVisible) visibleCount += 1;
  }

  for (let i = 0; i < $filterLinks.length; i++) {
    $filterLinks[i].classList.toggle('active', $filterLinks[i].dataset.filter === activeFilter);
  }

  if ($productGrid) {
    $productGrid.dataset.activeFilter = activeFilter;
  }

  const copy = filterCopy[activeFilter] || filterCopy.all;
  if ($filterTitle) $filterTitle.textContent = copy.title;
  if ($filterDescription) $filterDescription.textContent = copy.description;
  if ($filterCount) $filterCount.textContent = visibleCount + ' curated pieces';
}

for (let i = 0; i < $filterLinks.length; i++) {
  $filterLinks[i].addEventListener('click', function (event) {
    const filter = this.dataset.filter || 'all';
    event.preventDefault();
    setProductFilter(filter);

    const $latest = document.querySelector('#latest');
    if ($latest) $latest.scrollIntoView({ behavior: 'smooth' });

    if ($dropdown) $dropdown.classList.remove('active');
    if ($navbar) $navbar.classList.remove('active');
    if ($overlay) $overlay.classList.remove('active');
    document.body.classList.remove('active');
  });
}

setProductFilter('all');

const $toast = document.createElement('div');
$toast.className = 'toast';
$toast.setAttribute('role', 'status');
document.body.appendChild($toast);

let toastTimeoutId;
function showToast(message) {
  $toast.textContent = message;
  $toast.classList.add('active');
  clearTimeout(toastTimeoutId);
  toastTimeoutId = setTimeout(function () {
    $toast.classList.remove('active');
  }, 2200);
}

// ——— Cart ———
const $cartList = document.querySelector('[data-cart-list]');
const $cartEmpty = document.querySelector('[data-cart-empty]');
const $cartSummary = document.querySelector('[data-cart-summary]');
const $cartTotal = document.querySelector('[data-cart-total]');
const $checkoutTotal = document.querySelector('[data-checkout-total]');
const $checkoutBtn = document.querySelector('[data-checkout-btn]');
const $cartContinue = document.querySelector('[data-cart-continue]');
const $cartClose = document.querySelector('[data-cart-close]');
const $checkoutForm = document.querySelector('[data-checkout-form]');
const $checkoutSuccess = document.querySelector('[data-checkout-success]');
const $checkoutAgain = document.querySelector('[data-checkout-again]');
const CART_KEY = 'rem-cart-v1';

let cart = [];

function formatPrice(amount) {
  return '$' + amount.toFixed(2);
}

function getCartCount() {
  let count = 0;
  for (let i = 0; i < cart.length; i++) {
    count += cart[i].qty;
  }
  return count;
}

function getCartTotal() {
  let total = 0;
  for (let i = 0; i < cart.length; i++) {
    total += cart[i].price * cart[i].qty;
  }
  return total;
}

function saveCart() {
  try {
    localStorage.setItem(CART_KEY, JSON.stringify(cart));
  } catch (e) { /* ignore */ }
}

function loadCart() {
  try {
    const saved = localStorage.getItem(CART_KEY);
    if (saved) {
      cart = JSON.parse(saved);
      return;
    }
  } catch (e) { /* ignore */ }
  cart = [];
}

function updateCartBadge() {
  if (!$cartCount) return;
  const count = getCartCount();
  $cartCount.textContent = count;
  $cartCount.classList.toggle('is-empty', count === 0);
}

function renderCart() {
  if (!$cartList) return;
  $cartList.innerHTML = '';
  const isEmpty = cart.length === 0;

  $cartEmpty.classList.toggle('is-visible', isEmpty);
  $cartSummary.classList.toggle('is-hidden', isEmpty);

  const total = getCartTotal();
  $cartTotal.textContent = formatPrice(total);
  if ($checkoutTotal) $checkoutTotal.textContent = formatPrice(total);

  for (let i = 0; i < cart.length; i++) {
    const item = cart[i];
    const $li = document.createElement('li');
    $li.className = 'cart-item';
    $li.innerHTML =
      '<figure class="img-holder w-20 h-20 rounded-md flex-shrink-0" style="--width:80;--height:80">' +
      '<img src="' + item.image + '" width="80" height="80" alt="" class="img-cover" loading="lazy">' +
      '</figure>' +
      '<div class="cart-item-info">' +
      '<p class="cart-item-title">' + item.name + '</p>' +
      '<p class="cart-item-meta">' + item.qty + ' × ' + formatPrice(item.price) + '</p>' +
      '</div>' +
      '<button type="button" class="cart-item-remove" data-remove-id="' + item.id + '" aria-label="Remove ' + item.name + '">' +
      '<span class="material-symbols-rounded" aria-hidden="true">close</span>' +
      '</button>';
    $cartList.appendChild($li);
  }

  updateCartBadge();
  saveCart();
}

function addToCart(product) {
  if (!product || !product.name) return;

  for (let i = 0; i < cart.length; i++) {
    if (cart[i].id === product.id) {
      cart[i].qty += 1;
      renderCart();
      openCart();
      showToast('Quantity updated in cart');
      return;
    }
  }

  cart.push({
    id: product.id,
    name: product.name,
    price: product.price,
    image: product.image,
    qty: 1,
  });
  renderCart();
  openCart();
  showToast('Added to cart');
}

function removeFromCart(id) {
  cart = cart.filter(function (item) {
    return item.id !== id;
  });
  renderCart();
  showToast('Item removed');
}

function getProductFromCard(trigger) {
  const card = trigger.closest('.slider-item, li.group');
  if (!card) return null;

  let name =
    card.querySelector('.text-lg.text-jet.font-bold')?.textContent?.trim() ||
    card.querySelector('.text-jet.font-bold')?.textContent?.trim();

  const priceEl = card.querySelector('.bg-butterscotch');
  const priceText = priceEl ? priceEl.textContent : '0';
  const price = parseFloat(priceText.replace(/[^0-9.]/g, '')) || 0;

  const imgEl = card.querySelector('.img-holder img, figure img');
  const image = imgEl ? imgEl.getAttribute('src') : './assets/images/logorem.png';

  if (!name) return null;

  const id = name.toLowerCase().replace(/[^a-z0-9]+/g, '-');

  return { id: id, name: name, price: price, image: image, qty: 1 };
}

loadCart();
renderCart();

if ($cartList) {
  $cartList.addEventListener('click', function (event) {
    const $removeBtn = event.target.closest('[data-remove-id]');
    if (!$removeBtn) return;
    event.preventDefault();
    event.stopPropagation();
    removeFromCart($removeBtn.getAttribute('data-remove-id'));
  });
}

$cartModal.addEventListener('click', function (event) {
  event.stopPropagation();
});

document.addEventListener('click', function (event) {
  const $addBtn = event.target.closest('[data-add-cart]');
  if ($addBtn) {
    event.preventDefault();
    event.stopPropagation();
    const product = getProductFromCard($addBtn);
    if (product) addToCart(product);
    else showToast('Could not add this item');
    return;
  }

});

if ($checkoutBtn) {
  $checkoutBtn.addEventListener('click', function () {
    if (cart.length === 0) {
      showToast('Your cart is empty');
      return;
    }
    closeCart();
    const $checkout = document.querySelector('#checkout');
    if ($checkout) {
      $checkout.scrollIntoView({ behavior: 'smooth' });
      showToast('Complete your order below');
    }
  });
}

if ($cartContinue) {
  $cartContinue.addEventListener('click', function () {
    closeCart();
    const $latest = document.querySelector('#latest');
    if ($latest) $latest.scrollIntoView({ behavior: 'smooth' });
  });
}

if ($cartClose) {
  $cartClose.addEventListener('click', closeCart);
}

if ($checkoutForm) {
  $checkoutForm.addEventListener('submit', function (event) {
    event.preventDefault();
    if (cart.length === 0) {
      showToast('Add items before checkout');
      return;
    }
    cart = [];
    renderCart();
    closeCart();
    $checkoutForm.classList.add('hidden');
    $checkoutSuccess.classList.remove('hidden');
    showToast('Order placed successfully!');
  });
}

if ($checkoutAgain) {
  $checkoutAgain.addEventListener('click', function () {
    $checkoutSuccess.classList.add('hidden');
    $checkoutForm.classList.remove('hidden');
    $checkoutForm.reset();
    const $latest = document.querySelector('#latest');
    if ($latest) $latest.scrollIntoView({ behavior: 'smooth' });
  });
}

// Wishlist / quick view on product cards
document.querySelectorAll('.slider-item a, .img-box a').forEach(function ($link) {
  $link.addEventListener('click', function (event) {
    const $heart = this.querySelector('ion-icon[name="heart-outline"]');
    const $eye = this.querySelector('ion-icon[name="eye-outline"]');
    if ($heart) {
      event.preventDefault();
      $heart.classList.toggle('wishlist-active');
      showToast(
        $heart.classList.contains('wishlist-active')
          ? 'Added to wishlist'
          : 'Removed from wishlist'
      );
    }
    if ($eye) {
      event.preventDefault();
      const $reviews = document.querySelector('#reviews');
      if ($reviews) $reviews.scrollIntoView({ behavior: 'smooth' });
    }
  });
});

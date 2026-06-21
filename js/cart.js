window.cart = {
  items: [],

  init() {
    this.loadCart();
    this.updateNavCount();
  },

  loadCart() {
    const saved = localStorage.getItem('pages_co_cart');
    if (saved) {
      try {
        this.items = JSON.parse(saved);
      } catch {
        this.items = [];
      }
    }
  },

  saveCart() {
    localStorage.setItem('pages_co_cart', JSON.stringify(this.items));
    this.updateNavCount();
  },

  updateNavCount() {
    const countEl = document.getElementById('nav-cart-count');
    if (countEl) {
      const total = this.items.reduce((sum, item) => sum + item.quantity, 0);
      countEl.textContent = total;
    }
  },

  showToast(message) {
    let toast = document.getElementById('cart-toast');
    if (!toast) {
      toast = document.createElement('div');
      toast.id = 'cart-toast';
      toast.style.cssText = `
        position: fixed; bottom: 2rem; right: 2rem; z-index: 9999;
        background: #2a2522; color: white;
        padding: 0.875rem 1.5rem; border-radius: 8px;
        font-size: 0.875rem; font-weight: 500;
        box-shadow: 0 10px 25px rgba(0,0,0,0.2);
        transform: translateY(120%); opacity: 0;
        transition: transform 0.3s ease, opacity 0.3s ease;
      `;
      document.body.appendChild(toast);
    }
    toast.textContent = message;
    requestAnimationFrame(() => {
      toast.style.transform = 'translateY(0)';
      toast.style.opacity = '1';
    });
    clearTimeout(toast._timer);
    toast._timer = setTimeout(() => {
      toast.style.transform = 'translateY(120%)';
      toast.style.opacity = '0';
    }, 2500);
  },

  addToCart(bookId, quantity = 1) {
    const existing = this.items.find(item => item.id === bookId);
    if (existing) {
      existing.quantity += quantity;
    } else {
      this.items.push({ id: bookId, quantity });
    }
    this.saveCart();
    this.showToast('Added to bag');
  },

  removeFromCart(bookId) {
    this.items = this.items.filter(item => item.id !== bookId);
    this.saveCart();
    if (document.getElementById('bag-layout')) {
      this.renderBagPage();
    }
  },

  updateQuantity(bookId, newQuantity) {
    if (newQuantity <= 0) {
      this.removeFromCart(bookId);
      return;
    }
    const item = this.items.find(i => i.id === bookId);
    if (item) {
      item.quantity = parseInt(newQuantity);
      this.saveCart();
      if (document.getElementById('bag-layout')) {
        this.renderBagPage();
      }
    }
  },

  renderBagPage() {
    const layout = document.getElementById('bag-layout');
    if (!layout) return;

    if (this.items.length === 0) {
      layout.innerHTML = `
        <div class="empty-bag">
          <p>Your bag is currently empty.</p>
          <a href="books.html">Continue Shopping</a>
        </div>
      `;
      return;
    }

    let subtotal = 0;
    let totalItems = 0;

    const itemsHtml = this.items.map(cartItem => {
      const book = api.getBookById(cartItem.id);
      if (!book) return '';

      const itemTotal = book.price * cartItem.quantity;
      subtotal += itemTotal;
      totalItems += cartItem.quantity;

      return `
        <div class="bag-item">
          <div class="bag-item-cover" style="background-color: ${book.coverColor}"></div>
          <div class="bag-item-info">
            <h3 class="bag-item-title">${book.title}</h3>
            <p class="bag-item-author">${book.author}</p>
            <button class="btn-remove" onclick="window.cart.removeFromCart('${book.id}')">Remove</button>
          </div>
          <div class="bag-item-controls">
            <div class="quantity-control">
              <button class="qty-btn" aria-label="Decrease quantity" onclick="window.cart.updateQuantity('${book.id}', ${cartItem.quantity - 1})">−</button>
              <input type="number" class="qty-input" value="${cartItem.quantity}" min="1" onchange="window.cart.updateQuantity('${book.id}', this.value)">
              <button class="qty-btn" aria-label="Increase quantity" onclick="window.cart.updateQuantity('${book.id}', ${cartItem.quantity + 1})">+</button>
            </div>
            <div class="bag-item-price">$${itemTotal.toFixed(2)}</div>
          </div>
        </div>
      `;
    }).join('');

    layout.innerHTML = `
      <div class="bag-items">
        ${itemsHtml}
      </div>
      <div class="order-summary">
        <h2 class="summary-title">Order summary</h2>
        <div class="summary-row">
          <span>Subtotal (${totalItems} items)</span>
          <span>$${subtotal.toFixed(2)}</span>
        </div>
        <div class="summary-row">
          <span>Shipping</span>
          <span>Free</span>
        </div>
        <div class="summary-total">
          <span>Total</span>
          <span class="total-price">$${subtotal.toFixed(2)}</span>
        </div>
        <button class="btn-checkout" onclick="this.showToast && this.showToast('Checkout coming soon')">Checkout</button>
        <p class="checkout-note">You'll be asked to sign in to complete your order.</p>
      </div>
    `;
  }
};

document.addEventListener('DOMContentLoaded', () => {
  window.cart.init();
});

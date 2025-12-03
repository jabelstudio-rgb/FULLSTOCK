const API_BASE = '/api';
const EXCHANGE_RATE_ETB_PER_USD = 60; // must match backend for now

let products = [];
let cart = [];

async function fetchProducts() {
  const res = await fetch(`${API_BASE}/products`);
  if (!res.ok) throw new Error('Failed to fetch products');
  products = await res.json();
}

function renderProducts() {
  const container = document.getElementById('products');
  container.innerHTML = '';

  products.forEach((p) => {
    const card = document.createElement('div');
    card.className = 'product-card';

    card.innerHTML = `
      <h3>${p.title}</h3>
      <p>${p.description || ''}</p>
      <p><strong>$${p.priceUsd.toFixed(2)}</strong> · ${p.source}</p>
      <button data-id="${p._id}">Add to cart</button>
    `;

    container.appendChild(card);
  });

  container.addEventListener(
    'click',
    (e) => {
      if (e.target.tagName === 'BUTTON') {
        const id = e.target.getAttribute('data-id');
        addToCart(id);
      }
    },
    { once: true }
  );
}

function addToCart(productId) {
  const product = products.find((p) => p._id === productId);
  if (!product) return;

  const existing = cart.find((item) => item.productId === productId);
  if (existing) {
    existing.quantity += 1;
  } else {
    cart.push({
      productId,
      title: product.title,
      priceUsd: product.priceUsd,
      quantity: 1
    });
  }

  renderCart();
}

function renderCart() {
  const list = document.getElementById('cart-list');
  const totalUsdEl = document.getElementById('cart-total-usd');
  const totalEtbEl = document.getElementById('cart-total-etb');

  list.innerHTML = '';
  let totalUsd = 0;

  cart.forEach((item) => {
    const li = document.createElement('li');
    const itemTotal = item.priceUsd * item.quantity;
    totalUsd += itemTotal;

    li.textContent = `${item.title} x${item.quantity} - $${itemTotal.toFixed(2)}`;
    list.appendChild(li);
  });

  totalUsdEl.textContent = totalUsd.toFixed(2);
  totalEtbEl.textContent = (totalUsd * EXCHANGE_RATE_ETB_PER_USD).toFixed(2);
}

async function placeOrder(e) {
  e.preventDefault();
  const msgEl = document.getElementById('checkout-message');
  msgEl.textContent = '';

  if (cart.length === 0) {
    msgEl.textContent = 'Cart is empty.';
    return;
  }

  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();
  const phone = document.getElementById('phone').value.trim();

  if (!name || !email || !phone) {
    msgEl.textContent = 'Fill all fields.';
    return;
  }

  try {
    const res = await fetch(`${API_BASE}/orders`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        items: cart.map((item) => ({
          productId: item.productId,
          quantity: item.quantity
        })),
        customerName: name,
        customerEmail: email,
        customerPhone: phone
      })
    });

    if (!res.ok) {
      const err = await res.json().catch(() => ({}));
      throw new Error(err.error || 'Failed to create order');
    }

    const data = await res.json();
    msgEl.textContent = `Order placed! ID: ${data.orderId}`;
    cart = [];
    renderCart();
    document.getElementById('checkout-form').reset();
  } catch (err) {
    console.error(err);
    msgEl.textContent = 'Error placing order. Try again.';
  }
}

async function init() {
  try {
    await fetchProducts();
    renderProducts();
    renderCart();

    const form = document.getElementById('checkout-form');
    form.addEventListener('submit', placeOrder);
  } catch (err) {
    console.error(err);
    alert('Failed to load app. Check console.');
  }
}

document.addEventListener('DOMContentLoaded', init);

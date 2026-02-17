// API Base URL
const API_URL = 'https://fakestoreapi.com';

// Cart array
let cart = [];

// Load cart from localStorage
function loadCart() {
  const savedCart = localStorage.getItem('cart');
  if (savedCart) {
    cart = JSON.parse(savedCart);
    updateCartUI();
  }
}

// Save cart to localStorage
function saveCart() {
  localStorage.setItem('cart', JSON.stringify(cart));
}

// Fetch all categories
async function fetchCategories() {
  try {
    const response = await fetch(`${API_URL}/products/categories`);
    const categories = await response.json();
    displayCategories(categories);
  } catch (error) {
    console.error('Error fetching categories:', error);
  }
}

// Display categories
function displayCategories(categories) {
  const categoriesContainer = document.getElementById('categories');
  categoriesContainer.innerHTML =
    '<button class="category-btn active" data-category="all">All Products</button>';

  categories.forEach(category => {
    const btn = document.createElement('button');
    btn.className = 'category-btn';
    btn.textContent = category;
    btn.dataset.category = category;
    btn.addEventListener('click', () => {
      document
        .querySelectorAll('.category-btn')
        .forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      fetchProductsByCategory(category);
    });
    categoriesContainer.appendChild(btn);
  });

  // Add event listener for "All Products" button
  document
    .querySelector('[data-category="all"]')
    .addEventListener('click', () => {
      document
        .querySelectorAll('.category-btn')
        .forEach(b => b.classList.remove('active'));
      document.querySelector('[data-category="all"]').classList.add('active');
      fetchAllProducts();
    });
}

// Fetch all products
async function fetchAllProducts() {
  const productsGrid = document.getElementById('productsGrid');
  productsGrid.innerHTML = '<div class="loading">Loading products...</div>';

  try {
    const response = await fetch(`${API_URL}/products`);
    const products = await response.json();
    displayProducts(products);
  } catch (error) {
    console.error('Error fetching products:', error);
    productsGrid.innerHTML =
      '<div class="loading">Error loading products</div>';
  }
}

// Fetch products by category
async function fetchProductsByCategory(category) {
  const productsGrid = document.getElementById('productsGrid');
  productsGrid.innerHTML = '<div class="loading">Loading products...</div>';

  try {
    const response = await fetch(`${API_URL}/products/category/${category}`);
    const products = await response.json();
    displayProducts(products);
  } catch (error) {
    console.error('Error fetching products:', error);
    productsGrid.innerHTML =
      '<div class="loading">Error loading products</div>';
  }
}

// Display products
function displayProducts(products) {
  const productsGrid = document.getElementById('productsGrid');
  productsGrid.innerHTML = '';

  products.forEach(product => {
    const card = createProductCard(product);
    productsGrid.appendChild(card);
  });
}

// Create product card
function createProductCard(product) {
  const card = document.createElement('div');
  card.className = 'product-card';

  const stars = '⭐'.repeat(Math.round(product.rating.rate));

  card.innerHTML = `
        <img src="${product.image}" alt="${product.title}" class="product-image">
        <div class="product-info">
            <span class="product-category">${product.category}</span>
            <h3 class="product-title">${product.title}</h3>
            <div class="product-price">$${product.price}</div>
            <div class="product-rating">
                <span class="stars">${stars}</span>
                <span>(${product.rating.rate})</span>
            </div>
            <div class="product-actions">
                <button class="btn-details" onclick="showProductDetails(${product.id})">Details</button>
                <button class="btn-cart" onclick="addToCart(${product.id})">Add to Cart</button>
            </div>
        </div>
    `;

  return card;
}

// Fetch and display trending products
async function fetchTrendingProducts() {
  try {
    const response = await fetch(`${API_URL}/products?limit=3`);
    const products = await response.json();
    displayTrendingProducts(products);
  } catch (error) {
    console.error('Error fetching trending products:', error);
  }
}

// Display trending products
function displayTrendingProducts(products) {
  const trendingGrid = document.getElementById('trendingProducts');
  trendingGrid.innerHTML = '';

  products.forEach(product => {
    const card = createProductCard(product);
    trendingGrid.appendChild(card);
  });
}

// Show product details in modal
async function showProductDetails(productId) {
  const modal = document.getElementById('productModal');
  const modalBody = document.getElementById('modalBody');

  modalBody.innerHTML = '<div class="loading">Loading...</div>';
  modal.style.display = 'block';

  try {
    const response = await fetch(`${API_URL}/products/${productId}`);
    const product = await response.json();

    const stars = '⭐'.repeat(Math.round(product.rating.rate));

    modalBody.innerHTML = `
            <div class="modal-product">
                <img src="${product.image}" alt="${product.title}">
                <h2>${product.title}</h2>
                <span class="product-category">${product.category}</span>
                <div class="product-price">$${product.price}</div>
                <div class="product-rating">
                    <span class="stars">${stars}</span>
                    <span>(${product.rating.rate} - ${product.rating.count} reviews)</span>
                </div>
                <p>${product.description}</p>
                <button class="btn-cart" onclick="addToCart(${product.id}); closeModal();">Add to Cart</button>
            </div>
        `;
  } catch (error) {
    console.error('Error fetching product details:', error);
    modalBody.innerHTML =
      '<div class="loading">Error loading product details</div>';
  }
}

// Close modal
function closeModal() {
  document.getElementById('productModal').style.display = 'none';
}

// Add to cart
async function addToCart(productId) {
  try {
    const response = await fetch(`${API_URL}/products/${productId}`);
    const product = await response.json();

    const existingItem = cart.find(item => item.id === product.id);
    if (existingItem) {
      existingItem.quantity++;
    } else {
      cart.push({ ...product, quantity: 1 });
    }

    saveCart();
    updateCartUI();
    alert('Product added to cart!');
  } catch (error) {
    console.error('Error adding to cart:', error);
  }
}

// Remove from cart
function removeFromCart(productId) {
  cart = cart.filter(item => item.id !== productId);
  saveCart();
  updateCartUI();
}

// Update cart UI
function updateCartUI() {
  const cartCount = document.querySelector('.cart-count');
  const cartItems = document.getElementById('cartItems');
  const cartTotal = document.getElementById('cartTotal');

  // Update count
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  cartCount.textContent = totalItems;

  // Update cart items
  if (cart.length === 0) {
    cartItems.innerHTML =
      '<p style="text-align: center; padding: 2rem;">Your cart is empty</p>';
  } else {
    cartItems.innerHTML = '';
    cart.forEach(item => {
      const cartItem = document.createElement('div');
      cartItem.className = 'cart-item';
      cartItem.innerHTML = `
                <img src="${item.image}" alt="${item.title}">
                <div class="cart-item-info">
                    <div class="cart-item-title">${item.title.substring(0, 40)}...</div>
                    <div class="cart-item-price">$${item.price} x ${item.quantity}</div>
                    <button class="remove-item" onclick="removeFromCart(${item.id})">Remove</button>
                </div>
            `;
      cartItems.appendChild(cartItem);
    });
  }

  // Update total
  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  cartTotal.textContent = `$${total.toFixed(2)}`;
}

// Toggle cart sidebar
function toggleCart() {
  const cartSidebar = document.getElementById('cartSidebar');
  cartSidebar.classList.toggle('active');
}

// Event listeners
document.addEventListener('DOMContentLoaded', () => {
  loadCart();
  fetchCategories();
  fetchAllProducts();
  fetchTrendingProducts();

  // Modal close button
  document.querySelector('.close').addEventListener('click', closeModal);

  // Close modal on outside click
  window.addEventListener('click', e => {
    const modal = document.getElementById('productModal');
    if (e.target === modal) {
      closeModal();
    }
  });

  // Cart icon click
  document.querySelector('.cart-icon').addEventListener('click', toggleCart);

  // Close cart button
  document.querySelector('.close-cart').addEventListener('click', toggleCart);
});

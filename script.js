// Global State
let currentUser = null;
let cartItems = [];
let wishlistItems = [];
let currentPage = 'home';
let currentCategory = 'all';
let currentSort = 'featured';
let isAuthLogin = true;
let currentCheckoutStep = 'shipping';

// Sample Products Data
const products = [
    {
        id: 1,
        name: 'Premium Wireless Headphones',
        price: 299,
        originalPrice: 399,
        image: 'https://images.pexels.com/photos/3394650/pexels-photo-3394650.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop',
        category: 'electronics',
        rating: 4.8,
        reviews: 1234,
        description: 'Experience crystal-clear audio with our premium wireless headphones featuring active noise cancellation.',
        features: ['Active Noise Cancellation', '30-hour Battery Life', 'Premium Materials', 'Wireless Charging'],
        inStock: true,
        discount: 25
    },
    {
        id: 2,
        name: 'Smart Fitness Watch',
        price: 599,
        originalPrice: 699,
        image: 'https://images.pexels.com/photos/393047/pexels-photo-393047.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop',
        category: 'electronics',
        rating: 4.9,
        reviews: 856,
        description: 'Track your fitness goals with advanced health monitoring and GPS tracking.',
        features: ['Heart Rate Monitor', 'GPS Tracking', 'Water Resistant', '7-day Battery'],
        inStock: true,
        discount: 15
    },
    {
        id: 3,
        name: 'Designer Leather Handbag',
        price: 199,
        originalPrice: 299,
        image: 'https://images.pexels.com/photos/1649771/pexels-photo-1649771.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop',
        category: 'fashion',
        rating: 4.7,
        reviews: 543,
        description: 'Elegant leather handbag crafted with premium materials for the modern woman.',
        features: ['Genuine Leather', 'Multiple Compartments', 'Adjustable Strap', 'Luxury Hardware'],
        inStock: true,
        discount: 33
    },
    {
        id: 4,
        name: 'Portable Bluetooth Speaker',
        price: 149,
        originalPrice: 199,
        image: 'https://images.pexels.com/photos/1598300/pexels-photo-1598300.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop',
        category: 'electronics',
        rating: 4.6,
        reviews: 789,
        description: 'Powerful portable speaker with 360-degree sound and waterproof design.',
        features: ['360° Sound', 'Waterproof IPX7', '12-hour Battery', 'Voice Assistant'],
        inStock: true,
        discount: 25
    },
    {
        id: 5,
        name: 'Organic Coffee Beans',
        price: 24,
        originalPrice: 32,
        image: 'https://images.pexels.com/photos/1695052/pexels-photo-1695052.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop',
        category: 'home',
        rating: 4.9,
        reviews: 1456,
        description: 'Premium organic coffee beans sourced directly from sustainable farms.',
        features: ['Organic Certified', 'Fair Trade', 'Small Batch Roasted', 'Single Origin'],
        inStock: true,
        discount: 25
    },
    {
        id: 6,
        name: 'Yoga Mat Premium',
        price: 79,
        originalPrice: 99,
        image: 'https://images.pexels.com/photos/3822621/pexels-photo-3822621.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop',
        category: 'sports',
        rating: 4.8,
        reviews: 234,
        description: 'High-quality yoga mat with superior grip and cushioning for all yoga styles.',
        features: ['Non-slip Surface', 'Eco-friendly Material', '6mm Thickness', 'Carrying Strap'],
        inStock: true,
        discount: 20
    },
    {
        id: 7,
        name: 'Classic Novel Collection',
        price: 45,
        originalPrice: 60,
        image: 'https://images.pexels.com/photos/1029141/pexels-photo-1029141.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop',
        category: 'books',
        rating: 4.9,
        reviews: 678,
        description: 'A collection of timeless classic novels in beautiful hardcover editions.',
        features: ['Hardcover Edition', 'Gold Foil Details', 'Premium Paper', 'Collectible Set'],
        inStock: true,
        discount: 25
    },
    {
        id: 8,
        name: 'Minimalist Desk Lamp',
        price: 89,
        originalPrice: 119,
        image: 'https://images.pexels.com/photos/1112598/pexels-photo-1112598.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop',
        category: 'home',
        rating: 4.7,
        reviews: 345,
        description: 'Modern minimalist desk lamp with adjustable brightness and USB charging port.',
        features: ['LED Technology', 'Adjustable Brightness', 'USB Charging Port', 'Modern Design'],
        inStock: true,
        discount: 25
    }
];

// Initialize App
document.addEventListener('DOMContentLoaded', function() {
    loadFromStorage();
    renderProducts();
    updateCartCount();
    updateWishlistCount();
    setupEventListeners();
    showPage('home');
});

// Local Storage Functions
function saveToStorage() {
    localStorage.setItem('cartItems', JSON.stringify(cartItems));
    localStorage.setItem('wishlistItems', JSON.stringify(wishlistItems));
    localStorage.setItem('currentUser', JSON.stringify(currentUser));
}

function loadFromStorage() {
    const savedCart = localStorage.getItem('cartItems');
    const savedWishlist = localStorage.getItem('wishlistItems');
    const savedUser = localStorage.getItem('currentUser');
    
    if (savedCart) cartItems = JSON.parse(savedCart);
    if (savedWishlist) wishlistItems = JSON.parse(savedWishlist);
    if (savedUser) {
        currentUser = JSON.parse(savedUser);
        updateAuthButton();
    }
}

// Event Listeners
function setupEventListeners() {
    // Search functionality
    document.getElementById('searchInput').addEventListener('input', function(e) {
        const query = e.target.value.toLowerCase();
        renderProducts(query);
    });

    // Auth form submission
    document.getElementById('authForm').addEventListener('submit', function(e) {
        e.preventDefault();
        handleAuth();
    });

    // Sort functionality
    document.getElementById('sortSelect').addEventListener('change', function(e) {
        currentSort = e.target.value;
        renderProducts();
    });
}

// Page Navigation
function showPage(page) {
    // Hide all pages
    document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
    
    // Show selected page
    document.getElementById(page + 'Page').classList.add('active');
    
    currentPage = page;
    
    // Update page content
    switch(page) {
        case 'cart':
            renderCart();
            break;
        case 'wishlist':
            renderWishlist();
            break;
        case 'checkout':
            renderCheckout();
            break;
    }
    
    // Scroll to top
    window.scrollTo(0, 0);
}

// Product Functions
function renderProducts(searchQuery = '') {
    const grid = document.getElementById('productsGrid');
    let filteredProducts = products.filter(product => {
        const matchesSearch = searchQuery === '' || 
            product.name.toLowerCase().includes(searchQuery) ||
            product.description.toLowerCase().includes(searchQuery);
        const matchesCategory = currentCategory === 'all' || product.category === currentCategory;
        return matchesSearch && matchesCategory;
    });

    // Sort products
    switch(currentSort) {
        case 'price-low':
            filteredProducts.sort((a, b) => a.price - b.price);
            break;
        case 'price-high':
            filteredProducts.sort((a, b) => b.price - a.price);
            break;
        case 'rating':
            filteredProducts.sort((a, b) => b.rating - a.rating);
            break;
        case 'name':
            filteredProducts.sort((a, b) => a.name.localeCompare(b.name));
            break;
    }

    document.getElementById('productCount').textContent = `${filteredProducts.length} products found`;

    if (filteredProducts.length === 0) {
        grid.innerHTML = `
            <div class="empty-state" style="grid-column: 1 / -1;">
                <div class="emoji">🔍</div>
                <h2>No products found</h2>
                <p>Try adjusting your search or filter criteria</p>
            </div>
        `;
        return;
    }

    grid.innerHTML = filteredProducts.map((product, index) => `
        <div class="product-card" style="animation-delay: ${index * 100}ms">
            <div class="product-image">
                <img src="${product.image}" alt="${product.name}">
                ${product.discount ? `<div class="discount-badge-small">-${product.discount}%</div>` : ''}
                <div class="product-actions">
                    <button class="action-btn ${isInWishlist(product.id) ? 'active' : ''}" onclick="toggleWishlist(${product.id})">
                        <i class="fas fa-heart"></i>
                    </button>
                    <button class="action-btn" onclick="showProductModal(${product.id})">
                        <i class="fas fa-eye"></i>
                    </button>
                </div>
            </div>
            <div class="product-info">
                <h3 class="product-name">${product.name}</h3>
                <div class="product-rating">
                    <div class="stars">
                        ${generateStars(product.rating)}
                    </div>
                    <span class="rating-text">(${product.reviews})</span>
                </div>
                <div class="product-price">
                    <span class="current-price">$${product.price}</span>
                    ${product.originalPrice ? `<span class="original-price">$${product.originalPrice}</span>` : ''}
                </div>
                <button class="add-to-cart-btn" onclick="addToCart(${product.id})" ${!product.inStock ? 'disabled' : ''}>
                    <i class="fas fa-shopping-cart"></i>
                    <span>${product.inStock ? 'Add to Cart' : 'Out of Stock'}</span>
                </button>
            </div>
        </div>
    `).join('');
}

function generateStars(rating) {
    let stars = '';
    for (let i = 1; i <= 5; i++) {
        stars += `<i class="fas fa-star ${i <= Math.floor(rating) ? '' : 'text-gray-300'}"></i>`;
    }
    return stars;
}

function filterByCategory(category) {
    currentCategory = category;
    
    // Update active category button
    document.querySelectorAll('.category-btn').forEach(btn => btn.classList.remove('active'));
    event.target.classList.add('active');
    
    renderProducts();
}

function sortProducts() {
    currentSort = document.getElementById('sortSelect').value;
    renderProducts();
}

// Cart Functions
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    if (!product || !product.inStock) return;

    const existingItem = cartItems.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cartItems.push({ ...product, quantity: 1 });
    }
    
    updateCartCount();
    saveToStorage();
    showNotification('Product added to cart!');
}

function removeFromCart(productId) {
    cartItems = cartItems.filter(item => item.id !== productId);
    updateCartCount();
    saveToStorage();
    renderCart();
}

function updateCartQuantity(productId, quantity) {
    if (quantity <= 0) {
        removeFromCart(productId);
        return;
    }
    
    const item = cartItems.find(item => item.id === productId);
    if (item) {
        item.quantity = quantity;
        updateCartCount();
        saveToStorage();
        renderCart();
    }
}

function updateCartCount() {
    const count = cartItems.reduce((sum, item) => sum + item.quantity, 0);
    document.getElementById('cartCount').textContent = count;
    
    if (count > 0) {
        document.getElementById('cartCount').style.display = 'flex';
    } else {
        document.getElementById('cartCount').style.display = 'none';
    }
}

function renderCart() {
    const cartItemsContainer = document.getElementById('cartItems');
    const cartItemCount = document.getElementById('cartItemCount');
    
    cartItemCount.textContent = `${cartItems.length} ${cartItems.length === 1 ? 'item' : 'items'}`;
    
    if (cartItems.length === 0) {
        cartItemsContainer.innerHTML = `
            <div class="empty-state">
                <div class="emoji">🛒</div>
                <h2>Your cart is empty</h2>
                <p>Looks like you haven't added anything to your cart yet. Start shopping to fill it up!</p>
                <button class="btn-primary" onclick="showPage('home')">Continue Shopping</button>
            </div>
        `;
        updateCartSummary();
        return;
    }

    cartItemsContainer.innerHTML = cartItems.map((item, index) => `
        <div class="cart-item" style="animation-delay: ${index * 100}ms">
            <div class="cart-item-content">
                <img src="${item.image}" alt="${item.name}" class="cart-item-image">
                <div class="cart-item-details">
                    <h3 class="cart-item-name">${item.name}</h3>
                    <p class="cart-item-description">${item.description}</p>
                    <div class="cart-item-price">$${item.price}</div>
                </div>
                <div class="cart-item-actions">
                    <div class="quantity-controls">
                        <button class="quantity-btn" onclick="updateCartQuantity(${item.id}, ${item.quantity - 1})">
                            <i class="fas fa-minus"></i>
                        </button>
                        <span class="quantity-display">${item.quantity}</span>
                        <button class="quantity-btn" onclick="updateCartQuantity(${item.id}, ${item.quantity + 1})">
                            <i class="fas fa-plus"></i>
                        </button>
                    </div>
                    <button class="remove-btn" onclick="removeFromCart(${item.id})">
                        <i class="fas fa-trash"></i>
                    </button>
                    <div class="cart-item-total">$${(item.price * item.quantity).toFixed(2)}</div>
                </div>
            </div>
        </div>
    `).join('');
    
    updateCartSummary();
}

function updateCartSummary() {
    const subtotal = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const shipping = subtotal > 100 ? 0 : 10;
    const tax = subtotal * 0.08;
    const total = subtotal + shipping + tax;
    
    document.getElementById('subtotal').textContent = `$${subtotal.toFixed(2)}`;
    document.getElementById('shipping').textContent = shipping === 0 ? 'FREE' : `$${shipping.toFixed(2)}`;
    document.getElementById('tax').textContent = `$${tax.toFixed(2)}`;
    document.getElementById('total').textContent = `$${total.toFixed(2)}`;
    
    // Update checkout summary
    document.getElementById('checkoutSubtotal').textContent = `$${subtotal.toFixed(2)}`;
    document.getElementById('checkoutShipping').textContent = shipping === 0 ? 'FREE' : `$${shipping.toFixed(2)}`;
    document.getElementById('checkoutTax').textContent = `$${tax.toFixed(2)}`;
    document.getElementById('checkoutTotal').textContent = `$${total.toFixed(2)}`;
}

// Wishlist Functions
function toggleWishlist(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    const existingIndex = wishlistItems.findIndex(item => item.id === productId);
    
    if (existingIndex > -1) {
        wishlistItems.splice(existingIndex, 1);
        showNotification('Removed from wishlist');
    } else {
        wishlistItems.push(product);
        showNotification('Added to wishlist!');
    }
    
    updateWishlistCount();
    saveToStorage();
    
    // Update wishlist button in product grid
    const wishlistBtn = document.querySelector(`[onclick="toggleWishlist(${productId})"]`);
    if (wishlistBtn) {
        wishlistBtn.classList.toggle('active');
    }
    
    // Re-render if on wishlist page
    if (currentPage === 'wishlist') {
        renderWishlist();
    }
}

function isInWishlist(productId) {
    return wishlistItems.some(item => item.id === productId);
}

function updateWishlistCount() {
    const count = wishlistItems.length;
    document.getElementById('wishlistCount').textContent = count;
    
    if (count > 0) {
        document.getElementById('wishlistCount').style.display = 'flex';
    } else {
        document.getElementById('wishlistCount').style.display = 'none';
    }
}

function renderWishlist() {
    const wishlistGrid = document.getElementById('wishlistGrid');
    const wishlistItemCount = document.getElementById('wishlistItemCount');
    
    wishlistItemCount.textContent = `${wishlistItems.length} ${wishlistItems.length === 1 ? 'item' : 'items'}`;
    
    if (wishlistItems.length === 0) {
        wishlistGrid.innerHTML = `
            <div class="empty-state">
                <div class="emoji">💝</div>
                <h2>Your wishlist is empty</h2>
                <p>Save your favorite items to your wishlist and never lose track of what you love!</p>
                <button class="btn-primary" onclick="showPage('home')">Start Shopping</button>
            </div>
        `;
        return;
    }

    wishlistGrid.innerHTML = wishlistItems.map((item, index) => `
        <div class="product-card" style="animation-delay: ${index * 100}ms">
            <div class="product-image">
                <img src="${item.image}" alt="${item.name}">
                ${item.discount ? `<div class="discount-badge-small">-${item.discount}%</div>` : ''}
                <button class="action-btn active" onclick="toggleWishlist(${item.id})" style="position: absolute; top: 15px; right: 15px;">
                    <i class="fas fa-times"></i>
                </button>
            </div>
            <div class="product-info">
                <h3 class="product-name">${item.name}</h3>
                <div class="product-rating">
                    <div class="stars">
                        ${generateStars(item.rating)}
                    </div>
                    <span class="rating-text">(${item.reviews})</span>
                </div>
                <div class="product-price">
                    <span class="current-price">$${item.price}</span>
                    ${item.originalPrice ? `<span class="original-price">$${item.originalPrice}</span>` : ''}
                </div>
                <button class="add-to-cart-btn" onclick="addToCart(${item.id})" ${!item.inStock ? 'disabled' : ''}>
                    <i class="fas fa-shopping-cart"></i>
                    <span>${item.inStock ? 'Add to Cart' : 'Out of Stock'}</span>
                </button>
            </div>
        </div>
    `).join('');
}

// Authentication Functions
function showAuthModal() {
    if (currentUser) {
        // Show user menu or logout
        logout();
        return;
    }
    
    document.getElementById('authModal').classList.add('active');
}

function closeAuthModal() {
    document.getElementById('authModal').classList.remove('active');
}

function toggleAuthMode() {
    isAuthLogin = !isAuthLogin;
    const title = document.getElementById('authTitle');
    const nameFields = document.getElementById('nameFields');
    const confirmPasswordField = document.getElementById('confirmPasswordField');
    const submitBtn = document.querySelector('.auth-submit');
    const toggleText = document.getElementById('authToggleText');
    
    if (isAuthLogin) {
        title.textContent = 'Welcome Back';
        nameFields.style.display = 'none';
        confirmPasswordField.style.display = 'none';
        submitBtn.textContent = 'Sign In';
        toggleText.innerHTML = 'Don\'t have an account? <button onclick="toggleAuthMode()">Sign up</button>';
    } else {
        title.textContent = 'Create Account';
        nameFields.style.display = 'block';
        confirmPasswordField.style.display = 'block';
        submitBtn.textContent = 'Create Account';
        toggleText.innerHTML = 'Already have an account? <button onclick="toggleAuthMode()">Sign in</button>';
    }
}

function handleAuth() {
    const email = document.getElementById('authEmail').value;
    const password = document.getElementById('authPassword').value;
    
    if (!email || !password) {
        showNotification('Please fill in all fields', 'error');
        return;
    }
    
    // Simulate authentication
    currentUser = {
        id: 1,
        email: email,
        name: email.split('@')[0],
        avatar: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop'
    };
    
    saveToStorage();
    updateAuthButton();
    closeAuthModal();
    showNotification('Successfully signed in!');
}

function logout() {
    currentUser = null;
    localStorage.removeItem('currentUser');
    updateAuthButton();
    showNotification('Successfully signed out');
    showPage('home');
}

function updateAuthButton() {
    const authBtn = document.getElementById('authBtn');
    
    if (currentUser) {
        authBtn.innerHTML = `
            <img src="${currentUser.avatar}" alt="${currentUser.name}" style="width: 32px; height: 32px; border-radius: 50%; object-fit: cover;">
            <span>${currentUser.name}</span>
        `;
        authBtn.onclick = logout;
    } else {
        authBtn.innerHTML = `
            <i class="fas fa-user"></i>
            <span>Sign In</span>
        `;
        authBtn.onclick = showAuthModal;
    }
}

function togglePassword() {
    const passwordInput = document.getElementById('authPassword');
    const toggleBtn = document.querySelector('.toggle-password i');
    
    if (passwordInput.type === 'password') {
        passwordInput.type = 'text';
        toggleBtn.classList.remove('fa-eye');
        toggleBtn.classList.add('fa-eye-slash');
    } else {
        passwordInput.type = 'password';
        toggleBtn.classList.remove('fa-eye-slash');
        toggleBtn.classList.add('fa-eye');
    }
}

// Product Modal Functions
function showProductModal(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;
    
    const modal = document.getElementById('productModal');
    const content = document.getElementById('productModalContent');
    
    content.innerHTML = `
        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 40px; padding: 30px;">
            <div>
                <img src="${product.image}" alt="${product.name}" style="width: 100%; height: 400px; object-fit: cover; border-radius: 15px;">
                ${product.discount ? `<div style="position: absolute; top: 20px; left: 20px; background: linear-gradient(135deg, #ff6b6b 0%, #ee5a24 100%); color: white; padding: 8px 15px; border-radius: 20px; font-weight: bold;">-${product.discount}% OFF</div>` : ''}
            </div>
            <div style="padding: 20px;">
                <h1 style="font-size: 2rem; font-weight: bold; margin-bottom: 15px; color: #333;">${product.name}</h1>
                
                <div style="display: flex; align-items: center; gap: 10px; margin-bottom: 20px;">
                    <div class="stars">${generateStars(product.rating)}</div>
                    <span style="color: #666;">(${product.reviews} reviews)</span>
                </div>
                
                <div style="display: flex; align-items: center; gap: 15px; margin-bottom: 25px;">
                    <span style="font-size: 2rem; font-weight: bold; color: #667eea;">$${product.price}</span>
                    ${product.originalPrice ? `<span style="font-size: 1.2rem; color: #999; text-decoration: line-through;">$${product.originalPrice}</span>` : ''}
                    ${product.discount ? `<span style="color: #28a745; font-weight: 600;">Save $${product.originalPrice - product.price}</span>` : ''}
                </div>
                
                <div style="margin-bottom: 25px;">
                    <h3 style="font-size: 1.2rem; font-weight: 600; margin-bottom: 10px; color: #333;">Description</h3>
                    <p style="color: #666; line-height: 1.6;">${product.description}</p>
                </div>
                
                <div style="margin-bottom: 30px;">
                    <h3 style="font-size: 1.2rem; font-weight: 600; margin-bottom: 15px; color: #333;">Features</h3>
                    <div style="display: grid; gap: 8px;">
                        ${product.features.map(feature => `
                            <div style="display: flex; align-items: center; gap: 10px;">
                                <i class="fas fa-check" style="color: #28a745;"></i>
                                <span style="color: #666;">${feature}</span>
                            </div>
                        `).join('')}
                    </div>
                </div>
                
                <div style="display: flex; gap: 15px; margin-bottom: 20px;">
                    <button class="btn-primary" onclick="addToCart(${product.id}); closeProductModal();" ${!product.inStock ? 'disabled' : ''} style="flex: 1;">
                        <i class="fas fa-shopping-cart"></i>
                        <span>Add to Cart</span>
                    </button>
                    <button class="btn-secondary" onclick="toggleWishlist(${product.id})" style="padding: 15px;">
                        <i class="fas fa-heart ${isInWishlist(product.id) ? 'text-red-500' : ''}"></i>
                    </button>
                </div>
                
                <div style="display: flex; align-items: center; gap: 10px;">
                    <div style="width: 12px; height: 12px; border-radius: 50%; background: ${product.inStock ? '#28a745' : '#dc3545'};"></div>
                    <span style="font-weight: 600; color: ${product.inStock ? '#28a745' : '#dc3545'};">
                        ${product.inStock ? 'In Stock' : 'Out of Stock'}
                    </span>
                </div>
            </div>
        </div>
    `;
    
    modal.classList.add('active');
}

function closeProductModal() {
    document.getElementById('productModal').classList.remove('active');
}

// Checkout Functions
function renderCheckout() {
    updateCartSummary();
    showCheckoutStep('shipping');
}

function showCheckoutStep(step) {
    currentCheckoutStep = step;
    
    // Update step indicators
    document.querySelectorAll('.step').forEach(s => {
        s.classList.remove('active', 'completed');
        if (s.dataset.step === step) {
            s.classList.add('active');
        }
    });
    
    // Mark previous steps as completed
    const steps = ['shipping', 'payment', 'review'];
    const currentIndex = steps.indexOf(step);
    for (let i = 0; i < currentIndex; i++) {
        document.querySelector(`[data-step="${steps[i]}"]`).classList.add('completed');
    }
    
    // Show/hide form sections
    document.querySelectorAll('.form-section').forEach(section => {
        section.classList.remove('active');
    });
    document.getElementById(step + 'Form').classList.add('active');
    
    if (step === 'review') {
        renderOrderReview();
    }
}

function nextCheckoutStep() {
    const steps = ['shipping', 'payment', 'review'];
    const currentIndex = steps.indexOf(currentCheckoutStep);
    
    if (currentIndex < steps.length - 1) {
        showCheckoutStep(steps[currentIndex + 1]);
    }
}

function prevCheckoutStep() {
    const steps = ['shipping', 'payment', 'review'];
    const currentIndex = steps.indexOf(currentCheckoutStep);
    
    if (currentIndex > 0) {
        showCheckoutStep(steps[currentIndex - 1]);
    }
}

function renderOrderReview() {
    const reviewContainer = document.getElementById('orderReview');
    
    reviewContainer.innerHTML = `
        <div style="background: white; border-radius: 15px; padding: 25px; margin-bottom: 25px;">
            <h3 style="font-size: 1.2rem; font-weight: 600; margin-bottom: 20px; color: #333;">Order Items</h3>
            <div style="display: flex; flex-direction: column; gap: 15px;">
                ${cartItems.map(item => `
                    <div style="display: flex; align-items: center; gap: 15px; padding-bottom: 15px; border-bottom: 1px solid #eee;">
                        <img src="${item.image}" alt="${item.name}" style="width: 60px; height: 60px; border-radius: 8px; object-fit: cover;">
                        <div style="flex: 1;">
                            <h4 style="font-weight: 600; color: #333; margin-bottom: 5px;">${item.name}</h4>
                            <p style="color: #666; font-size: 14px;">Qty: ${item.quantity}</p>
                        </div>
                        <span style="font-weight: 600; color: #333;">$${(item.price * item.quantity).toFixed(2)}</span>
                    </div>
                `).join('')}
            </div>
        </div>
        
        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 25px;">
            <div style="background: white; border-radius: 15px; padding: 25px;">
                <h3 style="font-size: 1.2rem; font-weight: 600; margin-bottom: 15px; color: #333;">Shipping Address</h3>
                <div style="color: #666; line-height: 1.6;">
                    <p>${document.getElementById('firstName').value} ${document.getElementById('lastName').value}</p>
                    <p>${document.getElementById('address').value}</p>
                    <p>${document.getElementById('city').value}, ${document.getElementById('state').value} ${document.getElementById('zipCode').value}</p>
                    <p>${document.getElementById('phone').value}</p>
                    <p>${document.getElementById('email').value}</p>
                </div>
            </div>
            
            <div style="background: white; border-radius: 15px; padding: 25px;">
                <h3 style="font-size: 1.2rem; font-weight: 600; margin-bottom: 15px; color: #333;">Payment Method</h3>
                <div style="display: flex; align-items: center; gap: 15px;">
                    <i class="fas fa-credit-card" style="font-size: 2rem; color: #666;"></i>
                    <div>
                        <p style="font-weight: 600; color: #333;">**** **** **** ${document.getElementById('cardNumber').value.slice(-4)}</p>
                        <p style="color: #666; font-size: 14px;">${document.getElementById('cardName').value}</p>
                    </div>
                </div>
            </div>
        </div>
    `;
}

function placeOrder() {
    // Simulate order processing
    const orderNumber = Math.floor(Math.random() * 90000000) + 10000000;
    const total = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0) + 10 + (cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0) * 0.08);
    
    document.getElementById('orderNumber').textContent = orderNumber;
    document.getElementById('orderTotal').textContent = total.toFixed(2);
    
    // Clear cart
    cartItems = [];
    updateCartCount();
    saveToStorage();
    
    // Show success modal
    document.getElementById('orderSuccessModal').classList.add('active');
}

function closeOrderSuccess() {
    document.getElementById('orderSuccessModal').classList.remove('active');
    showPage('home');
}

// Utility Functions
function scrollToProducts() {
    document.getElementById('productsSection').scrollIntoView({ behavior: 'smooth' });
}

function showNotification(message, type = 'success') {
    // Create notification element
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${type === 'success' ? 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' : '#dc3545'};
        color: white;
        padding: 15px 20px;
        border-radius: 10px;
        box-shadow: 0 5px 15px rgba(0, 0, 0, 0.2);
        z-index: 3000;
        animation: slideInRight 0.3s ease-out;
        font-weight: 600;
    `;
    notification.textContent = message;
    
    // Add animation keyframes
    if (!document.querySelector('#notification-styles')) {
        const style = document.createElement('style');
        style.id = 'notification-styles';
        style.textContent = `
            @keyframes slideInRight {
                from { transform: translateX(100%); opacity: 0; }
                to { transform: translateX(0); opacity: 1; }
            }
            @keyframes slideOutRight {
                from { transform: translateX(0); opacity: 1; }
                to { transform: translateX(100%); opacity: 0; }
            }
        `;
        document.head.appendChild(style);
    }
    
    document.body.appendChild(notification);
    
    // Remove notification after 3 seconds
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.3s ease-out';
        setTimeout(() => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
        }, 300);
    }, 3000);
}

function toggleMobileMenu() {
    // Mobile menu functionality can be implemented here
    console.log('Mobile menu toggled');
}

// Close modals when clicking outside
document.addEventListener('click', function(e) {
    if (e.target.classList.contains('modal')) {
        e.target.classList.remove('active');
    }
});

// Keyboard navigation
document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
        document.querySelectorAll('.modal.active').forEach(modal => {
            modal.classList.remove('active');
        });
    }
});
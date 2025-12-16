// ===========================
// DUMMY PRODUCT DATA
// ===========================

const appSettings = {
    databaseURL : "https://shopkart-82492-default-rtdb.asia-southeast1.firebasedatabase.app/"
}
const products = [
    {
        id: 1,
        name: "Wireless Bluetooth Headphones",
        price: 1999,
        originalPrice: 4999,
        discount: 60,
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=400&fit=crop",
        category: "electronics"
    },
    {
        id: 2,
        name: "Smart Watch Series 7",
        price: 8999,
        originalPrice: 15999,
        discount: 44,
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=400&fit=crop",
        category: "electronics"
    },
    {
        id: 3,
        name: "Men's Cotton T-Shirt",
        price: 399,
        originalPrice: 999,
        discount: 60,
        image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&h=400&fit=crop",
        category: "fashion"
    },
    {
        id: 4,
        name: "Women's Denim Jacket",
        price: 1499,
        originalPrice: 3499,
        discount: 57,
        image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=400&h=400&fit=crop",
        category: "fashion"
    },
    {
        id: 5,
        name: "Stainless Steel Water Bottle",
        price: 599,
        originalPrice: 1299,
        discount: 54,
        image: "https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=400&h=400&fit=crop",
        category: "home"
    },
    {
        id: 6,
        name: "Non-Stick Cookware Set",
        price: 2999,
        originalPrice: 6999,
        discount: 57,
        image: "https://images.unsplash.com/photo-1556911220-bff31c812dba?w=400&h=400&fit=crop",
        category: "home"
    },
    {
        id: 7,
        name: "The Psychology of Money",
        price: 299,
        originalPrice: 450,
        discount: 34,
        image: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=400&h=400&fit=crop",
        category: "books"
    },
    {
        id: 8,
        name: "Atomic Habits - James Clear",
        price: 399,
        originalPrice: 599,
        discount: 33,
        image: "https://images.unsplash.com/photo-1589829085413-56de8ae18c73?w=400&h=400&fit=crop",
        category: "books"
    },
    {
        id: 9,
        name: "Yoga Mat with Carry Bag",
        price: 799,
        originalPrice: 1999,
        discount: 60,
        image: "https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=400&h=400&fit=crop",
        category: "sports"
    },
    {
        id: 10,
        name: "Professional Badminton Racket",
        price: 1299,
        originalPrice: 2999,
        discount: 57,
        image: "https://images.unsplash.com/photo-1626224583764-f87db24ac4ea?w=400&h=400&fit=crop",
        category: "sports"
    },
    {
        id: 11,
        name: "4K Action Camera",
        price: 5999,
        originalPrice: 12999,
        discount: 54,
        image: "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=400&h=400&fit=crop",
        category: "electronics"
    },
    {
        id: 12,
        name: "Running Shoes for Men",
        price: 1899,
        originalPrice: 3999,
        discount: 53,
        image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=400&fit=crop",
        category: "sports"
    }
];

// ===========================
// STATE MANAGEMENT
// ===========================
let cart = [];
let currentCategory = 'all';
let currentSlide = 0;
let searchQuery = '';
let sortOrder = 'default';

// ===========================
// DOM ELEMENTS
// ===========================
const elements = {
    productsGrid: document.getElementById('productsGrid'),
    searchInput: document.getElementById('searchInput'),
    categoryList: document.getElementById('categoryList'),
    loginBtn: document.getElementById('loginBtn'),
    loginModal: document.getElementById('loginModal'),
    modalOverlay: document.getElementById('modalOverlay'),
    modalClose: document.getElementById('modalClose'),
    loginForm: document.getElementById('loginForm'),
    cartIcon: document.getElementById('cartIcon'),
    cartCount: document.getElementById('cartCount'),
    cartSidebar: document.getElementById('cartSidebar'),
    cartOverlay: document.getElementById('cartOverlay'),
    cartClose: document.getElementById('cartClose'),
    cartItems: document.getElementById('cartItems'),
    cartEmpty: document.getElementById('cartEmpty'),
    cartFooter: document.getElementById('cartFooter'),
    totalPrice: document.getElementById('totalPrice'),
    sectionTitle: document.getElementById('sectionTitle'),
    noProducts: document.getElementById('noProducts'),
    sortSelect: document.getElementById('sortSelect'),
    prevBtn: document.getElementById('prevBtn'),
    nextBtn: document.getElementById('nextBtn'),
    sliderDots: document.getElementById('sliderDots')
};

// ===========================
// INITIALIZATION
// ===========================
function init() {
    loadCartFromStorage();
    renderProducts();
    updateCartCount();
    setupEventListeners();
    initSlider();
}

// ===========================
// LOCAL STORAGE FUNCTIONS
// ===========================
function loadCartFromStorage() {
    const savedCart = localStorage.getItem('shopkart_cart');
    if (savedCart) {
        cart = JSON.parse(savedCart);
    }
}

function saveCartToStorage() {
    localStorage.setItem('shopkart_cart', JSON.stringify(cart));
}

// ===========================
// PRODUCT RENDERING
// ===========================
function renderProducts() {
    let filteredProducts = filterProducts();
    
    if (filteredProducts.length === 0) {
        elements.productsGrid.style.display = 'none';
        elements.noProducts.style.display = 'block';
        return;
    }
    
    elements.productsGrid.style.display = 'grid';
    elements.noProducts.style.display = 'none';
    
    elements.productsGrid.innerHTML = filteredProducts.map(product => `
        <div class="product-card">
            <img src="${product.image}" alt="${product.name}" class="product-image">
            <div class="product-info">
                <h3 class="product-name">${product.name}</h3>
                <div class="product-price-section">
                    <span class="product-price">₹${product.price}</span>
                    <span class="product-original-price">₹${product.originalPrice}</span>
                    <span class="product-discount">${product.discount}% off</span>
                </div>
                <button class="add-to-cart-btn" onclick="addToCart(${product.id})">
                    Add to Cart
                </button>
            </div>
        </div>
    `).join('');
}

// ===========================
// FILTER & SORT FUNCTIONS
// ===========================
function filterProducts() {
    let filtered = products;
    
    // Filter by category
    if (currentCategory !== 'all') {
        filtered = filtered.filter(p => p.category === currentCategory);
    }
    
    // Filter by search query
    if (searchQuery) {
        filtered = filtered.filter(p => 
            p.name.toLowerCase().includes(searchQuery.toLowerCase())
        );
    }
    
    // Sort products
    if (sortOrder === 'lowToHigh') {
        filtered = [...filtered].sort((a, b) => a.price - b.price);
    } else if (sortOrder === 'highToLow') {
        filtered = [...filtered].sort((a, b) => b.price - a.price);
    }
    
    return filtered;
}

// ===========================
// CART FUNCTIONS
// ===========================
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({
            ...product,
            quantity: 1
        });
    }
    
    saveCartToStorage();
    updateCartCount();
    renderCart();
    
    // Show cart sidebar
    openCart();
}

function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    saveCartToStorage();
    updateCartCount();
    renderCart();
}

function updateQuantity(productId, change) {
    const item = cart.find(item => item.id === productId);
    
    if (item) {
        item.quantity += change;
        
        if (item.quantity <= 0) {
            removeFromCart(productId);
        } else {
            saveCartToStorage();
            renderCart();
        }
    }
}

function updateCartCount() {
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    elements.cartCount.textContent = totalItems;
}

function renderCart() {
    if (cart.length === 0) {
        elements.cartItems.innerHTML = '';
        elements.cartEmpty.style.display = 'block';
        elements.cartFooter.style.display = 'none';
        return;
    }
    
    elements.cartEmpty.style.display = 'none';
    elements.cartFooter.style.display = 'block';
    
    elements.cartItems.innerHTML = cart.map(item => `
        <div class="cart-item">
            <img src="${item.image}" alt="${item.name}" class="cart-item-image">
            <div class="cart-item-details">
                <div class="cart-item-name">${item.name}</div>
                <div class="cart-item-price">₹${item.price}</div>
                <div class="cart-item-controls">
                    <button class="quantity-btn" onclick="updateQuantity(${item.id}, -1)">−</button>
                    <span class="quantity">${item.quantity}</span>
                    <button class="quantity-btn" onclick="updateQuantity(${item.id}, 1)">+</button>
                    <button class="remove-btn" onclick="removeFromCart(${item.id})">Remove</button>
                </div>
            </div>
        </div>
    `).join('');
    
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    elements.totalPrice.textContent = `₹${total}`;
}

// ===========================
// MODAL FUNCTIONS
// ===========================
function openLoginModal() {
    elements.loginModal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeLoginModal() {
    elements.loginModal.classList.remove('active');
    document.body.style.overflow = 'auto';
}

// ===========================
// CART SIDEBAR FUNCTIONS
// ===========================
function openCart() {
    elements.cartSidebar.classList.add('active');
    elements.cartOverlay.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeCart() {
    elements.cartSidebar.classList.remove('active');
    elements.cartOverlay.classList.remove('active');
    document.body.style.overflow = 'auto';
}

// ===========================
// CATEGORY FILTER
// ===========================
function filterByCategory(category) {
    currentCategory = category;
    
    // Update active category
    document.querySelectorAll('.category-item').forEach(item => {
        item.classList.remove('active');
    });
    event.target.classList.add('active');
    
    // Update section title
    const categoryNames = {
        all: 'All Products',
        electronics: 'Electronics',
        fashion: 'Fashion',
        home: 'Home & Kitchen',
        books: 'Books',
        sports: 'Sports'
    };
    elements.sectionTitle.textContent = categoryNames[category];
    
    renderProducts();
}

// ===========================
// SEARCH FUNCTION
// ===========================
function handleSearch() {
    searchQuery = elements.searchInput.value;
    renderProducts();
}

// ===========================
// SORT FUNCTION
// ===========================
function handleSort() {
    sortOrder = elements.sortSelect.value;
    renderProducts();
}

// ===========================
// SLIDER FUNCTIONS
// ===========================
function initSlider() {
    const slides = document.querySelectorAll('.slide');
    
    // Create dots
    slides.forEach((_, index) => {
        const dot = document.createElement('div');
        dot.classList.add('dot');
        if (index === 0) dot.classList.add('active');
        dot.addEventListener('click', () => goToSlide(index));
        elements.sliderDots.appendChild(dot);
    });
    
    // Auto slide
    setInterval(nextSlide, 5000);
}

function goToSlide(slideIndex) {
    const slides = document.querySelectorAll('.slide');
    const dots = document.querySelectorAll('.dot');
    
    slides[currentSlide].classList.remove('active');
    dots[currentSlide].classList.remove('active');
    
    currentSlide = slideIndex;
    
    slides[currentSlide].classList.add('active');
    dots[currentSlide].classList.add('active');
}

function nextSlide() {
    const slides = document.querySelectorAll('.slide');
    const nextIndex = (currentSlide + 1) % slides.length;
    goToSlide(nextIndex);
}

function prevSlide() {
    const slides = document.querySelectorAll('.slide');
    const prevIndex = (currentSlide - 1 + slides.length) % slides.length;
    goToSlide(prevIndex);
}

// ===========================
// EVENT LISTENERS
// ===========================
function setupEventListeners() {
    // Login modal
    elements.loginBtn.addEventListener('click', openLoginModal);
    elements.modalClose.addEventListener('click', closeLoginModal);
    elements.modalOverlay.addEventListener('click', closeLoginModal);
    
    // Login form
    elements.loginForm.addEventListener('submit', (e) => {
        e.preventDefault();
        alert('Login functionality is for UI demonstration only.');
        closeLoginModal();
    });
    
    // Cart sidebar
    elements.cartIcon.addEventListener('click', () => {
        renderCart();
        openCart();
    });
    elements.cartClose.addEventListener('click', closeCart);
    elements.cartOverlay.addEventListener('click', closeCart);
    
    // Search
    elements.searchInput.addEventListener('input', handleSearch);
    
    // Sort
    elements.sortSelect.addEventListener('change', handleSort);
    
    // Category filter
    elements.categoryList.addEventListener('click', (e) => {
        if (e.target.classList.contains('category-item')) {
            const category = e.target.getAttribute('data-category');
            filterByCategory(category);
        }
    });
    
    // Slider controls
    elements.prevBtn.addEventListener('click', prevSlide);
    elements.nextBtn.addEventListener('click', nextSlide);
    
    // Close modal on Escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            closeLoginModal();
            closeCart();
        }
    });
}

// ===========================
// START APPLICATION
// ===========================
init();
// DOM Elements
const navToggle = document.getElementById('navToggle');
const navMenu = document.getElementById('navMenu');
const navLinks = document.querySelectorAll('.nav-link');
const filterBtns = document.querySelectorAll('.filter-btn');
const menuGrid = document.getElementById('menuGrid');
const cartBtn = document.getElementById('cartBtn');
const closeCart = document.getElementById('closeCart');
const cartModal = document.getElementById('cartModal');
const cartItems = document.getElementById('cartItems');
const cartCount = document.querySelector('.cart-count');
const cartTotal = document.getElementById('cartTotal');
const checkoutBtn = document.getElementById('checkoutBtn');
const orderBtn = document.getElementById('orderBtn');
const menuBtn = document.getElementById('menuBtn');
const reservationForm = document.getElementById('reservationForm');
const toast = document.getElementById('toast');
const statNumbers = document.querySelectorAll('.stat-number');
const sliderContainer = document.querySelector('.slider-container');
const prevBtn = document.querySelector('.prev-btn');
const nextBtn = document.querySelector('.next-btn');
const dots = document.querySelectorAll('.dot');

// Menu Data with ALL NEW Image URLs
const menuItems = [
    {
        id: 1,
        name: "Espresso",
        price: 3.50,
        category: "coffee",
        description: "Rich and bold single-shot espresso made from premium Arabica beans",
        image: "https://img.freepik.com/premium-photo/espresso-euphoria-coffee-beans-perfect-cup-joe_983420-210501.jpg"
    },
    {
        id: 2,
        name: "Cappuccino",
        price: 4.75,
        category: "coffee",
        description: "Perfect blend of espresso, steamed milk, and creamy foam",
        image: "https://images.unsplash.com/photo-1572442388796-11668a67e53d?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300&q=80"
    },
    {
        id: 3,
        name: "Latte Art",
        price: 5.25,
        category: "coffee",
        description: "Smooth latte with beautiful handcrafted art on top",
        image: "https://images.unsplash.com/photo-1570197788417-0e82375c9371?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300&q=80"
    },
    {
        id: 4,
        name: "Cold Brew",
        price: 4.50,
        category: "coffee",
        description: "Slow-steeped cold brew coffee for 24 hours",
        image: "https://loseweightbyeating.com/wp-content/uploads/2021/02/AdobeStock_316014592-scaled.jpeg"
    },
    {
        id: 5,
        name: "Americano",
        price: 3.75,
        category: "coffee",
        description: "Espresso shots topped with hot water",
        image: "https://images.unsplash.com/photo-1559056199-641a0ac8b55e?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300&q=80"
    },
    {
        id: 6,
        name: "Mocha",
        price: 5.00,
        category: "coffee",
        description: "Espresso with chocolate syrup and steamed milk",
        image: "https://images.unsplash.com/photo-1544787219-7f47ccb76574?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300&q=80"
    },
    {
        id: 7,
        name: "Green Tea",
        price: 3.25,
        category: "tea",
        description: "Organic Japanese green tea, fresh and fragrant",
        image: "https://img.freepik.com/premium-photo/green-tea-background_811396-105500.jpg"
    },
    {
        id: 8,
        name: "Chai Latte",
        price: 4.50,
        category: "tea",
        description: "Spiced tea with steamed milk and honey",
        image: "https://images.unsplash.com/photo-1576092768241-dec231879fc3?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300&q=80"
    },
    {
        id: 9,
        name: "Earl Grey",
        price: 3.50,
        category: "tea",
        description: "Black tea flavored with oil of bergamot",
        image: "https://cdn.pixabay.com/photo/2016/12/06/17/33/tee-1887042_1280.jpg"
    },
    {
        id: 10,
        name: "Herbal Tea",
        price: 3.00,
        category: "tea",
        description: "Caffeine-free herbal infusion",
        image: "https://images.pexels.com/photos/9783151/pexels-photo-9783151.jpeg"
    },
    {
        id: 11,
        name: "Croissant",
        price: 3.75,
        category: "pastry",
        description: "Freshly baked butter croissant, flaky and delicious",
        image: "https://media.istockphoto.com/id/941171790/photo/brioches-with-cappuccino.jpg?s=2048x2048&w=is&k=20&c=OsD4bpaEAo2XluQg7T_Ic7q5GCL_qH5a0FER2TZ29U0="
    },
    {
        id: 12,
        name: "Blueberry Muffin",
        price: 3.25,
        category: "pastry",
        description: "Moist muffin packed with fresh blueberries",
        image: "https://images.pexels.com/photos/7474205/pexels-photo-7474205.jpeg"
    },
    {
        id: 13,
        name: "Chocolate Cake",
        price: 5.50,
        category: "pastry",
        description: "Rich chocolate cake with ganache frosting",
        image: "https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300&q=80"
    },
    {
        id: 14,
        name: "Cinnamon Roll",
        price: 4.25,
        category: "pastry",
        description: "Freshly baked with cinnamon and cream cheese icing",
        image: "https://images.pexels.com/photos/7332985/pexels-photo-7332985.jpeg"
    },
    {
        id: 15,
        name: "Chocolate Chip Cookie",
        price: 2.50,
        category: "pastry",
        description: "Warm, gooey cookie with chocolate chips",
        image: "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300&q=80"
    }
];

// Cart State
let cart = JSON.parse(localStorage.getItem('cart')) || [];

// Initialize the page
document.addEventListener('DOMContentLoaded', () => {
    initNavbar();
    renderMenuItems('all');
    initFilterButtons();
    initCart();
    initTestimonialSlider();
    initStatsCounter();
    setupEventListeners();
    
    // Test if images are loading
    testImageLoading();
});

// Test image loading
function testImageLoading() {
    console.log('Testing image loading...');
    const itemsToTest = menuItems.filter(item => 
        ['Cold Brew', 'Green Tea', 'Earl Grey', 'Herbal Tea', 'Croissant', 'Blueberry Muffin', 'Cinnamon Roll', 'Chocolate Chip Cookie']
        .includes(item.name)
    );
    
    itemsToTest.forEach(item => {
        const img = new Image();
        img.onload = () => console.log(`✅ ${item.name} image loaded successfully`);
        img.onerror = () => {
            console.error(`❌ ${item.name} image failed to load`);
            // Fallback to Unsplash search API
            item.image = `https://source.unsplash.com/featured/?${encodeURIComponent(item.name.toLowerCase())}/400x300`;
        };
        img.src = item.image;
    });
}

// Navigation
function initNavbar() {
    navToggle.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        navToggle.innerHTML = navMenu.classList.contains('active') 
            ? '<i class="fas fa-times"></i>' 
            : '<i class="fas fa-bars"></i>';
    });

    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navLinks.forEach(l => l.classList.remove('active'));
            link.classList.add('active');
            if (window.innerWidth <= 768) {
                navMenu.classList.remove('active');
                navToggle.innerHTML = '<i class="fas fa-bars"></i>';
            }
        });
    });

    // Close menu when clicking outside
    document.addEventListener('click', (e) => {
        if (!navMenu.contains(e.target) && !navToggle.contains(e.target)) {
            navMenu.classList.remove('active');
            navToggle.innerHTML = '<i class="fas fa-bars"></i>';
        }
    });
}

// Menu Filtering
function initFilterButtons() {
    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Remove active class from all buttons
            filterBtns.forEach(b => b.classList.remove('active'));
            // Add active class to clicked button
            btn.classList.add('active');
            // Filter menu items
            const filter = btn.getAttribute('data-filter');
            renderMenuItems(filter);
        });
    });
}

function renderMenuItems(filter) {
    let filteredItems = menuItems;
    
    if (filter !== 'all') {
        filteredItems = menuItems.filter(item => item.category === filter);
    }
    
    menuGrid.innerHTML = filteredItems.map(item => `
        <div class="menu-item" data-category="${item.category}">
            <img src="${item.image}" alt="${item.name}" class="menu-item-img" 
                 onerror="this.onerror=null; this.src='https://source.unsplash.com/featured/?${encodeURIComponent(item.name.toLowerCase())}/400x300'; this.alt='${item.name} image'">
            <div class="menu-item-content">
                <div class="menu-item-header">
                    <h3 class="menu-item-title">${item.name}</h3>
                    <span class="menu-item-price">$${item.price.toFixed(2)}</span>
                </div>
                <p class="menu-item-desc">${item.description}</p>
                <div class="menu-item-footer">
                    <span class="menu-item-category">${item.category}</span>
                    <button class="add-to-cart" data-id="${item.id}">
                        <i class="fas fa-plus"></i>
                    </button>
                </div>
            </div>
        </div>
    `).join('');
    
    // Add event listeners to add-to-cart buttons
    document.querySelectorAll('.add-to-cart').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const id = parseInt(e.currentTarget.getAttribute('data-id'));
            addToCart(id);
        });
    });
}

// Cart Functions
function initCart() {
    updateCartUI();
}

function addToCart(itemId) {
    const item = menuItems.find(i => i.id === itemId);
    const existingItem = cart.find(i => i.id === itemId);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            ...item,
            quantity: 1
        });
    }
    
    saveCart();
    updateCartUI();
    showToast(`${item.name} added to cart!`, 'success');
}

function removeFromCart(itemId) {
    cart = cart.filter(item => item.id !== itemId);
    saveCart();
    updateCartUI();
    showToast('Item removed from cart', 'warning');
}

function updateQuantity(itemId, change) {
    const item = cart.find(i => i.id === itemId);
    if (item) {
        item.quantity += change;
        if (item.quantity < 1) {
            removeFromCart(itemId);
            return;
        }
        saveCart();
        updateCartUI();
    }
}

function saveCart() {
    localStorage.setItem('cart', JSON.stringify(cart));
}

function updateCartUI() {
    // Update cart count
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCount.textContent = totalItems;
    
    // Update cart modal
    if (cart.length === 0) {
        cartItems.innerHTML = '<p class="empty-cart">Your cart is empty</p>';
        cartTotal.textContent = '0.00';
        return;
    }
    
    let total = 0;
    cartItems.innerHTML = cart.map(item => {
        const itemTotal = item.price * item.quantity;
        total += itemTotal;
        
        return `
            <div class="cart-item">
                <img src="${item.image}" alt="${item.name}" class="cart-item-img"
                     onerror="this.onerror=null; this.src='https://source.unsplash.com/featured/?${encodeURIComponent(item.name.toLowerCase())}/100x100';">
                <div class="cart-item-info">
                    <h4 class="cart-item-title">${item.name}</h4>
                    <p class="cart-item-price">$${item.price.toFixed(2)}</p>
                </div>
                <div class="cart-item-controls">
                    <button class="quantity-btn minus" data-id="${item.id}">-</button>
                    <span class="cart-item-quantity">${item.quantity}</span>
                    <button class="quantity-btn plus" data-id="${item.id}">+</button>
                    <button class="remove-item" data-id="${item.id}">
                        <i class="fas fa-trash"></i>
                    </button>
                </div>
            </div>
        `;
    }).join('');
    
    cartTotal.textContent = total.toFixed(2);
    
    // Add event listeners to cart controls
    document.querySelectorAll('.quantity-btn.minus').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const id = parseInt(e.currentTarget.getAttribute('data-id'));
            updateQuantity(id, -1);
        });
    });
    
    document.querySelectorAll('.quantity-btn.plus').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const id = parseInt(e.currentTarget.getAttribute('data-id'));
            updateQuantity(id, 1);
        });
    });
    
    document.querySelectorAll('.remove-item').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const id = parseInt(e.currentTarget.getAttribute('data-id'));
            removeFromCart(id);
        });
    });
}

// Testimonial Slider
function initTestimonialSlider() {
    let currentSlide = 0;
    const slides = document.querySelectorAll('.testimonial-slide');
    const totalSlides = slides.length;
    
    function showSlide(index) {
        slides.forEach(slide => slide.classList.remove('active'));
        dots.forEach(dot => dot.classList.remove('active'));
        
        slides[index].classList.add('active');
        dots[index].classList.add('active');
    }
    
    function nextSlide() {
        currentSlide = (currentSlide + 1) % totalSlides;
        showSlide(currentSlide);
    }
    
    function prevSlide() {
        currentSlide = (currentSlide - 1 + totalSlides) % totalSlides;
        showSlide(currentSlide);
    }
    
    // Auto slide every 5 seconds
    let slideInterval = setInterval(nextSlide, 5000);
    
    // Event listeners
    nextBtn.addEventListener('click', () => {
        clearInterval(slideInterval);
        nextSlide();
        slideInterval = setInterval(nextSlide, 5000);
    });
    
    prevBtn.addEventListener('click', () => {
        clearInterval(slideInterval);
        prevSlide();
        slideInterval = setInterval(nextSlide, 5000);
    });
    
    dots.forEach((dot, index) => {
        dot.addEventListener('click', () => {
            clearInterval(slideInterval);
            currentSlide = index;
            showSlide(currentSlide);
            slideInterval = setInterval(nextSlide, 5000);
        });
    });
}

// Stats Counter Animation
function initStatsCounter() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                statNumbers.forEach(stat => {
                    const target = parseInt(stat.getAttribute('data-count'));
                    const duration = 2000;
                    const increment = target / (duration / 16);
                    let current = 0;
                    
                    const timer = setInterval(() => {
                        current += increment;
                        if (current >= target) {
                            stat.textContent = target;
                            clearInterval(timer);
                        } else {
                            stat.textContent = Math.floor(current);
                        }
                    }, 16);
                });
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });
    
    observer.observe(document.querySelector('.stats'));
}

// Toast Notification
function showToast(message, type = 'success') {
    toast.textContent = message;
    toast.className = 'toast';
    toast.classList.add('show');
    
    if (type === 'error') {
        toast.style.backgroundColor = '#ff4444';
    } else if (type === 'warning') {
        toast.style.backgroundColor = '#ff8800';
    } else {
        toast.style.backgroundColor = 'var(--primary-color)';
    }
    
    setTimeout(() => {
        toast.classList.remove('show');
    }, 3000);
}

// Event Listeners Setup
function setupEventListeners() {
    // Cart modal
    cartBtn.addEventListener('click', (e) => {
        e.preventDefault();
        cartModal.classList.add('active');
    });
    
    closeCart.addEventListener('click', () => {
        cartModal.classList.remove('active');
    });
    
    // Close cart when clicking outside
    cartModal.addEventListener('click', (e) => {
        if (e.target === cartModal) {
            cartModal.classList.remove('active');
        }
    });
    
    // Checkout button
    checkoutBtn.addEventListener('click', () => {
        if (cart.length === 0) {
            showToast('Your cart is empty!', 'warning');
            return;
        }
        
        const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
        showToast(`Order placed! Total: $${total.toFixed(2)}`, 'success');
        cart = [];
        saveCart();
        updateCartUI();
        cartModal.classList.remove('active');
    });
    
    // Order buttons
    orderBtn.addEventListener('click', () => {
        const firstCoffee = menuItems.find(item => item.category === 'coffee');
        if (firstCoffee) {
            addToCart(firstCoffee.id);
            cartModal.classList.add('active');
        }
    });
    
    menuBtn.addEventListener('click', () => {
        document.querySelector('#menu').scrollIntoView({
            behavior: 'smooth'
        });
    });
    
    // Reservation form
    reservationForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const name = document.getElementById('name').value;
        const email = document.getElementById('email').value;
        const phone = document.getElementById('phone').value;
        const date = document.getElementById('date').value;
        const time = document.getElementById('time').value;
        const guests = document.getElementById('guests').value;
        
        // Simple validation
        if (!name || !email || !phone || !date || !time || !guests) {
            showToast('Please fill all fields', 'error');
            return;
        }
        
        // Show success message
        showToast(`Table booked for ${guests} on ${date} at ${time}. We'll confirm via email!`, 'success');
        
        // Reset form
        reservationForm.reset();
        
        // In a real app, you would send this data to a server
        console.log('Reservation:', { name, email, phone, date, time, guests });
    });
    
    // Set minimum date for reservation to today
    const today = new Date().toISOString().split('T')[0];
    document.getElementById('date').setAttribute('min', today);
    
    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            if (this.getAttribute('href') === '#') return;
            
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// Close cart with Escape key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && cartModal.classList.contains('active')) {
        cartModal.classList.remove('active');
    }
});

// Image error handling for all images
document.addEventListener('DOMContentLoaded', function() {
    // Add error handling to all images
    document.querySelectorAll('img').forEach(img => {
        img.addEventListener('error', function() {
            const itemName = this.alt.split(' ')[0] || 'coffee';
            this.src = `https://source.unsplash.com/featured/?${encodeURIComponent(itemName)}/400x300`;
            console.log(`Fallback image loaded for: ${itemName}`);
        });
    });
});

// Force reload images if they fail
function reloadFailedImages() {
    document.querySelectorAll('img').forEach(img => {
        if (!img.complete || img.naturalHeight === 0) {
            const originalSrc = img.src;
            img.src = '';
            setTimeout(() => {
                img.src = originalSrc;
            }, 100);
        }
    });
}

// Try reloading images after 3 seconds
setTimeout(reloadFailedImages, 3000);
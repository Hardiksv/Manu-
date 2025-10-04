// Mobile Menu Toggle
const mobileMenu = document.querySelector('.mobile-menu');
const navLinks = document.querySelector('.nav-links');
const overlay = document.querySelector('.overlay');

mobileMenu.addEventListener('click', () => {
    navLinks.classList.toggle('open');
    if (navLinks.classList.contains('open')) {
        overlay.classList.add('open');
    } else {
        overlay.classList.remove('open');
    }
});

// Cart Modal Toggle
const cartBtn = document.getElementById('cart-btn');
const cartModal = document.querySelector('.cart-modal');
const closeCart = document.querySelector('.close-cart');

cartBtn.addEventListener('click', (e) => {
    e.preventDefault();
    cartModal.classList.add('open');
    overlay.classList.add('open');
});

closeCart.addEventListener('click', () => {
    cartModal.classList.remove('open');
    overlay.classList.remove('open');
});

overlay.addEventListener('click', () => {
    navLinks.classList.remove('open');
    cartModal.classList.remove('open');
    overlay.classList.remove('open');
});

// Menu Tabs
const menuTabs = document.querySelectorAll('.menu-tab');
const menuItems = document.querySelectorAll('.menu-item');

menuTabs.forEach(tab => {
    tab.addEventListener('click', () => {
        // Remove active class from all tabs
        menuTabs.forEach(tab => tab.classList.remove('active'));
        
        // Add active class to clicked tab
        tab.classList.add('active');
        
        // Filter menu items
        const target = tab.getAttribute('data-target');
        
        menuItems.forEach(item => {
            if (target === 'all' || item.getAttribute('data-category') === target) {
                item.style.display = 'block';
            } else {
                item.style.display = 'none';
            }
        });
    });
});

// Testimonial Slider
const testimonials = document.querySelectorAll('.testimonial');
const sliderDots = document.querySelectorAll('.slider-dot');
const prevSlide = document.querySelector('.prev-slide');
const nextSlide = document.querySelector('.next-slide');
let currentSlide = 0;

function showSlide(index) {
    testimonials.forEach(testimonial => testimonial.classList.remove('active'));
    sliderDots.forEach(dot => dot.classList.remove('active'));
    
    testimonials[index].classList.add('active');
    sliderDots[index].classList.add('active');
    currentSlide = index;
}

sliderDots.forEach((dot, index) => {
    dot.addEventListener('click', () => {
        showSlide(index);
    });
});

prevSlide.addEventListener('click', () => {
    currentSlide = (currentSlide - 1 + testimonials.length) % testimonials.length;
    showSlide(currentSlide);
});

nextSlide.addEventListener('click', () => {
    currentSlide = (currentSlide + 1) % testimonials.length;
    showSlide(currentSlide);
});

// Scroll Up Button
const scrollUp = document.querySelector('.scroll-up');

window.addEventListener('scroll', () => {
    if (window.scrollY > 500) {
        scrollUp.classList.add('show');
    } else {
        scrollUp.classList.remove('show');
    }
});

scrollUp.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// Cart Functionality
const addToCartButtons = document.querySelectorAll('.add-cart');
const cartItems = document.querySelector('.cart-items');
const cartCount = document.querySelector('.cart-count');
const totalText = document.querySelector('.total-text');
const clearBtn = document.querySelector('.clear-btn');
let cart = [];

addToCartButtons.forEach(button => {
    button.addEventListener('click', () => {
        const menuItem = button.closest('.menu-item');
        const title = menuItem.querySelector('h3').textContent;
        const price = parseFloat(menuItem.querySelector('.menu-price').textContent.replace('$', ''));
        const imgSrc = menuItem.querySelector('.menu-img img').src;
        
        const existingItem = cart.find(item => item.title === title);
        
        if (existingItem) {
            existingItem.quantity++;
        } else {
            cart.push({
                title,
                price,
                imgSrc,
                quantity: 1
            });
        }
        
        updateCart();
        
        // Show cart modal
        cartModal.classList.add('open');
        overlay.classList.add('open');
    });
});

function updateCart() {
    cartItems.innerHTML = '';
    let total = 0;
    let itemCount = 0;
    
    cart.forEach(item => {
        const cartItem = document.createElement('div');
        cartItem.classList.add('cart-item');
        
        cartItem.innerHTML = `
            <div class="cart-item-img">
                <img src="${item.imgSrc}" alt="${item.title}">
            </div>
            <div class="cart-item-content">
                <div class="cart-item-title">${item.title}</div>
                <div class="cart-item-price">$${(item.price * item.quantity).toFixed(2)}</div>
            </div>
            <div class="cart-item-controls">
                <div class="quantity-control">
                    <div class="quantity-btn minus" data-title="${item.title}">-</div>
                    <div class="quantity">${item.quantity}</div>
                    <div class="quantity-btn plus" data-title="${item.title}">+</div>
                </div>
                <button class="remove-item" data-title="${item.title}">×</button>
            </div>
        `;
        
        cartItems.appendChild(cartItem);
        
        total += item.price * item.quantity;
        itemCount += item.quantity;
    });
    
    totalText.textContent = `Total: $${total.toFixed(2)}`;
    cartCount.textContent = itemCount;
    
    // Add event listeners to quantity buttons and remove buttons
    document.querySelectorAll('.quantity-btn.plus').forEach(button => {
        button.addEventListener('click', () => {
            const title = button.getAttribute('data-title');
            const item = cart.find(item => item.title === title);
            item.quantity++;
            updateCart();
        });
    });
    
    document.querySelectorAll('.quantity-btn.minus').forEach(button => {
        button.addEventListener('click', () => {
            const title = button.getAttribute('data-title');
            const item = cart.find(item => item.title === title);
            if (item.quantity > 1) {
                item.quantity--;
            } else {
                cart = cart.filter(cartItem => cartItem.title !== title);
            }
            updateCart();
        });
    });
    
    document.querySelectorAll('.remove-item').forEach(button => {
        button.addEventListener('click', () => {
            const title = button.getAttribute('data-title');
            cart = cart.filter(item => item.title !== title);
            updateCart();
        });
    });
}

clearBtn.addEventListener('click', () => {
    cart = [];
    updateCart();
});

// Initialize
updateCart();
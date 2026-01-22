// Cart Management with localStorage
let cart = JSON.parse(localStorage.getItem('cart')) || [];

// Initialize cart badge
function updateCartBadge() {
    const badge = document.getElementById('cartBadge');
    if (badge) {
        const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
        badge.textContent = totalItems;
        badge.style.display = totalItems > 0 ? 'block' : 'none';
    }
}

// Save cart to localStorage
function saveCart() {
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartBadge();
}

// Add to Cart functionality
function addToCart(productId, productName, productPrice) {
    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            id: productId,
            name: productName,
            price: parseFloat(productPrice),
            quantity: 1
        });
    }
    
    saveCart();
    showToast(`${productName} added to cart!`);
}

// Remove from cart
function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    saveCart();
    if (typeof renderCart === 'function') {
        renderCart();
    }
}

// Update quantity
function updateQuantity(productId, change) {
    const item = cart.find(item => item.id === productId);
    if (item) {
        item.quantity += change;
        if (item.quantity <= 0) {
            removeFromCart(productId);
        } else {
            saveCart();
            if (typeof renderCart === 'function') {
                renderCart();
            }
        }
    }
}

// Toast notification
function showToast(message) {
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.textContent = message;
    document.body.appendChild(toast);
    
    setTimeout(() => {
        toast.classList.add('show');
    }, 10);
    
    setTimeout(() => {
        toast.classList.remove('show');
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}

// Initialize cart badge on page load
updateCartBadge();

// Search functionality
const searchToggle = document.getElementById('searchToggle');
const searchBar = document.getElementById('searchBar');
const searchInput = document.getElementById('searchInput');
const searchClose = document.getElementById('searchClose');
const searchResults = document.getElementById('searchResults');
const productsGrid = document.getElementById('productsGrid');
const noResults = document.getElementById('noResults');
const productCards = document.querySelectorAll('.product-card');

if (productCards.length > 0) {
    // Product data for search
    const products = Array.from(productCards).map(card => ({
        element: card,
        name: card.getAttribute('data-name'),
        category: card.getAttribute('data-category'),
        title: card.querySelector('h3').textContent,
        price: card.querySelector('.product-price').textContent
    }));

    // Toggle search bar
    if (searchToggle) {
        searchToggle.addEventListener('click', (e) => {
            e.stopPropagation();
            if (searchBar) {
                searchBar.classList.add('active');
                if (searchInput) searchInput.focus();
            }
        });
    }

    // Close search bar
    if (searchClose) {
        searchClose.addEventListener('click', () => {
            closeSearch();
        });
    }

    // Close search when clicking outside
    document.addEventListener('click', (e) => {
        if (searchBar && !searchBar.contains(e.target) && searchToggle && !searchToggle.contains(e.target)) {
            closeSearch();
        }
    });

    // Close search function
    function closeSearch() {
        if (searchBar) searchBar.classList.remove('active');
        if (searchInput) searchInput.value = '';
        if (searchResults) searchResults.innerHTML = '';
        showAllProducts();
    }

    // Search input handler
    if (searchInput) {
        searchInput.addEventListener('input', (e) => {
            const query = e.target.value.trim().toLowerCase();
            
            if (query.length === 0) {
                if (searchResults) searchResults.innerHTML = '';
                showAllProducts();
                return;
            }
            
            // Filter products
            const filteredProducts = products.filter(product => 
                product.name.toLowerCase().includes(query) ||
                product.category.toLowerCase().includes(query) ||
                product.title.toLowerCase().includes(query)
            );
            
            // Display search results
            displaySearchResults(filteredProducts, query);
            
            // Filter product grid
            filterProductGrid(filteredProducts);
        });
    }

    // Display search results dropdown
    function displaySearchResults(filteredProducts, query) {
        if (!searchResults) return;
        
        if (filteredProducts.length === 0) {
            searchResults.innerHTML = '<div class="search-result-item"><p>No results found</p></div>';
            return;
        }
        
        searchResults.innerHTML = filteredProducts.slice(0, 5).map(product => `
            <div class="search-result-item" data-product="${product.name}">
                <div>
                    <h4>${highlightMatch(product.title, query)}</h4>
                    <p>${product.category}</p>
                </div>
                <span class="result-price">${product.price}</span>
            </div>
        `).join('');
        
        // Add click handlers to result items
        searchResults.querySelectorAll('.search-result-item').forEach(item => {
            item.addEventListener('click', () => {
                const productName = item.getAttribute('data-product');
                const product = products.find(p => p.name === productName);
                if (product) {
                    closeSearch();
                    product.element.scrollIntoView({ behavior: 'smooth', block: 'center' });
                    // Highlight the product briefly
                    product.element.style.transform = 'scale(1.05)';
                    product.element.style.transition = 'transform 0.3s ease';
                    setTimeout(() => {
                        product.element.style.transform = '';
                    }, 500);
                }
            });
        });
    }

    // Highlight matching text
    function highlightMatch(text, query) {
        if (!query) return text;
        const regex = new RegExp(`(${query})`, 'gi');
        return text.replace(regex, '<mark>$1</mark>');
    }

    // Filter product grid
    function filterProductGrid(filteredProducts) {
        const filteredNames = filteredProducts.map(p => p.name);
        
        productCards.forEach(card => {
            const productName = card.getAttribute('data-name');
            if (filteredNames.includes(productName)) {
                card.style.display = '';
            } else {
                card.style.display = 'none';
            }
        });
        
        // Show/hide no results message
        if (noResults) {
            if (filteredProducts.length === 0) {
                noResults.style.display = 'block';
            } else {
                noResults.style.display = 'none';
            }
        }
    }

    // Show all products
    function showAllProducts() {
        productCards.forEach(card => {
            card.style.display = '';
        });
        if (noResults) noResults.style.display = 'none';
    }
}

// Add to Cart buttons
const cartButtons = document.querySelectorAll('.btn-card');
cartButtons.forEach(button => {
    button.addEventListener('click', function() {
        const productId = this.getAttribute('data-product-id');
        const productName = this.getAttribute('data-product-name');
        const productPrice = this.getAttribute('data-product-price');
        
        if (productId && productName && productPrice) {
            addToCart(productId, productName, productPrice);
            
            // Add animation feedback
            const originalText = this.textContent;
            this.textContent = 'Added!';
            this.style.background = '#4CAF50';
            
            setTimeout(() => {
                this.textContent = originalText;
                this.style.background = '';
            }, 1500);
        }
    });
});

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Navbar scroll effect
let lastScroll = 0;
const navbar = document.querySelector('.navbar');

if (navbar) {
    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;
        
        if (currentScroll > 100) {
            navbar.style.boxShadow = '0 4px 30px rgba(0, 0, 0, 0.15)';
        } else {
            navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)';
        }
        
        lastScroll = currentScroll;
    });
}

// Intersection Observer for fade-in animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe product cards
document.querySelectorAll('.product-card').forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(20px)';
    card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(card);
});

// Newsletter form
const newsletterForm = document.getElementById('newsletterForm');
if (newsletterForm) {
    newsletterForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const email = newsletterForm.querySelector('input[type="email"]').value;
        showToast('Thank you for subscribing!');
        newsletterForm.reset();
    });
}
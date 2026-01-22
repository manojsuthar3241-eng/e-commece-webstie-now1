// Checkout page functionality
let cart = JSON.parse(localStorage.getItem('cart')) || [];

function renderCheckout() {
    const checkoutItems = document.getElementById('checkoutItems');
    
    if (cart.length === 0) {
        window.location.href = 'cart.html';
        return;
    }
    
    if (checkoutItems) {
        checkoutItems.innerHTML = cart.map(item => `
            <div class="checkout-item">
                <div class="checkout-item-info">
                    <h4>${item.name}</h4>
                    <p>Quantity: ${item.quantity}</p>
                </div>
                <span class="checkout-item-price">$${(item.price * item.quantity).toFixed(2)}</span>
            </div>
        `).join('');
    }
    
    updateCheckoutSummary();
}

function updateCheckoutSummary() {
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const shipping = 99.00;
    const tax = subtotal * 0.08;
    const total = subtotal + shipping + tax;
    
    const subtotalEl = document.getElementById('checkoutSubtotal');
    const shippingEl = document.getElementById('checkoutShipping');
    const taxEl = document.getElementById('checkoutTax');
    const totalEl = document.getElementById('checkoutTotal');
    
    if (subtotalEl) subtotalEl.textContent = `$${subtotal.toFixed(2)}`;
    if (shippingEl) shippingEl.textContent = `$${shipping.toFixed(2)}`;
    if (taxEl) taxEl.textContent = `$${tax.toFixed(2)}`;
    if (totalEl) totalEl.textContent = `$${total.toFixed(2)}`;
}

// Checkout form handler
const checkoutForm = document.getElementById('checkoutForm');
if (checkoutForm) {
    checkoutForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Clear cart
        localStorage.removeItem('cart');
        cart = [];
        updateCartBadge();
        
        // Show success message
        showToast('Order placed successfully! Thank you for your purchase.');
        
        // Redirect after delay
        setTimeout(() => {
            window.location.href = 'index.html';
        }, 2000);
    });
}

// Initialize checkout on page load
document.addEventListener('DOMContentLoaded', () => {
    renderCheckout();
    updateCartBadge();
});
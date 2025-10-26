// Navigation functionality
document.querySelectorAll('nav a').forEach(link => {
    link.addEventListener('click', function(e) {
        e.preventDefault();
        const targetId = this.getAttribute('href').substring(1);
        showSection(targetId);
    });
});

// Show section function
function showSection(sectionId) {
    // Hide all sections
    document.querySelectorAll('main, section').forEach(section => {
        section.classList.add('hidden');
    });
    // Show target section
    const targetSection = document.getElementById(sectionId);
    if (targetSection) {
        targetSection.classList.remove('hidden');
    }
    // Scroll to top
    window.scrollTo(0, 0);
}

// Cart functionality
let cart = [];
const prices = {
    'Classic Pizza': 15.99,
    'Pizza': 12.99,
    'Veg Pizza': 11.99,
    'Burger': 8.99,
    'Veg Burger': 7.99,
    'Pasta': 10.99,
    'Coffee': 3.99,
    'Juice': 4.99
};

// Add to cart
document.querySelectorAll('.order-btn').forEach(button => {
    button.addEventListener('click', function() {
        const item = this.getAttribute('data-item');
        addToCart(item);
        alert(`${item} added to cart!`);
    });
});

function addToCart(item) {
    cart.push(item);
    updateCartDisplay();
}

function updateCartDisplay() {
    const cartItems = document.getElementById('cart-items');
    const totalSpan = document.getElementById('total');
    cartItems.innerHTML = '';
    let total = 0;
    cart.forEach(item => {
        const li = document.createElement('li');
        li.textContent = `${item} - $${prices[item]}`;
        cartItems.appendChild(li);
        total += prices[item];
    });
    totalSpan.textContent = total.toFixed(2);
}

// Order form submission
document.getElementById('order-form').addEventListener('submit', function(e) {
    e.preventDefault();
    if (cart.length === 0) {
        alert('Your cart is empty!');
        return;
    }
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const phone = document.getElementById('phone').value;
    const address = document.getElementById('address').value;
    
    alert(`Order submitted!\nName: ${name}\nEmail: ${email}\nPhone: ${phone}\nAddress: ${address}\nItems: ${cart.join(', ')}\nTotal: $${document.getElementById('total').textContent}`);
    
    // Clear cart and form
    cart = [];
    updateCartDisplay();
    this.reset();
});

// Initialize - show home section
showSection('home');
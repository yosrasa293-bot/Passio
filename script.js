let cart = JSON.parse(localStorage.getItem('cart')) || [];

function addToCart(id, name, price) {
    cart.push({ id, name, price });
    localStorage.setItem('cart', JSON.stringify(cart));
    alert(name + " added to cart!");
    updateCartCount();
}

function removeFromCart(index) {
    cart.splice(index, 1);
    localStorage.setItem('cart', JSON.stringify(cart));
    displayCart();
    updateCartCount();
}

function displayCart() {
    let cartItems = document.getElementById('cart-items');
    let total = 0;
    if (!cartItems) return;
    cartItems.innerHTML = '';
    cart.forEach((item, index) => {
        total += Number(item.price);
        cartItems.innerHTML += `<li><a href="${item.id}.html">${item.name}</a> - ${item.price} EGP <button onclick="removeFromCart(${index})">Remove</button></li>`;
    });
    document.getElementById('total').textContent = total;
}

function updateCartCount() {
    const el = document.getElementById('cart-count');
    if (el) el.textContent = cart.length;
}

document.addEventListener('DOMContentLoaded', () => {
    updateCartCount();
    if (document.getElementById('cart-items')) {
        displayCart();
        document.getElementById('order-form').addEventListener('submit', function(e) {
            e.preventDefault();
            // Build email content
            const name = document.getElementById('name').value;
            const phone = document.getElementById('phone').value;
            const address = document.getElementById('address').value;
            let body = `New order from ${name}%0D%0APhone: ${phone}%0D%0AAddress: ${address}%0D%0A%0D%0AItems:%0D%0A`;
            let total = 0;
            cart.forEach((item) => {
                body += `- ${item.name} (${item.id}): ${item.price} EGP%0D%0A`;
                total += Number(item.price);
            });
            body += `%0D%0ATotal: ${total} EGP`;
            const mailto = `mailto:yosrasa293@gmail.com?subject=New Order from ${encodeURIComponent(name)}&body=${body}`;
            window.location.href = mailto;
            // clear cart after opening mail client
            localStorage.removeItem('cart');
            cart = [];
            displayCart();
            updateCartCount();
        });
    }
});


// Auto-generate order number and fill form before submit
document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('checkout-form');
    if(form){
        const orderNumberField = document.getElementById('order-number');
        const cartDataField = document.getElementById('cart-data');
        const customerEmailField = document.getElementById('customer-email');

        const orderNumber = 'ORD-' + Date.now();
        orderNumberField.value = orderNumber;

        let cart = JSON.parse(localStorage.getItem('cart') || '[]');
        let details = cart.map(item => `${item.name} - ${item.price} EGP`).join('\n');
        let total = cart.reduce((sum, item) => sum + item.price, 0);
        details += `\nTotal: ${total} EGP`;
        cartDataField.value = details;
    }
});

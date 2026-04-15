
function loadCartFromStorage() {
    const raw = JSON.parse(localStorage.getItem('cart')) || [];
    return raw.map((item) => ({
        ...item,
        quantity: item.quantity == null || item.quantity < 1 ? 1 : item.quantity,
    }));
}

let cart = loadCartFromStorage();

function persistCart() {
    localStorage.setItem('cart', JSON.stringify(cart));
}

function escapeHtml(text) {
    return String(text)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;');
}

function addToCart(product) {
    cart = loadCartFromStorage();
    const existing = cart.find((item) => item.id === product.id);
    if (existing) {
        existing.quantity += 1;
    } else {
        cart.push({ ...product, quantity: 1 });
    }
    persistCart();
    updateCartCount();
   
}

function updateCartCount() {
    cart = loadCartFromStorage();
    const count = cart.reduce((sum, item) => sum + (item.quantity ?? 1), 0);
    const cartCountElement = document.getElementById('cart-count');
    if (cartCountElement) {
        cartCountElement.textContent = count;
    }
}

function removeFromCart(productId) {
    cart = loadCartFromStorage().filter(
        (item) => String(item.id) !== String(productId)
    );
    persistCart();
    updateCartCount();
    renderCartPage();
}

function renderCartPage() {
    const listEl = document.getElementById('cart-items');
    const emptyEl = document.getElementById('cart-empty');
    const summaryEl = document.getElementById('cart-summary');
    if (!listEl) return;

    cart = loadCartFromStorage();

    if (cart.length === 0) {
        listEl.innerHTML = '';
        if (emptyEl) emptyEl.hidden = false;
        if (summaryEl) summaryEl.innerHTML = '';
        return;
    }

    if (emptyEl) emptyEl.hidden = true;

    let total = 0;
    listEl.innerHTML = cart
        .map((item) => {
            const qty = item.quantity ?? 1;
            const price = parseFloat(item.price);
            const line = !Number.isNaN(price) ? price * qty : 0;
            total += line;
            const safeName = escapeHtml(item.name || 'Product');
            return `
            <div class="row align-items-center border-bottom py-3" data-cart-id="${item.id}">
                <div class="col-md-6">
                    <strong>${safeName}</strong>
                    <span class="text-muted"> × ${qty}</span>
                </div>
                <div class="col-md-3">
                    ${!Number.isNaN(price) ? `$${line.toFixed(2)}` : '—'}
                </div>
                <div class="col-md-3 text-end">
                    <button type="button" class="btn btn-sm btn-outline-danger remove-cart-item" data-id="${item.id}">Remove</button>
                </div>
            </div>`;
        })
        .join('');

    listEl.querySelectorAll('.remove-cart-item').forEach((btn) => {
        btn.addEventListener('click', () => {
            removeFromCart(btn.getAttribute('data-id'));
        });
    });

    if (summaryEl) {
        summaryEl.innerHTML = `<p class="fs-5"><strong>Total:</strong> $${total.toFixed(2)}</p>`;
    }
}

document.addEventListener('DOMContentLoaded', () => {
    updateCartCount();
    renderCartPage();
});

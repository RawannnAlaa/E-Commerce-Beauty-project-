// =========================
// Get product ID from URL
// =========================
function getProductId() {
    const params = new URLSearchParams(window.location.search);
    return params.get("id");
}

// =========================
// Fallback Image by Category
// =========================
function getFallbackImage(productType) {
    const fallbackImages = {
        lipstick: 'assets/images/lipstick.jpg',
        mascara: 'assets/images/mascara.jpg',
        foundation: 'assets/images/foundation.jpg',
        blush: 'assets/images/blush.jpg',
        eyeliner: 'assets/images/eyeliner.jpg',
        eyeshadow: 'assets/images/eyeshadow.jpg',
        bronzer: 'assets/images/bronzer.jpg',
        highlighter: 'assets/images/highlighter.jpg',
        default: 'assets/images/default.jpg'
    };

    return fallbackImages[productType] || fallbackImages.default;
}

// =========================
// Fetch Products (same as main.js)
// =========================

// =========================
// Load Product Details
// =========================
async function getProductDetails() {
    const id = getProductId();
    const container = document.getElementById("product-details");

    container.innerHTML = `<p class="text-center">Loading product...</p>`;

    if (id == null || id === "") {
        container.innerHTML = "<p class='text-center'>No product selected</p>";
        return;
    }

    try {
        const products = await fetchProducts();

        if (!products || products.length === 0) {
            container.innerHTML = "<p>No products found</p>";
            return;
        }

        const product = products.find((p) => String(p.id) === String(id));

        if (!product) {
            container.innerHTML = "<p>Product not found</p>";
            return;
        }

       
        const imageSrc = product.image_link 
            ? product.image_link 
            : getFallbackImage(product.product_type);

        container.innerHTML = `
            <div class="row align-items-center">

                <div class="col-md-6 text-center">
                    <img id="product-img" src="${imageSrc}" class="img-fluid" />
                </div>

                <div class="col-md-6">
                    <h2>${product.name}</h2>

                    <p class="text-muted fs-5">
                        $${product.price || "N/A"}
                    </p>

                    <p><strong>Brand:</strong> ${product.brand || "N/A"}</p>
                    <p><strong>Category:</strong> ${product.product_type || "N/A"}</p>

                    <p class="mt-3">
                        ${product.description || "No description available"}
                    </p>

                    <button type="button" id="add-to-cart-btn" class="btn btn-dark mt-3 w-100">
                        Add to Cart
                    </button>
                </div>

            </div>
        `;

        // ✅ IMAGE ERROR HANDLING (same as main.js)
        const img = document.getElementById("product-img");

        img.onerror = function () {
            this.onerror = null;
            this.src = getFallbackImage(product.product_type);
        };

        const addBtn = document.getElementById("add-to-cart-btn");
        if (addBtn && typeof addToCart === "function") {
            addBtn.addEventListener("click", () => addToCart(product));
        }

    } catch (error) {
        console.error(error);
        container.innerHTML = "<p>Error loading product</p>";
    }
}

// =========================
// Initialize
// =========================
document.addEventListener("DOMContentLoaded", getProductDetails);
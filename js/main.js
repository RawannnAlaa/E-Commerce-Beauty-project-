import { createProductCard, cleanProducts } from "./utils.js";

async function loadFeaturedProducts() {
    const container = document.getElementById("products-container");

    if (!container) return;

    container.innerHTML = `<p class="text-center">Loading products...</p>`;

    try {
        const products = await fetchProducts();

        if (!products || products.length === 0) {
            container.innerHTML = `<p class="text-center">No products found</p>`;
            return;
        }
        let cleaned = cleanProducts(products);

        const makeupTypes = [
            "lipstick","lip_liner", "foundation", "concealer", "mascara", "eyeliner","eyeshadow",
            "blush","bronzer","highlighter",
        ];

        cleaned = cleaned.filter((p) =>
            makeupTypes.includes(p.product_type)
        );

        cleaned = cleaned.slice(500, 1000);

        if (cleaned.length === 0) {
            container.innerHTML = `<p class="text-center">No products found</p>`;
            return;
        }

        container.innerHTML = "";

        const fragment = document.createDocumentFragment();

        cleaned.forEach((product) => {
            const card = createProductCard(product, {
                showDescription: false,
            });
            fragment.appendChild(card);
        });

        container.appendChild(fragment);

    } catch (error) {
        console.error("Error loading products:", error);
        container.innerHTML = `<p class="text-danger text-center">Failed to load products</p>`;
    }
}


window.viewDetails = function (id) {
    window.location.href = `product.html?id=${id}`;
};


document.addEventListener("DOMContentLoaded", () => {
    loadFeaturedProducts();
});
// =========================
// CLEAN PRODUCTS
// =========================
export function cleanProducts(products) {
    return products.filter((p) => {
        const hasImage = Boolean(p && p.image_link);
        const price = Number(p && p.price);
        const hasValidPrice = Number.isFinite(price) && price > 0;
        return hasImage && hasValidPrice;
    });
}

export function getFallbackImage(productType) {
    const fallbackImages = {
        lipstick: "assets/images/lipstick.jpg",
        mascara: "assets/images/mascara.jpg",
        foundation: "assets/images/foundation.jpg",
        blush: "assets/images/blush.jpg",
        eyeliner: "assets/images/eyeliner.jpg",
        eyeshadow: "assets/images/eyeshadow.jpg",
        bronzer: "assets/images/bronzer.jpg",
        highlighter: "assets/images/highlighter.jpg",
        default: "assets/images/default.jpg",
    };

    return fallbackImages[productType] || fallbackImages.default;
}


export function getShortDescription(product) {
    const brand =
        product?.brand?.trim() || "Unknown brand";

    const productType =
        product?.product_type?.trim() || "Unknown product";

    const fallback = `${productType} by ${brand}`;

    if (!product?.description || !product.description.trim()) {
        return fallback.split(" ").slice(0, 5).join(" ");
    }

    const cleaned = product.description
        .replace(/<[^>]*>/g, " ")
        .replace(/\s+/g, " ")
        .trim();

    return cleaned.split(" ").slice(0, 5).join(" ");
}

// =========================
// PRODUCT CARD 
export function createProductCard(product, options = {}) {
    const { showDescription = false } = options;

    const col = document.createElement("div");
    col.className = "col-12 col-sm-6 col-md-4 col-lg-3 mb-4";

    const cardDiv = document.createElement("div");
    cardDiv.className = "card h-100 shadow-sm border-0 product-card";

    const img = document.createElement("img");
    img.src =
        product.image_link || getFallbackImage(product.product_type);
    img.className = "card-img-top p-3";
    img.style.height = "200px";
    img.style.objectFit = "contain";
    img.style.backgroundColor = "#f8f9fa";
    img.alt = product.name || "Product";
    img.loading = "lazy";

    img.onerror = function () {
        this.onerror = null;
        this.src = getFallbackImage(product.product_type);
    };

    const body = document.createElement("div");
    body.className = "card-body d-flex flex-column";

    const brand = product?.brand?.trim() || "Unknown brand";

    const brandEl = document.createElement("small");
    brandEl.className = "text-secondary d-block mb-1";
    brandEl.textContent = brand;

    const nameRaw = product?.name?.trim() || "";
    const name =
        nameRaw.length > 40
            ? nameRaw.slice(0, 37) + "..."
            : nameRaw || "Unnamed product";

    const title = document.createElement("h6");
    title.className = "card-title";
    title.textContent = name;

    const price = document.createElement("p");
    price.className = "text-muted mb-2";
    price.textContent =
        product?.price ? `$${product.price}` : "Price not available";

    const actions = document.createElement("div");
    actions.className = "mt-auto";

    const detailsBtn = document.createElement("button");
    detailsBtn.className =
        "btn product-card-btn product-card-btn-outline w-100 mb-2 rounded-pill";
    detailsBtn.textContent = "View Details";
    detailsBtn.onclick = () => viewDetails(product.id);

    const cartBtn = document.createElement("button");
    cartBtn.className =
        "btn product-card-btn product-card-btn-primary w-100 rounded-pill";
    cartBtn.textContent = "🛒 Add to Cart";
    cartBtn.onclick = () => addToCart(product);

    actions.append(detailsBtn, cartBtn);

    body.append(brandEl, title);

    if (showDescription) {
        const desc = document.createElement("p");
        desc.className = "text-muted small";
        desc.textContent = getShortDescription(product);
        body.appendChild(desc);
    }

    body.append(price, actions);

    cardDiv.append(img, body);
    col.appendChild(cardDiv);

    return col;
}
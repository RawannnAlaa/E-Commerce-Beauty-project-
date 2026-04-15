import { createProductCard, cleanProducts } from "./utils.js";
function showLoading() {
    const container = document.getElementById("products-container");
    if (!container) return;

    container.innerHTML = `
        <div class="text-center py-5">
            <div class="spinner-border text-dark mb-3"></div>
            <p>Loading products...</p>
        </div>
    `;
}
function getCategoryFromURL() {
    const params = new URLSearchParams(window.location.search);
    return params.get("type");
}

let allProducts = [];
let currentCategory = "all";
let currentSearchValue = "";

document.addEventListener("DOMContentLoaded", async () => {
    showLoading();
    allProducts = await fetchProducts();

    allProducts = cleanProducts(allProducts);

    allProducts = allProducts.slice(500, 1000);

    const category = getCategoryFromURL();
    if (category && category !== "all") {
        currentCategory = category;
    }

    setupFilters();
    setupSearch();
    renderFilteredProducts();
});

// FILTER + RENDER
function renderFilteredProducts() {

    let result = allProducts;

    const brandFilter = document.getElementById("brandFilter");
    const minPriceInput = document.getElementById("minPrice");
    const maxPriceInput = document.getElementById("maxPrice");

    const selectedBrand = brandFilter ? brandFilter.value : "all";

    const minPrice = minPriceInput?.value
        ? Number(minPriceInput.value)
        : null;

    const maxPrice = maxPriceInput?.value
        ? Number(maxPriceInput.value)
        : null;

    // category
    if (currentCategory !== "all") {
        result = result.filter(
            (p) => p.product_type === currentCategory
        );
    }

    // brand + price
    result = result.filter((p) => {
        const price = Number(p.price);

        const matchesBrand =
            selectedBrand === "all" || p.brand === selectedBrand;

        const matchesMin =
            minPrice == null || price >= minPrice;

        const matchesMax =
            maxPrice == null || price <= maxPrice;

        return matchesBrand && matchesMin && matchesMax;
    });

    // search
    if (currentSearchValue) {
        result = result.filter((p) =>
            (p.name || "")
                .toLowerCase()
                .includes(currentSearchValue)
        );
    }

    renderProducts(result);
}

// FILTER SETUP
function setupFilters() {
    const brandFilter = document.getElementById("brandFilter");
    const applyBtn = document.getElementById("applyFilters");

    if (!brandFilter || !applyBtn) return;

    const brands = [
        ...new Set(
            allProducts
                .map((p) => p.brand?.trim())
                .filter(Boolean)
        ),
    ].sort((a, b) => a.localeCompare(b));

    brandFilter.innerHTML = `<option value="all">All Brands</option>`;

    brands.forEach((brand) => {
        const option = document.createElement("option");
        option.value = brand;
        option.textContent = brand;
        brandFilter.appendChild(option);
    });

    applyBtn.addEventListener("click", renderFilteredProducts);
}
// SEARCH
function setupSearch() {
    const input = document.getElementById("searchInput");
    const clearBtn = document.getElementById("clearSearch");

    if (!input) return;

    input.addEventListener("input", () => {
        currentSearchValue = input.value.toLowerCase().trim();
        renderFilteredProducts();
    });

    clearBtn?.addEventListener("click", () => {
        input.value = "";
        currentSearchValue = "";
        renderFilteredProducts();
        input.focus();
    });
}
// RENDER PRODUCTS
function renderProducts(products) {
    const container = document.getElementById("products-container");

    if (!container) return;

    if (products.length === 0) {
        container.innerHTML =
            "<p class='text-center'>No products found</p>";
        return;
    }

    container.innerHTML = "";

    const fragment = document.createDocumentFragment();

    products.forEach((product) => {
        const col = createProductCard(product, {
            showDescription: true,
        });
        fragment.appendChild(col);
    });

    container.appendChild(fragment);
}

// VIEW DETAILS
window.viewDetails = function (id) {
    window.location.href = `product.html?id=${id}`;
};
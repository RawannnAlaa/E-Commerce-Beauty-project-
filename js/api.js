// Fetch products from Makeup API
async function fetchProducts() {
    try {
        const response = await fetch('https://makeup-api.herokuapp.com/api/v1/products.json');
        if (!response.ok) {
            throw new Error('Failed to fetch products');
        }
        const products = await response.json();
        return products;
    } catch (error) {
        console.error('Error fetching products:', error);
        return [];
    }
}
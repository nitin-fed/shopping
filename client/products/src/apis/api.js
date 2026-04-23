export async function getProducts() {
    try {
        const response = await fetch("http://localhost:8080/api/products");

        if (!response.ok) {
            throw new Error(`Request failed: ${response.status}`);
        }

        return await response.json();
    } catch (error) {
        console.error("Failed to fetch products:", error);
        return [];
    }
}
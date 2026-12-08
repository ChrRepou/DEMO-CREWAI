export async function getProducts(category: string) {
  const response = await fetch("/api/products");
  const products = await response.json();

  return products
    .filter((p) => p.category === category)
    .sort((a, b) => a.price - b.price);
}

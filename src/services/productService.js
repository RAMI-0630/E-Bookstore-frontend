export async function getProductList(searchQuery) {
  const response = await fetch(
    `${import.meta.env.VITE_HOST}/444/products?name_like=${searchQuery ? searchQuery : ""}`,
  );
  if (!response.ok) {
    throw { message: response.statusText, status: response.status };
  }
  const data = await response.json();
  return data;
}
export async function getProduct(params) {
  const response = await fetch(
    `${import.meta.env.VITE_HOST}/444/products/${params.id}`,
  );
  if (!response.ok) {
    throw { message: response.statusText, status: response.status };
  }
  const data = await response.json();
  return data;
}
export async function getFeaturedList() {
  const response = await fetch(
    `${import.meta.env.VITE_HOST}/444/featured_products`,
  );
  if (!response.ok) {
    throw { message: response.statusText, status: response.status };
  }
  const data = await response.json();
  return data;
}

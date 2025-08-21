import { products as localProducts, bySlug as localBySlug } from '../data/products'

// Local-only implementation. Kept async to preserve caller API.
export async function fetchProducts(category) {
  return category ? localProducts.filter(p => p.category === category) : localProducts
}

export async function fetchFeatured(count = 4) {
  return localProducts.slice(0, count)
}

export async function fetchProductBySlug(slug) {
  return localBySlug(slug)
}

// Local product catalog using provided images. For dev, Vite can serve absolute files via /@fs/.
// For production, move images into frontend/public/ and replace image paths accordingly.

export const products = [
  {
    id: 1,
    name: "Silver 92.5 Chand Anklet",
    slug: "silver-925-chand-anklet",
    category: "anklets",
    price: 4500,
    image: "/@fs/d:/jewelry/Silver-92.5-Chand-Motif-Anklets-Unniyarcha-Design-175836971.webp",
  },
  {
    id: 2,
    name: "Round Box Chain",
    slug: "round-box-chain",
    category: "necklaces",
    price: 8200,
    image: "/@fs/d:/jewelry/ROUNDBOX_AU25.05.07-39_706x918.webp",
  },
  {
    id: 3,
    name: "Classic Anklet",
    slug: "classic-anklet",
    category: "anklets",
    price: 3800,
    image: "/@fs/d:/jewelry/d02b0103-c4bf-486c-91d6-7000038ef3041693225175482Anklet1.webp",
  },
  {
    id: 4,
    name: "Barely There Necklace",
    slug: "barely-there-necklace",
    category: "necklaces",
    price: 9900,
    image: "/@fs/d:/jewelry/BARELYTHERE_AU25.05.07-41W_706x918.webp",
  },
  {
    id: 5,
    name: "Floral Pendant",
    slug: "floral-pendant",
    category: "necklaces",
    price: 7600,
    image: "/@fs/d:/jewelry/80229_1.webp",
  },
  {
    id: 6,
    name: "Elegant Bracelet",
    slug: "elegant-bracelet",
    category: "bracelets",
    price: 5400,
    image: "/@fs/d:/jewelry/615bRFX10XL.webp",
  },
  {
    id: 7,
    name: "Pearl Accent Necklace",
    slug: "pearl-accent-necklace",
    category: "necklaces",
    price: 8800,
    image: "/@fs/d:/jewelry/71yy0zdyNJL.webp",
  },
  {
    id: 8,
    name: "Minimalist Bracelet",
    slug: "minimalist-bracelet",
    category: "bracelets",
    price: 4200,
    image: "/@fs/d:/jewelry/71O6vqEeBLL.webp",
  },
]

export function bySlug(slug) {
  return products.find(p => p.slug === slug)
}

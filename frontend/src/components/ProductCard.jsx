import React from 'react'
import { useCart } from '../context/CartContext'
import { Link } from 'react-router-dom'

export default function ProductCard({ product }) {
  const { add } = useCart()
  const price = Number(product.price)
  const fmt = (v) => v.toLocaleString('en-KE', { style: 'currency', currency: 'KES' })
  return (
    <div className="card">
      <Link to={`/product/${product.slug}`} style={{ color: 'inherit', textDecoration: 'none' }}>
        <div className="card-image">
          {product.image ? (
            <img src={product.image} alt={product.name} />
          ) : (
            <div className="placeholder" aria-label="No image">No Image</div>
          )}
        </div>
      </Link>
      <div className="card-body">
        <Link to={`/product/${product.slug}`} style={{ color: 'inherit', textDecoration: 'none' }}>
          <h3>{product.name}</h3>
        </Link>
        <p className="price">{fmt(price)}</p>
        <button className="btn" onClick={() => add(product)}>Add to Cart</button>
      </div>
    </div>
  )
}

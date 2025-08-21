import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { fetchProductBySlug } from '../services/products'
import { useCart } from '../context/CartContext'

export default function ProductDetail() {
  const { slug } = useParams()
  const [product, setProduct] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const { add } = useCart()

  useEffect(() => {
    let mounted = true
    ;(async () => {
      try {
        setLoading(true)
        const data = await fetchProductBySlug(slug)
        if (mounted) setProduct(data)
      } catch (e) {
        if (mounted) setError('Failed to load product')
      } finally {
        if (mounted) setLoading(false)
      }
    })()
    return () => { mounted = false }
  }, [slug])

  if (loading) {
    return (
      <div className="container" style={{ padding: '4rem 0' }}>
        <p>Loading...</p>
      </div>
    )
  }

  if (error) {
    return (
      <div className="container" style={{ padding: '4rem 0' }}>
        <h2>Error</h2>
        <p>{error}</p>
      </div>
    )
  }

  if (!product) {
    return (
      <div className="container" style={{ padding: '4rem 0' }}>
        <h2>Product not found</h2>
        <p>The product you are looking for does not exist.</p>
      </div>
    )
  }

  const fmt = (v) => Number(v).toLocaleString('en-KE', { style: 'currency', currency: 'KES' })

  return (
    <div className="container" style={{ padding: '2rem 0' }}>
      <div className="card" style={{ display: 'grid', gridTemplateColumns: 'minmax(280px, 420px) 1fr', gap: '1.5rem' }}>
        <div className="card-image" style={{ height: 420 }}>
          {product.image ? (
            <img src={product.image} alt={product.name} />
          ) : (
            <div className="placeholder">No Image</div>
          )}
        </div>
        <div className="card-body">
          <h2 style={{ marginTop: 0 }}>{product.name}</h2>
          <p className="price" style={{ fontSize: '1.25rem' }}>{fmt(product.price)}</p>
          <p style={{ color: 'var(--muted)' }}>Category: {product.category}</p>
          <div style={{ marginTop: '1rem' }}>
            <button className="btn" onClick={() => add(product)}>Add to Cart</button>
          </div>
        </div>
      </div>
    </div>
  )
}


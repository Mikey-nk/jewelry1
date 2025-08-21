import React, { useEffect, useState } from 'react'
import { fetchFeatured } from '../services/products'
import ProductGrid from '../components/ProductGrid'

export default function Home() {
  const [featured, setFeatured] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    let mounted = true
    ;(async () => {
      try {
        setLoading(true)
        const data = await fetchFeatured(4)
        if (mounted) setFeatured(data)
      } catch (e) {
        if (mounted) setError('Failed to load featured products')
      } finally {
        if (mounted) setLoading(false)
      }
    })()
    return () => { mounted = false }
  }, [])

  return (
    <section>
      <div className="hero">
        <div className="container">
          <h1>Timeless pieces in black & gold</h1>
          <p>Bracelets, necklaces, and anklets crafted to elevate every look.</p>
        </div>
      </div>
      <div className="container">
        <h2 className="section-title">Featured</h2>
        {loading ? <p>Loading...</p> : error ? <p>{error}</p> : <ProductGrid products={featured} />}
      </div>
    </section>
  )
}

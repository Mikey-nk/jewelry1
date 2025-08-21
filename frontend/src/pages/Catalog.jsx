import React, { useEffect, useMemo, useState } from 'react'
import { fetchProducts } from '../services/products'
import { useLocation } from 'react-router-dom'
import ProductGrid from '../components/ProductGrid'

function useQuery() {
  const { search } = useLocation()
  return useMemo(() => new URLSearchParams(search), [search])
}

export default function Catalog() {
  const q = useQuery()
  const category = q.get('category') || ''
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    let mounted = true
    ;(async () => {
      try {
        setLoading(true)
        const data = await fetchProducts(category)
        if (mounted) setItems(data)
      } catch (e) {
        if (mounted) setError('Failed to load products')
      } finally {
        if (mounted) setLoading(false)
      }
    })()
    return () => { mounted = false }
  }, [category])

  return (
    <section className="container">
      <h2 className="section-title">Catalog</h2>
      {loading ? <p>Loading...</p> : error ? <p>{error}</p> : <ProductGrid products={items} />}
    </section>
  )
}

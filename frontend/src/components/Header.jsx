import React from 'react'
import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'

export default function Header() {
  const { items } = useCart()
  const count = items.reduce((a, b) => a + b.qty, 0)
  return (
    <header className="header">
      <div className="container header-inner">
        <Link to="/" className="logo">Auric<span>Jewels</span></Link>
        <nav className="nav">
          <Link to="/catalog?category=bracelets">Bracelets</Link>
          <Link to="/catalog?category=necklaces">Necklaces</Link>
          <Link to="/catalog?category=anklets">Anklets</Link>
          <Link to="/catalog">All</Link>
        </nav>
        <Link to="/cart" className="cart-indicator" aria-label={`Cart with ${count} items`}>
          Cart ({count})
        </Link>
      </div>
    </header>
  )
}

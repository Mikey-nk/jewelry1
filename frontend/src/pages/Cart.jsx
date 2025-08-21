import React from 'react'
import { useCart } from '../context/CartContext'

import { Link } from 'react-router-dom'
 
export default function Cart() {
  const { items, add, decrement, remove, clear } = useCart()
  const itemCount = items.reduce((sum, i) => sum + i.qty, 0)
  const total = items.reduce((sum, i) => sum + i.price * i.qty, 0)

  if (!items.length) {
    return (
      <section className="container" style={{ padding: '2rem 0' }}>
        <h2 className="section-title">Your Cart</h2>
        <p>Your cart is empty.</p>
        <div style={{ marginTop: '1rem' }}>
          <Link to="/catalog" className="btn" style={{ background: 'transparent', color: 'var(--link)' }}>Continue shopping</Link>
        </div>
      </section>
    )
  }

  const fmt = (v) => Number(v).toLocaleString('en-KE', { style: 'currency', currency: 'KES' })

  return (
    <section className="container" style={{ padding: '2rem 0' }}>
      <h2 className="section-title">Your Cart</h2>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '1.5rem' }}>
        <div>
          {items.map(item => (
            <div key={item.id} className="card" style={{ display: 'flex', gap: '1rem', marginBottom: '1rem', alignItems: 'center' }}>
              <div className="card-image" style={{ width: 120, height: 120 }}>
                {item.image ? (
                  <img src={item.image} alt={item.name} />
                ) : (
                  <div className="placeholder">No Image</div>
                )}
              </div>
              <div className="card-body" style={{ flex: 1 }}>
                <h3 style={{ margin: 0 }}>{item.name}</h3>
                {item.category && <div style={{ color: 'var(--muted)' }}>{item.category}</div>}
                <div style={{ color: 'var(--muted)' }}>{fmt(item.price)} each</div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginTop: '0.5rem' }}>
                  <button className="btn" onClick={() => decrement(item.id)} aria-label={`Decrease quantity of ${item.name}`} disabled={item.qty <= 1}>-</button>
                  <span aria-live="polite">{item.qty}</span>
                  <button className="btn" onClick={() => add(item)} aria-label={`Increase quantity of ${item.name}`}>+</button>
                  <button className="btn" onClick={() => remove(item.id)} style={{ marginLeft: '1rem' }}>Remove</button>
                </div>
              </div>
              <div className="card-body" style={{ minWidth: 120, textAlign: 'right' }}>
                <strong>{fmt(item.price * item.qty)}</strong>
              </div>
            </div>
          ))}
        </div>

        <div className="card" style={{ padding: '1rem' }}>
          <div className="card-body">
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span>Items ({itemCount})</span>
              <span>{fmt(total)}</span>
            </div>
            <div style={{ color: 'var(--muted)', marginTop: '.5rem' }}>Shipping and taxes calculated at checkout.</div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '1rem' }}>
              <button className="btn" onClick={clear}>Clear cart</button>
              <button className="btn" onClick={() => alert('Checkout not implemented')} aria-label="Proceed to checkout">Checkout</button>
            </div>
            <div style={{ marginTop: '.5rem' }}>
              <Link to="/catalog" className="btn" style={{ background: 'transparent', color: 'var(--link)' }}>Continue shopping</Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

import Art from './Art'
import { allProducts, inr } from '../data/products'
export default function CartDrawer({ shop }) {
  const items = Object.entries(shop.cart).map(([id, q]) => [allProducts.find(p => p.id == id), q])
  const total = items.reduce((a, [p, q]) => a + p.price * q, 0)
  return (
    <>
      <div className={'ov' + (shop.cartOpen || shop.quick ? ' on' : '')} onClick={shop.closeAll} />
      <aside className={'dr' + (shop.cartOpen ? ' on' : '')} aria-label="Cart">
        <div className="top"><h3>Your cart</h3><button onClick={shop.closeAll} aria-label="Close">✕</button></div>
        <div style={{ flex: 1, overflow: 'auto' }}>
          {items.length ? items.map(([p, q]) => (
            <div className="li" key={p.id}>
              <div className="im"><Art type={p.type} /></div>
              <div><div>{p.name}</div><div>{inr(p.price)}</div>
                <div className="q"><button onClick={() => shop.change(p.id, -1)} aria-label="Decrease">−</button><span>{q}</span><button onClick={() => shop.change(p.id, 1)} aria-label="Increase">+</button></div>
                <button className="rm" onClick={() => shop.remove(p.id)}>Remove</button></div>
            </div>
          )) : <p style={{ color: 'var(--mut)' }}>Your cart is empty. Add a piece to get started.</p>}
        </div>
        <div style={{ paddingTop: 14 }}><div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 12 }}><span>Subtotal</span><b>{inr(total)}</b></div><button className="btn" style={{ width: '100%', textAlign: 'center' }}>Checkout</button></div>
      </aside>
    </>
  )
}

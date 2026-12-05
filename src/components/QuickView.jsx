import Art from './Art'
import { inr } from '../data/products'
export default function QuickView({ shop }) {
  const p = shop.quick
  if (!p) return null
  return (
    <div className="qv on">
      <div className="im"><Art type={p.type} /></div>
      <div className="b">
        <h3>{p.name}</h3>
        <div>{p.original && <s style={{ color: 'var(--mut)' }}>{inr(p.original)} </s>}<b>{inr(p.price)}</b></div>
        <p style={{ color: 'var(--mut)', margin: 0 }}>92.5 Sterling Silver · Lifetime Buyback Guarantee · 30 Days Easy Return</p>
        <button className="btn" onClick={() => shop.add(p.id)}>Add to cart</button>
        <button onClick={shop.closeAll} style={{ textAlign: 'left', textDecoration: 'underline' }}>Close</button>
      </div>
    </div>
  )
}

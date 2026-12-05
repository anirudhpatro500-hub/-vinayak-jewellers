import Art from './Art'
import { inr } from '../data/products'
export default function ProductCard({ p, i, shop }) {
  const wished = shop.wish.has(p.id)
  return (
    <article className="card">
      <div className="im">
        <Art type={p.type} i={i} />
        {p.original && <span className="sale">Sale</span>}
        <button className={'wl' + (wished ? ' on' : '')} onClick={() => shop.toggleWish(p.id)} aria-label="Wishlist"><svg viewBox="0 0 24 24"><path d="M12 20s-8-5-8-11a4.5 4.5 0 0 1 8-2.5A4.5 4.5 0 0 1 20 9c0 6-8 11-8 11z"/></svg></button>
        <div className="acts"><button onClick={() => shop.setQuick(p)}>Quick view</button><button onClick={() => shop.add(p.id)}>Add to cart</button></div>
      </div>
      <h3>{p.name}</h3>
      {p.reviews && <div className="st">★★★★★ <i>({p.reviews})</i></div>}
      <div className="pr">{p.original && <s>{inr(p.original)}</s>}<b style={{ fontWeight: 500 }}>{inr(p.price)}</b></div>
    </article>
  )
}

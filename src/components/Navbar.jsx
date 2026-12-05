import { useState } from 'react'
import { allProducts, inr } from '../data/products'
const links = [['Shop All','#trending'],['Men','#collections'],['Women','#collections'],['Unisex','#collections'],['Kids','#collections'],['Gift Cards','#footer'],['About Us','#trust'],['Contact Us','#footer']]
export default function Navbar({ count, onCart, onQuick }) {
  const [menu, setMenu] = useState(false), [search, setSearch] = useState(false), [q, setQ] = useState('')
  const hits = q.trim() ? [...new Map(allProducts.map(p => [p.name, p])).values()].filter(p => p.name.toLowerCase().includes(q.trim().toLowerCase())) : []
  return (
    <header><div className="w">
      <div className="nav">
        <button className="burger ic" onClick={() => setMenu(!menu)} aria-label="Menu"><svg viewBox="0 0 24 24" width="24" height="24" stroke="currentColor" fill="none" strokeWidth="1.5"><path d="M3 6h18M3 12h18M3 18h18"/></svg></button>
        <a className="brand" href="#top">VINAYAK<small>HOUSE OF SILVER</small></a>
        <nav className={'menu' + (menu ? ' on' : '')}>{links.map(([n, h]) => <a key={n} href={h} onClick={() => setMenu(false)}>{n}</a>)}</nav>
        <div className="ic" style={{ marginLeft: 'auto' }}>
          <button onClick={() => setSearch(!search)} aria-label="Search"><svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/></svg></button>
          <button aria-label="Account"><svg viewBox="0 0 24 24"><circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 4-6 8-6s8 2 8 6"/></svg></button>
          <button onClick={onCart} aria-label="Cart"><svg viewBox="0 0 24 24"><path d="M5 8h14l-1 12H6zM9 8a3 3 0 0 1 6 0"/></svg><span className="cnt">{count}</span></button>
        </div>
      </div>
      <div className={'search' + (search ? ' on' : '')}>
        <input value={q} onChange={e => setQ(e.target.value)} placeholder="Search silver jewellery" aria-label="Search" />
        <div className="res">
          {hits.map(p => <button key={p.id} onClick={() => onQuick(p)}>{p.name} — {inr(p.price)}</button>)}
          {q.trim() && !hits.length && <p style={{ color: 'var(--mut)' }}>No pieces match that search.</p>}
        </div>
      </div>
    </div></header>
  )
}

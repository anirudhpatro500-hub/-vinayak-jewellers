import ProductCard from './ProductCard'
export default function ProductSection({ id, title, items, shop, flush }) {
  return (
    <section className="sec" id={id} style={flush ? { paddingTop: 0 } : undefined}><div className="w">
      <div className="hd"><h2>{title}</h2><a href="#">View All</a></div>
      <div className="grid">{items.map((p, i) => <ProductCard key={p.id} p={p} i={i} shop={shop} />)}</div>
    </div></section>
  )
}

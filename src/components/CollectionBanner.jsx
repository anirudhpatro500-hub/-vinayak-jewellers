import Art from './Art'
export default function CollectionBanner() {
  return (
    <section className="ban">
      <div className="t"><h2>Silver Splendor</h2><p>Browse our collection of silver rings, from classic to contemporary styles. Find your perfect match.</p><a className="btn" href="#rings">Explore Rings</a></div>
      <div className="a"><Art type="band" i={2} /></div>
    </section>
  )
}

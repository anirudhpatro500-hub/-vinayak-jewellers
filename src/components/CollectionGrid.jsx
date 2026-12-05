import Art from './Art'
import collections from '../data/collections'
import necklace from '../assets/images/necklace.jpg'
export default function CollectionGrid() {
  return (
    <section className="sec" id="collections" style={{ paddingTop: 0 }}><div className="w">
      <div className="hd"><h2>Shop by Collections</h2></div>
      <div className="cg">{collections.map(([name, type], i) => <a href="#" key={name}>{type === 'neck' ? <img alt="Necklace set" src={necklace} /> : <Art type={type} i={i} />}<span>{name}</span></a>)}</div>
    </div></section>
  )
}

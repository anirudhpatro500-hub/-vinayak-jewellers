import { coupons } from '../data/products'
export default function AnnouncementBar() {
  return <div className="ann"><div className="w">{coupons.map(([c, t]) => <span key={c}><b>{c}</b> {t}</span>)}</div></div>
}

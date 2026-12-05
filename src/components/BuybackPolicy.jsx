const tiers = [['50%','0–6 months'],['25%','6–12 months'],['15%','12 months+']]
export default function BuybackPolicy() {
  return (
    <section className="bb"><div className="w">
      <h2>Lifetime Buy Back Policy</h2>
      <div className="tiers">{tiers.map(([p, m]) => <div key={m}><b>{p}</b>{m}<br />of purchase value</div>)}</div>
      <a className="btn" href="#footer">Know More</a>
    </div></section>
  )
}

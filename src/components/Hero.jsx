import logo from '../assets/images/logo.jpg'
export default function Hero() {
  return (
    <section className="hero">
      <div className="t"><h1>Timeless Silver Elegance</h1><p>Premium Sterling Silver Jewellery</p><a className="btn" href="#collections">Explore All Collections</a></div>
      <div className="i"><img alt="Vinayak Jewellers logo" src={logo} /></div>
    </section>
  )
}

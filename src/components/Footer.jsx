import { useState } from 'react'
const Col = ({ title, items }) => <div><h4>{title}</h4>{items.map(i => <a key={i} href="#">{i}</a>)}</div>
export default function Footer() {
  const [email, setEmail] = useState(''), [msg, setMsg] = useState('')
  const submit = e => {
    e.preventDefault()
    const ok = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
    setMsg(ok ? 'Subscribed. Thank you.' : 'Enter a valid email address.')
    if (ok) setEmail('')
  }
  return (
    <footer id="footer"><div className="w">
      <div className="fg">
        <Col title="Shop by category" items={['All Items','Silver Rings','Silver Earrings','Silver Necklaces','Silver Bracelets','Silver Anklets','Silver Toe Rings','Silver Pendants']} />
        <Col title="Shop by type" items={['For Him','Gold Plated Finish','Silver Finish']} />
        <div><h4>Signature collections</h4></div>
        <Col title="Important links" items={['About Us','Contact Us','Lifetime Buyback Policy','Shipping Policy','Refund Policy','Jewellery Care']} />
        <div><h4>Vinayak — House of Silver (VK Silver)</h4><p>Delivering luxury since 2001</p><h4 style={{ marginTop: 16 }}>Why VK Silver</h4>
          {['Lifetime Buyback Guarantee','30 Days Easy Return Policy','92.5 Sterling Silver','3 Micron Gold Plated','Advanced Laser Cut Designs'].map(t => <p key={t}>{t}</p>)}</div>
        <div><h4>Contact / support</h4><p>hello@vksilver.in</p><p>Phone / WhatsApp: +91 8093072104</p><p>Support hours: 10 AM – 7 PM</p><p>Vinayak Jewellers, Berhampur, Odisha, Ganjam – 760009, India.</p></div>
      </div>
      <form className="nl" onSubmit={submit} noValidate><input type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="Your email address" aria-label="Email" /><button>Subscribe</button></form>
      <div className="msg">{msg}</div>
      <div className="copy">© Vinayak Jewellers. ବିନାୟକ ଜ୍ବେଲର୍ସ · Berhampur, Odisha</div>
    </div></footer>
  )
}

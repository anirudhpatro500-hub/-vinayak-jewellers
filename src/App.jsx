import { useState } from 'react'
import AnnouncementBar from './components/AnnouncementBar'
import Navbar from './components/Navbar'
import CartDrawer from './components/CartDrawer'
import QuickView from './components/QuickView'
import { SilverDefs } from './components/Art'
import Home from './pages/Home'
export default function App() {
  const [cart, setCart] = useState({}), [wish, setWish] = useState(new Set())
  const [cartOpen, setCartOpen] = useState(false), [quick, setQuick] = useState(null)
  const shop = {
    cart, wish, cartOpen, quick, setQuick,
    add: id => { setCart(c => ({ ...c, [id]: (c[id] || 0) + 1 })); setQuick(null); setCartOpen(true) },
    change: (id, d) => setCart(c => { const n = { ...c }; if (n[id] + d > 0) n[id] += d; else delete n[id]; return n }),
    remove: id => setCart(c => { const n = { ...c }; delete n[id]; return n }),
    toggleWish: id => setWish(w => { const n = new Set(w); if (n.has(id)) n.delete(id); else n.add(id); return n }),
    closeAll: () => { setCartOpen(false); setQuick(null) },
  }
  const count = Object.values(cart).reduce((a, q) => a + q, 0)
  return (
    <>
      <SilverDefs />
      <AnnouncementBar />
      <Navbar count={count} onCart={() => setCartOpen(true)} onQuick={setQuick} />
      <Home shop={shop} />
      <CartDrawer shop={shop} />
      <QuickView shop={shop} />
    </>
  )
}

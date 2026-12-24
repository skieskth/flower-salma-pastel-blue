import { useEffect, useState } from 'react'
import Home from './pages/Home'
import ProductDetail from './components/ProductDetail'
import Cart from './components/Cart'
import { findItem, rp } from './utils'

const load = () => {
  try { return Object.fromEntries(Object.entries(JSON.parse(localStorage.getItem('fs-cart')) || {}).filter(([k]) => findItem(k))) }
  catch { return {} }
}

export default function App() {
  const [cart, setCart] = useState(load)
  const [selected, setSelected] = useState(null)
  const [open, setOpen] = useState(false)
  useEffect(() => { try { localStorage.setItem('fs-cart', JSON.stringify(cart)) } catch {} }, [cart])
  const setQty = (key, qty) => setCart((c) => {
    const next = { ...c, [key]: Math.min(qty, 99) }
    if (qty < 1) delete next[key]
    return next
  })
  const count = Object.values(cart).reduce((a, b) => a + b, 0)
  const total = Object.entries(cart).reduce((s, [k, n]) => s + findItem(k).price * n, 0)
  return (
    <>
      <Home onSelect={setSelected} />
      <button className="cartbar" onClick={() => setOpen(true)}><span>🛒 Keranjang ({count})</span><b>{rp(total)}</b></button>
      {selected && <ProductDetail product={selected} onClose={() => setSelected(null)}
        onAdd={(k) => { setQty(k, (cart[k] || 0) + 1); setSelected(null) }} />}
      {open && <Cart cart={cart} setQty={setQty} onClose={() => setOpen(false)} />}
    </>
  )
}

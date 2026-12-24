import { useState } from 'react'
import Sheet from './Sheet'
import config from '../config'
import { rp, wa, findItem } from '../utils'

export default function Cart({ cart, setQty, onClose }) {
  const [email, setEmail] = useState('')
  const [note, setNote] = useState('')
  const [error, setError] = useState('')
  const lines = Object.entries(cart).map(([k, qty]) => ({ ...findItem(k), qty }))
  const total = lines.reduce((s, l) => s + l.price * l.qty, 0)
  const needsEmail = lines.some((l) => l.product.needsEmail)
  const label = (l) => [l.device, l.name].filter(Boolean).join(' - ')

  function checkout() {
    if (needsEmail && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim()))
      return setError('Isi Email Canva dengan alamat yang benar, contoh: nama@gmail.com')
    const msg = [
      'Halo Salma', '',
      ...lines.map((l, i) => `${i + 1}. ${l.product.name}\n   Paket: ${label(l)}\n   Durasi: ${l.duration}\n   Harga: ${rp(l.price)}\n   Jumlah: ${l.qty}`),
      '', `Total pembayaran: ${rp(total)}`,
      `Catatan: ${note.trim() || '-'}`,
      ...(needsEmail ? [`Email Canva: ${email.trim()}`] : []),
      '', 'Mohon dicek & diproses ya kak. Terima kasih!',
    ].join('\n')
    setError('')
    window.location.href = wa(msg)
  }

  return (
    <Sheet title="Keranjang" onClose={onClose}>
      {!lines.length ? (
        <><p>Keranjang masih kosong.</p><button className="btn" onClick={onClose}>Pilih produk</button></>
      ) : <>
        {lines.map((l) => (
          <div className="line" key={l.key}>
            <div><b>{l.product.name}</b><small>{label(l)}, {l.duration}</small><small>{rp(l.price)}</small></div>
            <div className="qty">
              <button onClick={() => setQty(l.key, l.qty - 1)} aria-label="Kurangi">−</button>
              <span>{l.qty}</span>
              <button onClick={() => setQty(l.key, l.qty + 1)} aria-label="Tambah">+</button>
              <button className="del" onClick={() => setQty(l.key, 0)}>Hapus</button>
            </div>
          </div>
        ))}
        {needsEmail && <label>Email Canva (Wajib)
          <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="nama@gmail.com" />
          <small>Wajib kirim email (Send Email).</small></label>}
        <label>Catatan (opsional)<textarea rows="2" value={note} onChange={(e) => setNote(e.target.value)} /></label>
        <p className="total"><span>Total pembayaran</span><b>{rp(total)}</b></p>
        {!config.isOpen && <p className="note">Toko sedang tutup. Pesanan diproses saat toko buka ({config.hours}).</p>}
        {error && <p className="error" role="alert">{error}</p>}
        <button className="btn" onClick={checkout}>Checkout via WhatsApp</button>
      </>}
    </Sheet>
  )
}

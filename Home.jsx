import { useState } from 'react'
import config from '../config'
import products from '../products'
import ProductImage from '../components/ProductImage'
import Info from '../components/Info'
import { img, rp, wa } from '../utils'

const categories = ['Semua', ...new Set(products.map((p) => p.category))]

export default function Home({ onSelect }) {
  const [q, setQ] = useState('')
  const [cat, setCat] = useState('Semua')
  const list = products.filter((p) => (cat === 'Semua' || p.category === cat) && p.name.toLowerCase().includes(q.trim().toLowerCase()))
  const profile = img('profil')
  return (
    <>
      <header>
        {profile && <img className="avatar" src={profile} alt={`Foto profil ${config.name}`} />}
        <h1>{config.name}</h1>
        <p>{config.tagline}</p>
        <span className={config.isOpen ? 'status open' : 'status'}>● {config.isOpen ? 'TOKO BUKA' : 'TOKO TUTUP'}</span>
        <p className="welcome">{config.welcome}</p>
        <nav><a href="#katalog">Katalog</a><a href="#info">Pembayaran & garansi</a><a href={wa('Halo kak')} target="_blank" rel="noreferrer">Chat admin</a></nav>
      </header>
      <main>
        <section id="katalog">
          <input type="search" aria-label="Cari produk" placeholder="Cari aplikasi…" value={q} onChange={(e) => setQ(e.target.value)} />
          <div className="chips">{categories.map((c) => <button key={c} className={c === cat ? 'on' : ''} onClick={() => setCat(c)}>{c}</button>)}</div>
          <div className="grid">
            {list.map((p) => (
              <button className="card" key={p.id} onClick={() => onSelect(p)}>
                <ProductImage product={p} />
                <b>{p.name}</b>
                <small>mulai {rp(Math.min(...p.variants.flatMap((v) => v.items.map((i) => i[1]))))}</small>
                <span>Pilih paket</span>
              </button>
            ))}
          </div>
          {!list.length && <p className="empty">Produk tidak ditemukan. Coba kata lain atau pilih Semua.</p>}
        </section>
        <Info />
      </main>
    </>
  )
}

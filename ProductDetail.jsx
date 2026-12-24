import { useState } from 'react'
import Sheet from './Sheet'
import { rp, keyOf } from '../utils'

const Chips = ({ label, list, value, onPick }) => (
  <><h3>{label}</h3><div className="chips wrap">
    {list.map((x) => <button key={x} className={x === value ? 'on' : ''} onClick={() => onPick(x)}>{x}</button>)}
  </div></>
)

export default function ProductDetail({ product, onAdd, onClose }) {
  const devices = [...new Set(product.variants.map((v) => v.device).filter(Boolean))]
  const [device, setDevice] = useState(devices[0])
  const variants = product.variants.filter((v) => v.device === device)
  const [name, setName] = useState(variants[0].name)
  const v = variants.find((x) => x.name === name) || variants[0]
  const [duration, setDuration] = useState(v.items[0][0])
  const item = v.items.find((x) => x[0] === duration) || v.items[0]
  return (
    <Sheet title={product.name} onClose={onClose}>
      {device && <Chips label="Perangkat" list={devices} value={device} onPick={setDevice} />}
      <Chips label="Jenis paket" list={variants.map((x) => x.name)} value={v.name} onPick={setName} />
      <Chips label="Durasi" list={v.items.map((x) => x[0])} value={item[0]} onPick={setDuration} />
      {product.needsEmail && <p className="note">Email Canva wajib diisi saat checkout.</p>}
      <p className="total"><span>Harga</span><b>{rp(item[1])}</b></p>
      <button className="btn" onClick={() => onAdd(keyOf(product.id, v, item[0]))}>Masukkan ke keranjang</button>
    </Sheet>
  )
}

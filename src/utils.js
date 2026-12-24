import config from './config'
import products from './products'

// Gambar otomatis terbaca dari src/assets (nama file = id produk)
const files = import.meta.glob('./assets/**/*.{png,jpg,jpeg,webp,svg}', { eager: true, import: 'default' })
export const img = (path) => Object.entries(files).find(([k]) => k.replace(/\.\w+$/, '') === `./assets/${path}`)?.[1]

export const rp = (n) => 'Rp' + n.toLocaleString('id-ID')
export const wa = (text) => `https://wa.me/${config.whatsapp}?text=${encodeURIComponent(text)}`
export const keyOf = (id, v, duration) => [id, v.device || '', v.name, duration].join('|')

export function findItem(key) {
  const [id, device, name, duration] = key.split('|')
  const product = products.find((x) => x.id === id)
  const v = product?.variants.find((x) => (x.device || '') === device && x.name === name)
  const item = v?.items.find((x) => x[0] === duration)
  return item && { key, product, device, name, duration, price: item[1] }
}

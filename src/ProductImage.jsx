import { img } from '../utils'
export default function ProductImage({ product }) {
  const src = img(`products/${product.id}`)
  return src ? <img className="logo" src={src} alt={product.name} />
    : <span className="logo ph" aria-hidden="true">{product.name.slice(0, 2)}</span>
}

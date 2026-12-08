import { ShoppingBag, Heart } from 'lucide-react'
import { Link } from 'react-router-dom'
import ImageWithFallback from './ImageWithFallback'
import Button from './Button'
import { useCart } from '../hooks/useCart'

export default function ProductCard({ product }) {
  const { addItem } = useCart()
  return (
    <article className="product-card">
      <Link className="product-image-wrap" to={`/product/${product.id}`}>
        {product.bestseller && <span className="badge">Best seller</span>}
        <ImageWithFallback src={product.image} alt={product.name} className="product-image" />
      </Link>
      <button className="wishlist" aria-label={`Save ${product.name}`}><Heart size={18} /></button>
      <div className="product-copy">
        <p className="eyebrow">{product.category}</p>
        <Link to={`/product/${product.id}`}><h3>{product.name} Yogurt</h3></Link>
        <div className="product-bottom">
          <div><strong>KSh {product.prices['500ml']}</strong><small>500ml</small></div>
          <Button variant="icon" aria-label={`Add ${product.name} to cart`} onClick={() => addItem(product, '500ml')}><ShoppingBag size={18} /></Button>
        </div>
      </div>
    </article>
  )
}

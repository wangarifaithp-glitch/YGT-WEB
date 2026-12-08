import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { Minus, Plus, ArrowLeft, Truck, ShieldCheck } from 'lucide-react'
import { products } from '../data/products'
import ImageWithFallback from '../components/ImageWithFallback'
import Button from '../components/Button'
import { useCart } from '../hooks/useCart'

export default function ProductDetails() {
  const { id } = useParams()
  const product = products.find((item) => item.id === id)
  const [size, setSize] = useState('500ml')
  const [quantity, setQuantity] = useState(1)
  const { addItem } = useCart()
  if (!product) return <div className="empty-state"><h1>Product not found</h1><Link className="btn btn-primary" to="/shop">Return to shop</Link></div>

  return (
    <div className="detail-page">
      <Link className="back-link" to="/shop"><ArrowLeft size={16} /> Back to shop</Link>
      <div className="detail-grid">
        <div className="detail-image"><span className="detail-category">{product.category}</span><ImageWithFallback src={product.image} alt={product.name} /></div>
        <div className="detail-copy">
          <p className="eyebrow">{product.id}</p><h1>{product.name} Yogurt</h1>
          <p className="detail-description">{product.description}</p>
          <div className="availability"><span /> In stock · {product.stock} bottles available</div>
          <h3>Choose your size</h3>
          <div className="size-options">{product.availableSizes.map((item) => <button key={item} className={size === item ? 'active' : ''} onClick={() => setSize(item)}><strong>{item}</strong><span>KSh {product.prices[item]}</span></button>)}</div>
          <div className="purchase-row"><div className="quantity-control"><button onClick={() => setQuantity(Math.max(1, quantity - 1))}><Minus size={16} /></button><span>{quantity}</span><button onClick={() => setQuantity(quantity + 1)}><Plus size={16} /></button></div><strong className="detail-price">KSh {product.prices[size] * quantity}</strong></div>
          <Button className="wide" onClick={() => { addItem(product, size, quantity); window.location.href = '/cart' }}>Add to cart</Button>
          <div className="detail-benefits"><span><Truck /> Chilled delivery</span><span><ShieldCheck /> Quality guaranteed</span></div>
        </div>
      </div>
    </div>
  )
}

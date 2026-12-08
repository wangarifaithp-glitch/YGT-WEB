import { Link } from 'react-router-dom'
import { Minus, Plus, Trash2, ArrowRight, ShoppingBag } from 'lucide-react'
import { useCart } from '../hooks/useCart'
import { business } from '../config/business'
import ImageWithFallback from '../components/ImageWithFallback'

export default function Cart() {
  const { items, quantity, subtotal, updateQuantity, removeItem } = useCart()
  const delivery = subtotal === 0 || subtotal >= business.freeDeliveryMinimum ? 0 : business.deliveryFee
  if (!items.length) return <div className="empty-cart"><span><ShoppingBag /></span><h1>Your cart feels a little empty</h1><p>Discover a flavor you'll love and add it to your day.</p><Link className="btn btn-primary" to="/shop">Start shopping <ArrowRight size={18} /></Link></div>
  return (
    <div className="cart-page">
      <header className="cart-header"><p className="eyebrow">Your basket</p><h1>Shopping cart <span>({quantity})</span></h1></header>
      <div className="cart-layout">
        <div className="cart-items">{items.map((item) => (
          <article className="cart-item" key={item.key}>
            <ImageWithFallback src={item.image} alt={item.name} />
            <div className="cart-item-info"><p className="eyebrow">{item.size}{item.presentation ? ` · ${item.presentation}` : ''}</p><h3>{item.name} Yogurt</h3><strong>KSh {item.price}</strong></div>
            <div className="quantity-control"><button onClick={() => updateQuantity(item.key, item.quantity - 1)}><Minus size={15} /></button><span>{item.quantity}</span><button onClick={() => updateQuantity(item.key, item.quantity + 1)}><Plus size={15} /></button></div>
            <strong className="line-total">KSh {item.price * item.quantity}</strong>
            <button className="remove-btn" onClick={() => removeItem(item.key)} aria-label={`Remove ${item.name}`}><Trash2 size={18} /></button>
          </article>
        ))}<Link className="continue-link" to="/shop">← Continue shopping</Link></div>
        <aside className="order-summary"><h2>Order summary</h2><div><span>Subtotal</span><strong>KSh {subtotal}</strong></div><div><span>Delivery</span><strong>{delivery === 0 ? 'Free' : `KSh ${delivery}`}</strong></div>{subtotal < business.freeDeliveryMinimum && <p className="delivery-progress">Add KSh {business.freeDeliveryMinimum - subtotal} more for free delivery</p>}<div className="summary-total"><span>Total</span><strong>KSh {subtotal + delivery}</strong></div><Link className="btn btn-primary wide" to="/checkout">Proceed to checkout</Link></aside>
      </div>
    </div>
  )
}

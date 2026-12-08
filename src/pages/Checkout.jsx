import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { CreditCard, Landmark, Banknote, Smartphone } from 'lucide-react'
import { useCart } from '../hooks/useCart'
import { business } from '../config/business'

export default function Checkout() {
  const { items, subtotal, clearCart } = useCart()
  const navigate = useNavigate()
  const [payment, setPayment] = useState('')
  const [discount, setDiscount] = useState('')
  const [errors, setErrors] = useState({})
  const delivery = subtotal >= business.freeDeliveryMinimum ? 0 : business.deliveryFee
  const discountValue = discount.trim().toUpperCase() === 'YUMBERRY15' ? Math.round(subtotal * 0.15) : 0
  const total = subtotal + delivery - discountValue

  if (!items.length) return <div className="empty-cart"><h1>Nothing to checkout</h1><Link className="btn btn-primary" to="/shop">Browse products</Link></div>
  const submit = (event) => {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const required = ['name','email','phone','address','county','town']
    const next = {}
    required.forEach((field) => { if (!String(data.get(field) || '').trim()) next[field] = 'This field is required' })
    if (!payment) next.payment = 'Choose a payment method'
    if (!/^.+@.+\..+$/.test(String(data.get('email') || ''))) next.email = 'Enter a valid email address'
    setErrors(next)
    if (Object.keys(next).length) return
    const orderRef = `YGT-${Math.random().toString(36).slice(2, 8).toUpperCase()}`
    sessionStorage.setItem('yumberry-last-order', JSON.stringify({ orderRef, items, subtotal, delivery, discountValue, total, payment, name: data.get('name') }))
    clearCart()
    navigate(`/confirmation/${orderRef}`)
  }

  return (
    <div className="checkout-page">
      <header><p className="eyebrow">Secure checkout</p><h1>Complete your order</h1></header>
      <form className="checkout-layout" onSubmit={submit} noValidate>
        <div className="checkout-form">
          <section><h2>1. Delivery details</h2><div className="form-grid"><label>Full name<input name="name" placeholder="e.g. Amina Kamau" />{errors.name && <small>{errors.name}</small>}</label><label>Email address<input name="email" type="email" placeholder="amina@example.com" />{errors.email && <small>{errors.email}</small>}</label><label>Phone number<input name="phone" placeholder="+254 7..." />{errors.phone && <small>{errors.phone}</small>}</label><label>County<select name="county" defaultValue=""><option value="" disabled>Select county</option><option>Nairobi</option><option>Mombasa</option><option>Kiambu</option><option>Nakuru</option><option>Kisumu</option></select>{errors.county && <small>{errors.county}</small>}</label><label>Town / area<input name="town" placeholder="e.g. Westlands" />{errors.town && <small>{errors.town}</small>}</label><label className="full">Delivery address<input name="address" placeholder="Building, street and apartment" />{errors.address && <small>{errors.address}</small>}</label><label className="full">Delivery instructions<textarea name="instructions" placeholder="Gate code, landmark or preferred time" /></label></div></section>
          <section><h2>2. Payment method</h2><p className="payment-note">Choose how you would like to pay. This demo does not process real payments.</p><div className="payment-grid">{[
            ['mpesa','M-Pesa',Smartphone],['visa','Visa',CreditCard],['mastercard','Mastercard',CreditCard],['bank','Bank transfer',Landmark],['cod','Cash on delivery',Banknote]
          ].map(([value,label,Icon]) => <label key={value} className={payment === value ? 'selected' : ''}><input type="radio" name="payment" checked={payment === value} onChange={() => setPayment(value)} /><Icon /><span>{label}</span></label>)}</div>{errors.payment && <small className="form-error">{errors.payment}</small>}</section>
        </div>
        <aside className="checkout-summary"><h2>Order summary</h2><div className="summary-items">{items.map((item) => <div key={item.key}><span><b>{item.quantity}×</b> {item.name}<small>{item.size}</small></span><strong>KSh {item.price * item.quantity}</strong></div>)}</div><label className="discount"><span>Discount code</span><div><input value={discount} onChange={(event) => setDiscount(event.target.value)} placeholder="Try YUMBERRY15" /><button type="button" onClick={() => setDiscount(discount)}>Apply</button></div></label><div className="totals"><div><span>Subtotal</span><strong>KSh {subtotal}</strong></div><div><span>Delivery</span><strong>{delivery ? `KSh ${delivery}` : 'Free'}</strong></div>{discountValue > 0 && <div><span>Discount</span><strong>-KSh {discountValue}</strong></div>}<div className="summary-total"><span>Total</span><strong>KSh {total}</strong></div></div><button className="btn btn-primary wide" type="submit">Place order</button><p className="pending-label">Payment status: Pending confirmation</p></aside>
      </form>
    </div>
  )
}

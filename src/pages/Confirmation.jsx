import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { Check } from 'lucide-react'

export default function Confirmation() {
  const { orderRef } = useParams()
  const [order, setOrder] = useState(null)
  useEffect(() => {
    try { setOrder(JSON.parse(sessionStorage.getItem('yumberry-last-order'))) } catch { setOrder(null) }
  }, [])
  return (
    <div className="confirmation-page"><div className="confirmation-icon"><Check /></div><p className="eyebrow">Order received</p><h1>Thank you{order?.name ? `, ${order.name}` : ''}!</h1><p>Your yogurt run is now being prepared.</p><div className="confirmation-card"><div><span>Order reference</span><strong>{orderRef}</strong></div><div><span>Payment</span><strong>{order?.payment || 'Pending'}</strong></div><div><span>Status</span><strong className="status-pending">Pending confirmation</strong></div>{order && <><hr /><div><span>Order total</span><strong>KSh {order.total}</strong></div><ul>{order.items.map((item) => <li key={item.key}>{item.quantity}× {item.name} <span>{item.size}</span></li>)}</ul></>}</div><div className="confirmation-actions"><Link className="btn btn-primary" to="/account/orders">View order</Link><Link className="btn btn-secondary" to="/shop">Continue shopping</Link></div></div>
  )
}

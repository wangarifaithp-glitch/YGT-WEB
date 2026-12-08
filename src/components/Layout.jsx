import { useState } from 'react'
import { Outlet, Link, NavLink, useLocation } from 'react-router-dom'
import { Search, UserRound, ShoppingBag, Menu, X, Camera, Globe2, Music2 } from 'lucide-react'
import { business } from '../config/business'
import { useCart } from '../hooks/useCart'

export default function Layout() {
  const [open, setOpen] = useState(false)
  const [search, setSearch] = useState('')
  const { quantity } = useCart()
  const { pathname } = useLocation()
  const close = () => setOpen(false)
  return (
    <div className={pathname === '/' ? 'site-shell homepage-shell' : 'site-shell'}>
      <div className="announcement">Freshly churned happiness — Free delivery on orders above KSh {business.freeDeliveryMinimum}</div>
      <header className="header">
        <Link className="brand" to="/" onClick={close}><span>Y</span>Yumberry</Link>
        <nav className={open ? 'nav open' : 'nav'} aria-label="Main navigation">
          <NavLink to="/" onClick={close}>Home</NavLink>
          <NavLink to="/shop" onClick={close}>Shop</NavLink>
          <NavLink to="/explore" onClick={close}>Explore</NavLink>
          <NavLink to="/shop?category=all" onClick={close}>Categories</NavLink>
          <a href="/#about" onClick={close}>About</a>
          <a href="/#contact" onClick={close}>Contact</a>
        </nav>
        <div className="header-actions">
          <form className="search" onSubmit={(event) => { event.preventDefault(); if (search.trim()) window.location.href = `/shop?q=${encodeURIComponent(search.trim())}` }}>
            <Search size={18} /><input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search flavors" aria-label="Search flavors" />
          </form>
          <Link className="icon-link" to="/account" aria-label="Account"><UserRound size={20} /></Link>
          <Link className="icon-link cart-link" to="/cart" aria-label="Cart"><ShoppingBag size={20} /><span>{quantity}</span></Link>
          <button className="menu-btn" onClick={() => setOpen(!open)} aria-label="Toggle menu">{open ? <X /> : <Menu />}</button>
        </div>
      </header>
      <main><Outlet /></main>
      <footer id="contact">
        <div className="footer-grid">
          <div><Link className="brand footer-brand" to="/"><span>Y</span>Yumberry</Link><p>Creamy, fresh yogurt crafted with care for happier everyday moments.</p></div>
          <div><h4>Explore</h4><Link to="/shop">All products</Link><Link to="/shop?category=classic">Classic fruity</Link><Link to="/shop?category=premium">Premium blends</Link></div>
          <div><h4>Help</h4><Link to="/account/orders">Order tracking</Link><a href="#delivery">Delivery information</a><a href="#returns">Returns & refunds</a></div>
          <div><h4>Contact</h4><p>{business.phone}</p><p>{business.email}</p><div className="socials"><Camera /><Globe2 /><Music2 /></div></div>
        </div>
        <div className="footer-bottom"><span>© 2026 Yumberry. All rights reserved.</span><span>VISA · Mastercard · M-Pesa</span></div>
      </footer>
    </div>
  )
}

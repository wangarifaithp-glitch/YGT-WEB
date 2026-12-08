import { useState } from 'react'
import { Routes, Route, NavLink, Link } from 'react-router-dom'
import { UserRound, Package, MapPin, Heart, LogOut, KeyRound, Eye, EyeOff } from 'lucide-react'

function Login() {
  const [show, setShow] = useState(false)
  const [error, setError] = useState('')
  const submit = (event) => { event.preventDefault(); const data = new FormData(event.currentTarget); if (!data.get('email') || !data.get('password')) setError('Email and password are required.') }
  return <div className="auth-card"><p className="eyebrow">Welcome back</p><h1>Sign in</h1>{error && <div className="form-error">{error}</div>}<form onSubmit={submit} noValidate><label>Email address<input name="email" type="email" placeholder="you@example.com" /></label><label>Password<div className="password"><input name="password" type={show ? 'text' : 'password'} placeholder="••••••••" /><button type="button" onClick={() => setShow(!show)}>{show ? <EyeOff /> : <Eye />}</button></div></label><Link className="forgot" to="/account/forgot">Forgot password?</Link><button className="btn btn-primary wide" type="submit">Sign in</button></form><p>New to Yumberry? <Link to="/account/register">Create account</Link></p></div>
}
function Register() { return <div className="auth-card"><p className="eyebrow">Join Yumberry</p><h1>Create account</h1><form><label>Full name<input required placeholder="Amina Kamau" /></label><label>Email address<input type="email" required placeholder="you@example.com" /></label><label>Password<input type="password" required minLength="8" placeholder="At least 8 characters" /></label><button className="btn btn-primary wide">Create account</button></form><p>Already have an account? <Link to="/account">Sign in</Link></p></div> }
function Forgot() { return <div className="auth-card"><span className="auth-icon"><KeyRound /></span><p className="eyebrow">Password reset</p><h1>Forgot your password?</h1><p>Enter your email and we'll prepare a reset link.</p><form><label>Email address<input type="email" required placeholder="you@example.com" /></label><button className="btn btn-primary wide">Send reset link</button></form><Link className="forgot" to="/account">← Back to sign in</Link></div> }

function Dashboard() {
  return (
    <div className="account-page">
      <aside className="account-nav"><div className="account-user"><span><UserRound /></span><div><strong>Amina Kamau</strong><small>amina@example.com</small></div></div><NavLink to="/account/profile"><UserRound />Profile</NavLink><NavLink to="/account/orders"><Package />Orders</NavLink><NavLink to="/account/addresses"><MapPin />Addresses</NavLink><NavLink to="/account/wishlist"><Heart />Wishlist</NavLink><button><LogOut />Logout</button></aside>
      <section className="account-content">
        <Routes><Route path="profile" element={<Profile />} /><Route path="orders" element={<Orders />} /><Route path="addresses" element={<Addresses />} /><Route path="wishlist" element={<Wishlist />} /><Route index element={<Profile />} /></Routes>
      </section>
    </div>
  )
}
function Profile() { return <><header className="account-heading"><div><p className="eyebrow">Personal details</p><h1>Your profile</h1></div></header><form className="profile-form"><label>Full name<input defaultValue="Amina Kamau" /></label><label>Email address<input defaultValue="amina@example.com" type="email" /></label><label>Phone number<input defaultValue="+254 700 123 456" /></label><button type="button" className="btn btn-primary">Save changes</button></form></> }
function Orders() { return <><header className="account-heading"><div><p className="eyebrow">Purchase history</p><h1>Your orders</h1></div></header><div className="empty-inline"><Package /><h3>No orders yet</h3><p>When you place an order, it will appear here for easy tracking.</p><Link className="btn btn-primary" to="/shop">Shop yogurt</Link></div></> }
function Addresses() { return <><header className="account-heading"><div><p className="eyebrow">Delivery locations</p><h1>Saved addresses</h1></div><button className="btn btn-secondary">Add address</button></header><div className="empty-inline"><MapPin /><h3>No saved addresses</h3><p>Add a delivery address for a faster checkout.</p></div></> }
function Wishlist() { return <><header className="account-heading"><div><p className="eyebrow">Saved for later</p><h1>Wishlist</h1></div></header><div className="empty-inline"><Heart /><h3>Your wishlist is empty</h3><p>Tap the heart on a product to save it here.</p><Link className="btn btn-primary" to="/shop">Explore flavours</Link></div></> }

export default function Account() {
  return <Routes><Route path="/" element={<Login />} /><Route path="/register" element={<Register />} /><Route path="/forgot" element={<Forgot />} /><Route path="/*" element={<Dashboard />} /></Routes>
}

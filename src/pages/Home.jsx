import { ArrowRight, Leaf, Milk, ShieldCheck, Truck } from 'lucide-react'
import { Link } from 'react-router-dom'
import { products } from '../data/products'
import { categories } from '../data/categories'
import ProductCard from '../components/ProductCard'
import ImageWithFallback from '../components/ImageWithFallback'
import Button from '../components/Button'

export default function Home() {
  const featured = products.filter((product) => product.featured).slice(0, 4)
  const bestsellers = products.filter((product) => product.bestseller).slice(0, 4)
  return (
    <>
      <section className="hero-section">
        <div className="hero-copy">
          <p className="hero-kicker"><span /> Made fresh in Kenya</p>
          <h1>Deliciously smooth.<br /><em>Simply joyful.</em></h1>
          <p>Real fruit, cultured goodness and a creamy finish in every spoonful. Meet the yogurt you'll look forward to.</p>
          <div className="hero-actions"><Link className="btn btn-primary" to="/shop">Shop now <ArrowRight size={18} /></Link><Link className="text-link" to="/shop?category=classic">Explore flavours</Link></div>
        </div>
        <div className="hero-visual">
          <div className="berry berry-one" /><div className="berry berry-two" /><div className="berry berry-three" />
          <div className="hero-bowl"><ImageWithFallback src="/images/strawberry-yogurt.jpg" alt="Creamy strawberry yogurt" /></div>
          <div className="fresh-note"><Leaf size={18} /><span><strong>100% fresh</strong> No artificial colours</span></div>
        </div>
      </section>

      <section className="section">
        <div className="section-heading"><div><p className="eyebrow">Find your favourite</p><h2>Featured flavours</h2></div><Link className="view-link" to="/shop">View all <ArrowRight size={16} /></Link></div>
        <div className="product-grid">{featured.map((product) => <ProductCard key={product.id} product={product} />)}</div>
      </section>

      <section className="section category-section">
        <div className="section-heading centered"><div><p className="eyebrow">Browse the collection</p><h2>Something for every mood</h2></div></div>
        <div className="category-grid">{categories.map((category) => (
          <Link className="category-card" key={category.id} to={`/shop?category=${category.id}`} style={{ '--category-color': category.color }}>
            <span className="category-icon">{category.icon}</span><div><h3>{category.name}</h3><p>{category.description}</p></div><ArrowRight size={18} />
          </Link>
        ))}</div>
      </section>

      <section className="section best-section">
        <div className="section-heading"><div><p className="eyebrow">Loved by you</p><h2>Best sellers</h2></div><Link className="view-link" to="/shop">Shop best sellers <ArrowRight size={16} /></Link></div>
        <div className="product-grid">{bestsellers.map((product) => <ProductCard key={product.id} product={product} />)}</div>
      </section>

      <section className="offer-section">
        <div><p className="eyebrow">A little everyday treat</p><h2>Save 15% on your mix</h2><p>Choose any 6 bottles and enjoy a sweeter checkout.</p><Link className="btn btn-light" to="/shop">Build a mix <ArrowRight size={18} /></Link></div>
        <div className="offer-art"><span>15%</span><small>OFF</small></div>
      </section>

      <section className="section trust-section" id="about">
        <div className="section-heading centered"><div><p className="eyebrow">Why Yumberry</p><h2>Goodness you can taste</h2></div></div>
        <div className="trust-grid">
          <div><span><Milk /></span><h3>Real ingredients</h3><p>Carefully sourced fruit and honest, wholesome ingredients.</p></div>
          <div><span><Leaf /></span><h3>Freshly prepared</h3><p>Small-batch yogurt made to preserve flavor and freshness.</p></div>
          <div><span><ShieldCheck /></span><h3>Quality checked</h3><p>Thoughtful quality control from production to your door.</p></div>
          <div><span><Truck /></span><h3>Delivered chilled</h3><p>Reliable local delivery that keeps every bottle delicious.</p></div>
        </div>
      </section>

      <section className="fresh-section">
        <div className="fresh-image"><ImageWithFallback src="/images/berry-yogurt-bowl.jpg" alt="Fresh berry yogurt preparation" /></div>
        <div><p className="eyebrow">From our kitchen</p><h2>Freshness in every spoonful</h2><p>Our yogurt is gently cultured and delivered in small batches, keeping the texture creamy and the fruit flavor naturally vibrant.</p><ul><li><span>✓</span> Responsibly sourced dairy</li><li><span>✓</span> No artificial preservatives</li><li><span>✓</span> Chilled delivery across Nairobi</li></ul></div>
      </section>

      <section className="section testimonial-section">
        <p className="eyebrow">Yumberry love</p><h2>Made for everyday smiles</h2>
        <div className="testimonial-grid">
          {[['“The mango is genuinely delicious — creamy, fresh and not too sweet.”','Amina K.','Westlands'],['“My kids ask for strawberry yogurt every week. Delivery is always on time.”','Brian M.','Kilimani'],['“The mixed berry has become my morning ritual. Beautiful flavor and texture.”','Njeri W.','Karen']].map(([quote,name,area]) => (
            <blockquote key={name}><div className="stars">★★★★★</div><p>{quote}</p><footer><span>{name[0]}</span><div><strong>{name}</strong><small>{area}</small></div></footer></blockquote>
          ))}
        </div>
      </section>

      <section className="newsletter">
        <div><p className="eyebrow">The fresh list</p><h2>Good news, delivered</h2><p>Fresh launches, sweet offers and yogurt inspiration.</p></div>
        <form onSubmit={(event) => event.preventDefault()}><input type="email" required placeholder="Email address" /><button type="submit">Subscribe <ArrowRight size={16} /></button></form>
      </section>
    </>
  )
}

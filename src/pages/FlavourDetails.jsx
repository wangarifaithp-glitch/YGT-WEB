import { useMemo, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, Minus, Plus, ShoppingBag, X, ChevronLeft, ChevronRight, Heart } from 'lucide-react'
import { products } from '../data/products'
import { getSamplesForFlavour } from '../data/flavourSamples'
import { useCart } from '../hooks/useCart'
import ImageWithFallback from '../components/ImageWithFallback'
import Button from '../components/Button'

export default function FlavourDetails() {
  const { id } = useParams()
  const product = products.find((item) => item.id === id)
  const samples = useMemo(() => product ? getSamplesForFlavour(product.id) : [], [product])
  const [selectedSample, setSelectedSample] = useState(samples[0] || null)
  const [size, setSize] = useState('500ml')
  const [quantity, setQuantity] = useState(1)
  const [galleryIndex, setGalleryIndex] = useState(null)
  const { addItem } = useCart()

  if (!product) return <div className="empty-state"><h1>Flavour not found</h1><Link className="btn btn-primary" to="/explore">Explore flavours</Link></div>
  const openGallery = (index) => setGalleryIndex(index)
  const moveGallery = (direction) => setGalleryIndex((current) => (current + direction + samples.length) % samples.length)
  const addSelected = () => addItem(product, size, quantity, selectedSample)

  return (
    <div className="flavour-detail-page">
      <Link className="back-link" to="/explore"><ArrowLeft size={16} /> Back to flavour explorer</Link>
      <div className="flavour-detail-grid">
        <div className="flavour-gallery">
          <div className="gallery-main"><span className="gallery-category">{product.category}</span><ImageWithFallback src={selectedSample?.image || product.image} alt={`${product.name} ${selectedSample?.presentation || 'yogurt'}`} /><button className="gallery-heart" aria-label="Save flavour"><Heart /></button></div>
          <div className="gallery-thumbs">{samples.map((sample, index) => <button key={sample.id} className={selectedSample?.id === sample.id ? 'active' : ''} onClick={() => { setSelectedSample(sample); openGallery(index) }}><ImageWithFallback src={sample.image} alt={sample.name} /></button>)}</div>
        </div>

        <aside className="flavour-purchase">
          <p className="eyebrow">{product.category}</p>
          <h1>{product.name} Yogurt</h1>
          <div className="detail-rating"><span>★★★★★</span><small>4.8 · 120+ reviews</small></div>
          <p className="flavour-description">{product.description}</p>
          <div className="availability"><span /> {product.available ? `In stock · ${product.stock} bottles available` : 'Currently unavailable'}</div>

          <h3>Presentation</h3>
          <div className="presentation-select"><select value={selectedSample?.id || ''} onChange={(event) => setSelectedSample(samples.find((sample) => sample.id === event.target.value))}>{samples.map((sample) => <option value={sample.id} key={sample.id}>{sample.presentation}</option>)}</select></div>

          <h3>Choose size</h3>
          <div className="size-options">{product.availableSizes.map((item) => <button key={item} className={size === item ? 'active' : ''} onClick={() => setSize(item)}><strong>{item}</strong><span>KSh {product.prices[item]}</span></button>)}</div>

          <div className="flavour-buy-row"><div className="quantity-control"><button onClick={() => setQuantity(Math.max(1, quantity - 1))} aria-label="Decrease quantity"><Minus size={16} /></button><span>{quantity}</span><button onClick={() => setQuantity(quantity + 1)} aria-label="Increase quantity"><Plus size={16} /></button></div><strong>KSh {product.prices[size] * quantity}</strong></div>
          <Button className="wide" onClick={addSelected}><ShoppingBag size={18} /> Add selected to cart</Button>
          <Link className="view-cart-link" to="/cart">View cart</Link>

          <div className="ingredients-box"><h3>Ingredients</h3><p>{product.name} flavour, fresh cultured milk, natural fruit ingredients, starter culture and minimal sweetener.</p></div>
        </aside>
      </div>

      {galleryIndex !== null && <div className="lightbox" role="dialog" aria-modal="true" onClick={() => setGalleryIndex(null)}><button className="lightbox-close" onClick={() => setGalleryIndex(null)} aria-label="Close gallery"><X /></button><button className="lightbox-arrow left" onClick={(event) => { event.stopPropagation(); moveGallery(-1) }} aria-label="Previous image"><ChevronLeft /></button><div className="lightbox-image" onClick={(event) => event.stopPropagation()}><ImageWithFallback src={samples[galleryIndex].image} alt={samples[galleryIndex].name} /><h3>{samples[galleryIndex].name}</h3><p>{samples[galleryIndex].description}</p><button className="btn btn-primary" onClick={() => { setSelectedSample(samples[galleryIndex]); setGalleryIndex(null) }}>Select this presentation</button></div><button className="lightbox-arrow right" onClick={(event) => { event.stopPropagation(); moveGallery(1) }} aria-label="Next image"><ChevronRight /></button></div>}
    </div>
  )
}

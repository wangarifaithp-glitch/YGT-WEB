import { useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { SlidersHorizontal } from 'lucide-react'
import { products } from '../data/products'
import { categories } from '../data/categories'
import ProductCard from '../components/ProductCard'

export default function Shop() {
  const [params] = useSearchParams()
  const initialCategory = params.get('category') || 'all'
  const [category, setCategory] = useState(initialCategory)
  const [query, setQuery] = useState(params.get('q') || '')
  const [size, setSize] = useState('all')
  const [sort, setSort] = useState('featured')

  const filtered = useMemo(() => {
    let result = products.filter((product) =>
      (category === 'all' || product.categoryId === category) &&
      product.name.toLowerCase().includes(query.toLowerCase()) &&
      (size === 'all' || product.availableSizes.includes(size))
    )
    if (sort === 'price-low') result = [...result].sort((a, b) => a.prices['250ml'] - b.prices['250ml'])
    if (sort === 'price-high') result = [...result].sort((a, b) => b.prices['250ml'] - a.prices['250ml'])
    if (sort === 'name') result = [...result].sort((a, b) => a.name.localeCompare(b.name))
    if (sort === 'popular') result = [...result].sort((a, b) => b.popularity - a.popularity)
    return result
  }, [category, query, size, sort])

  return (
    <div className="shop-page">
      <header className="shop-header">
        <div className="page-header-art" aria-hidden="true">
          <img src="/images/page-headers/mixed-berry-bowl.jpg" alt="" />
          <img src="/images/page-headers/cookies-and-cream-bowl.jpg" alt="" />
        </div>
        <p className="eyebrow">The full collection</p><h1>Find your fresh favourite</h1><p>{products.length} creamy flavours, three sizes and plenty of reasons to come back.</p>
      </header>
      <div className="shop-layout">
        <aside className="filters">
          <div className="filter-title"><SlidersHorizontal size={18} /><strong>Filters</strong></div>
          <label>Search<input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Flavour name" /></label>
          <fieldset><legend>Category</legend>          <button className={category === 'all' ? 'active' : ''} onClick={() => setCategory('all')}>All yogurts <span>{products.length}</span></button>{categories.map((item) => <button key={item.id} className={category === item.id ? 'active' : ''} onClick={() => setCategory(item.id)}>{item.name}<span>{products.filter((p) => p.categoryId === item.id).length}</span></button>)}</fieldset>
          <fieldset><legend>Bottle size</legend>{['all','250ml','500ml','1 litre'].map((item) => <label className="check-row" key={item}><input type="radio" name="size" checked={size === item} onChange={() => setSize(item)} />{item === 'all' ? 'All sizes' : item}</label>)}</fieldset>
        </aside>
        <section className="catalogue">
          <div className="catalogue-toolbar"><span>{filtered.length} products</span><label>Sort by<select value={sort} onChange={(event) => setSort(event.target.value)}><option value="featured">Featured</option><option value="popular">Popularity</option><option value="price-low">Price: low to high</option><option value="price-high">Price: high to low</option><option value="name">Name</option></select></label></div>
          {filtered.length ? <div className="product-grid shop-grid">{filtered.map((product) => <ProductCard key={product.id} product={product} />)}</div> : <div className="empty-state"><h2>No yogurt found</h2><p>Try another flavour or clear your filters.</p><button className="btn btn-primary" onClick={() => { setCategory('all'); setQuery(''); setSize('all') }}>Clear filters</button></div>}
        </section>
      </div>
    </div>
  )
}

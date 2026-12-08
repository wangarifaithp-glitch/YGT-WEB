import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { Search, SlidersHorizontal, X } from 'lucide-react'
import { products } from '../data/products'
import { categories } from '../data/categories'
import { flavourSamples, presentationOptions } from '../data/flavourSamples'
import ImageWithFallback from '../components/ImageWithFallback'

export default function Explore() {
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('all')
  const [presentation, setPresentation] = useState('all')
  const [sort, setSort] = useState('featured')

  const filtered = useMemo(() => {
    const needle = query.trim().toLowerCase()
    let result = products.filter((product) => {
      const categoryName = categories.find((item) => item.id === product.categoryId)?.name || ''
      const matchesText = !needle || `${product.name} ${product.category} ${categoryName} ${product.description}`.toLowerCase().includes(needle)
      const matchesCategory = category === 'all' || product.categoryId === category
      const matchesPresentation = presentation === 'all' || flavourSamples.some((sample) =>
        sample.flavourId === product.id && sample.presentation === presentation)
      return matchesText && matchesCategory && matchesPresentation
    })
    if (sort === 'price-low') result = [...result].sort((a, b) => a.prices['250ml'] - b.prices['250ml'])
    if (sort === 'price-high') result = [...result].sort((a, b) => b.prices['250ml'] - a.prices['250ml'])
    if (sort === 'popular') result = [...result].sort((a, b) => b.popularity - a.popularity)
    if (sort === 'name') result = [...result].sort((a, b) => a.name.localeCompare(b.name))
    return result
  }, [query, category, presentation, sort])

  const clearFilters = () => {
    setQuery('')
    setCategory('all')
    setPresentation('all')
    setSort('featured')
  }

  return (
    <div className="explore-page">
      <header className="explore-header">
        <div className="page-header-art" aria-hidden="true">
          <img src="/images/page-headers/mixed-berry-bowl.jpg" alt="" />
          <img src="/images/page-headers/cookies-and-cream-bowl.jpg" alt="" />
        </div>
        <p className="eyebrow">Your perfect spoonful</p>
        <h1>Explore Our Flavours</h1>
        <p>Find your favourite yogurt, then choose the presentation that suits your moment.</p>
        <div className="explore-search"><Search size={20} /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search flavours, categories or descriptions..." aria-label="Search flavours" />{query && <button onClick={() => setQuery('')} aria-label="Clear search"><X size={17} /></button>}</div>
      </header>

      <div className="explore-tools">
        <div className="category-tabs">
          <button className={category === 'all' ? 'active' : ''} onClick={() => setCategory('all')}>All <span>{products.length}</span></button>
          {categories.map((item) => <button key={item.id} className={category === item.id ? 'active' : ''} onClick={() => setCategory(item.id)}>{item.name}</button>)}
        </div>
        <div className="explore-filters">
          <label><SlidersHorizontal size={16} /><select value={presentation} onChange={(event) => setPresentation(event.target.value)}><option value="all">All presentations</option>{presentationOptions.map((item) => <option key={item}>{item}</option>)}</select></label>
          <label><span>Sort</span><select value={sort} onChange={(event) => setSort(event.target.value)}><option value="featured">Featured</option><option value="popular">Popular flavours</option><option value="price-low">Price: low to high</option><option value="price-high">Price: high to low</option><option value="name">Name</option></select></label>
          {(query || category !== 'all' || presentation !== 'all' || sort !== 'featured') && <button className="clear-filters" onClick={clearFilters}>Clear filters</button>}
        </div>
      </div>

      <section className="explore-results">
        <div className="explore-count"><strong>{filtered.length}</strong> flavours found</div>
        {filtered.length ? <div className="flavour-grid">{filtered.map((product) => {
          const samples = flavourSamples.filter((sample) => sample.flavourId === product.id)
          return (
            <article className="flavour-card" key={product.id}>
              <Link className="flavour-image" to={`/flavour/${product.id}`}>
                {product.bestseller && <span className="flavour-badge">Popular</span>}
                <ImageWithFallback src={samples[5]?.image || product.image} alt={`${product.name} yogurt samples`} />
              </Link>
              <div className="flavour-copy"><p>{product.category}</p><h2>{product.name}</h2><div><strong>KSh {product.prices['250ml']} <small>- {product.prices['1 litre']}</small></strong><Link to={`/flavour/${product.id}`}>View details →</Link></div></div>
            </article>
          )
        })}</div> : <div className="empty-state"><h2>No flavours found</h2><p>Try a broader search or clear your filters.</p><button className="btn btn-primary" onClick={clearFilters}>Clear filters</button></div>}
      </section>
    </div>
  )
}

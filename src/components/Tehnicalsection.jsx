import React, { useState, useEffect } from 'react'
import { assets } from '../assets/assets'
import { useTheme } from '../Themecontext'
import './Trendsection.css'

export default function Tehnicalsection() {
  const [product, setProduct] = useState([])
  const [loading, setLoading] = useState('true')
  const [add, setAdd] = useState(() => new Set())  
  const [err, setErr] = useState(null)
  const { getIcon } = useTheme()

 const choosenFavorite = (id) => {
    setAdd((prev) => {
      const next = new Set(prev)
      if (next.has(id)) {
        next.delete(id)
      } else {
        next.add(id)
      }
      return next
    })
  }
    const ALLOWED_CATEGORIES = new Set([
      'smartphones',
      'laptops',
      'tablets',
      'mobile-accessories',
    ])

  useEffect (() => {
      fetch ('https://dummyjson.com/products?limit=0')
      .then((res) =>{
        if(!res.ok) throw new Error ('Error loading data');
          return res.json();
      })
      .then((data) => {
        const filtered = data.products.filter((item) =>
        ALLOWED_CATEGORIES.has(item.category))

     
      const seen = new Set();
      const openCategory = filtered.filter((item) => {
        if (seen.has(item.category)) return false;
        seen.add(item.category);
        return true;
  })

      setProduct(openCategory);
      setLoading(false);
      })

      .catch((err) => {
        setErr('Error loading data')
        setLoading(false);
      })

  }, [])

  if (loading) {
    return (
      <section className="trend-section">
        <div className="trend-header">
          <h1 className="trend-title">
            Trending now<span className="trend-title-dot">.</span>
          </h1>
        </div>
        <div className="trend-grid">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="trend-skeleton-card">
              <div className="trend-skeleton-img" />
              <div className="trend-skeleton-line short" />
              <div className="trend-skeleton-line medium" />
              <div className="trend-skeleton-line short" />
            </div>
          ))}
        </div>
      </section>
    )
  }

  if (err) return <p className="trend-status">Error: {err}</p>

  return (
    <section className="trend-section">
      <div className="trend-header">
        <h1 className="trend-title">
          Trending now
        </h1>
        <a href="/shop" className="trend-explore">
          Explore all
        </a>
      </div>

      <div className="trend-grid">
        {product.map((item) => {
          const isFavorite = add.has(item.id)
          const discount = Math.round(item.discountPercentage || 0)
          const hasDiscount = discount >= 5
          const oldPrice = hasDiscount
            ? (item.price / (1 - item.discountPercentage / 100)).toFixed(2)
            : null
          const categoryLabel = item.category.replace(/-/g, ' ')
          const metaLabel = item.brand
            ? `${item.brand} / ${categoryLabel}`
            : categoryLabel

          return (
            <article key={item.id} className="trend-card">
              <div className="trend-image-wrap">
                {hasDiscount && (
                  <span className="trend-badge">-{discount}%</span>
                )}
                <button
                  type="button"
                  className="trend-like-btn"
                  aria-pressed={add.has(item.id)}
                  aria-label={`Add ${item.title} to wishlist`}
                  onClick={() => choosenFavorite(item.id)}
                >
              <img
                src={add.has(item.id) ? assets.heart_active : assets.like_light}
                alt=""
                className="trend-like-icon"
              />
              </button>
                <img
                  src={item.thumbnail}
                  alt={item.title}
                  className="trend-image"
                  loading="lazy"
                />
              </div>

              <div className="trend-body">
                <div className="trend-meta">
                  <span className="trend-category">{metaLabel}</span>
                  {item.rating != null && (
                    <span className="trend-rating">
                      <span className="trend-rating-star" aria-hidden="true">★</span>
                      {item.rating.toFixed(1)}
                    </span>
                  )}
                </div>

                <h3 className="trend-card-title">{item.title}</h3>

                <div className="trend-footer">
                  <div className="trend-prices">
                    <span className="trend-price">${item.price.toFixed(2)}</span>
                    {oldPrice && (
                      <span className="trend-price-old">${oldPrice}</span>
                    )}
                  </div>
                  <button
                    type="button"
                    className="trend-add-btn"
                    aria-label={`Add ${item.title} to cart`}
                  >
                    <img
                      src={getIcon('addtocart')}
                      alt=""
                      className="trend-add-icon"
                    />
                  </button>
                </div>
              </div>
            </article>
          )
        })}
      </div>
    </section>
  )
}  
import React from 'react'
import { Link } from 'react-router-dom'
import { assets } from '../assets/assets'
import './Fashion.css'

export default function Fashionsection() {
  return (
    <section className="fashion-section">
      <div className="fashion-banner">
        <div className="fashion-content">
          <h1 className="fashion-title">Out of office.</h1>
          <p className="fashion-description">
            Pack light. Move freely. An edit for the space between work and
            wherever you go next.
          </p>
          <Link to="/shop" className="fashion-cta">
            Shop travel essentials
            <span className="fashion-cta-arrow" aria-hidden="true">→</span>
          </Link>
        </div>

        <div className="fashion-media">
          <img
            src={assets.fashion}
            alt="fashion-baner"
            className="fashion-image"
            loading="lazy"
          />
        </div>
      </div>
    </section>
  )
}

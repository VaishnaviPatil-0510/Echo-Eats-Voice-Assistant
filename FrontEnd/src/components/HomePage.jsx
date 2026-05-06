import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import './CSS/Hero.css';
import ItemsPage from './ItemsPage';

const PARTICLES = ['🍕', '🍔', '🍟', '🌮', '🍩', '🥗', '🍣', '🍜'];

const HomePage = () => {
  const particleRef = useRef(null);

  useEffect(() => {
    // particles are rendered via JSX now, no DOM manipulation needed
  }, []);

  return (
    <>
      {/* ── HERO ──────────────────────────────────────────── */}
      <section className="hero-section">
        {/* Drifting background particles */}
        <div className="hero-particles" ref={particleRef}>
          {PARTICLES.map((p, i) => (
            <span
              key={i}
              className="hero-particle"
              style={{
                left: `${(i * 13) % 100}%`,
                animationDuration: `${15 + (i % 5) * 4}s`,
                animationDelay: `${i * 2}s`,
              }}
            >
              {p}
            </span>
          ))}
        </div>

        <div className="hero-grid">
          {/* ── Left ── */}
          <div className="hero-left">
            <span className="hero-badge">
              <span className="hero-badge-dot" />
              Fast • Fresh • 20 Min
            </span>

            <h1 className="hero-title">
              DELICIOUS<br />
              <span className="gradient">FOOD</span><br />
              DELIVERED<br />
              TO YOU
            </h1>

            <p className="hero-subtitle">
              Fresh, hot, and delivered right to your doorstep in under 20 minutes.
            </p>

            <div className="hero-buttons">
              <a href="#items" className="btn-primary">
                ORDER NOW
                <span className="arrow">→</span>
              </a>
              <Link to="/about" className="btn-outline">
                LEARN MORE
              </Link>
            </div>

            <div className="hero-stats">
              {[
                { v: '500+',  l: 'Restaurants' },
                { v: '20min', l: 'Delivery' },
                { v: '50k+',  l: 'Happy Customers' },
              ].map((s) => (
                <div key={s.l}>
                  <div className="stat-value">{s.v}</div>
                  <div className="stat-label">{s.l}</div>
                </div>
              ))}
            </div>
          </div>

          {/* ── Right – 3D Bowl ── */}
          <div className="hero-image-wrap">
            {/* Glowing blobs */}
            <div className="blob blob-1" />
            <div className="blob blob-2" />

            {/* Rotating rings */}
            <div className="ring ring-1" />
            <div className="ring ring-2" />

            {/* Bowl image */}
            <img
              src="/hero-bowl.png"
              alt="Delicious food bowl"
              className="hero-bowl"
            />

            {/* Floating emojis */}
            <span className="float-emoji e1">⚡</span>
            <span className="float-emoji e2">🔥</span>
            <span className="float-emoji e3">🍕</span>
          </div>
        </div>
      </section>

      {/* ── MENU ──────────────────────────────────────────── */}
      <ItemsPage />
    </>
  );
};

export default HomePage;
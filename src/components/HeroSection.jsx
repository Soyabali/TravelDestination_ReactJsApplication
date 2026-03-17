import React from 'react';
import '../styles/hero.css';

export default function HeroSection() {
  return (
    <section className="hero">
      <div className="hero-overlay"></div>
      <div className="hero-content">
        <h2>Discover Your Next Adventure</h2>
        <p>Explore the world's most beautiful and exotic destinations</p>
        <button className="btn-cta">Start Exploring</button>
      </div>
    </section>
  );
}

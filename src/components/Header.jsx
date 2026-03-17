import { useState } from 'react';
import { booksMegamenu, destinationsMegamenu, inspirationMegamenu, tripsMegamenu } from '../data/megamenuData';
import '../styles/header.css';
import Megamenu from './Megamenu';

export default function Header({ onNavClick }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeMegamenu, setActiveMegamenu] = useState(null);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const handleNavClick = (page) => {
    onNavClick(page);
    setIsMenuOpen(false);
    setActiveMegamenu(null);
  };

  const handleNavHover = (megamenuType) => {
    setActiveMegamenu(megamenuType);
  };

  const handleNavLeave = () => {
    setActiveMegamenu(null);
  };

  return (
    <header className="header">
      <div className="header-wrapper">
        {/* Logo */}
        <div className="logo-section">
          <button className="logo-btn" onClick={() => handleNavClick('home')}>
            <span className="logo-icon">✈️</span>
            <span className="logo-text">TravelHub</span>
          </button>
        </div>

        {/* Mobile Menu Toggle */}
        <button className="menu-toggle" onClick={toggleMenu}>
          <span></span>
          <span></span>
          <span></span>
        </button>

        {/* Center Navigation with Megamenus */}
        <nav className={`nav-center ${isMenuOpen ? 'open' : ''}`}>
          <div 
            className="nav-item"
            onMouseEnter={() => handleNavHover('destinations')}
            onMouseLeave={handleNavLeave}
          >
            <button 
              className="nav-link" 
              onClick={() => handleNavClick('destinations')}
            >
              DESTINATIONS
            </button>
            {activeMegamenu === 'destinations' && (
              <Megamenu data={destinationsMegamenu} title="destination" />
            )}
          </div>

          <div 
            className="nav-item"
            onMouseEnter={() => handleNavHover('books')}
            onMouseLeave={handleNavLeave}
          >
            <button 
              className="nav-link" 
              onClick={() => handleNavClick('home')}
            >
              BOOKS
            </button>
            {activeMegamenu === 'books' && (
              <Megamenu data={booksMegamenu} title="book" />
            )}
          </div>

          <div 
            className="nav-item"
            onMouseEnter={() => handleNavHover('trips')}
            onMouseLeave={handleNavLeave}
          >
            <button 
              className="nav-link" 
              onClick={() => handleNavClick('about')}
            >
              TRIPS
            </button>
            {activeMegamenu === 'trips' && (
              <Megamenu data={tripsMegamenu} title="trip" />
            )}
          </div>
          <div 
            className="nav-item"
            onMouseEnter={() => handleNavHover('inspiration')}
            onMouseLeave={handleNavLeave}
          >
            <button 
              className="nav-link" 
              onClick={() => handleNavClick('contact')}
            >
              INSPIRATION
            </button>
            {activeMegamenu === 'inspiration' && (
              <Megamenu data={inspirationMegamenu} title="inspiration" />
            )}
          </div>
        </nav>

        {/* Right Section - Actions */}
        <div className="header-actions">
          <button className="icon-btn search-btn" title="Search">
            <span>🔍</span>
          </button>
          <button className="icon-btn cart-btn" title="Cart">
            <span>🛒</span>
          </button>
          <button className="signin-btn" onClick={() => {}}>
            SIGN IN
          </button>
        </div>
      </div>
    </header>
  );
}

import { useState } from 'react';
import '../styles/destination-showcase.css';

export default function DestinationShowcase() {
  const [failedImages, setFailedImages] = useState({});

  const destinations = [
    {
      id: 1,
      title: 'THE USA',
      region: 'NORTH AMERICA',
      image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600&h=400&fit=crop&q=80'
    },
    {
      id: 2,
      title: 'AUSTRALIA',
      region: 'AUSTRALIA & PACIFIC',
      image: 'https://images.unsplash.com/photo-1495309169969-d41b3f2fa19e?w=600&h=400&fit=crop&q=80'
    },
    {
      id: 3,
      title: 'ITALY',
      region: 'EUROPE',
      image: 'https://images.unsplash.com/photo-1552832860-cfde38f70d7f?w=600&h=400&fit=crop&q=80'
    },
    {
      id: 4,
      title: 'SPAIN',
      region: 'EUROPE',
      image: 'https://images.unsplash.com/photo-1520521051622-dea51b316bc3?w=600&h=400&fit=crop&q=80'
    },
    {
      id: 5,
      title: 'FRANCE',
      region: 'EUROPE',
      image: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=600&h=400&fit=crop&q=80'
    },
    {
      id: 6,
      title: 'JAPAN',
      region: 'ASIA',
      image: 'https://images.unsplash.com/photo-1540959375944-7049f642e9a4?w=600&h=400&fit=crop&q=80'
    },
    {
      id: 7,
      title: 'THAILAND',
      region: 'ASIA',
      image: 'https://images.unsplash.com/photo-1528181304800-259b08848526?w=600&h=400&fit=crop&q=80'
    },
    {
      id: 8,
      title: 'MALDIVES',
      region: 'ASIA',
      image: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=600&h=400&fit=crop&q=80'
    }
  ];

  const handleImageError = (id) => {
    setFailedImages(prev => ({ ...prev, [id]: true }));
  };

  return (
    <section className="destination-showcase">
      {/* Header Section */}
      <div className="showcase-header">
        <div className="container">
          <div className="header-content">
            <div className="header-text">
              <h1>Explore destinations across the world</h1>
              <p>Curiosity is the best itinerary. Discover iconic and lesser-known destinations across the globe.</p>
            </div>
            <div className="header-action">
              <a href="#destinations" className="view-link">View all destinations →</a>
            </div>
          </div>
        </div>
      </div>

      {/* Results Info */}
      <div className="results-info container">
        <span className="results-count">Results (1,592)</span>
      </div>

      {/* Destination Cards Grid */}
      <div className="showcase-cards container">
        <div className="cards-grid">
          {destinations.map(destination => (
            <div key={destination.id} className="showcase-card">
              <div className="card-image-wrapper">
                {!failedImages[destination.id] ? (
                  <img 
                    src={destination.image} 
                    alt={destination.title}
                    className="card-image"
                    onError={() => handleImageError(destination.id)}
                    loading="lazy"
                  />
                ) : (
                  <div className="card-image-placeholder">
                    <span className="placeholder-icon">📷</span>
                    <p>Image unavailable</p>
                  </div>
                )}
              </div>
              <div className="card-info">
                <p className="card-region">{destination.region}</p>
                <h3 className="card-title">{destination.title}</h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

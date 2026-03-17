import DestinationCard from '../components/DestinationCard';
import HeroSection from '../components/HeroSection';
import { destinations } from '../data/destinations';
import '../styles/home.css';

export default function Home({ onViewDestination }) {
  return (
    <div className="home">
      <HeroSection />
      
      {/* <DestinationShowcase /> */}
      
      <section className="featured-section">
        <div className="container">
          <h2>Featured Destinations</h2>
          <p className="section-subtitle">Handpicked destinations just for you</p>
          
          <div className="destinations-grid">
            {destinations.slice(0, 3).map(destination => (
              <DestinationCard
                key={destination.id}
                destination={destination}
                onViewDetails={onViewDestination}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="why-choose-section">
        <div className="container">
          <h2>Why Choose TravelHub?</h2>
          
          <div className="features-grid">
            <div className="feature-card">
              <span className="feature-icon">🌍</span>
              <h3>Global Destinations</h3>
              <p>Explore curated travel destinations across all continents</p>
            </div>
            
            <div className="feature-card">
              <span className="feature-icon">💰</span>
              <h3>Best Prices</h3>
              <p>Get the best deals and exclusive offers on travel packages</p>
            </div>
            
            <div className="feature-card">
              <span className="feature-icon">🛡️</span>
              <h3>100% Safe</h3>
              <p>Travel with confidence with our trusted platform</p>
            </div>
            
            <div className="feature-card">
              <span className="feature-icon">👥</span>
              <h3>Expert Support</h3>
              <p>24/7 customer support to help you every step of the way</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

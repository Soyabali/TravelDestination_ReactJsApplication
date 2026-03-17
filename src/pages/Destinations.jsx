import DestinationCard from '../components/DestinationCard';
import { destinations } from '../data/destinations';
import '../styles/destinations.css';

export default function Destinations({ onViewDestination }) {
  return (
    <div className="destinations-page">
      <section className="page-header">
        <div className="container">
          <h1>All Destinations</h1>
          <p>Discover all our amazing travel destinations</p>
        </div>
      </section>

      <section className="destinations-section">
        <div className="container">
          <div className="destinations-grid">
            {destinations.map(destination => (
              <DestinationCard
                key={destination.id}
                destination={destination}
                onViewDetails={onViewDestination}
              />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

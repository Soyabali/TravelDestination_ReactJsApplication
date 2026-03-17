import '../styles/destination-card.css';

export default function DestinationCard({ destination, onViewDetails }) {
  return (
    <div className="destination-card">
      <div className="card-image">
        <img src={destination.image} alt={destination.name} />
        <span className="rating">⭐ {destination.rating}</span>
      </div>
      
      <div className="card-content">
        <h3>{destination.name}</h3>
        <p className="location">📍 {destination.location}</p>
        <p className="description">{destination.shortDescription}</p>
        
        <div className="card-footer">
          <span className="price">From ${destination.price}</span>
          <button 
            className="btn-primary" 
            onClick={() => onViewDetails(destination.id)}
          >
            Learn More
          </button>
        </div>
      </div>
    </div>
  );
}

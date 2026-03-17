import '../styles/about.css';

export default function About() {
  return (
    <div className="about-page">
      <section className="page-header">
        <div className="container">
          <h1>About TravelHub</h1>
          <p>Learn more about our mission</p>
        </div>
      </section>

      <section className="about-content">
        <div className="container">
          <div className="about-section">
            <h2>Our Mission</h2>
            <p>
              At TravelHub, we believe travel is one of the most enriching experiences life can offer. 
              Our mission is to make travel accessible, affordable, and unforgettable for everyone. 
              We curate the finest destinations and provide comprehensive travel information to help 
              you plan your perfect getaway.
            </p>
          </div>

          <div className="about-section">
            <h2>Our Values</h2>
            <div className="values-grid">
              <div className="value-card">
                <h3>🌟 Excellence</h3>
                <p>We strive for the highest quality in everything we do</p>
              </div>
              <div className="value-card">
                <h3>🤝 Community</h3>
                <p>Building a community of passionate travelers</p>
              </div>
              <div className="value-card">
                <h3>🌱 Sustainability</h3>
                <p>Promoting responsible and sustainable travel</p>
              </div>
            </div>
          </div>

          <div className="about-section">
            <h2>Why Travel Matters</h2>
            <p>
              Travel opens doors to new experiences, cultures, and perspectives. It broadens our horizons, 
              builds connections, and creates memories that last a lifetime. Whether you're seeking adventure, 
              relaxation, or cultural immersion, TravelHub is here to help you find your perfect destination.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}

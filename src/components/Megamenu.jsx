import '../styles/megamenu.css';

export default function Megamenu({ data, title }) {
  return (
    <div className="megamenu">
      <div className="megamenu-container">
        {/* Left Sidebar Categories */}
        <div className="megamenu-sidebar">
          {data.categories.map(category => (
            <button
              key={category.id}
              className={`sidebar-item ${category.featured ? 'featured' : ''}`}
            >
              {category.name}
            </button>
          ))}
          <button className="sidebar-item view-all">VIEW ALL {title.toUpperCase()}S</button>
        </div>

        {/* Center Content Columns */}
        <div className="megamenu-content">
          {data.columns.map((column, idx) => (
            <div key={idx} className="megamenu-column">
              <h4 className="column-title">{column.title}</h4>
              <ul className="column-items">
                {column.items.map((item, itemIdx) => (
                  <li key={itemIdx}>
                    <button className="column-link">{item}</button>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Right Featured Section */}
        <div className="megamenu-featured">
          <div className="featured-image">
            <img src={data.featured.image} alt={data.featured.title} />
          </div>
          <h3 className="featured-title">{data.featured.title}</h3>
          <p className="featured-description">{data.featured.description}</p>
          <button className="featured-button">{data.featured.button}</button>
        </div>
      </div>
    </div>
  );
}

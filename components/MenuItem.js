'use client';

export default function MenuItem({ item }) {
  return (
    <div className="menu-item">
      <img
        src={item.image}
        alt={item.name}
        className="menu-item-image"
        onError={(e) => {
          e.target.src = 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="100" height="100"%3E%3Crect fill="%23f5f5f5" width="100" height="100"/%3E%3C/svg%3E';
        }}
      />
      <div className="menu-item-content">
        <h3 className="menu-item-name">{item.name}</h3>
        <p className="menu-item-description">{item.description}</p>
        <div className="menu-item-footer">
          <div className="menu-item-price">₹{item.price}</div>
          <div className="menu-item-badges">
            {item.vegetarian && <span className="badge-veg">Veg</span>}
            {item.spicy && <span className="badge-spicy">Spicy</span>}
          </div>
        </div>
      </div>
    </div>
  );
}

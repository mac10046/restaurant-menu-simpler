'use client';

export default function Header({ menuData, loading, error }) {
  if (loading) {
    return (
      <header className="header">
        <div className="container">
          <div className="skeleton" style={{ width: '100px', height: '100px', borderRadius: '8px', margin: '0 auto 1rem' }}></div>
          <div className="skeleton" style={{ width: '200px', height: '32px', margin: '0 auto 0.5rem' }}></div>
          <div className="skeleton" style={{ width: '150px', height: '20px', margin: '0 auto' }}></div>
        </div>
      </header>
    );
  }

  if (error || !menuData) {
    return (
      <header className="header">
        <div className="container">
          <h1>Restaurant Menu</h1>
        </div>
      </header>
    );
  }

  return (
    <header className="header">
      <div className="container">
        {menuData.logo && (
          <img
            src={menuData.logo.url}
            alt={menuData.logo.alt}
            className="header-logo"
            onError={(e) => {
              e.target.style.display = 'none';
            }}
          />
        )}
        <h1>{menuData.restName || 'Restaurant Menu'}</h1>
        <p>{menuData.description || ''}</p>
      </div>
    </header>
  );
}

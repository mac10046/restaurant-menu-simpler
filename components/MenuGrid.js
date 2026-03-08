'use client';

import MenuItem from './MenuItem';

export default function MenuGrid({ items }) {
  if (!items || items.length === 0) {
    return (
      <div className="text-center py-5">
        <p className="text-muted">No items available in this category.</p>
      </div>
    );
  }

  return (
    <div className="menu-grid">
      {items.map(item => (
        <MenuItem key={item.id} item={item} />
      ))}
    </div>
  );
}

'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import Header from '@/components/Header';
import CategoryTabs from '@/components/CategoryTabs';
import MenuGrid from '@/components/MenuGrid';
import Footer from '@/components/Footer';

export default function Home() {
  const [menuData, setMenuData] = useState(null);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchMenuData = async () => {
      try {
        const response = await fetch('/menuData.json');
        const data = await response.json();
        setMenuData(data);
        if (data.categories && data.categories.length > 0) {
          setSelectedCategory(data.categories[0].id);
        }
      } catch (error) {
        console.error('Error loading menu data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchMenuData();
  }, []);

  if (loading) {
    return (
      <div>
        <Header loading={true} />
        <div className="text-center py-5">
          <div className="spinner-border text-primary" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
        </div>
      </div>
    );
  }

  if (!menuData) {
    return (
      <div>
        <Header error={true} />
        <div className="text-center py-5">
          <p className="text-danger">Error loading menu data. Please try again.</p>
        </div>
      </div>
    );
  }

  const currentCategory = menuData.categories?.find(cat => cat.id === selectedCategory);

  return (
    <main>
      <Header menuData={menuData} />
      {menuData.coverImage && (
        <div className="container-fluid p-0">
          <img
            src={menuData.coverImage.url}
            alt={menuData.coverImage.alt}
            className="cover-image"
            onError={(e) => {
              e.target.style.display = 'none';
            }}
          />
        </div>
      )}
      <div className="container mt-4">
        <CategoryTabs
          categories={menuData.categories}
          selectedCategory={selectedCategory}
          onSelectCategory={setSelectedCategory}
        />
        {currentCategory && (
          <MenuGrid items={currentCategory.items} />
        )}
      </div>
      <Footer />
    </main>
  );
}

import React from 'react';
import { Hero } from '../components/Hero';
import { TrustBadges } from '../components/TrustBadges';
import { ProductGrid } from '../components/ProductGrid';
import { CategoryHighlights } from '../components/CategoryHighlights';
import { RefillBanner } from '../components/RefillBanner';
import { Testimonials } from '../components/Testimonials';
import { AboutSection } from '../components/AboutSection';
import { Product } from '../types';

interface HomePageProps {
  products: Product[];
  onSelectProduct: (product: Product) => void;
  setActiveTab: (tab: string) => void;
  setSelectedCategory: (cat: string) => void;
}

export const HomePage: React.FC<HomePageProps> = ({
  products,
  onSelectProduct,
  setActiveTab,
  setSelectedCategory,
}) => {
  return (
    <div className="space-y-0">
      <Hero
        onShopClick={() => {
          setSelectedCategory('all');
          setActiveTab('shop');
        }}
        onRefillsClick={() => {
          setSelectedCategory('all');
          setActiveTab('shop');
        }}
      />

      <TrustBadges />

      <ProductGrid
        products={products}
        onSelectProduct={onSelectProduct}
        selectedCategory="all"
        onCategoryChange={(cat) => {
          setSelectedCategory(cat);
          setActiveTab('shop');
        }}
      />

      <CategoryHighlights
        onSelectCategory={(cat) => {
          setSelectedCategory(cat);
          setActiveTab('shop');
        }}
      />

      <RefillBanner
        onShopRefills={() => {
          setSelectedCategory('all');
          setActiveTab('shop');
        }}
      />

      <AboutSection />

      <Testimonials />
    </div>
  );
};

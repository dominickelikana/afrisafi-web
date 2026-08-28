import React from 'react';
import { ProductGrid } from '../components/ProductGrid';
import { Product } from '../types';

interface ShopPageProps {
  products: Product[];
  onSelectProduct: (product: Product) => void;
  selectedCategory: string;
  setSelectedCategory: (category: string) => void;
}

export const ShopPage: React.FC<ShopPageProps> = ({
  products,
  onSelectProduct,
  selectedCategory,
  setSelectedCategory,
}) => {
  return (
    <div className="py-8 bg-[#F5F5F0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-6">
        <div className="bg-[#5A5A40] text-white p-8 sm:p-10 rounded-3xl relative overflow-hidden shadow-xl">
          <div className="relative z-10 max-w-2xl">
            <span className="text-xs uppercase tracking-widest text-[#D97757] font-bold block mb-2">
              Natural Tanzanian Botanicals
            </span>
            <h1 className="font-serif text-3xl sm:text-5xl font-bold tracking-tight">
              All Liquid Soaps & Refills
            </h1>
            <p className="text-sm sm:text-base text-[#E0E7E1] mt-3 leading-relaxed font-sans">
              Find handcrafted liquid hand wash, nourishing body wash, heavy-duty citrus dishwashing liquid, and eucalyptus laundry soap in sizes from 250ml travel pumps to 5L bulk eco refills.
            </p>
          </div>
          <div className="absolute right-0 bottom-0 translate-x-12 translate-y-12 w-80 h-80 rounded-full bg-[#D97757]/20 blur-2xl pointer-events-none" />
        </div>
      </div>

      <ProductGrid
        products={products}
        onSelectProduct={onSelectProduct}
        selectedCategory={selectedCategory}
        onCategoryChange={setSelectedCategory}
      />
    </div>
  );
};

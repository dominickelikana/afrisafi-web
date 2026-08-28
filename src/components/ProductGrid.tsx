import React, { useState, useMemo } from 'react';
import { Search, Filter, SlidersHorizontal, RefreshCw, X } from 'lucide-react';
import { Product } from '../types';
import { ProductCard } from './ProductCard';

interface ProductGridProps {
  products: Product[];
  onSelectProduct: (product: Product) => void;
  selectedCategory?: string;
  onCategoryChange?: (category: string) => void;
}

export const ProductGrid: React.FC<ProductGridProps> = ({
  products,
  onSelectProduct,
  selectedCategory = 'all',
  onCategoryChange,
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [volumeFilter, setVolumeFilter] = useState<string>('all');
  const [sortBy, setSortBy] = useState<'popularity' | 'price-asc' | 'price-desc' | 'rating'>('popularity');
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const categories = [
    { id: 'all', label: 'All Soaps' },
    { id: 'hand_soap', label: 'Hand Soap' },
    { id: 'body_wash', label: 'Body Wash' },
    { id: 'dish_soap', label: 'Dishwashing Liquid' },
    { id: 'laundry_liquid', label: 'Laundry Detergent' },
  ];

  const filteredProducts = useMemo(() => {
    return products
      .filter((p) => {
        // Category filter
        if (selectedCategory !== 'all' && p.category !== selectedCategory) return false;

        // Volume filter
        if (volumeFilter !== 'all') {
          const vol = parseInt(volumeFilter, 10);
          if (!p.variants.some((v) => v.volumeMl === vol)) return false;
        }

        // Search term
        if (searchTerm.trim()) {
          const q = searchTerm.toLowerCase();
          const matchName = p.name.toLowerCase().includes(q);
          const matchScent = p.scent.toLowerCase().includes(q);
          const matchDesc = p.description.toLowerCase().includes(q);
          const matchIngr = p.ingredients.some((i) => i.toLowerCase().includes(q));
          if (!matchName && !matchScent && !matchDesc && !matchIngr) return false;
        }

        return true;
      })
      .sort((a, b) => {
        const aMinPrice = Math.min(...a.variants.map((v) => v.priceTzs));
        const bMinPrice = Math.min(...b.variants.map((v) => v.priceTzs));

        if (sortBy === 'price-asc') return aMinPrice - bMinPrice;
        if (sortBy === 'price-desc') return bMinPrice - aMinPrice;
        if (sortBy === 'rating') return b.rating - a.rating;
        return b.reviewCount - a.reviewCount; // popularity
      });
  }, [products, selectedCategory, volumeFilter, searchTerm, sortBy]);

  return (
    <section className="py-12 bg-[#F5F5F0]" id="shop-catalog">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-[#E9E9E0]">
          <div>
            <span className="text-xs uppercase font-bold tracking-widest text-[#5A5A40] block mb-1">
              Natural Botanical Formulas
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#2D2D2A]">
              Browse Liquid Soaps & Refills
            </h2>
            <p className="text-sm text-[#2D2D2A]/70 mt-1 max-w-xl">
              From 250ml luxury bathroom pump bottles to 5L bulk eco-refills for homes, restaurants, and hotels.
            </p>
          </div>

          {/* Search bar */}
          <div className="relative min-w-[280px] sm:min-w-[340px]">
            <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-[#2D2D2A]/50" />
            <input
              type="text"
              placeholder="Search by scent, ingredient (lemongrass, aloe, baobab)..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 bg-[#E9E9E0]/60 border border-[#E9E9E0] rounded-xl text-xs text-[#2D2D2A] placeholder-[#2D2D2A]/50 focus:outline-none focus:ring-2 focus:ring-[#5A5A40] transition-all"
            />
            {searchTerm && (
              <button
                onClick={() => setSearchTerm('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-[#2D2D2A]/60 hover:text-[#2D2D2A]"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>

        {/* Filters & Tabs Row */}
        <div className="py-6 flex flex-wrap items-center justify-between gap-4">
          
          {/* Category Tabs */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-2 sm:pb-0 scrollbar-none">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => onCategoryChange && onCategoryChange(cat.id)}
                className={`px-4 py-2 text-xs font-semibold rounded-full whitespace-nowrap transition-all ${
                  selectedCategory === cat.id
                    ? 'bg-[#5A5A40] text-white shadow-sm'
                    : 'bg-[#E9E9E0]/70 text-[#2D2D2A]/80 hover:bg-[#E0E7E1]'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Secondary Filters (Volume & Sort) */}
          <div className="flex items-center gap-3 ml-auto">
            
            {/* Volume Filter */}
            <div className="flex items-center gap-2 bg-[#E9E9E0]/60 px-3 py-1.5 rounded-xl border border-[#E9E9E0] text-xs">
              <span className="text-[#2D2D2A]/60 font-medium hidden sm:inline">Volume:</span>
              <select
                value={volumeFilter}
                onChange={(e) => setVolumeFilter(e.target.value)}
                className="bg-transparent font-semibold text-[#2D2D2A] focus:outline-none cursor-pointer"
              >
                <option value="all">All Sizes</option>
                <option value="250">250ml Travel</option>
                <option value="500">500ml Standard</option>
                <option value="1000">1L Family</option>
                <option value="5000">5L Bulk Refill</option>
              </select>
            </div>

            {/* Sort Selector */}
            <div className="flex items-center gap-2 bg-[#E9E9E0]/60 px-3 py-1.5 rounded-xl border border-[#E9E9E0] text-xs">
              <SlidersHorizontal className="w-3.5 h-3.5 text-[#5A5A40]" />
              <select
                value={sortBy}
                onChange={(e: any) => setSortBy(e.target.value)}
                className="bg-transparent font-semibold text-[#2D2D2A] focus:outline-none cursor-pointer"
              >
                <option value="popularity">Most Popular</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="rating">Highest Rated</option>
              </select>
            </div>

          </div>
        </div>

        {/* Results Counter */}
        <div className="text-xs text-[#2D2D2A]/60 pb-4 font-medium">
          Showing <span className="font-bold text-[#2D2D2A]">{filteredProducts.length}</span> liquid soap products
          {volumeFilter !== 'all' && ` (${volumeFilter >= 1000 ? `${volumeFilter / 1000}L` : `${volumeFilter}ml`})`}
        </div>

        {/* Product Cards Grid */}
        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onSelectProduct={onSelectProduct}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-16 bg-[#E9E9E0]/30 rounded-2xl border border-dashed border-[#5A5A40]/30">
            <RefreshCw className="w-8 h-8 text-[#5A5A40]/40 mx-auto mb-3 animate-spin" />
            <h3 className="font-serif text-lg font-bold text-[#2D2D2A]">No liquid soaps matched your filter</h3>
            <p className="text-xs text-[#2D2D2A]/70 max-w-sm mx-auto mt-1">
              Try resetting your search query or selecting "All Soaps" to view our complete Tanzanian botanical range.
            </p>
            <button
              onClick={() => {
                setSearchTerm('');
                setVolumeFilter('all');
                onCategoryChange && onCategoryChange('all');
              }}
              className="mt-4 px-4 py-2 bg-[#5A5A40] text-white text-xs font-medium rounded-xl hover:bg-[#484832]"
            >
              Reset All Filters
            </button>
          </div>
        )}

      </div>
    </section>
  );
};

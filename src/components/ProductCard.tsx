import React, { useState } from 'react';
import { ShoppingBag, Star, Sparkles, Check, Info } from 'lucide-react';
import { calculatePricePerLitre, formatTzs } from '../data/initialData';
import { Product, ProductVariant } from '../types';
import { useCart } from '../context/CartContext';

interface ProductCardProps {
  product: Product;
  onSelectProduct: (product: Product) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, onSelectProduct }) => {
  const { addToCart } = useCart();
  const [selectedVariant, setSelectedVariant] = useState<ProductVariant>(
    product.variants[0] || product.variants[1]
  );
  const [addedAnimation, setAddedAnimation] = useState(false);

  const pricePerLitre = calculatePricePerLitre(selectedVariant.priceTzs, selectedVariant.volumeMl);

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.stopPropagation();
    addToCart(product, selectedVariant, 1);
    setAddedAnimation(true);
    setTimeout(() => setAddedAnimation(false), 1500);
  };

  const getCategoryLabel = (cat: string) => {
    switch (cat) {
      case 'hand_soap': return 'Hand Soap';
      case 'body_wash': return 'Body Wash';
      case 'dish_soap': return 'Dish Soap';
      case 'laundry_liquid': return 'Laundry Soap';
      default: return 'Liquid Soap';
    }
  };

  return (
    <div
      onClick={() => onSelectProduct(product)}
      className="group bg-[#F5F5F0] rounded-2xl border border-[#E9E9E0] hover:border-[#5A5A40]/40 transition-all duration-300 hover:shadow-xl flex flex-col overflow-hidden cursor-pointer relative"
      id={`product-card-${product.id}`}
    >
      {/* Top Badges */}
      <div className="absolute top-3 left-3 right-3 z-10 flex items-center justify-between pointer-events-none">
        <span className="px-2.5 py-1 rounded-full text-[11px] font-semibold tracking-wide bg-[#2D2D2A]/80 text-[#F5F5F0] backdrop-blur-md">
          {getCategoryLabel(product.category)}
        </span>
        {selectedVariant.isBulkRefill && (
          <span className="px-2.5 py-1 rounded-full text-[11px] font-bold bg-[#D97757] text-white shadow-md">
            Save {selectedVariant.bulkDiscountPercent || 30}% Bulk Refill
          </span>
        )}
      </div>

      {/* Image Container */}
      <div className="relative aspect-[4/3] bg-[#E9E9E0] overflow-hidden">
        <img
          src={selectedVariant.image || product.mainImage}
          alt={`${product.name} bottle`}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
      </div>

      {/* Details Container */}
      <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
        
        <div>
          {/* Rating & Scent */}
          <div className="flex items-center justify-between text-xs text-[#2D2D2A]/70 mb-1.5">
            <span className="italic font-medium text-[#5A5A40] truncate max-w-[170px]">
              {product.scent}
            </span>
            <div className="flex items-center gap-1 font-semibold text-[#2D2D2A]">
              <Star className="w-3.5 h-3.5 fill-[#D97757] text-[#D97757]" />
              <span>{product.rating}</span>
              <span className="text-[#2D2D2A]/40">({product.reviewCount})</span>
            </div>
          </div>

          {/* Title */}
          <h3 className="font-serif text-lg font-bold text-[#2D2D2A] group-hover:text-[#5A5A40] transition-colors line-clamp-2 leading-snug">
            {product.name}
          </h3>

          <p className="text-xs text-[#2D2D2A]/70 line-clamp-2 mt-1.5 leading-relaxed">
            {product.tagline}
          </p>
        </div>

        {/* Volume / Bottle Size Selector */}
        <div className="pt-2 border-t border-[#E9E9E0]" onClick={(e) => e.stopPropagation()}>
          <div className="text-[11px] font-semibold text-[#2D2D2A]/60 uppercase tracking-wider mb-2 flex items-center justify-between">
            <span>Select Size / Volume</span>
            <span className="text-[#5A5A40] font-medium">
              {formatTzs(pricePerLitre)}/Litre
            </span>
          </div>

          <div className="grid grid-cols-4 gap-1.5">
            {product.variants.map((variant) => {
              const isSelected = variant.id === selectedVariant.id;
              const volLabel = variant.volumeMl >= 1000 ? `${variant.volumeMl / 1000}L` : `${variant.volumeMl}ml`;
              return (
                <button
                  key={variant.id}
                  onClick={() => setSelectedVariant(variant)}
                  className={`py-1.5 text-xs font-semibold rounded-lg border transition-all text-center ${
                    isSelected
                      ? 'bg-[#5A5A40] text-white border-[#5A5A40] shadow-sm'
                      : 'border-[#E9E9E0] text-[#2D2D2A]/80 hover:border-[#5A5A40]/40 bg-[#E9E9E0]/40'
                  }`}
                >
                  {volLabel}
                </button>
              );
            })}
          </div>
        </div>

        {/* Price & Add to Cart */}
        <div className="pt-2 flex items-center justify-between gap-3">
          <div>
            <div className="font-serif text-xl font-bold text-[#2D2D2A]">
              {formatTzs(selectedVariant.priceTzs)}
            </div>
            <div className="text-[10px] text-[#2D2D2A]/60 font-medium">
              Stock: {selectedVariant.stockQuantity > 0 ? `${selectedVariant.stockQuantity} bottles available` : 'Out of stock'}
            </div>
          </div>

          <button
            onClick={handleQuickAdd}
            disabled={selectedVariant.stockQuantity <= 0}
            className={`px-4 py-2.5 rounded-xl font-medium text-xs flex items-center gap-1.5 transition-all shadow-sm ${
              addedAnimation
                ? 'bg-emerald-700 text-white'
                : 'bg-[#5A5A40] hover:bg-[#484832] text-white'
            }`}
            id={`add-to-cart-${product.id}`}
          >
            {addedAnimation ? (
              <>
                <Check className="w-4 h-4" />
                <span>Added!</span>
              </>
            ) : (
              <>
                <ShoppingBag className="w-4 h-4" />
                <span>Add to Cart</span>
              </>
            )}
          </button>
        </div>

      </div>
    </div>
  );
};

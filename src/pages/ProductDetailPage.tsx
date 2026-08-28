import React, { useState } from 'react';
import {
  Star,
  ShoppingBag,
  Check,
  ArrowLeft,
  ShieldCheck,
  Truck,
  RefreshCw,
  Sparkles,
  Droplet,
  Info,
  ThumbsUp
} from 'lucide-react';
import { calculatePricePerLitre, formatTzs, SAMPLE_REVIEWS } from '../data/initialData';
import { Product, ProductVariant, Review } from '../types';
import { useCart } from '../context/CartContext';

interface ProductDetailPageProps {
  product: Product;
  allProducts: Product[];
  onBack: () => void;
  onSelectProduct: (p: Product) => void;
}

export const ProductDetailPage: React.FC<ProductDetailPageProps> = ({
  product,
  allProducts,
  onBack,
  onSelectProduct,
}) => {
  const { addToCart } = useCart();
  const [selectedVariant, setSelectedVariant] = useState<ProductVariant>(
    product.variants[0] || product.variants[1]
  );
  const [activeImage, setActiveImage] = useState<string>(
    selectedVariant.image || product.mainImage
  );
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);

  // Review state
  const [reviewsList, setReviewsList] = useState<Review[]>(() =>
    SAMPLE_REVIEWS.filter((r) => r.productId === product.id)
  );
  const [showReviewForm, setShowReviewForm] = useState(false);
  const [newReviewName, setNewReviewName] = useState('');
  const [newReviewLocation, setNewReviewLocation] = useState('Dar es Salaam');
  const [newReviewRating, setNewReviewRating] = useState(5);
  const [newReviewComment, setNewReviewComment] = useState('');

  const pricePerLitre = calculatePricePerLitre(selectedVariant.priceTzs, selectedVariant.volumeMl);

  const handleAddToCart = () => {
    addToCart(product, selectedVariant, quantity);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  const handleAddReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newReviewName.trim() || !newReviewComment.trim()) return;

    const newRev: Review = {
      id: `rev-${Date.now()}`,
      productId: product.id,
      customerName: newReviewName,
      location: newReviewLocation,
      rating: newReviewRating,
      comment: newReviewComment,
      date: new Date().toISOString().split('T')[0],
      verifiedPurchase: true,
    };

    setReviewsList([newRev, ...reviewsList]);
    setShowReviewForm(false);
    setNewReviewName('');
    setNewReviewComment('');
  };

  const relatedProducts = allProducts
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 3);

  return (
    <div className="py-8 bg-[#F5F5F0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Back button */}
        <button
          onClick={onBack}
          className="inline-flex items-center gap-2 text-xs font-semibold text-[#5A5A40] bg-[#E9E9E0] px-4 py-2 rounded-xl hover:bg-[#E0E7E1] transition-colors mb-6"
          id="pdp-back-btn"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Catalog</span>
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 bg-white p-6 sm:p-10 rounded-3xl border border-[#E9E9E0] shadow-md">
          
          {/* Left Column: Gallery */}
          <div className="lg:col-span-6 space-y-4">
            <div className="aspect-square bg-[#E9E9E0] rounded-2xl overflow-hidden border border-[#E9E9E0] relative">
              <img
                src={activeImage}
                alt={product.name}
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              {selectedVariant.isBulkRefill && (
                <div className="absolute top-4 right-4 bg-[#D97757] text-white px-3 py-1 rounded-full text-xs font-bold shadow-md">
                  Save {selectedVariant.bulkDiscountPercent || 30}% Bulk Refill
                </div>
              )}
            </div>

            {/* Thumbnail Gallery */}
            <div className="flex items-center gap-3 overflow-x-auto pb-2">
              {[product.mainImage, ...product.galleryImages].map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveImage(img)}
                  className={`w-20 h-20 rounded-xl overflow-hidden border-2 transition-all shrink-0 ${
                    activeImage === img ? 'border-[#5A5A40] ring-2 ring-[#5A5A40]/30' : 'border-[#E9E9E0] opacity-70'
                  }`}
                >
                  <img
                    src={img}
                    alt="Thumbnail"
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </button>
              ))}
            </div>
          </div>

          {/* Right Column: Details & Variants */}
          <div className="lg:col-span-6 space-y-6">
            
            <div>
              <div className="flex items-center gap-2 text-xs text-[#5A5A40] font-semibold tracking-wide uppercase mb-1">
                <Sparkles className="w-3.5 h-3.5" />
                <span>{product.scent}</span>
              </div>

              <h1 className="font-serif text-3xl sm:text-4xl font-bold text-[#2D2D2A] leading-tight">
                {product.name}
              </h1>

              <div className="flex items-center gap-3 mt-2">
                <div className="flex items-center gap-1 text-[#D97757] text-sm font-bold">
                  <Star className="w-4 h-4 fill-current" />
                  <span>{product.rating}</span>
                </div>
                <span className="text-xs text-[#2D2D2A]/60 font-sans">
                  ({reviewsList.length + product.reviewCount} Tanzanian customer reviews)
                </span>
              </div>
            </div>

            {/* Description */}
            <p className="text-sm text-[#2D2D2A]/80 leading-relaxed font-sans">
              {product.description}
            </p>

            {/* Volume Picker */}
            <div className="p-4 bg-[#E9E9E0]/50 rounded-2xl border border-[#E9E9E0] space-y-3">
              <div className="flex items-center justify-between text-xs font-bold text-[#2D2D2A]">
                <span>SELECT BOTTLE / REFILL VOLUME</span>
                <span className="text-[#5A5A40] font-semibold">
                  {formatTzs(pricePerLitre)} / Litre
                </span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {product.variants.map((v) => {
                  const isSelected = v.id === selectedVariant.id;
                  const label = v.volumeMl >= 1000 ? `${v.volumeMl / 1000}L` : `${v.volumeMl}ml`;
                  return (
                    <button
                      key={v.id}
                      onClick={() => {
                        setSelectedVariant(v);
                        if (v.image) setActiveImage(v.image);
                      }}
                      className={`p-3 rounded-xl border text-left transition-all ${
                        isSelected
                          ? 'bg-[#5A5A40] text-white border-[#5A5A40] shadow-md'
                          : 'bg-white border-[#E9E9E0] text-[#2D2D2A] hover:border-[#5A5A40]'
                      }`}
                    >
                      <span className="block text-xs font-bold uppercase">{label}</span>
                      <span className="block text-xs mt-0.5 opacity-90">{formatTzs(v.priceTzs)}</span>
                      {v.isBulkRefill && (
                        <span className={`text-[10px] font-bold block mt-1 ${isSelected ? 'text-[#E0E7E1]' : 'text-[#D97757]'}`}>
                          Refill Save {v.bulkDiscountPercent}%
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>

              {selectedVariant.isBulkRefill && (
                <div className="p-3 bg-[#5A5A40]/10 text-[#5A5A40] rounded-xl text-xs flex items-center gap-2">
                  <RefreshCw className="w-4 h-4 shrink-0 text-[#5A5A40]" />
                  <span>
                    <strong>Bulk Refill Note:</strong> Save 35% by keeping your original pump dispenser bottle and refilling from this 5L jug.
                  </span>
                </div>
              )}
            </div>

            {/* Price & Quantity Add to Cart */}
            <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
              <div>
                <span className="text-xs text-[#2D2D2A]/60 font-semibold block">Price for {selectedVariant.volumeMl >= 1000 ? `${selectedVariant.volumeMl / 1000}L` : `${selectedVariant.volumeMl}ml`}</span>
                <span className="font-serif text-3xl font-bold text-[#2D2D2A]">
                  {formatTzs(selectedVariant.priceTzs * quantity)}
                </span>
              </div>

              <div className="flex items-center gap-3">
                {/* Quantity selector */}
                <div className="flex items-center border border-[#5A5A40]/30 rounded-xl bg-[#E9E9E0]/50 p-1">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="w-9 h-9 flex items-center justify-center font-bold text-[#2D2D2A] hover:bg-white rounded-lg"
                  >
                    -
                  </button>
                  <span className="w-10 text-center font-bold text-sm text-[#2D2D2A]">{quantity}</span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="w-9 h-9 flex items-center justify-center font-bold text-[#2D2D2A] hover:bg-white rounded-lg"
                  >
                    +
                  </button>
                </div>

                {/* Add to cart */}
                <button
                  onClick={handleAddToCart}
                  disabled={selectedVariant.stockQuantity <= 0}
                  className={`px-7 py-3.5 rounded-xl font-medium text-sm flex items-center justify-center gap-2 transition-all shadow-lg ${
                    added
                      ? 'bg-emerald-800 text-white'
                      : 'bg-[#D97757] hover:bg-[#C06345] text-white'
                  }`}
                  id="pdp-add-to-cart-btn"
                >
                  {added ? (
                    <>
                      <Check className="w-5 h-5" />
                      <span>Added to Cart!</span>
                    </>
                  ) : (
                    <>
                      <ShoppingBag className="w-5 h-5" />
                      <span>Add to Cart</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Ingredients List */}
            <div className="pt-4 border-t border-[#E9E9E0] space-y-2">
              <h4 className="font-serif font-bold text-sm text-[#2D2D2A] flex items-center gap-2">
                <Droplet className="w-4 h-4 text-[#5A5A40]" />
                <span>Full Botanical Ingredients List</span>
              </h4>
              <p className="text-xs text-[#2D2D2A]/70 leading-relaxed italic font-sans">
                {product.ingredients.join(', ')}.
              </p>
            </div>

            {/* Guarantees */}
            <div className="grid grid-cols-2 gap-3 text-xs text-[#2D2D2A]/80 pt-2 font-sans">
              <div className="flex items-center gap-2">
                <Truck className="w-4 h-4 text-[#5A5A40]" />
                <span>Express TZ Regional Delivery</span>
              </div>
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-[#5A5A40]" />
                <span>Pay via M-Pesa / Mobile Money</span>
              </div>
            </div>

          </div>

        </div>

        {/* Customer Reviews Section */}
        <div className="mt-12 bg-white p-8 sm:p-10 rounded-3xl border border-[#E9E9E0] space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#E9E9E0] pb-6">
            <div>
              <h3 className="font-serif text-2xl font-bold text-[#2D2D2A]">
                Customer Reviews & Ratings
              </h3>
              <p className="text-xs text-[#2D2D2A]/70 mt-1 font-sans">
                Verified reviews from homes and businesses across Tanzania.
              </p>
            </div>

            <button
              onClick={() => setShowReviewForm(!showReviewForm)}
              className="px-4 py-2 bg-[#5A5A40] text-white text-xs font-semibold rounded-xl hover:bg-[#484832]"
            >
              {showReviewForm ? 'Cancel Review' : 'Write a Review'}
            </button>
          </div>

          {/* Review Form Drawer */}
          {showReviewForm && (
            <form onSubmit={handleAddReview} className="bg-[#E9E9E0]/40 p-6 rounded-2xl border border-[#E9E9E0] space-y-4">
              <h4 className="font-serif font-bold text-base text-[#2D2D2A]">Write Your Feedback</h4>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="text-xs font-bold text-[#2D2D2A] block mb-1">Your Full Name</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Halima Joseph"
                    value={newReviewName}
                    onChange={(e) => setNewReviewName(e.target.value)}
                    className="w-full p-2.5 text-xs bg-white border border-[#E9E9E0] rounded-xl text-[#2D2D2A]"
                  />
                </div>
                <div>
                  <label className="text-xs font-bold text-[#2D2D2A] block mb-1">Your Location in TZ</label>
                  <input
                    type="text"
                    placeholder="e.g. Mikocheni, Dar es Salaam"
                    value={newReviewLocation}
                    onChange={(e) => setNewReviewLocation(e.target.value)}
                    className="w-full p-2.5 text-xs bg-white border border-[#E9E9E0] rounded-xl text-[#2D2D2A]"
                  />
                </div>
                <div>
                  <label className="text-xs font-bold text-[#2D2D2A] block mb-1">Rating Stars</label>
                  <select
                    value={newReviewRating}
                    onChange={(e) => setNewReviewRating(Number(e.target.value))}
                    className="w-full p-2.5 text-xs bg-white border border-[#E9E9E0] rounded-xl font-bold text-[#D97757]"
                  >
                    <option value={5}>⭐⭐⭐⭐⭐ (5 Stars)</option>
                    <option value={4}>⭐⭐⭐⭐ (4 Stars)</option>
                    <option value={3}>⭐⭐⭐ (3 Stars)</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="text-xs font-bold text-[#2D2D2A] block mb-1">Your Review Comment</label>
                <textarea
                  rows={3}
                  required
                  placeholder="How did you like the scent, lather, and delivery speed?"
                  value={newReviewComment}
                  onChange={(e) => setNewReviewComment(e.target.value)}
                  className="w-full p-2.5 text-xs bg-white border border-[#E9E9E0] rounded-xl text-[#2D2D2A]"
                />
              </div>

              <button
                type="submit"
                className="px-6 py-2.5 bg-[#D97757] hover:bg-[#C06345] text-white text-xs font-bold rounded-xl"
              >
                Submit Review
              </button>
            </form>
          )}

          {/* Reviews List */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {reviewsList.map((rev) => (
              <div key={rev.id} className="p-5 bg-[#F5F5F0] rounded-2xl border border-[#E9E9E0]">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-1 text-[#D97757]">
                    {[...Array(rev.rating)].map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-current" />
                    ))}
                  </div>
                  <span className="text-[11px] text-[#2D2D2A]/50">{rev.date}</span>
                </div>
                <p className="text-xs text-[#2D2D2A]/80 leading-relaxed italic mb-3">
                  "{rev.comment}"
                </p>
                <div className="flex items-center justify-between text-xs">
                  <div>
                    <span className="font-bold text-[#2D2D2A]">{rev.customerName}</span>
                    <span className="text-[#5A5A40] text-[11px] block">{rev.location}</span>
                  </div>
                  <span className="text-[10px] bg-emerald-100 text-emerald-800 font-bold px-2 py-0.5 rounded-full">
                    Verified Buyer
                  </span>
                </div>
              </div>
            ))}
          </div>

        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <div className="mt-12 space-y-6">
            <h3 className="font-serif text-2xl font-bold text-[#2D2D2A]">
              You May Also Like
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              {relatedProducts.map((p) => (
                <div
                  key={p.id}
                  onClick={() => onSelectProduct(p)}
                  className="p-4 bg-white rounded-2xl border border-[#E9E9E0] cursor-pointer hover:border-[#5A5A40] transition-all flex gap-4 items-center"
                >
                  <img
                    src={p.mainImage}
                    alt={p.name}
                    className="w-20 h-20 object-cover rounded-xl bg-[#E9E9E0]"
                    referrerPolicy="no-referrer"
                  />
                  <div>
                    <h4 className="font-serif font-bold text-xs text-[#2D2D2A] line-clamp-1">{p.name}</h4>
                    <span className="text-[11px] text-[#5A5A40] block mt-0.5">{p.scent}</span>
                    <span className="font-bold text-xs text-[#2D2D2A] block mt-1">
                      From {formatTzs(p.variants[0]?.priceTzs || 5000)}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

      </div>
    </div>
  );
};

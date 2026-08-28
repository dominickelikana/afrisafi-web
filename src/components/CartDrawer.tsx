import React, { useState } from 'react';
import { X, ShoppingBag, Trash2, Plus, Minus, ArrowRight, Tag, Truck, Check } from 'lucide-react';
import { TANZANIA_REGIONS, formatTzs } from '../data/initialData';
import { useCart } from '../context/CartContext';

interface CartDrawerProps {
  onCheckout: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({ onCheckout }) => {
  const {
    cart,
    removeFromCart,
    updateQuantity,
    isCartOpen,
    setIsCartOpen,
    selectedRegion,
    setSelectedRegion,
    promoCode,
    setPromoCode,
    discountPercent,
    subtotalTzs,
    discountTzs,
    deliveryFeeTzs,
    totalTzs,
    itemCount,
  } = useCart();

  const [inputCode, setInputCode] = useState(promoCode);
  const [promoMessage, setPromoMessage] = useState('');

  if (!isCartOpen) return null;

  const handleApplyPromo = () => {
    if (!inputCode.trim()) return;
    setPromoCode(inputCode);
    const code = inputCode.trim().toUpperCase();
    if (code === 'KARIBU10') {
      setPromoMessage('10% Karibu Discount Applied!');
    } else if (code === 'REFILL15') {
      setPromoMessage('15% Bulk Refill Discount Applied!');
    } else {
      setPromoMessage('Invalid promo code. Try KARIBU10');
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Backdrop */}
      <div
        onClick={() => setIsCartOpen(false)}
        className="absolute inset-0 bg-black/50 backdrop-blur-sm transition-opacity"
      />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-[#F5F5F0] shadow-2xl flex flex-col justify-between border-l border-[#E9E9E0]">
          
          {/* Header */}
          <div className="p-5 bg-[#5A5A40] text-white flex items-center justify-between">
            <div className="flex items-center gap-2">
              <ShoppingBag className="w-5 h-5 text-[#D97757]" />
              <h3 className="font-serif text-lg font-bold">Your Soap Cart ({itemCount})</h3>
            </div>
            <button
              onClick={() => setIsCartOpen(false)}
              className="p-1 rounded-lg hover:bg-white/10 text-white transition-colors"
              id="cart-close-btn"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Cart Items List */}
          <div className="flex-1 overflow-y-auto p-5 space-y-4">
            {cart.length > 0 ? (
              cart.map((item) => {
                const volLabel =
                  item.variant.volumeMl >= 1000
                    ? `${item.variant.volumeMl / 1000} Litre`
                    : `${item.variant.volumeMl}ml`;
                return (
                  <div
                    key={item.variant.id}
                    className="p-3.5 bg-[#E9E9E0]/50 rounded-xl border border-[#E9E9E0] flex items-center gap-3"
                  >
                    <img
                      src={item.variant.image || item.product.mainImage}
                      alt={item.product.name}
                      className="w-16 h-16 object-cover rounded-lg bg-[#E9E9E0] shrink-0"
                      referrerPolicy="no-referrer"
                    />

                    <div className="flex-1 min-w-0">
                      <h4 className="font-serif text-xs font-bold text-[#2D2D2A] truncate">
                        {item.product.name}
                      </h4>
                      <div className="flex items-center gap-2 text-[11px] text-[#5A5A40] font-semibold mt-0.5">
                        <span className="bg-[#E0E7E1] px-2 py-0.5 rounded text-[10px]">
                          {volLabel}
                        </span>
                        {item.variant.isBulkRefill && (
                          <span className="text-[#D97757] font-bold">Bulk Refill</span>
                        )}
                      </div>
                      <div className="font-semibold text-xs text-[#2D2D2A] mt-1">
                        {formatTzs(item.variant.priceTzs)}
                      </div>
                    </div>

                    {/* Quantity Controls */}
                    <div className="flex flex-col items-end gap-2">
                      <button
                        onClick={() => removeFromCart(item.variant.id)}
                        className="text-[#D97757] hover:text-red-700 p-1"
                        title="Remove item"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>

                      <div className="flex items-center border border-[#5A5A40]/30 rounded-lg bg-white overflow-hidden text-xs">
                        <button
                          onClick={() => updateQuantity(item.variant.id, item.quantity - 1)}
                          className="px-2 py-1 text-[#2D2D2A] hover:bg-[#E9E9E0]"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="px-2 font-bold text-[#2D2D2A]">{item.quantity}</span>
                        <button
                          onClick={() => updateQuantity(item.variant.id, item.quantity + 1)}
                          className="px-2 py-1 text-[#2D2D2A] hover:bg-[#E9E9E0]"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })
            ) : (
              <div className="text-center py-16 text-[#2D2D2A]/60 space-y-3">
                <ShoppingBag className="w-12 h-12 text-[#5A5A40]/30 mx-auto" />
                <p className="font-serif text-base font-bold text-[#2D2D2A]">Your cart is empty</p>
                <p className="text-xs">Explore our liquid hand soap, body wash, and 5L refills!</p>
              </div>
            )}
          </div>

          {/* Footer & Checkout Calculations */}
          {cart.length > 0 && (
            <div className="p-5 bg-[#E9E9E0]/60 border-t border-[#E9E9E0] space-y-3.5">
              
              {/* Region Delivery Selector */}
              <div>
                <label className="text-[11px] font-bold text-[#2D2D2A] flex items-center gap-1.5 mb-1">
                  <Truck className="w-3.5 h-3.5 text-[#5A5A40]" />
                  <span>Select Delivery Region:</span>
                </label>
                <select
                  value={selectedRegion.region}
                  onChange={(e) => {
                    const found = TANZANIA_REGIONS.find((r) => r.region === e.target.value);
                    if (found) setSelectedRegion(found);
                  }}
                  className="w-full text-xs bg-white border border-[#5A5A40]/30 rounded-lg p-2 font-medium text-[#2D2D2A] focus:outline-none"
                >
                  {TANZANIA_REGIONS.map((r) => (
                    <option key={r.region} value={r.region}>
                      {r.region} ({formatTzs(r.feeTzs)})
                    </option>
                  ))}
                </select>
              </div>

              {/* Promo Code Input */}
              <div>
                <div className="flex gap-2">
                  <div className="relative flex-1">
                    <Tag className="w-3.5 h-3.5 absolute left-2.5 top-1/2 -translate-y-1/2 text-[#2D2D2A]/50" />
                    <input
                      type="text"
                      placeholder="Promo Code (KARIBU10)"
                      value={inputCode}
                      onChange={(e) => setInputCode(e.target.value)}
                      className="w-full pl-8 pr-2 py-1.5 text-xs bg-white border border-[#E9E9E0] rounded-lg text-[#2D2D2A] uppercase"
                    />
                  </div>
                  <button
                    onClick={handleApplyPromo}
                    className="px-3 py-1.5 bg-[#5A5A40] text-white text-xs font-semibold rounded-lg hover:bg-[#484832]"
                  >
                    Apply
                  </button>
                </div>
                {promoMessage && (
                  <p className="text-[11px] text-[#5A5A40] font-semibold mt-1">{promoMessage}</p>
                )}
              </div>

              {/* Totals Breakdown */}
              <div className="space-y-1.5 text-xs border-t border-[#E9E9E0] pt-2">
                <div className="flex justify-between text-[#2D2D2A]/80">
                  <span>Subtotal:</span>
                  <span className="font-semibold">{formatTzs(subtotalTzs)}</span>
                </div>

                {discountTzs > 0 && (
                  <div className="flex justify-between text-[#D97757] font-semibold">
                    <span>Discount ({discountPercent}%):</span>
                    <span>-{formatTzs(discountTzs)}</span>
                  </div>
                )}

                <div className="flex justify-between text-[#2D2D2A]/80">
                  <span>Delivery ({selectedRegion.region.split('(')[0]}):</span>
                  <span className="font-semibold">
                    {deliveryFeeTzs === 0 ? (
                      <span className="text-emerald-800 font-bold">FREE (&gt;60k TZS)</span>
                    ) : (
                      formatTzs(deliveryFeeTzs)
                    )}
                  </span>
                </div>

                <div className="flex justify-between font-serif text-base font-bold text-[#2D2D2A] border-t border-[#5A5A40]/20 pt-2">
                  <span>Grand Total:</span>
                  <span className="text-[#5A5A40]">{formatTzs(totalTzs)}</span>
                </div>
              </div>

              {/* Proceed Button */}
              <button
                onClick={() => {
                  setIsCartOpen(false);
                  onCheckout();
                }}
                className="w-full py-3 bg-[#D97757] hover:bg-[#C06345] text-white font-medium text-sm rounded-xl shadow-lg flex items-center justify-center gap-2 transition-all"
                id="cart-proceed-checkout-btn"
              >
                <span>Proceed to Checkout</span>
                <ArrowRight className="w-4 h-4" />
              </button>

            </div>
          )}

        </div>
      </div>
    </div>
  );
};

import React, { createContext, useContext, useEffect, useState } from 'react';
import { TANZANIA_REGIONS } from '../data/initialData';
import { CartItem, Product, ProductVariant, TanzaniaRegionDelivery } from '../types';

interface CartContextType {
  cart: CartItem[];
  addToCart: (product: Product, variant: ProductVariant, quantity?: number) => void;
  removeFromCart: (variantId: string) => void;
  updateQuantity: (variantId: string, quantity: number) => void;
  clearCart: () => void;
  isCartOpen: boolean;
  setIsCartOpen: (open: boolean) => void;
  selectedRegion: TanzaniaRegionDelivery;
  setSelectedRegion: (region: TanzaniaRegionDelivery) => void;
  promoCode: string;
  setPromoCode: (code: string) => void;
  discountPercent: number;
  subtotalTzs: number;
  discountTzs: number;
  deliveryFeeTzs: number;
  totalTzs: number;
  itemCount: number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export const CartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem('afrisafi_cart');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [isCartOpen, setIsCartOpen] = useState(false);
  const [selectedRegion, setSelectedRegion] = useState<TanzaniaRegionDelivery>(TANZANIA_REGIONS[0]);
  const [promoCode, setPromoCode] = useState('');
  const [discountPercent, setDiscountPercent] = useState(0);

  useEffect(() => {
    try {
      localStorage.setItem('afrisafi_cart', JSON.stringify(cart));
    } catch {
      // ignore
    }
  }, [cart]);

  const addToCart = (product: Product, variant: ProductVariant, quantity = 1) => {
    setCart((prev) => {
      const existingIdx = prev.findIndex((item) => item.variant.id === variant.id);
      if (existingIdx > -1) {
        const updated = [...prev];
        updated[existingIdx].quantity += quantity;
        return updated;
      }
      return [...prev, { product, variant, quantity }];
    });
    setIsCartOpen(true);
  };

  const removeFromCart = (variantId: string) => {
    setCart((prev) => prev.filter((item) => item.variant.id !== variantId));
  };

  const updateQuantity = (variantId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(variantId);
      return;
    }
    setCart((prev) =>
      prev.map((item) => (item.variant.id === variantId ? { ...item, quantity } : item))
    );
  };

  const clearCart = () => {
    setCart([]);
  };

  const applyPromo = (code: string) => {
    setPromoCode(code);
    if (code.trim().toUpperCase() === 'KARIBU10') {
      setDiscountPercent(10);
    } else if (code.trim().toUpperCase() === 'REFILL15') {
      setDiscountPercent(15);
    } else {
      setDiscountPercent(0);
    }
  };

  const subtotalTzs = cart.reduce((sum, item) => sum + item.variant.priceTzs * item.quantity, 0);
  const discountTzs = Math.round((subtotalTzs * discountPercent) / 100);
  const deliveryFeeTzs = subtotalTzs >= 60000 ? 0 : selectedRegion.feeTzs;
  const totalTzs = Math.max(0, subtotalTzs - discountTzs + deliveryFeeTzs);
  const itemCount = cart.reduce((count, item) => count + item.quantity, 0);

  return (
    <CartContext.Provider
      value={{
        cart,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        isCartOpen,
        setIsCartOpen,
        selectedRegion,
        setSelectedRegion,
        promoCode,
        setPromoCode: applyPromo,
        discountPercent,
        subtotalTzs,
        discountTzs,
        deliveryFeeTzs,
        totalTzs,
        itemCount,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used within CartProvider');
  return ctx;
};

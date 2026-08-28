import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { CartDrawer } from './components/CartDrawer';
import { CartProvider } from './context/CartContext';
import { INITIAL_PRODUCTS } from './data/initialData';
import { HomePage } from './pages/HomePage';
import { ShopPage } from './pages/ShopPage';
import { ProductDetailPage } from './pages/ProductDetailPage';
import { CheckoutPage } from './pages/CheckoutPage';
import { OrderConfirmationPage } from './pages/OrderConfirmationPage';
import { OrderTrackingPage } from './pages/OrderTrackingPage';
import { AdminPage } from './pages/AdminPage';
import { Order, Product } from './types';

export default function App() {
  const [activeTab, setActiveTab] = useState<string>('home');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  
  const [products, setProducts] = useState<Product[]>(INITIAL_PRODUCTS);
  const [loadingProducts, setLoadingProducts] = useState(false);

  // Completed order for confirmation page
  const [completedOrder, setCompletedOrder] = useState<Order | null>(null);
  const [paymentRef, setPaymentRef] = useState<string>('');
  const [trackSearchQuery, setTrackSearchQuery] = useState<string>('');

  const fetchProducts = async () => {
    setLoadingProducts(true);
    try {
      const res = await fetch('/api/products');
      if (res.ok) {
        const data = await res.json();
        if (Array.isArray(data) && data.length > 0) {
          setProducts(data);
        }
      }
    } catch {
      // Use INITIAL_PRODUCTS fallback
    } finally {
      setLoadingProducts(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const handleSelectProduct = (product: Product) => {
    setSelectedProduct(product);
    setActiveTab('pdp');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOrderCompleted = (order: Order, ref: string) => {
    setCompletedOrder(order);
    setPaymentRef(ref);
    setActiveTab('confirmation');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleTrackOrderFromConfirmation = (orderNumber: string) => {
    setTrackSearchQuery(orderNumber);
    setActiveTab('track');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <CartProvider>
      <div className="min-h-screen flex flex-col bg-[#F5F5F0] text-[#2D2D2A] font-sans antialiased">
        
        {/* Header Navigation */}
        <Header
          activeTab={activeTab}
          setActiveTab={(tab) => {
            setSelectedProduct(null);
            setActiveTab(tab);
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
        />

        {/* Slide-over Cart Drawer */}
        <CartDrawer
          onCheckout={() => {
            setActiveTab('checkout');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
        />

        {/* Main Content View Switcher */}
        <main className="flex-1">
          {activeTab === 'home' && (
            <HomePage
              products={products}
              onSelectProduct={handleSelectProduct}
              setActiveTab={setActiveTab}
              setSelectedCategory={setSelectedCategory}
            />
          )}

          {activeTab === 'shop' && (
            <ShopPage
              products={products}
              onSelectProduct={handleSelectProduct}
              selectedCategory={selectedCategory}
              setSelectedCategory={setSelectedCategory}
            />
          )}

          {activeTab === 'pdp' && selectedProduct && (
            <ProductDetailPage
              product={selectedProduct}
              allProducts={products}
              onBack={() => {
                setActiveTab('shop');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              onSelectProduct={handleSelectProduct}
            />
          )}

          {activeTab === 'about' && (
            <div className="py-8">
              <HomePage
                products={products}
                onSelectProduct={handleSelectProduct}
                setActiveTab={setActiveTab}
                setSelectedCategory={setSelectedCategory}
              />
            </div>
          )}

          {activeTab === 'checkout' && (
            <CheckoutPage
              onOrderCompleted={handleOrderCompleted}
              onBackToCart={() => {
                setActiveTab('shop');
              }}
            />
          )}

          {activeTab === 'confirmation' && completedOrder && (
            <OrderConfirmationPage
              order={completedOrder}
              paymentReference={paymentRef}
              onTrackOrder={handleTrackOrderFromConfirmation}
              onContinueShopping={() => {
                setActiveTab('shop');
              }}
            />
          )}

          {activeTab === 'track' && (
            <OrderTrackingPage
              initialSearchQuery={trackSearchQuery}
              onContinueShopping={() => {
                setActiveTab('shop');
              }}
            />
          )}

          {activeTab === 'admin' && (
            <AdminPage
              products={products}
              onRefreshProducts={fetchProducts}
            />
          )}
        </main>

        {/* Footer */}
        <Footer
          setActiveTab={(tab) => {
            setSelectedProduct(null);
            setActiveTab(tab);
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
        />

      </div>
    </CartProvider>
  );
}

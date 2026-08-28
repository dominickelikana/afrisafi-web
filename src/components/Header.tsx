import React, { useState } from 'react';
import { Droplet, ShoppingBag, Search, Menu, X, ShieldCheck, PhoneCall, LayoutDashboard } from 'lucide-react';
import { useCart } from '../context/CartContext';

interface HeaderProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  onOpenSearch?: () => void;
}

export const Header: React.FC<HeaderProps> = ({ activeTab, setActiveTab }) => {
  const { itemCount, setIsCartOpen } = useCart();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { id: 'home', label: 'Home' },
    { id: 'shop', label: 'Shop All Soaps' },
    { id: 'refills', label: '5L Bulk Refills' },
    { id: 'about', label: 'Our Story' },
    { id: 'track', label: 'Track Order' },
  ];

  return (
    <header className="sticky top-0 z-40 bg-[#F5F5F0]/95 backdrop-blur-md border-b border-[#E9E9E0] transition-all">
      {/* Top Banner Notice */}
      <div className="bg-[#5A5A40] text-white py-2 px-4 text-xs font-medium text-center flex items-center justify-center gap-2">
        <span className="inline-block w-2 h-2 rounded-full bg-[#D97757] animate-pulse"></span>
        <span>Karibu! Free Delivery on orders over 60,000 TZS across Dar es Salaam & regional Tanzania via M-Pesa.</span>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Logo */}
          <button
            onClick={() => setActiveTab('home')}
            className="flex items-center gap-3 text-left focus:outline-none group"
            id="header-brand-logo"
          >
            <div className="w-11 h-11 rounded-xl bg-[#5A5A40] text-[#F5F5F0] flex items-center justify-center shadow-sm group-hover:bg-[#484832] transition-colors">
              <Droplet className="w-6 h-6 fill-current text-[#D97757]" />
            </div>
            <div>
              <span className="font-serif text-2xl font-bold tracking-tight text-[#2D2D2A] block">
                AfriSafi
              </span>
              <span className="text-[10px] uppercase tracking-widest text-[#5A5A40] font-semibold block -mt-1">
                Botanicals Tanzania
              </span>
            </div>
          </button>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => {
                  setActiveTab(link.id === 'refills' ? 'shop' : link.id);
                }}
                className={`text-sm font-medium transition-colors relative py-1 ${
                  activeTab === link.id || (link.id === 'refills' && activeTab === 'shop')
                    ? 'text-[#5A5A40] font-semibold'
                    : 'text-[#2D2D2A]/70 hover:text-[#5A5A40]'
                }`}
              >
                {link.label}
                {(activeTab === link.id || (link.id === 'refills' && activeTab === 'shop')) && (
                  <span className="absolute bottom-0 left-0 w-full h-0.5 bg-[#5A5A40] rounded-full" />
                )}
              </button>
            ))}
          </nav>

          {/* Right Actions */}
          <div className="flex items-center gap-3 sm:gap-4">
            
            {/* WhatsApp Contact button */}
            <a
              href="https://wa.me/255754000000?text=Hello%20AfriSafi,%20I%20have%20an%20inquiry%20about%20liquid%20soaps"
              target="_blank"
              rel="noreferrer"
              className="hidden lg:flex items-center gap-2 px-3.5 py-1.5 text-xs font-semibold text-[#5A5A40] bg-[#E0E7E1] hover:bg-[#5A5A40] hover:text-white rounded-full transition-colors"
              title="Chat with us on WhatsApp"
            >
              <PhoneCall className="w-3.5 h-3.5" />
              <span>WhatsApp Us</span>
            </a>

            {/* Admin Dashboard button */}
            <button
              onClick={() => setActiveTab('admin')}
              className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-full border transition-colors ${
                activeTab === 'admin'
                  ? 'bg-[#D97757] text-white border-[#D97757]'
                  : 'border-[#5A5A40]/30 text-[#5A5A40] hover:bg-[#5A5A40]/10'
              }`}
              id="header-admin-btn"
            >
              <LayoutDashboard className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Admin Panel</span>
            </button>

            {/* Cart Button */}
            <button
              onClick={() => setIsCartOpen(true)}
              className="relative p-2.5 rounded-full bg-[#E9E9E0] hover:bg-[#E0E7E1] text-[#2D2D2A] transition-colors"
              id="header-cart-btn"
              aria-label="Open Cart"
            >
              <ShoppingBag className="w-5 h-5 text-[#5A5A40]" />
              {itemCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-[#D97757] text-white text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center shadow-sm animate-bounce">
                  {itemCount}
                </span>
              )}
            </button>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 text-[#2D2D2A] focus:outline-none"
              id="mobile-menu-toggle"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Navigation */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#F5F5F0] border-b border-[#E9E9E0] px-4 pt-3 pb-6 space-y-3">
          {navLinks.map((link) => (
            <button
              key={link.id}
              onClick={() => {
                setActiveTab(link.id === 'refills' ? 'shop' : link.id);
                setMobileMenuOpen(false);
              }}
              className={`block w-full text-left py-2 px-3 text-base font-medium rounded-lg ${
                activeTab === link.id
                  ? 'bg-[#5A5A40] text-white'
                  : 'text-[#2D2D2A] hover:bg-[#E9E9E0]'
              }`}
            >
              {link.label}
            </button>
          ))}
          <div className="pt-2 border-t border-[#E9E9E0] flex items-center justify-between">
            <button
              onClick={() => {
                setActiveTab('admin');
                setMobileMenuOpen(false);
              }}
              className="flex items-center gap-2 text-sm font-semibold text-[#D97757]"
            >
              <LayoutDashboard className="w-4 h-4" />
              <span>Admin Dashboard</span>
            </button>
            <a
              href="https://wa.me/255754000000"
              target="_blank"
              rel="noreferrer"
              className="text-xs text-[#5A5A40] underline font-medium"
            >
              WhatsApp (+255)
            </a>
          </div>
        </div>
      )}
    </header>
  );
};

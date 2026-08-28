import React from 'react';
import { Droplet, Phone, Mail, MapPin, ShieldCheck, Heart } from 'lucide-react';

interface FooterProps {
  setActiveTab: (tab: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ setActiveTab }) => {
  return (
    <footer className="bg-[#2D2D2A] text-[#F5F5F0] pt-16 pb-12 border-t border-[#5A5A40]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-[#5A5A40]/40">
          
          {/* Brand Info */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#5A5A40] text-[#F5F5F0] flex items-center justify-center">
                <Droplet className="w-5 h-5 fill-current text-[#D97757]" />
              </div>
              <div>
                <span className="font-serif text-2xl font-bold tracking-tight block">
                  AfriSafi
                </span>
                <span className="text-[10px] uppercase tracking-widest text-[#D97757] font-semibold block -mt-1">
                  Botanicals Tanzania
                </span>
              </div>
            </div>

            <p className="text-xs text-[#E9E9E0]/80 leading-relaxed max-w-sm font-sans">
              Handcrafted natural liquid soaps, hydrating body washes, citrus dish soaps, and bulk 5L eco-refills. Formulated in Dar es Salaam using pure local botanical oils.
            </p>

            <div className="pt-2 text-xs space-y-2 text-[#E9E9E0]/90">
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-[#D97757] shrink-0" />
                <span>Haile Selassie Road, Oysterbay, Dar es Salaam, Tanzania</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-[#D97757] shrink-0" />
                <span>+255 754 000 000 / +255 713 000 000</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-[#D97757] shrink-0" />
                <span>info@afrisafi.co.tz</span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-3">
            <h4 className="font-serif font-bold text-sm text-[#D97757] uppercase tracking-wider">
              Liquid Soap Range
            </h4>
            <ul className="space-y-2 text-xs text-[#E9E9E0]/80 font-medium">
              <li>
                <button onClick={() => setActiveTab('shop')} className="hover:text-[#D97757] transition-colors">
                  Zanzibar Lemongrass Hand Wash
                </button>
              </li>
              <li>
                <button onClick={() => setActiveTab('shop')} className="hover:text-[#D97757] transition-colors">
                  Baobab & Hibiscus Body Wash
                </button>
              </li>
              <li>
                <button onClick={() => setActiveTab('shop')} className="hover:text-[#D97757] transition-colors">
                  MajiSafi Citrus Dish Soap
                </button>
              </li>
              <li>
                <button onClick={() => setActiveTab('shop')} className="hover:text-[#D97757] transition-colors">
                  SafiSafu Eucalyptus Laundry Soap
                </button>
              </li>
              <li>
                <button onClick={() => setActiveTab('shop')} className="hover:text-[#D97757] transition-colors font-bold text-[#D97757]">
                  5L & 10L Bulk Refill Jugs
                </button>
              </li>
            </ul>
          </div>

          {/* Help & Track */}
          <div className="space-y-3">
            <h4 className="font-serif font-bold text-sm text-[#D97757] uppercase tracking-wider">
              Customer Support
            </h4>
            <ul className="space-y-2 text-xs text-[#E9E9E0]/80 font-medium">
              <li>
                <button onClick={() => setActiveTab('track')} className="hover:text-[#D97757] transition-colors">
                  Track Order Status
                </button>
              </li>
              <li>
                <button onClick={() => setActiveTab('about')} className="hover:text-[#D97757] transition-colors">
                  Our Story & Ingredients
                </button>
              </li>
              <li>
                <button onClick={() => setActiveTab('admin')} className="hover:text-[#D97757] transition-colors">
                  Store Admin Portal
                </button>
              </li>
              <li>
                <a href="https://wa.me/255754000000" target="_blank" rel="noreferrer" className="hover:text-[#D97757] transition-colors">
                  WhatsApp Support (+255)
                </a>
              </li>
            </ul>
          </div>

          {/* Mobile Money Payments */}
          <div className="space-y-3">
            <h4 className="font-serif font-bold text-sm text-[#D97757] uppercase tracking-wider">
              Supported Payments
            </h4>
            <p className="text-xs text-[#E9E9E0]/70 leading-relaxed">
              Processed securely via Selcom Pay Aggregator. No card or PIN stored.
            </p>
            <div className="flex flex-wrap gap-1.5 pt-1 text-[10px] font-bold">
              <span className="px-2 py-1 bg-red-900/60 text-red-200 rounded border border-red-700/50">
                Vodacom M-Pesa
              </span>
              <span className="px-2 py-1 bg-blue-900/60 text-blue-200 rounded border border-blue-700/50">
                Tigo Pesa
              </span>
              <span className="px-2 py-1 bg-red-950 text-red-300 rounded border border-red-800/50">
                Airtel Money
              </span>
              <span className="px-2 py-1 bg-orange-900/60 text-orange-200 rounded border border-orange-700/50">
                HaloPesa
              </span>
              <span className="px-2 py-1 bg-zinc-800 text-zinc-200 rounded border border-zinc-700">
                Visa / Mastercard
              </span>
            </div>
          </div>

        </div>

        {/* Bottom copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#E9E9E0]/60">
          <p>© 2026 AfriSafi Botanicals Tanzania. All Rights Reserved.</p>
          <div className="flex items-center gap-1">
            <span>Made with</span>
            <Heart className="w-3.5 h-3.5 text-[#D97757] fill-current" />
            <span>and Tanzanian Botanicals in Dar es Salaam</span>
          </div>
        </div>

      </div>
    </footer>
  );
};

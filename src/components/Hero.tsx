import React from 'react';
import { ArrowRight, Sparkles, RefreshCw, CheckCircle2 } from 'lucide-react';

interface HeroProps {
  onShopClick: () => void;
  onRefillsClick: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onShopClick, onRefillsClick }) => {
  return (
    <section className="relative overflow-hidden bg-[#F5F5F0] pt-8 pb-16 lg:pt-12 lg:pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Text Content */}
          <div className="lg:col-span-7 space-y-6">
            
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#E0E7E1] text-[#5A5A40] text-xs font-semibold tracking-wide border border-[#5A5A40]/20">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Handcrafted in Dar es Salaam & Arusha</span>
            </div>

            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold text-[#2D2D2A] tracking-tight leading-[1.15]">
              Pure Botanical <br />
              <span className="text-[#5A5A40] italic font-normal">Liquid Soaps</span> & Bulk Refills
            </h1>

            <p className="text-base sm:text-lg text-[#2D2D2A]/80 max-w-2xl leading-relaxed font-sans">
              Artisanal hand soaps, body washes, grease-cutting dishwashing liquids, and eucalyptus laundry soaps. Enriched with Tanzanian coconut oil, Zanzibar lemongrass, and Pemba cloves.
            </p>

            <div className="pt-2 flex flex-wrap gap-y-2 gap-x-6 text-xs sm:text-sm font-medium text-[#2D2D2A]/90">
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-[#5A5A40]" /> 100% Biodegradable
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-[#5A5A40]" /> Gentle Pump Bottles & 5L Refills
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-[#5A5A40]" /> Pay with M-Pesa / Tigo Pesa
              </span>
            </div>

            {/* CTAs */}
            <div className="pt-4 flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
              <button
                onClick={onShopClick}
                className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-xl bg-[#5A5A40] hover:bg-[#484832] text-white font-medium text-base shadow-lg shadow-[#5A5A40]/20 transition-all hover:translate-y-[-1px]"
                id="hero-shop-cta"
              >
                <span>Shop All Soaps</span>
                <ArrowRight className="w-5 h-5" />
              </button>

              <button
                onClick={onRefillsClick}
                className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-xl bg-[#E9E9E0] hover:bg-[#E0E7E1] text-[#2D2D2A] font-medium text-base border border-[#5A5A40]/20 transition-all"
                id="hero-refills-cta"
              >
                <RefreshCw className="w-4 h-4 text-[#5A5A40]" />
                <span>Save with 5L Refills</span>
              </button>
            </div>

            {/* Mobile money badge pill */}
            <div className="pt-4 flex items-center gap-3 text-xs text-[#2D2D2A]/60">
              <span>Instant Checkout via:</span>
              <div className="flex items-center gap-1.5 font-bold text-[#2D2D2A]">
                <span className="px-2 py-0.5 rounded bg-red-100 text-red-700">M-Pesa</span>
                <span className="px-2 py-0.5 rounded bg-blue-100 text-blue-700">Tigo Pesa</span>
                <span className="px-2 py-0.5 rounded bg-red-50 text-red-600">Airtel</span>
                <span className="px-2 py-0.5 rounded bg-orange-100 text-orange-700">HaloPesa</span>
              </div>
            </div>

          </div>

          {/* Right Image Showcase */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-md lg:max-w-none rounded-3xl overflow-hidden shadow-2xl border-4 border-white bg-[#E9E9E0]">
              <img
                src="https://images.unsplash.com/photo-1607006344380-b6775a0824a7?q=80&w=800&auto=format&fit=crop"
                alt="Artisanal Tanzanian Liquid Soap Bottle with Lemongrass and Natural Bubbles"
                className="w-full h-[420px] sm:h-[480px] object-cover"
                referrerPolicy="no-referrer"
              />
              
              {/* Floating Refill Badge */}
              <div className="absolute bottom-6 left-6 right-6 p-4 rounded-2xl bg-[#F5F5F0]/90 backdrop-blur-md border border-white/50 shadow-xl flex items-center justify-between">
                <div>
                  <span className="text-[10px] uppercase font-bold text-[#D97757] tracking-wider block">
                    Eco Bulk Refill
                  </span>
                  <p className="font-serif text-base font-bold text-[#2D2D2A]">
                    5 Litre Family & Commercial Jug
                  </p>
                  <p className="text-xs text-[#5A5A40] font-medium">
                    Save ~35% TZS per Litre vs 500ml bottles
                  </p>
                </div>
                <div className="w-12 h-12 rounded-full bg-[#5A5A40] text-white flex items-center justify-center font-bold text-xs shrink-0 shadow-md">
                  -35%
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

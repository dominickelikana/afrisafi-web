import React from 'react';
import { RefreshCw, CheckCircle2, ArrowRight } from 'lucide-react';

interface RefillBannerProps {
  onShopRefills: () => void;
}

export const RefillBanner: React.FC<RefillBannerProps> = ({ onShopRefills }) => {
  return (
    <section className="py-16 bg-[#5A5A40] text-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          
          <div className="lg:col-span-7 space-y-5">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-[#E0E7E1] text-xs font-semibold border border-white/20">
              <RefreshCw className="w-3.5 h-3.5" />
              <span>Smart Eco Savings in Tanzania</span>
            </div>

            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight leading-tight">
              Switch to 5L Bulk Refills & <br className="hidden sm:inline" />
              <span className="text-[#D97757] italic">Save Up to 35% TZS</span>
            </h2>

            <p className="text-sm sm:text-base text-[#E0E7E1] leading-relaxed max-w-xl font-sans">
              Keep your existing pump bottles and refill them easily. Perfect for busy Tanzanian households, offices, restaurants, schools, and boutique hotels in Dar es Salaam and regions.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 text-xs text-[#E0E7E1]">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#D97757]" />
                <span>Cuts single-use plastic waste by 80%</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#D97757]" />
                <span>Lowest Price per Litre guaranteed</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#D97757]" />
                <span>Heavy-duty jug with sturdy handle</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#D97757]" />
                <span>Delivered directly to your door</span>
              </div>
            </div>

            <div className="pt-4">
              <button
                onClick={onShopRefills}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#D97757] hover:bg-[#C06345] text-white font-medium text-sm shadow-lg transition-all"
                id="refill-banner-cta"
              >
                <span>Browse All 5L & 10L Refills</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative bg-white/10 p-6 rounded-3xl border border-white/20 backdrop-blur-sm text-center">
              <img
                src="https://images.unsplash.com/photo-1585421514284-efb74c2b69ba?q=80&w=800&auto=format&fit=crop"
                alt="5L Liquid Soap Bulk Refill Jug"
                className="w-full h-64 object-cover rounded-2xl mb-4 shadow-md"
                referrerPolicy="no-referrer"
              />
              <div className="flex items-center justify-around text-xs font-semibold text-white/90">
                <div>
                  <span className="block text-xl font-bold text-[#E0E7E1]">5,000ml</span>
                  <span>Family Size</span>
                </div>
                <div className="h-8 w-px bg-white/20" />
                <div>
                  <span className="block text-xl font-bold text-[#D97757]">13,000 TZS</span>
                  <span>Per Litre Average</span>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

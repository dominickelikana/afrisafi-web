import React from 'react';
import { Droplet, Leaf, Shield, HeartHandshake } from 'lucide-react';

export const AboutSection: React.FC = () => {
  return (
    <section className="py-16 bg-[#E0E7E1]/40 border-y border-[#E9E9E0]" id="about-story">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#5A5A40] text-white text-xs font-semibold">
              <Leaf className="w-3.5 h-3.5 text-[#D97757]" />
              <span>Crafted in Tanzania</span>
            </div>

            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#2D2D2A] leading-tight">
              Our Passion for Pure, Natural Liquid Soaps
            </h2>

            <p className="text-sm text-[#2D2D2A]/80 leading-relaxed font-sans">
              AfriSafi Botanicals was born in Dar es Salaam with a clear mission: to replace harsh synthetic chemical soaps with gentle, plant-powered liquid formulas handcrafted from local Tanzanian botanical ingredients.
            </p>

            <p className="text-sm text-[#2D2D2A]/80 leading-relaxed font-sans">
              We source raw coconut oil from coastal palm groves, fresh steam-distilled lemongrass from Zanzibar, clove oil from Pemba spice farmers, and wild baobab seed oil from Arusha. Every bottle is 100% biodegradable, cruelty-free, and safe for your family and the environment.
            </p>

            <div className="grid grid-cols-2 gap-4 pt-2">
              <div className="p-4 rounded-xl bg-[#F5F5F0] border border-[#E9E9E0]">
                <Droplet className="w-6 h-6 text-[#5A5A40] mb-2" />
                <h4 className="font-serif font-bold text-sm text-[#2D2D2A]">Gentle Saponification</h4>
                <p className="text-xs text-[#2D2D2A]/70 mt-1">Sulfate-free liquid soap formulas that retain natural glycerin.</p>
              </div>

              <div className="p-4 rounded-xl bg-[#F5F5F0] border border-[#E9E9E0]">
                <HeartHandshake className="w-6 h-6 text-[#D97757] mb-2" />
                <h4 className="font-serif font-bold text-sm text-[#2D2D2A]">Local Farmers First</h4>
                <p className="text-xs text-[#2D2D2A]/70 mt-1">Direct fair-trade sourcing from smallholder Tanzanian growers.</p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 relative">
            <div className="rounded-3xl overflow-hidden border-4 border-white shadow-xl bg-[#E9E9E0]">
              <img
                src="https://images.unsplash.com/photo-1600857544200-b2f666a9a2ec?q=80&w=800&auto=format&fit=crop"
                alt="Natural botanical soap crafting with lemongrass and coconut oils in Tanzania"
                className="w-full h-[400px] object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

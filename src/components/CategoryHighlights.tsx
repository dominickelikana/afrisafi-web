import React from 'react';
import { ArrowRight, Sparkles } from 'lucide-react';

interface CategoryHighlightsProps {
  onSelectCategory: (category: string) => void;
}

export const CategoryHighlights: React.FC<CategoryHighlightsProps> = ({ onSelectCategory }) => {
  const categories = [
    {
      id: 'hand_soap',
      name: 'Botanical Hand Soaps',
      tagline: 'Gentle antibacterial liquid hand wash with aloe vera & Zanzibar lemongrass.',
      image: 'https://images.unsplash.com/photo-1607006344380-b6775a0824a7?q=80&w=800&auto=format&fit=crop',
      count: '4 Formulas Available',
    },
    {
      id: 'body_wash',
      name: 'Nourishing Body Wash',
      tagline: 'Hydrating shower gels with cold-pressed baobab oil and hibiscus extract.',
      image: 'https://images.unsplash.com/photo-1556228720-195a672e8a03?q=80&w=800&auto=format&fit=crop',
      count: '3 Scents Available',
    },
    {
      id: 'dish_soap',
      name: 'Citrus Dishwashing Liquid',
      tagline: 'Heavy-duty grease cutter powered by natural lemon oil & baking soda.',
      image: 'https://images.unsplash.com/photo-1585421514284-efb74c2b69ba?q=80&w=800&auto=format&fit=crop',
      count: 'Concentrated 500ml to 5L',
    },
    {
      id: 'laundry_liquid',
      name: 'Eucalyptus Laundry Detergent',
      tagline: 'High-efficiency liquid detergent for clean, eucalyptus-scented clothes.',
      image: 'https://images.unsplash.com/photo-1517677208171-0bc6725a3e60?q=80&w=800&auto=format&fit=crop',
      count: '1L to 10L Commercial',
    },
  ];

  return (
    <section className="py-16 bg-[#E9E9E0]/50 border-t border-[#E0E7E1]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-xs uppercase font-bold tracking-widest text-[#5A5A40] block mb-1">
            Shop By Need
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#2D2D2A]">
            Crafted For Every Clean
          </h2>
          <p className="text-sm text-[#2D2D2A]/70 mt-2">
            Formulated using pure plant-derived surfactants and local Tanzanian botanical oils.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((cat) => (
            <div
              key={cat.id}
              onClick={() => onSelectCategory(cat.id)}
              className="group relative bg-[#F5F5F0] rounded-2xl overflow-hidden border border-[#E9E9E0] hover:border-[#5A5A40] transition-all duration-300 hover:shadow-lg cursor-pointer flex flex-col justify-between"
            >
              <div className="aspect-[4/3] bg-[#E9E9E0] overflow-hidden relative">
                <img
                  src={cat.image}
                  alt={cat.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
                <span className="absolute bottom-3 left-3 bg-white/90 backdrop-blur-md text-[#2D2D2A] text-[10px] font-bold px-2.5 py-1 rounded-full">
                  {cat.count}
                </span>
              </div>

              <div className="p-5 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="font-serif text-lg font-bold text-[#2D2D2A] group-hover:text-[#5A5A40] transition-colors">
                    {cat.name}
                  </h3>
                  <p className="text-xs text-[#2D2D2A]/70 mt-1 leading-relaxed">
                    {cat.tagline}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-[#E9E9E0] flex items-center justify-between text-xs font-semibold text-[#5A5A40]">
                  <span>Explore Category</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

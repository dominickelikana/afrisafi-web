import React from 'react';
import { ShieldCheck, Smartphone, Truck, Sparkles, RefreshCw } from 'lucide-react';

export const TrustBadges: React.FC = () => {
  const badges = [
    {
      icon: Smartphone,
      title: 'M-Pesa & Mobile Money',
      description: 'Instant USSD push pay via M-Pesa, Tigo Pesa, Airtel Money, HaloPesa & Cards.',
    },
    {
      icon: Truck,
      title: 'Fast Tanzania Delivery',
      description: 'Same-day delivery in Dar es Salaam; 24-48 hrs across Arusha, Mwanza & regions.',
    },
    {
      icon: RefreshCw,
      title: 'Bulk Refill Savings',
      description: 'Buy in 5L & 10L eco-refills — save up to 35% vs single pump bottles.',
    },
    {
      icon: Sparkles,
      title: 'Pure Tanzanian Botanicals',
      description: 'Handcrafted with coconut oil, Zanzibar lemongrass, Pemba clove & baobab.',
    },
  ];

  return (
    <section className="bg-[#E9E9E0] border-y border-[#E0E7E1] py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {badges.map((badge, idx) => {
            const IconComponent = badge.icon;
            return (
              <div key={idx} className="flex items-start gap-4 p-4 rounded-xl bg-[#F5F5F0]/80 border border-[#E0E7E1]">
                <div className="p-2.5 rounded-lg bg-[#5A5A40] text-white shrink-0">
                  <IconComponent className="w-5 h-5 text-[#D97757]" />
                </div>
                <div>
                  <h4 className="font-semibold text-sm text-[#2D2D2A]">{badge.title}</h4>
                  <p className="text-xs text-[#2D2D2A]/70 mt-1 leading-relaxed">{badge.description}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

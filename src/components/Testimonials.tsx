import React from 'react';
import { Star, Quote, CheckCircle2 } from 'lucide-react';
import { SAMPLE_REVIEWS } from '../data/initialData';

export const Testimonials: React.FC = () => {
  return (
    <section className="py-16 bg-[#F5F5F0]" id="testimonials">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-xs uppercase font-bold tracking-widest text-[#5A5A40] block mb-1">
            Real Tanzanian Feedback
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#2D2D2A]">
            Loved by Homes & Businesses
          </h2>
          <p className="text-sm text-[#2D2D2A]/70 mt-2 font-sans">
            See why customers across Dar es Salaam, Arusha, Mwanza, and Dodoma trust AfriSafi.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {SAMPLE_REVIEWS.map((rev) => (
            <div
              key={rev.id}
              className="bg-[#E9E9E0]/50 p-6 rounded-2xl border border-[#E9E9E0] flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center gap-1 text-[#D97757] mb-3">
                  {[...Array(rev.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-current" />
                  ))}
                </div>
                <p className="text-xs text-[#2D2D2A]/80 leading-relaxed italic mb-4">
                  "{rev.comment}"
                </p>
              </div>

              <div className="pt-3 border-t border-[#E9E9E0] flex items-center justify-between text-xs">
                <div>
                  <span className="font-bold text-[#2D2D2A] block">{rev.customerName}</span>
                  <span className="text-[#5A5A40] font-medium text-[11px]">{rev.location}</span>
                </div>
                {rev.verifiedPurchase && (
                  <span className="flex items-center gap-1 text-[10px] font-semibold text-emerald-800 bg-emerald-100 px-2 py-0.5 rounded-full">
                    <CheckCircle2 className="w-3 h-3" /> Verified
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

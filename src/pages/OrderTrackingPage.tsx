import React, { useState, useEffect } from 'react';
import { Search, Truck, CheckCircle2, PackageCheck, Clock, MapPin, AlertCircle, PhoneCall } from 'lucide-react';
import { formatTzs } from '../data/initialData';
import { Order } from '../types';

interface OrderTrackingPageProps {
  initialSearchQuery?: string;
  onContinueShopping: () => void;
}

export const OrderTrackingPage: React.FC<OrderTrackingPageProps> = ({
  initialSearchQuery = '',
  onContinueShopping,
}) => {
  const [query, setQuery] = useState(initialSearchQuery);
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(false);

  const fetchTrackOrders = async (searchTerm: string) => {
    if (!searchTerm.trim()) return;
    setLoading(true);
    setSearched(true);
    try {
      const clean = searchTerm.trim();
      const isPhone = /^\d+$/.test(clean) || clean.startsWith('+');
      const param = isPhone ? `phone=${encodeURIComponent(clean)}` : `orderNumber=${encodeURIComponent(clean)}`;

      const res = await fetch(`/api/orders/track?${param}`);
      if (res.ok) {
        const data = await res.json();
        setOrders(data);
      } else {
        setOrders([]);
      }
    } catch (err) {
      setOrders([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (initialSearchQuery) {
      fetchTrackOrders(initialSearchQuery);
    }
  }, [initialSearchQuery]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    fetchTrackOrders(query);
  };

  const getStatusStepIndex = (status: string) => {
    switch (status) {
      case 'pending': return 1;
      case 'paid': return 2;
      case 'shipped': return 3;
      case 'delivered': return 4;
      default: return 1;
    }
  };

  const steps = [
    { title: 'Order Received', desc: 'Recorded in database' },
    { title: 'Payment Confirmed', desc: 'Selcom Mobile Money verified' },
    { title: 'Packed & Bottled', desc: 'Dispatched from Dar warehouse' },
    { title: 'Out For Delivery', desc: 'Rider on the way' },
  ];

  return (
    <div className="py-12 bg-[#F5F5F0]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        
        {/* Header */}
        <div className="bg-[#5A5A40] text-white p-8 sm:p-10 rounded-3xl text-center space-y-4 shadow-xl">
          <Truck className="w-12 h-12 text-[#A2A282] mx-auto" />
          <h1 className="font-serif text-3xl sm:text-4xl font-bold">Track Your Liquid Soap Order</h1>
          <p className="text-sm text-[#E9E9E0] max-w-md mx-auto font-sans">
            Enter your Tanzania Phone Number (e.g. 0754123456) or Order # (e.g. AFR-2026-8942) to check live status.
          </p>

          <form onSubmit={handleSearchSubmit} className="max-w-md mx-auto flex gap-2 pt-2 font-sans">
            <div className="relative flex-1">
              <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                required
                placeholder="0754123456 or AFR-2026-8942"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-3 bg-white text-xs font-semibold text-[#2D2D2A] rounded-xl focus:outline-none placeholder-gray-400"
              />
            </div>
            <button
              type="submit"
              disabled={loading}
              className="px-6 py-3 bg-[#D97757] hover:bg-[#C06345] text-white text-xs font-bold rounded-xl shadow font-serif"
              id="track-submit-btn"
            >
              {loading ? 'Searching...' : 'Track Order'}
            </button>
          </form>
        </div>

        {/* Results List */}
        {searched && (
          <div className="space-y-6">
            {orders.length > 0 ? (
              orders.map((ord) => {
                const activeStep = getStatusStepIndex(ord.orderStatus);
                return (
                  <div key={ord.id} className="bg-white p-6 sm:p-8 rounded-3xl border border-[#E9E9E0] shadow-md space-y-6">
                    
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#E9E9E0] pb-4 font-sans">
                      <div>
                        <span className="text-xs uppercase font-bold text-[#5A5A40] block">
                          Order #{ord.orderNumber}
                        </span>
                        <span className="text-xs text-[#2D2D2A]/60">
                          Placed on: {new Date(ord.createdAt).toLocaleDateString('en-TZ')}
                        </span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="px-3 py-1 bg-[#E9E9E0] text-[#5A5A40] font-bold text-xs rounded-full">
                          {ord.orderStatus.toUpperCase()}
                        </span>
                        <span className="font-serif font-bold text-base text-[#2D2D2A]">
                          {formatTzs(ord.totalTzs)}
                        </span>
                      </div>
                    </div>

                    {/* Timeline */}
                    <div className="py-4">
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 relative">
                        {steps.map((st, idx) => {
                          const stepNum = idx + 1;
                          const isDone = activeStep >= stepNum;
                          return (
                            <div key={idx} className="flex flex-col items-center text-center space-y-2 relative z-10">
                              <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-xs transition-colors ${
                                isDone ? 'bg-[#5A5A40] text-white shadow-md' : 'bg-[#E9E9E0] text-[#2D2D2A]/40'
                              }`}>
                                {isDone ? <CheckCircle2 className="w-5 h-5" /> : stepNum}
                              </div>
                              <span className={`font-serif text-xs font-bold ${isDone ? 'text-[#2D2D2A]' : 'text-[#2D2D2A]/40'}`}>
                                {st.title}
                              </span>
                              <span className="text-[10px] text-[#2D2D2A]/60 max-w-[100px] font-sans">
                                {st.desc}
                              </span>
                            </div>
                          );
                        })}
                      </div>
                    </div>

                    {/* Customer & Items */}
                    <div className="p-4 bg-[#F5F5F0] rounded-2xl border border-[#E9E9E0] text-xs grid grid-cols-1 sm:grid-cols-2 gap-4 font-sans">
                      <div>
                        <span className="font-bold text-[#5A5A40] block uppercase mb-1">Customer & Address:</span>
                        <p className="font-bold text-[#2D2D2A]">{ord.customer.fullName}</p>
                        <p>{ord.customer.phoneNumber}</p>
                        <p>{ord.customer.deliveryAddress}, {ord.customer.region}</p>
                      </div>

                      <div>
                        <span className="font-bold text-[#5A5A40] block uppercase mb-1">Purchased Soaps:</span>
                        <ul className="space-y-1">
                          {ord.items.map((i) => (
                            <li key={i.id} className="flex justify-between">
                              <span>{i.productName} ({i.volumeMl >= 1000 ? `${i.volumeMl / 1000}L` : `${i.volumeMl}ml`}) × {i.quantity}</span>
                              <span className="font-bold">{formatTzs(i.totalPriceTzs)}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <div className="pt-2 flex justify-between items-center text-xs font-sans">
                      <span className="text-[#2D2D2A]/60">Payment Reference: {ord.paymentReference || 'SEL-PENDING'}</span>
                      <a
                        href={`https://wa.me/255754000000?text=Inquiry%20regarding%20Order%20${ord.orderNumber}`}
                        target="_blank"
                        rel="noreferrer"
                        className="flex items-center gap-1 text-[#5A5A40] font-semibold hover:underline"
                      >
                        <PhoneCall className="w-3.5 h-3.5" />
                        <span>WhatsApp Driver Support</span>
                      </a>
                    </div>

                  </div>
                );
              })
            ) : (
              <div className="text-center py-12 bg-white rounded-3xl border border-[#E9E9E0] space-y-3 font-sans">
                <AlertCircle className="w-10 h-10 text-amber-600 mx-auto" />
                <h3 className="font-serif text-lg font-bold text-[#2D2D2A]">No orders found for "{query}"</h3>
                <p className="text-xs text-[#2D2D2A]/70 max-w-sm mx-auto">
                  Please check the phone number or order number and try again. Example order number: AFR-2026-8942.
                </p>
              </div>
            )}
          </div>
        )}

      </div>
    </div>
  );
};

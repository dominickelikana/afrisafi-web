import React, { useState } from 'react';
import {
  ShieldCheck,
  CreditCard,
  Phone,
  Truck,
  ArrowLeft,
  Lock,
  Smartphone,
  CheckCircle2,
  AlertCircle
} from 'lucide-react';
import { TANZANIA_REGIONS, formatTzs } from '../data/initialData';
import { Customer, Order, PaymentProvider } from '../types';
import { useCart } from '../context/CartContext';

interface CheckoutPageProps {
  onOrderCompleted: (order: Order, paymentRef: string) => void;
  onBackToCart: () => void;
}

export const CheckoutPage: React.FC<CheckoutPageProps> = ({
  onOrderCompleted,
  onBackToCart,
}) => {
  const { cart, subtotalTzs, discountTzs, deliveryFeeTzs, totalTzs, selectedRegion, setSelectedRegion, clearCart } = useCart();

  const [customer, setCustomer] = useState<Customer>({
    fullName: '',
    phoneNumber: '',
    email: '',
    deliveryAddress: '',
    region: selectedRegion.region,
  });

  const [paymentProvider, setPaymentProvider] = useState<PaymentProvider>('mpesa');
  const [deliveryNotes, setDeliveryNotes] = useState('');
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const paymentProvidersList = [
    {
      id: 'mpesa' as PaymentProvider,
      name: 'Vodacom M-Pesa',
      code: 'M-PESA',
      color: 'bg-red-600 text-white',
      badge: 'Vodacom STK Push',
      icon: Smartphone,
    },
    {
      id: 'tigopesa' as PaymentProvider,
      name: 'Tigo Pesa',
      code: 'TIGO',
      color: 'bg-blue-600 text-white',
      badge: 'Tigo USSD Push',
      icon: Smartphone,
    },
    {
      id: 'airtelmoney' as PaymentProvider,
      name: 'Airtel Money',
      code: 'AIRTEL',
      color: 'bg-red-700 text-white',
      badge: 'Airtel STK Push',
      icon: Smartphone,
    },
    {
      id: 'halopesa' as PaymentProvider,
      name: 'HaloPesa',
      code: 'HALO',
      color: 'bg-orange-600 text-white',
      badge: 'HaloPesa Push',
      icon: Smartphone,
    },
    {
      id: 'selcom_card' as PaymentProvider,
      name: 'Visa / Mastercard',
      code: 'CARD',
      color: 'bg-zinc-800 text-white',
      badge: 'Selcom Hosted Gateway',
      icon: CreditCard,
    },
  ];

  const handleTzPhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let val = e.target.value.trim();
    setCustomer((prev) => ({ ...prev, phoneNumber: val }));
  };

  const validateForm = () => {
    if (!customer.fullName.trim()) {
      setErrorMsg('Please enter your full name.');
      return false;
    }
    if (!customer.deliveryAddress.trim()) {
      setErrorMsg('Please enter your detailed delivery address / house number.');
      return false;
    }
    const cleanPhone = customer.phoneNumber.replace(/\s+/g, '');
    const isTzPhone = /^(06|07|\+2556|\+2557|2556|2557)\d{8}$/.test(cleanPhone);
    if (!isTzPhone) {
      setErrorMsg('Please enter a valid Tanzania phone number starting with 06 or 07 (e.g., 0754123456).');
      return false;
    }
    setErrorMsg('');
    return true;
  };

  const handleSubmitOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;
    if (cart.length === 0) {
      setErrorMsg('Your cart is empty. Please add liquid soap products before checkout.');
      return;
    }

    setLoading(true);
    setErrorMsg('');

    try {
      // 1. Create order on backend
      const orderRes = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          customer,
          items: cart,
          paymentMethod: paymentProvider,
          deliveryFeeTzs,
          discountTzs,
          notes: deliveryNotes,
        }),
      });

      if (!orderRes.ok) {
        const err = await orderRes.json();
        throw new Error(err.error || 'Failed to create order');
      }

      const createdOrder: Order = await orderRes.json();

      // 2. Initiate Selcom Pay USSD Push
      const payRes = await fetch('/api/payments/initiate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          orderId: createdOrder.id,
          provider: paymentProvider,
          phoneNumber: customer.phoneNumber,
        }),
      });

      if (!payRes.ok) {
        const err = await payRes.json();
        throw new Error(err.error || 'Payment gateway connection failed');
      }

      const payData = await payRes.json();

      clearCart();
      onOrderCompleted(createdOrder, payData.transactionReference);
    } catch (err: any) {
      setErrorMsg(err.message || 'An error occurred during checkout. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="py-8 bg-[#F5F5F0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="flex items-center justify-between mb-8">
          <button
            onClick={onBackToCart}
            className="inline-flex items-center gap-2 text-xs font-semibold text-[#5A5A40] bg-[#E9E9E0] px-4 py-2 rounded-xl hover:bg-[#E0E7E1]"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Return to Cart</span>
          </button>

          <div className="flex items-center gap-2 text-xs font-semibold text-[#5A5A40]">
            <Lock className="w-4 h-4 text-emerald-800" />
            <span>256-Bit Encrypted Mobile Money Checkout</span>
          </div>
        </div>

        {errorMsg && (
          <div className="mb-6 p-4 rounded-2xl bg-red-50 border border-red-200 text-red-800 text-xs font-semibold flex items-center gap-3">
            <AlertCircle className="w-5 h-5 shrink-0 text-red-600" />
            <span>{errorMsg}</span>
          </div>
        )}

        <form onSubmit={handleSubmitOrder} className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Left Column: Customer & Payment Details */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* Step 1: Customer Details */}
            <div className="bg-white p-6 sm:p-8 rounded-3xl border border-[#E9E9E0] shadow-md space-y-4">
              <div className="flex items-center gap-3 border-b border-[#E9E9E0] pb-4">
                <div className="w-8 h-8 rounded-full bg-[#5A5A40] text-white flex items-center justify-center font-serif font-bold text-sm">
                  1
                </div>
                <div>
                  <h3 className="font-serif text-lg font-bold text-[#2D2D2A]">Delivery & Contact Details</h3>
                  <p className="text-xs text-[#2D2D2A]/60 font-sans">Where should we deliver your liquid soap order?</p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 font-sans">
                <div>
                  <label className="text-xs font-bold text-[#2D2D2A] block mb-1">
                    Full Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Halima Joseph Kassim"
                    value={customer.fullName}
                    onChange={(e) => setCustomer({ ...customer, fullName: e.target.value })}
                    className="w-full p-3 text-xs bg-[#F5F5F0] border border-[#E9E9E0] rounded-xl text-[#2D2D2A] focus:outline-none focus:ring-2 focus:ring-[#5A5A40]"
                  />
                </div>

                <div>
                  <label className="text-xs font-bold text-[#2D2D2A] block mb-1">
                    Tanzania Phone Number (M-Pesa/Tigo) <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="e.g. 0754 123 456 or 0713 987 654"
                    value={customer.phoneNumber}
                    onChange={handleTzPhoneChange}
                    className="w-full p-3 text-xs bg-[#F5F5F0] border border-[#E9E9E0] rounded-xl text-[#2D2D2A] focus:outline-none focus:ring-2 focus:ring-[#5A5A40]"
                  />
                  <span className="text-[10px] text-[#2D2D2A]/60 mt-1 block">
                    USSD push payment prompt will be sent to this number.
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 font-sans">
                <div>
                  <label className="text-xs font-bold text-[#2D2D2A] block mb-1">
                    Region / City <span className="text-red-500">*</span>
                  </label>
                  <select
                    value={customer.region}
                    onChange={(e) => {
                      const regName = e.target.value;
                      setCustomer({ ...customer, region: regName });
                      const found = TANZANIA_REGIONS.find((r) => r.region === regName);
                      if (found) setSelectedRegion(found);
                    }}
                    className="w-full p-3 text-xs bg-[#F5F5F0] border border-[#E9E9E0] rounded-xl text-[#2D2D2A] font-semibold focus:outline-none focus:ring-2 focus:ring-[#5A5A40]"
                  >
                    {TANZANIA_REGIONS.map((r) => (
                      <option key={r.region} value={r.region}>
                        {r.region} — {formatTzs(r.feeTzs)}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="text-xs font-bold text-[#2D2D2A] block mb-1">
                    Email Address <span className="text-[#2D2D2A]/40">(Optional)</span>
                  </label>
                  <input
                    type="email"
                    placeholder="e.g. halima@example.com"
                    value={customer.email}
                    onChange={(e) => setCustomer({ ...customer, email: e.target.value })}
                    className="w-full p-3 text-xs bg-[#F5F5F0] border border-[#E9E9E0] rounded-xl text-[#2D2D2A] focus:outline-none focus:ring-2 focus:ring-[#5A5A40]"
                  />
                </div>
              </div>

              <div className="font-sans">
                <label className="text-xs font-bold text-[#2D2D2A] block mb-1">
                  Exact Street / House Address / Area Landmark <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Mikocheni B, Near Rose Garden, House No 14"
                  value={customer.deliveryAddress}
                  onChange={(e) => setCustomer({ ...customer, deliveryAddress: e.target.value })}
                  className="w-full p-3 text-xs bg-[#F5F5F0] border border-[#E9E9E0] rounded-xl text-[#2D2D2A] focus:outline-none focus:ring-2 focus:ring-[#5A5A40]"
                />
              </div>

              <div className="font-sans">
                <label className="text-xs font-bold text-[#2D2D2A] block mb-1">
                  Delivery Driver Instructions <span className="text-[#2D2D2A]/40">(Optional)</span>
                </label>
                <input
                  type="text"
                  placeholder="e.g. Please call before arriving or drop at main gate guard"
                  value={deliveryNotes}
                  onChange={(e) => setDeliveryNotes(e.target.value)}
                  className="w-full p-3 text-xs bg-[#F5F5F0] border border-[#E9E9E0] rounded-xl text-[#2D2D2A] focus:outline-none"
                />
              </div>
            </div>

            {/* Step 2: Payment Provider Selection */}
            <div className="bg-white p-6 sm:p-8 rounded-3xl border border-[#E9E9E0] shadow-md space-y-4">
              <div className="flex items-center gap-3 border-b border-[#E9E9E0] pb-4">
                <div className="w-8 h-8 rounded-full bg-[#5A5A40] text-white flex items-center justify-center font-serif font-bold text-sm">
                  2
                </div>
                <div>
                  <h3 className="font-serif text-lg font-bold text-[#2D2D2A]">Payment Provider</h3>
                  <p className="text-xs text-[#2D2D2A]/60 font-sans">Routed via Selcom Pay — Select your mobile network</p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 font-sans">
                {paymentProvidersList.map((p) => {
                  const isSelected = paymentProvider === p.id;
                  return (
                    <div
                      key={p.id}
                      onClick={() => setPaymentProvider(p.id)}
                      className={`p-4 rounded-2xl border-2 cursor-pointer transition-all flex items-center justify-between ${
                        isSelected
                          ? 'border-[#5A5A40] bg-[#5A5A40]/5 shadow-sm'
                          : 'border-[#E9E9E0] bg-[#F5F5F0] hover:border-[#5A5A40]/40'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <div className={`w-9 h-9 rounded-xl flex items-center justify-center font-bold text-xs ${p.color}`}>
                          {p.code}
                        </div>
                        <div>
                          <span className="font-serif font-bold text-xs text-[#2D2D2A] block">{p.name}</span>
                          <span className="text-[10px] text-[#5A5A40] font-semibold block">{p.badge}</span>
                        </div>
                      </div>
                      <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                        isSelected ? 'border-[#5A5A40] bg-[#5A5A40]' : 'border-gray-300'
                      }`}>
                        {isSelected && <div className="w-2 h-2 rounded-full bg-white" />}
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="p-4 bg-[#E9E9E0]/50 rounded-2xl border border-[#E9E9E0] text-xs space-y-1.5 text-[#2D2D2A]/80 font-sans">
                <div className="flex items-center gap-2 font-bold text-[#5A5A40]">
                  <Smartphone className="w-4 h-4" />
                  <span>How Mobile Money Payment Works:</span>
                </div>
                <p>1. Clicking "Pay Now" sends an instant USSD Push notification directly to your phone.</p>
                <p>2. Enter your M-Pesa / Tigo Pesa PIN on your phone screen to confirm.</p>
                <p>3. Your order status updates to "PAID" instantly!</p>
              </div>
            </div>

          </div>

          {/* Right Column: Order Summary */}
          <div className="lg:col-span-5">
            <div className="bg-white p-6 sm:p-8 rounded-3xl border border-[#E9E9E0] shadow-md sticky top-28 space-y-5">
              
              <h3 className="font-serif text-lg font-bold text-[#2D2D2A] border-b border-[#E9E9E0] pb-3">
                Order Summary ({cart.length} item{cart.length > 1 ? 's' : ''})
              </h3>

              {/* Items List */}
              <div className="space-y-3 max-h-64 overflow-y-auto pr-1">
                {cart.map((item) => (
                  <div key={item.variant.id} className="flex items-center justify-between gap-3 text-xs font-sans">
                    <div className="flex items-center gap-2.5 min-w-0">
                      <img
                        src={item.variant.image || item.product.mainImage}
                        alt={item.product.name}
                        className="w-12 h-12 object-cover rounded-lg bg-[#E9E9E0] shrink-0"
                        referrerPolicy="no-referrer"
                      />
                      <div className="min-w-0">
                        <span className="font-bold text-[#2D2D2A] block truncate">{item.product.name}</span>
                        <span className="text-[#5A5A40] text-[10px] font-semibold">
                          {item.variant.volumeMl >= 1000 ? `${item.variant.volumeMl / 1000}L` : `${item.variant.volumeMl}ml`} × {item.quantity}
                        </span>
                      </div>
                    </div>
                    <span className="font-bold text-[#2D2D2A] shrink-0">
                      {formatTzs(item.variant.priceTzs * item.quantity)}
                    </span>
                  </div>
                ))}
              </div>

              {/* Calculation Breakdown */}
              <div className="border-t border-[#E9E9E0] pt-3 space-y-2 text-xs font-sans">
                <div className="flex justify-between text-[#2D2D2A]/80">
                  <span>Subtotal:</span>
                  <span className="font-semibold">{formatTzs(subtotalTzs)}</span>
                </div>

                {discountTzs > 0 && (
                  <div className="flex justify-between text-[#D97757] font-semibold">
                    <span>Discount:</span>
                    <span>-{formatTzs(discountTzs)}</span>
                  </div>
                )}

                <div className="flex justify-between text-[#2D2D2A]/80">
                  <span>Estimated Delivery ({selectedRegion.region.split('(')[0]}):</span>
                  <span className="font-semibold">
                    {deliveryFeeTzs === 0 ? <span className="text-emerald-800 font-bold">FREE</span> : formatTzs(deliveryFeeTzs)}
                  </span>
                </div>

                <div className="flex justify-between font-serif text-lg font-bold text-[#2D2D2A] border-t border-[#5A5A40]/20 pt-2">
                  <span>Total Payable:</span>
                  <span className="text-[#5A5A40]">{formatTzs(totalTzs)}</span>
                </div>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={loading}
                className="w-full py-4 bg-[#D97757] hover:bg-[#C06345] text-white font-serif font-bold text-base rounded-2xl shadow-xl flex items-center justify-center gap-2 transition-all disabled:opacity-50"
                id="checkout-submit-btn"
              >
                {loading ? (
                  <div className="flex items-center gap-2 font-sans">
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    <span>Sending USSD Push to Phone...</span>
                  </div>
                ) : (
                  <>
                    <ShieldCheck className="w-5 h-5" />
                    <span>Pay {formatTzs(totalTzs)} Now</span>
                  </>
                )}
              </button>

              <div className="text-[11px] text-[#2D2D2A]/60 text-center flex items-center justify-center gap-1.5 pt-1 font-sans">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-800" />
                <span>Selcom Mobile Money Gateway Protected</span>
              </div>

            </div>
          </div>

        </form>

      </div>
    </div>
  );
};

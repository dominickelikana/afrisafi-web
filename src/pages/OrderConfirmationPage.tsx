import React, { useState, useEffect } from 'react';
import {
  CheckCircle2,
  Clock,
  Smartphone,
  Truck,
  Download,
  AlertCircle,
  RefreshCw,
  ShoppingBag,
  ArrowRight
} from 'lucide-react';
import { formatTzs } from '../data/initialData';
import { Order, PaymentStatus } from '../types';

interface OrderConfirmationPageProps {
  order: Order;
  paymentReference: string;
  onTrackOrder: (orderNumber: string) => void;
  onContinueShopping: () => void;
}

export const OrderConfirmationPage: React.FC<OrderConfirmationPageProps> = ({
  order,
  paymentReference,
  onTrackOrder,
  onContinueShopping,
}) => {
  const [paymentStatus, setPaymentStatus] = useState<PaymentStatus>(order.paymentStatus || 'PENDING');
  const [verifying, setVerifying] = useState(false);
  const [simulatedPin, setSimulatedPin] = useState('1234');
  const [message, setMessage] = useState('USSD STK Push notification sent to your phone screen.');

  const getProviderName = (prov: string) => {
    switch (prov) {
      case 'mpesa': return 'Vodacom M-Pesa';
      case 'tigopesa': return 'Tigo Pesa';
      case 'airtelmoney': return 'Airtel Money';
      case 'halopesa': return 'HaloPesa';
      default: return 'Selcom Pay Card';
    }
  };

  const handleSimulatePaymentApproval = async (approve: boolean) => {
    setVerifying(true);
    try {
      const res = await fetch('/api/payments/verify', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          transactionReference: paymentReference,
          approve,
          pinEntered: simulatedPin,
        }),
      });

      const data = await res.json();
      if (approve && data.success) {
        setPaymentStatus('SUCCESS');
        setMessage('Payment Confirmed! USSD STK Push approved successfully.');
      } else {
        setPaymentStatus('FAILED');
        setMessage(data.message || 'Payment was declined or wrong PIN entered.');
      }
    } catch (err) {
      setMessage('Error verifying payment. Please retry.');
    } finally {
      setVerifying(false);
    }
  };

  return (
    <div className="py-12 bg-[#F5F5F0]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        
        {/* Top Banner Status */}
        <div className="bg-white p-8 rounded-3xl border border-[#E9E9E0] shadow-lg text-center space-y-4">
          {paymentStatus === 'SUCCESS' ? (
            <div className="w-16 h-16 bg-emerald-100 text-emerald-800 rounded-full flex items-center justify-center mx-auto shadow-sm">
              <CheckCircle2 className="w-10 h-10" />
            </div>
          ) : paymentStatus === 'PENDING' ? (
            <div className="w-16 h-16 bg-amber-100 text-amber-800 rounded-full flex items-center justify-center mx-auto shadow-sm animate-pulse">
              <Smartphone className="w-9 h-9" />
            </div>
          ) : (
            <div className="w-16 h-16 bg-red-100 text-red-700 rounded-full flex items-center justify-center mx-auto shadow-sm">
              <AlertCircle className="w-10 h-10" />
            </div>
          )}

          <div>
            <span className="text-xs uppercase font-bold tracking-widest text-[#5A5A40] block mb-1">
              Order #{order.orderNumber}
            </span>
            <h1 className="font-serif text-3xl font-bold text-[#2D2D2A]">
              {paymentStatus === 'SUCCESS'
                ? 'Payment Confirmed! Order Placed'
                : paymentStatus === 'PENDING'
                ? 'Action Required: USSD Push Sent to Phone'
                : 'Payment Unsuccessful — Retry USSD Push'}
            </h1>
            <p className="text-sm text-[#2D2D2A]/70 mt-1 max-w-lg mx-auto font-sans">
              {message}
            </p>
          </div>

          {/* Interactive USSD Push Simulation Box if Pending */}
          {paymentStatus === 'PENDING' && (
            <div className="p-6 bg-[#5A5A40]/10 border-2 border-dashed border-[#5A5A40]/40 rounded-2xl max-w-lg mx-auto space-y-4 text-left">
              <div className="flex items-center justify-between text-xs font-bold text-[#5A5A40]">
                <span className="flex items-center gap-1.5">
                  <Smartphone className="w-4 h-4 animate-bounce" />
                  <span>SIMULATED USSD STK PROMPT</span>
                </span>
                <span className="bg-[#5A5A40] text-white px-2 py-0.5 rounded text-[10px]">
                  {getProviderName(order.paymentMethod)}
                </span>
              </div>

              <div className="p-4 bg-white rounded-xl border border-[#5A5A40]/20 text-xs space-y-2 font-mono text-[#2D2D2A]">
                <p className="font-bold text-[#5A5A40]">
                  "{getProviderName(order.paymentMethod)}: Pay {formatTzs(order.totalTzs)} to AfriSafi Botanicals (Ref: {paymentReference})?"
                </p>
                <div className="flex items-center gap-2 pt-1">
                  <label className="text-[11px] font-sans font-semibold">Enter M-Money PIN:</label>
                  <input
                    type="password"
                    maxLength={4}
                    value={simulatedPin}
                    onChange={(e) => setSimulatedPin(e.target.value)}
                    className="w-20 p-1 border rounded text-center text-sm font-bold bg-gray-50"
                  />
                </div>
              </div>

              <div className="flex items-center gap-3">
                <button
                  onClick={() => handleSimulatePaymentApproval(true)}
                  disabled={verifying}
                  className="flex-1 py-3 bg-[#D97757] hover:bg-[#C06345] text-white font-bold text-xs rounded-xl shadow transition-all flex items-center justify-center gap-2"
                  id="approve-payment-sim-btn"
                >
                  {verifying ? (
                    <RefreshCw className="w-4 h-4 animate-spin" />
                  ) : (
                    <>
                      <CheckCircle2 className="w-4 h-4" />
                      <span>Approve & Confirm PIN</span>
                    </>
                  )}
                </button>

                <button
                  onClick={() => handleSimulatePaymentApproval(false)}
                  disabled={verifying}
                  className="px-4 py-3 bg-red-100 hover:bg-red-200 text-red-700 font-bold text-xs rounded-xl transition-all font-sans"
                >
                  Decline
                </button>
              </div>
            </div>
          )}

          {paymentStatus === 'FAILED' && (
            <button
              onClick={() => handleSimulatePaymentApproval(true)}
              className="px-6 py-3 bg-[#D97757] hover:bg-[#C06345] text-white text-xs font-bold rounded-xl shadow-md"
            >
              Retry USSD Push
            </button>
          )}

        </div>

        {/* Order Receipt Details */}
        <div className="bg-white p-8 rounded-3xl border border-[#E9E9E0] shadow-md space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#E9E9E0] pb-4">
            <div>
              <h3 className="font-serif text-lg font-bold text-[#2D2D2A]">Order Receipt Details</h3>
              <p className="text-xs text-[#2D2D2A]/60 font-sans">Transaction Reference: {paymentReference}</p>
            </div>
            <div className="flex items-center gap-2 font-sans">
              <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                paymentStatus === 'SUCCESS'
                  ? 'bg-emerald-100 text-emerald-800'
                  : 'bg-amber-100 text-amber-800'
              }`}>
                Payment: {paymentStatus}
              </span>
              <span className="px-3 py-1 rounded-full bg-[#E9E9E0] text-[#2D2D2A] text-xs font-bold">
                Order Status: {order.orderStatus.toUpperCase()}
              </span>
            </div>
          </div>

          {/* Delivery & Customer info */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 p-4 bg-[#F5F5F0] rounded-2xl border border-[#E9E9E0] text-xs font-sans">
            <div>
              <h4 className="font-bold text-[#5A5A40] uppercase tracking-wider mb-1">Customer & Delivery:</h4>
              <p className="font-semibold text-[#2D2D2A]">{order.customer.fullName}</p>
              <p className="text-[#2D2D2A]/80">{order.customer.phoneNumber}</p>
              <p className="text-[#2D2D2A]/80">{order.customer.deliveryAddress}</p>
              <p className="text-[#5A5A40] font-bold mt-1">{order.customer.region}</p>
            </div>

            <div>
              <h4 className="font-bold text-[#5A5A40] uppercase tracking-wider mb-1">Expected Delivery:</h4>
              <div className="flex items-center gap-2 text-sm font-bold text-[#2D2D2A]">
                <Truck className="w-4 h-4 text-[#5A5A40]" />
                <span>1 - 2 Business Days</span>
              </div>
              <p className="text-[#2D2D2A]/70 text-[11px] mt-1">
                Our delivery rider will call your phone prior to dropoff.
              </p>
            </div>
          </div>

          {/* Purchased Items Table */}
          <div className="space-y-3 font-sans">
            <h4 className="font-serif font-bold text-sm text-[#2D2D2A]">Purchased Items:</h4>
            <div className="divide-y divide-[#E9E9E0]">
              {order.items.map((item) => (
                <div key={item.id} className="py-3 flex items-center justify-between text-xs">
                  <div className="flex items-center gap-3">
                    <img
                      src={item.productImage}
                      alt={item.productName}
                      className="w-12 h-12 object-cover rounded-lg bg-[#E9E9E0]"
                      referrerPolicy="no-referrer"
                    />
                    <div>
                      <span className="font-bold text-[#2D2D2A] block">{item.productName}</span>
                      <span className="text-[#5A5A40] font-semibold text-[11px]">
                        {item.volumeMl >= 1000 ? `${item.volumeMl / 1000}L` : `${item.volumeMl}ml`} × {item.quantity}
                      </span>
                    </div>
                  </div>
                  <span className="font-bold text-[#2D2D2A]">
                    {formatTzs(item.totalPriceTzs)}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Receipt Totals */}
          <div className="border-t border-[#E9E9E0] pt-4 space-y-2 text-xs text-right font-sans">
            <p>Subtotal: <span className="font-bold">{formatTzs(order.subtotalTzs)}</span></p>
            <p>Delivery Fee: <span className="font-bold">{formatTzs(order.deliveryFeeTzs)}</span></p>
            <p className="font-serif text-lg font-bold text-[#5A5A40]">
              Grand Total: {formatTzs(order.totalTzs)}
            </p>
          </div>

          {/* Bottom Actions */}
          <div className="pt-4 border-t border-[#E9E9E0] flex flex-col sm:flex-row items-center justify-between gap-4 font-sans">
            <button
              onClick={() => onTrackOrder(order.orderNumber)}
              className="w-full sm:w-auto px-6 py-3 bg-[#5A5A40] text-white text-xs font-bold rounded-xl hover:bg-[#484832] flex items-center justify-center gap-2"
              id="confirm-track-btn"
            >
              <Truck className="w-4 h-4" />
              <span>Track Live Delivery Status</span>
            </button>

            <button
              onClick={onContinueShopping}
              className="w-full sm:w-auto px-6 py-3 bg-[#E9E9E0] text-[#2D2D2A] text-xs font-bold rounded-xl hover:bg-[#E0E7E1] flex items-center justify-center gap-2"
            >
              <ShoppingBag className="w-4 h-4" />
              <span>Continue Shopping</span>
            </button>
          </div>

        </div>

      </div>
    </div>
  );
};

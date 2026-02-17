import React, { useState } from 'react';
import { X, Check, ChevronLeft, CreditCard, Truck, Package } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useUI } from '../context/UIContext';

export function Checkout() {
  const { items, totalPrice, clearCart } = useCart();
  const { isCheckoutOpen, setIsCheckoutOpen, checkoutStep, setCheckoutStep } = useUI();
  const [shippingData, setShippingData] = useState({
    name: '',
    email: '',
    address: '',
    city: '',
    zip: '',
  });
  const [isSuccess, setIsSuccess] = useState(false);

  const shipping = totalPrice < 75 ? 12.99 : 0;
  const tax = totalPrice * 0.08;
  const total = totalPrice + shipping + tax;

  const handleShippingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setCheckoutStep(3);
  };

  const handlePaymentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSuccess(true);
    clearCart();
  };

  const closeCheckout = () => {
    setIsCheckoutOpen(false);
    setCheckoutStep(1);
    setIsSuccess(false);
  };

  if (!isCheckoutOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-cosmic-green/50"
        onClick={closeCheckout}
      />

      {/* Modal */}
      <div className="relative w-full max-w-2xl bg-soft-bone rounded-3xl shadow-organic overflow-hidden max-h-[90vh] flex flex-col">
        {/* Header */}
        <div className="bg-cosmic-green p-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            {checkoutStep > 1 && !isSuccess && (
              <button
                onClick={() => setCheckoutStep(checkoutStep - 1)}
                className="p-2 hover:bg-white/10 rounded-full transition-colors"
              >
                <ChevronLeft className="w-5 h-5 text-soft-bone" />
              </button>
            )}
            <h3 className="font-serif font-semibold text-soft-bone text-lg">
              {isSuccess ? 'Order Confirmed!' : 'Checkout'}
            </h3>
          </div>
          <button
            onClick={closeCheckout}
            className="p-2 hover:bg-white/10 rounded-full transition-colors"
          >
            <X className="w-5 h-5 text-soft-bone" />
          </button>
        </div>

        {/* Progress Steps */}
        {!isSuccess && (
          <div className="flex items-center justify-center gap-4 py-6 border-b border-cosmic-green/10">
            {[
              { step: 1, icon: Package, label: 'Cart' },
              { step: 2, icon: Truck, label: 'Shipping' },
              { step: 3, icon: CreditCard, label: 'Payment' },
            ].map(({ step, icon: Icon, label }) => (
              <div key={step} className="flex items-center gap-2">
                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center ${
                    checkoutStep >= step
                      ? 'bg-cosmic-green text-soft-bone'
                      : 'bg-cosmic-green/10 text-cosmic-green/30'
                  }`}
                >
                  <Icon className="w-5 h-5" />
                </div>
                <span
                  className={`text-sm font-medium ${
                    checkoutStep >= step ? 'text-cosmic-green' : 'text-cosmic-green/30'
                  }`}
                >
                  {label}
                </span>
                {step < 3 && (
                  <div
                    className={`w-8 h-0.5 mx-2 ${
                      checkoutStep > step ? 'bg-cosmic-green' : 'bg-cosmic-green/10'
                    }`}
                  />
                )}
              </div>
            ))}
          </div>
        )}

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6">
          {isSuccess ? (
            <div className="text-center py-8">
              <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <Check className="w-12 h-12 text-green-600" />
              </div>
              <h4 className="text-2xl font-serif font-semibold text-cosmic-green mb-4">
                Thank You for Your Order!
              </h4>
              <p className="text-cosmic-green/70 mb-6">
                Your order has been confirmed and will be shipped soon.
                You'll receive an email with tracking information.
              </p>
              <div className="bg-white rounded-2xl p-6 shadow-organic-sm mb-6">
                <p className="text-sm text-cosmic-green/60 mb-2">Order Number</p>
                <p className="text-xl font-mono font-bold text-cosmic-green">
                  #LS-{Date.now().toString(36).toUpperCase()}
                </p>
              </div>
              <button
                onClick={closeCheckout}
                className="px-8 py-3 bg-cosmic-green text-soft-bone rounded-full font-semibold hover:bg-cosmic-green-light transition-colors"
              >
                Continue Shopping
              </button>
            </div>
          ) : checkoutStep === 1 ? (
            // Cart Summary
            <div>
              <h4 className="text-xl font-serif font-semibold text-cosmic-green mb-6">
                Order Summary
              </h4>
              <div className="space-y-4 mb-6">
                {items.map((item) => (
                  <div key={item.id} className="flex gap-4 bg-white rounded-2xl p-4">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-20 h-20 object-cover rounded-xl"
                    />
                    <div className="flex-1">
                      <h5 className="font-semibold text-cosmic-green">{item.name}</h5>
                      <p className="text-sm text-cosmic-green/60">Qty: {item.quantity}</p>
                    </div>
                    <p className="font-bold text-cosmic-green">
                      ${(item.price * item.quantity).toFixed(2)}
                    </p>
                  </div>
                ))}
              </div>
              <div className="border-t border-cosmic-green/10 pt-4 space-y-2">
                <div className="flex justify-between text-cosmic-green/70">
                  <span>Subtotal</span>
                  <span>${totalPrice.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-cosmic-green/70">
                  <span>Shipping</span>
                  <span>{shipping === 0 ? 'Free' : `$${shipping.toFixed(2)}`}</span>
                </div>
                <div className="flex justify-between text-cosmic-green/70">
                  <span>Tax</span>
                  <span>${tax.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-xl font-bold text-cosmic-green pt-2 border-t border-cosmic-green/10">
                  <span>Total</span>
                  <span>${total.toFixed(2)}</span>
                </div>
              </div>
              <button
                onClick={() => setCheckoutStep(2)}
                className="w-full mt-6 py-4 bg-cosmic-green text-soft-bone rounded-2xl font-semibold hover:bg-cosmic-green-light transition-colors"
              >
                Continue to Shipping
              </button>
            </div>
          ) : checkoutStep === 2 ? (
            // Shipping Form
            <form onSubmit={handleShippingSubmit}>
              <h4 className="text-xl font-serif font-semibold text-cosmic-green mb-6">
                Shipping Information
              </h4>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-cosmic-green mb-2">
                    Full Name
                  </label>
                  <input
                    type="text"
                    required
                    value={shippingData.name}
                    onChange={(e) => setShippingData({ ...shippingData, name: e.target.value })}
                    className="w-full px-4 py-3 bg-white border border-cosmic-green/10 rounded-2xl focus:outline-none focus:ring-2 focus:ring-cosmic-green/20 text-cosmic-green"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-cosmic-green mb-2">
                    Email
                  </label>
                  <input
                    type="email"
                    required
                    value={shippingData.email}
                    onChange={(e) => setShippingData({ ...shippingData, email: e.target.value })}
                    className="w-full px-4 py-3 bg-white border border-cosmic-green/10 rounded-2xl focus:outline-none focus:ring-2 focus:ring-cosmic-green/20 text-cosmic-green"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-cosmic-green mb-2">
                    Address
                  </label>
                  <input
                    type="text"
                    required
                    value={shippingData.address}
                    onChange={(e) => setShippingData({ ...shippingData, address: e.target.value })}
                    className="w-full px-4 py-3 bg-white border border-cosmic-green/10 rounded-2xl focus:outline-none focus:ring-2 focus:ring-cosmic-green/20 text-cosmic-green"
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-cosmic-green mb-2">
                      City
                    </label>
                    <input
                      type="text"
                      required
                      value={shippingData.city}
                      onChange={(e) => setShippingData({ ...shippingData, city: e.target.value })}
                      className="w-full px-4 py-3 bg-white border border-cosmic-green/10 rounded-2xl focus:outline-none focus:ring-2 focus:ring-cosmic-green/20 text-cosmic-green"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-cosmic-green mb-2">
                      ZIP Code
                    </label>
                    <input
                      type="text"
                      required
                      value={shippingData.zip}
                      onChange={(e) => setShippingData({ ...shippingData, zip: e.target.value })}
                      className="w-full px-4 py-3 bg-white border border-cosmic-green/10 rounded-2xl focus:outline-none focus:ring-2 focus:ring-cosmic-green/20 text-cosmic-green"
                    />
                  </div>
                </div>
              </div>
              <button
                type="submit"
                className="w-full mt-6 py-4 bg-cosmic-green text-soft-bone rounded-2xl font-semibold hover:bg-cosmic-green-light transition-colors"
              >
                Continue to Payment
              </button>
            </form>
          ) : (
            // Payment Form (Simulated)
            <form onSubmit={handlePaymentSubmit}>
              <h4 className="text-xl font-serif font-semibold text-cosmic-green mb-6">
                Payment Details
              </h4>
              <div className="bg-white rounded-2xl p-6 shadow-organic-sm mb-6">
                <div className="flex items-center gap-3 mb-6">
                  <CreditCard className="w-6 h-6 text-cosmic-green" />
                  <span className="font-medium text-cosmic-green">Simulated Payment</span>
                </div>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-cosmic-green mb-2">
                      Card Number
                    </label>
                    <input
                      type="text"
                      placeholder="4242 4242 4242 4242"
                      className="w-full px-4 py-3 bg-soft-bone border border-cosmic-green/10 rounded-xl focus:outline-none focus:ring-2 focus:ring-cosmic-green/20 text-cosmic-green"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-cosmic-green mb-2">
                        Expiry
                      </label>
                      <input
                        type="text"
                        placeholder="MM/YY"
                        className="w-full px-4 py-3 bg-soft-bone border border-cosmic-green/10 rounded-xl focus:outline-none focus:ring-2 focus:ring-cosmic-green/20 text-cosmic-green"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-cosmic-green mb-2">
                        CVC
                      </label>
                      <input
                        type="text"
                        placeholder="123"
                        className="w-full px-4 py-3 bg-soft-bone border border-cosmic-green/10 rounded-xl focus:outline-none focus:ring-2 focus:ring-cosmic-green/20 text-cosmic-green"
                      />
                    </div>
                  </div>
                </div>
              </div>
              <div className="flex justify-between text-lg font-bold text-cosmic-green mb-6">
                <span>Total</span>
                <span>${total.toFixed(2)}</span>
              </div>
              <button
                type="submit"
                className="w-full py-4 bg-gold text-cosmic-green rounded-2xl font-semibold hover:bg-gold-light transition-colors"
              >
                Place Order - ${total.toFixed(2)}
              </button>
              <p className="text-xs text-cosmic-green/50 text-center mt-4">
                This is a demo. No real payment will be processed.
              </p>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}

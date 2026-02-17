import React from 'react';
import { X, Minus, Plus, Trash2, ShoppingBag, ArrowRight } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useUI } from '../context/UIContext';

export function Cart() {
  const { items, removeFromCart, updateQuantity, totalItems, totalPrice, isCartOpen, setIsCartOpen } = useCart();
  const { setIsCheckoutOpen } = useUI();

  const handleCheckout = () => {
    setIsCartOpen(false);
    setIsCheckoutOpen(true);
  };

  if (!isCartOpen) return null;

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-cosmic-green/30 z-50"
        onClick={() => setIsCartOpen(false)}
      />

      {/* Cart Sidebar */}
      <div className="fixed top-0 right-0 h-full w-full max-w-md bg-soft-bone shadow-organic z-50 flex flex-col">
        {/* Header */}
        <div className="bg-cosmic-green p-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <ShoppingBag className="w-5 h-5 text-soft-bone" />
            <h3 className="font-serif font-semibold text-soft-bone">
              Your Cart ({totalItems})
            </h3>
          </div>
          <button
            onClick={() => setIsCartOpen(false)}
            className="p-2 hover:bg-white/10 rounded-full transition-colors"
          >
            <X className="w-5 h-5 text-soft-bone" />
          </button>
        </div>

        {/* Cart Items */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {items.length === 0 ? (
            <div className="text-center py-12">
              <ShoppingBag className="w-16 h-16 text-cosmic-green/20 mx-auto mb-4" />
              <p className="text-cosmic-green/60">Your cart is empty</p>
              <button
                onClick={() => setIsCartOpen(false)}
                className="mt-4 text-cosmic-green font-medium hover:underline"
              >
                Continue Shopping
              </button>
            </div>
          ) : (
            items.map((item) => (
              <div
                key={item.id}
                className="bg-white rounded-2xl p-4 shadow-organic-sm"
              >
                <div className="flex gap-4">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-20 h-20 object-cover rounded-xl"
                  />
                  <div className="flex-1">
                    <h4 className="font-semibold text-cosmic-green line-clamp-1">
                      {item.name}
                    </h4>
                    <p className="text-gold font-bold">${item.price}</p>
                    <div className="flex items-center justify-between mt-2">
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          className="w-8 h-8 rounded-full bg-cosmic-green/10 flex items-center justify-center hover:bg-cosmic-green/20 transition-colors"
                        >
                          <Minus className="w-4 h-4 text-cosmic-green" />
                        </button>
                        <span className="w-8 text-center font-medium text-cosmic-green">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          className="w-8 h-8 rounded-full bg-cosmic-green/10 flex items-center justify-center hover:bg-cosmic-green/20 transition-colors"
                        >
                          <Plus className="w-4 h-4 text-cosmic-green" />
                        </button>
                      </div>
                      <button
                        onClick={() => removeFromCart(item.id)}
                        className="p-2 text-red-400 hover:text-red-600 transition-colors"
                      >
                        <Trash2 className="w-5 h-5" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="p-4 border-t border-cosmic-green/10">
            <div className="flex items-center justify-between mb-4">
              <span className="text-cosmic-green/70">Subtotal</span>
              <span className="text-xl font-bold text-cosmic-green">
                ${totalPrice.toFixed(2)}
              </span>
            </div>
            <button
              onClick={handleCheckout}
              className="w-full py-4 bg-cosmic-green text-soft-bone rounded-2xl font-semibold flex items-center justify-center gap-2 hover:bg-cosmic-green-light transition-colors"
            >
              Proceed to Checkout
              <ArrowRight className="w-5 h-5" />
            </button>
            <p className="text-xs text-cosmic-green/50 text-center mt-3">
              Free shipping on orders over $75
            </p>
          </div>
        )}
      </div>
    </>
  );
}

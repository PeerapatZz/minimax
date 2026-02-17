import React, { useState, useEffect } from 'react';
import { Menu, X, ShoppingBag, Heart, MessageCircle, Search } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { useUI } from '../context/UIContext';

export function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { totalItems, setIsCartOpen } = useCart();
  const { wishlist } = useWishlist();
  const { setIsChatOpen } = useUI();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'Home', href: '#hero' },
    { label: 'Plants', href: '#discovery' },
    { label: 'About', href: '#problem' },
    { label: 'FAQ', href: '#faq' },
  ];

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? 'glass shadow-organic-sm py-3'
            : 'bg-transparent py-5'
        }`}
      >
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <a href="#hero" className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-full bg-cosmic-green flex items-center justify-center">
                <span className="text-soft-bone font-serif text-xl">L</span>
              </div>
              <span className="font-serif text-xl md:text-2xl font-semibold text-cosmic-green">
                LeafySpace
              </span>
            </a>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center gap-8">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="text-cosmic-green/80 hover:text-cosmic-green transition-colors font-medium"
                >
                  {link.label}
                </a>
              ))}
            </div>

            {/* Desktop Actions */}
            <div className="hidden md:flex items-center gap-4">
              <button
                onClick={() => setIsChatOpen(true)}
                className="p-2 rounded-full hover:bg-cosmic-green/10 transition-colors"
                aria-label="Plant Doctor"
              >
                <MessageCircle className="w-5 h-5 text-cosmic-green" />
              </button>
              <button
                onClick={() => setIsCartOpen(true)}
                className="p-2 rounded-full hover:bg-cosmic-green/10 transition-colors relative"
                aria-label="Cart"
              >
                <ShoppingBag className="w-5 h-5 text-cosmic-green" />
                {totalItems > 0 && (
                  <span className="absolute -top-1 -right-1 w-5 h-5 bg-gold text-cosmic-green text-xs font-bold rounded-full flex items-center justify-center">
                    {totalItems}
                  </span>
                )}
              </button>
            </div>

            {/* Mobile Menu Button */}
            <button
              className="md:hidden p-2"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-label="Menu"
            >
              {isMobileMenuOpen ? (
                <X className="w-6 h-6 text-cosmic-green" />
              ) : (
                <Menu className="w-6 h-6 text-cosmic-green" />
              )}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Bottom Navigation - Thumb Zone */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 glass z-50 safe-area-bottom">
        <div className="flex items-center justify-around py-3 px-4">
          <button
            onClick={() => setIsChatOpen(true)}
            className="flex flex-col items-center gap-1 p-2"
          >
            <MessageCircle className="w-6 h-6 text-cosmic-green" />
            <span className="text-xs text-cosmic-green/70">Plant Doctor</span>
          </button>
          <button
            onClick={() => document.getElementById('discovery')?.scrollIntoView({ behavior: 'smooth' })}
            className="flex flex-col items-center gap-1 p-2"
          >
            <Search className="w-6 h-6 text-cosmic-green" />
            <span className="text-xs text-cosmic-green/70">Shop</span>
          </button>
          <button
            onClick={() => setIsCartOpen(true)}
            className="flex flex-col items-center gap-1 p-2 relative"
          >
            <ShoppingBag className="w-6 h-6 text-cosmic-green" />
            {totalItems > 0 && (
              <span className="absolute top-0 right-0 w-4 h-4 bg-gold text-cosmic-green text-xs font-bold rounded-full flex items-center justify-center">
                {totalItems}
              </span>
            )}
            <span className="text-xs text-cosmic-green/70">Cart</span>
          </button>
          <button
            className="flex flex-col items-center gap-1 p-2"
          >
            <Heart className="w-6 h-6 text-cosmic-green" />
            <span className="text-xs text-cosmic-green/70">Saved ({wishlist.length})</span>
          </button>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div className="md:hidden fixed inset-0 z-40 bg-soft-bone/95 backdrop-blur-lg pt-20">
          <div className="flex flex-col items-center gap-8 py-8">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-2xl font-serif text-cosmic-green hover:text-cosmic-green-light transition-colors"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
      )}
    </>
  );
}

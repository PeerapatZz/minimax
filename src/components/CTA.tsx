import React from 'react';
import { ArrowRight, Leaf, Mail, Instagram, Facebook, Twitter } from 'lucide-react';

export function CTA() {
  return (
    <section id="cta" className="py-24 bg-cosmic-green text-soft-bone relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-gold/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-cosmic-green-light/20 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          {/* Main CTA */}
          <div className="mb-16">
            <Leaf className="w-16 h-16 text-gold mx-auto mb-8" />
            <h2 className="text-4xl md:text-6xl font-serif font-semibold mb-6">
              Ready to Transform
              <span className="block text-gold">Your Space?</span>
            </h2>
            <p className="text-xl text-soft-bone/70 max-w-2xl mx-auto mb-10">
              Join thousands of urban plant parents who've discovered the joy of
              thriving indoor jungles. Your sanctuary is just a click away.
            </p>
            <a
              href="#discovery"
              className="inline-flex items-center gap-3 px-10 py-5 bg-gold text-cosmic-green rounded-3xl font-bold text-xl shadow-organic hover:bg-gold-light hover:shadow-organic-sm transition-all duration-300 transform hover:-translate-y-1"
            >
              Start Your Journey
              <ArrowRight className="w-6 h-6" />
            </a>
            <p className="mt-4 text-sm text-soft-bone/50">
              Free shipping on orders over $75 • 30-day guarantee • Cancel anytime
            </p>
          </div>

          {/* Newsletter */}
          <div className="bg-white/5 backdrop-blur-sm rounded-3xl p-8 md:p-12 border border-white/10">
            <h3 className="text-2xl font-serif font-semibold mb-4">
              Get Plant Care Tips & Exclusive Offers
            </h3>
            <p className="text-soft-bone/60 mb-6">
              Join our community of plant lovers. No spam, just green goodness.
            </p>
            <form className="flex flex-col sm:flex-row gap-4 max-w-lg mx-auto">
              <div className="flex-1 relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-soft-bone/50" />
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="w-full pl-12 pr-4 py-4 bg-white/10 border border-white/20 rounded-2xl text-soft-bone placeholder:text-soft-bone/50 focus:outline-none focus:ring-2 focus:ring-gold/30"
                />
              </div>
              <button
                type="submit"
                className="px-8 py-4 bg-gold text-cosmic-green rounded-2xl font-semibold hover:bg-gold-light transition-colors"
              >
                Subscribe
              </button>
            </form>
            <p className="mt-4 text-xs text-soft-bone/40">
              By subscribing, you agree to our Privacy Policy. Unsubscribe anytime.
            </p>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="mt-24 border-t border-white/10">
        <div className="container mx-auto px-4 md:px-6 py-12">
          <div className="grid md:grid-cols-4 gap-8">
            {/* Brand */}
            <div className="md:col-span-1">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-10 h-10 rounded-full bg-soft-bone flex items-center justify-center">
                  <span className="text-cosmic-green font-serif text-xl">L</span>
                </div>
                <span className="font-serif text-xl font-semibold">LeafySpace</span>
              </div>
              <p className="text-soft-bone/60 text-sm">
                Premium indoor plants for urban sanctuaries. Delivered with care,
                backed by expertise.
              </p>
            </div>

            {/* Links */}
            <div>
              <h4 className="font-semibold mb-4">Shop</h4>
              <ul className="space-y-2 text-soft-bone/60 text-sm">
                <li><a href="#discovery" className="hover:text-soft-bone transition-colors">All Plants</a></li>
                <li><a href="#discovery" className="hover:text-soft-bone transition-colors">Rare Finds</a></li>
                <li><a href="#discovery" className="hover:text-soft-bone transition-colors">Pet Safe</a></li>
                <li><a href="#discovery" className="hover:text-soft-bone transition-colors">Starter Kits</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Support</h4>
              <ul className="space-y-2 text-soft-bone/60 text-sm">
                <li><a href="#faq" className="hover:text-soft-bone transition-colors">FAQ</a></li>
                <li><a href="#" className="hover:text-soft-bone transition-colors">Shipping</a></li>
                <li><a href="#" className="hover:text-soft-bone transition-colors">Returns</a></li>
                <li><a href="#" className="hover:text-soft-bone transition-colors">Contact Us</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Follow Us</h4>
              <div className="flex gap-4">
                <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-gold/20 transition-colors">
                  <Instagram className="w-5 h-5" />
                </a>
                <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-gold/20 transition-colors">
                  <Facebook className="w-5 h-5" />
                </a>
                <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-gold/20 transition-colors">
                  <Twitter className="w-5 h-5" />
                </a>
              </div>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="mt-12 pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-soft-bone/40">
            <p>© 2025 LeafySpace. All rights reserved.</p>
            <div className="flex gap-6">
              <a href="#" className="hover:text-soft-bone transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-soft-bone transition-colors">Terms of Service</a>
            </div>
          </div>
        </div>
      </footer>
    </section>
  );
}

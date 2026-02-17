import React from 'react';
import { ArrowDown, Leaf } from 'lucide-react';
import { useUI } from '../context/UIContext';

export function Hero() {
  const { setIsChatOpen } = useUI();

  return (
    <section
      id="hero"
      className="min-h-screen relative flex items-center justify-center overflow-hidden"
      style={{
        background: `
          radial-gradient(ellipse at 20% 80%, rgba(26, 60, 52, 0.15) 0%, transparent 50%),
          radial-gradient(ellipse at 80% 20%, rgba(212, 175, 55, 0.1) 0%, transparent 50%),
          linear-gradient(180deg, #F9F8F6 0%, #E8E6E1 100%)
        `,
      }}
    >
      {/* Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-10 w-32 h-32 bg-cosmic-green/5 rounded-full blur-3xl animate-float" />
        <div className="absolute bottom-40 right-20 w-48 h-48 bg-gold/10 rounded-full blur-3xl animate-float stagger-2" />
        <div className="absolute top-1/2 left-1/4 w-24 h-24 bg-cosmic-green-light/10 rounded-full blur-2xl animate-float stagger-4" />
      </div>

      {/* Floating Leaves */}
      <div className="absolute inset-0 pointer-events-none">
        <Leaf
          className="absolute top-24 left-[15%] w-8 h-8 text-cosmic-green/20 animate-float"
          style={{ animationDelay: '0s' }}
        />
        <Leaf
          className="absolute top-40 right-[20%] w-6 h-6 text-gold/30 animate-float"
          style={{ animationDelay: '1s', transform: 'rotate(45deg)' }}
        />
        <Leaf
          className="absolute bottom-32 left-[25%] w-10 h-10 text-cosmic-green/15 animate-float"
          style={{ animationDelay: '2s', transform: 'rotate(-30deg)' }}
        />
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-8 animate-fade-in">
            <span className="w-2 h-2 bg-gold rounded-full animate-pulse" />
            <span className="text-sm font-medium text-cosmic-green">
              Premium Indoor Plants for Urban Sanctuaries
            </span>
          </div>

          {/* Main Headline */}
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif font-semibold text-cosmic-green mb-6 animate-slide-up">
            Breathe Life into
            <span className="block mt-2 text-cosmic-green-light">
              Your Sanctuary
            </span>
          </h1>

          {/* Subheadline - Selling the Destination */}
          <p className="text-xl md:text-2xl text-cosmic-green/70 max-w-2xl mx-auto mb-10 animate-slide-up stagger-2">
            Transform your space into an urban oasis. Hand-picked rare plants
            that thrive in your home, delivered with care and backed by 24/7
            expert support.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-slide-up stagger-3">
            <a
              href="#discovery"
              className="px-8 py-4 bg-cosmic-green text-soft-bone rounded-3xl font-semibold text-lg shadow-organic hover:shadow-organic-sm hover:bg-cosmic-green-light transition-all duration-300 transform hover:-translate-y-1"
            >
              Explore Collection
            </a>
            <button
              onClick={() => setIsChatOpen(true)}
              className="px-8 py-4 border-2 border-cosmic-green text-cosmic-green rounded-3xl font-semibold text-lg hover:bg-cosmic-green hover:text-soft-bone transition-all duration-300"
            >
              Talk to Plant Doctor
            </button>
          </div>

          {/* Trust Indicators */}
          <div className="mt-16 flex flex-wrap items-center justify-center gap-8 animate-fade-in stagger-4">
            <div className="flex items-center gap-2">
              <span className="text-3xl font-serif font-bold text-cosmic-green">10K+</span>
              <span className="text-sm text-cosmic-green/60">Happy Plants</span>
            </div>
            <div className="w-px h-8 bg-cosmic-green/20" />
            <div className="flex items-center gap-2">
              <span className="text-3xl font-serif font-bold text-cosmic-green">4.9</span>
              <span className="text-sm text-cosmic-green/60">Average Rating</span>
            </div>
            <div className="w-px h-8 bg-cosmic-green/20" />
            <div className="flex items-center gap-2">
              <span className="text-3xl font-serif font-bold text-cosmic-green">24/7</span>
              <span className="text-sm text-cosmic-green/60">Expert Support</span>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <a
        href="#problem"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-cosmic-green/50 hover:text-cosmic-green transition-colors animate-bounce"
      >
        <span className="text-sm font-medium">Scroll to discover</span>
        <ArrowDown className="w-5 h-5" />
      </a>
    </section>
  );
}

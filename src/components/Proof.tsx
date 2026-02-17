import React from 'react';
import { Star, Quote } from 'lucide-react';

export function Proof() {
  const testimonials = [
    {
      name: 'Emily Chen',
      location: 'Manhattan, NY',
      rating: 5,
      text: "My Monstera Thai Constellation arrived pristine. The packaging was incredible—it actually kept the plant at perfect temperature. Three months later, it's produced two new leaves!",
      plant: 'Monstera Thai Constellation',
    },
    {
      name: 'Marcus Williams',
      location: 'Brooklyn, NY',
      rating: 5,
      text: 'As someone who killed every plant I ever owned, the Plant Doctor has been life-changing. I uploaded a photo of my struggling fiddle leaf, got advice in minutes, and it\'s now thriving.',
      plant: 'Fiddle Leaf Fig',
    },
    {
      name: 'Sarah Kim',
      location: 'Austin, TX',
      rating: 5,
      text: 'The starter kit was perfect for my apartment with north-facing windows. Every plant chosen actually works in low light. Finally, a plant company that gets it!',
      plant: 'Beginner\'s Paradise Kit',
    },
  ];

  const stats = [
    { value: '10,847', label: 'Plants Delivered' },
    { value: '98%', label: 'Happy Customers' },
    { value: '4.9', label: 'Average Rating' },
    { value: '24/7', label: 'Support Available' },
  ];

  return (
    <section id="proof" className="py-24 bg-cosmic-green text-soft-bone">
      <div className="container mx-auto px-4 md:px-6">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16">
            <span className="inline-block px-4 py-1 rounded-full bg-soft-bone/10 text-soft-bone text-sm font-medium mb-4">
              Trust & Transparency
            </span>
            <h2 className="text-4xl md:text-5xl font-serif font-semibold mb-6">
              Loved by
              <span className="text-gold"> Urban Plant Parents</span>
            </h2>
          </div>

          {/* Live Greenery Counter */}
          <div className="bg-white/5 backdrop-blur-sm rounded-3xl p-8 mb-16 border border-white/10">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {stats.map((stat, index) => (
                <div key={stat.label} className="text-center">
                  <div className="text-4xl md:text-5xl font-serif font-bold text-gold mb-2">
                    {stat.value}
                  </div>
                  <div className="text-soft-bone/60">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Testimonials */}
          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div
                key={testimonial.name}
                className="bg-white/5 backdrop-blur-sm rounded-3xl p-8 border border-white/10 hover:border-gold/30 transition-all duration-500"
              >
                {/* Quote Icon */}
                <Quote className="w-10 h-10 text-gold/50 mb-4" />

                {/* Stars */}
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-gold text-gold" />
                  ))}
                </div>

                {/* Text */}
                <p className="text-soft-bone/80 leading-relaxed mb-6">
                  "{testimonial.text}"
                </p>

                {/* Author */}
                <div className="border-t border-white/10 pt-4">
                  <div className="font-semibold">{testimonial.name}</div>
                  <div className="text-sm text-soft-bone/60">{testimonial.location}</div>
                  <div className="text-sm text-gold mt-2">
                    Bought: {testimonial.plant}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Microcopy - Confidence Building */}
          <div className="mt-16 flex flex-wrap items-center justify-center gap-8 text-sm text-soft-bone/60">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 bg-gold rounded-full" />
              <span>Free Shipping on Orders $75+</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 bg-gold rounded-full" />
              <span>30-Day Health Guarantee</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 bg-gold rounded-full" />
              <span>Cancel Anytime</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 bg-gold rounded-full" />
              <span>Safe for Pets (Select Plants)</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

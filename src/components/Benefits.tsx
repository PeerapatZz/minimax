import React from 'react';
import { Wind, Eye, Brain, Heart, Palette, Sparkles } from 'lucide-react';

export function Benefits() {
  const benefits = [
    {
      icon: Wind,
      title: 'Air Purification',
      description: 'NASA studies confirm indoor plants remove toxins like formaldehyde and benzene. Your air becomes cleaner with every breath.',
      position: 'left',
    },
    {
      icon: Eye,
      title: 'Visual Restoration',
      description: 'Green spaces reduce digital eye strain. Take a mental break by gazing at your plants—your eyes will thank you.',
      position: 'right',
    },
    {
      icon: Brain,
      title: 'Mental Clarity',
      description: 'Plants boost focus and creativity. Studies show productivity increases by up to 15% with visible greenery.',
      position: 'left',
    },
    {
      icon: Heart,
      title: 'Emotional Wellbeing',
      description: 'Caring for plants reduces stress and anxiety. Nurturing life creates a sense of purpose and accomplishment.',
      position: 'right',
    },
    {
      icon: Palette,
      title: 'Aesthetic Excellence',
      description: 'Transform any room from bland to gallery-worthy. Plants are the ultimate interior design element.',
      position: 'left',
    },
    {
      icon: Sparkles,
      title: 'Positive Energy',
      description: 'Create a sanctuary that welcomes and rejuvenates. Your home becomes a destination you love coming back to.',
      position: 'right',
    },
  ];

  return (
    <section id="benefits" className="py-24 bg-soft-bone">
      <div className="container mx-auto px-4 md:px-6">
        <div className="max-w-5xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16">
            <span className="inline-block px-4 py-1 rounded-full bg-cosmic-green/10 text-cosmic-green text-sm font-medium mb-4">
              More Than Decor
            </span>
            <h2 className="text-4xl md:text-5xl font-serif font-semibold text-cosmic-green mb-6">
              Why Plants Transform
              <span className="text-cosmic-green-light"> Your Life</span>
            </h2>
            <p className="text-xl text-cosmic-green/70 max-w-2xl mx-auto">
              Indoor plants aren't just beautiful—they're beneficial. Here's the science
              behind why your sanctuary matters.
            </p>
          </div>

          {/* F-Pattern Layout */}
          <div className="space-y-8">
            {benefits.map((benefit, index) => (
              <div
                key={benefit.title}
                className={`flex flex-col ${
                  benefit.position === 'left' ? 'md:flex-row' : 'md:flex-row-reverse'
                } items-center gap-8 md:gap-16`}
              >
                {/* Icon Circle */}
                <div className="flex-shrink-0">
                  <div className="w-24 h-24 rounded-3xl bg-white shadow-organic-sm flex items-center justify-center hover:shadow-organic transition-all duration-500 group">
                    <benefit.icon className="w-10 h-10 text-cosmic-green group-hover:text-gold transition-colors" />
                  </div>
                </div>

                {/* Content */}
                <div className="flex-1 text-center md:text-left">
                  <h3 className="text-2xl font-serif font-semibold text-cosmic-green mb-3">
                    {benefit.title}
                  </h3>
                  <p className="text-lg text-cosmic-green/70 leading-relaxed">
                    {benefit.description}
                  </p>
                </div>

                {/* Spacer for alternating pattern */}
                <div className="hidden md:block flex-1" />
              </div>
            ))}
          </div>

          {/* Bottom Statement */}
          <div className="mt-20 text-center">
            <div className="inline-block px-8 py-6 bg-cosmic-green rounded-3xl shadow-organic">
              <p className="text-xl md:text-2xl font-serif text-soft-bone">
                "The best time to add plants was yesterday.<br />
                The second best time is now."
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

import React from 'react';
import { Sparkles, Shield, Clock } from 'lucide-react';

export function Solution() {
  return (
    <section id="solution" className="py-24 bg-cosmic-green text-soft-bone">
      <div className="container mx-auto px-4 md:px-6">
        <div className="max-w-5xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16">
            <span className="inline-block px-4 py-1 rounded-full bg-soft-bone/10 text-soft-bone text-sm font-medium mb-4">
              The LeafySpace Difference
            </span>
            <h2 className="text-4xl md:text-5xl font-serif font-semibold mb-6">
              Plants Selected for
              <span className="text-gold"> Your Space</span>
            </h2>
            <p className="text-xl text-soft-bone/70 max-w-2xl mx-auto">
              We don't just sell plants. We curate living art pieces matched to your
              unique environment and lifestyle.
            </p>
          </div>

          {/* Solution Features */}
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white/5 backdrop-blur-sm rounded-3xl p-8 border border-white/10 hover:border-gold/30 transition-all duration-500">
              <div className="w-16 h-16 rounded-2xl bg-gold/20 flex items-center justify-center mb-6">
                <Sparkles className="w-8 h-8 text-gold" />
              </div>
              <h3 className="text-xl font-serif font-semibold mb-4">
                Expert Curation
              </h3>
              <p className="text-soft-bone/70 leading-relaxed">
                Every plant is hand-selected by our botanists. We source rare
                specimens and verify they're healthy, pest-free, and ready to thrive.
              </p>
            </div>

            <div className="bg-white/5 backdrop-blur-sm rounded-3xl p-8 border border-white/10 hover:border-gold/30 transition-all duration-500">
              <div className="w-16 h-16 rounded-2xl bg-gold/20 flex items-center justify-center mb-6">
                <Shield className="w-8 h-8 text-gold" />
              </div>
              <h3 className="text-xl font-serif font-semibold mb-4">
                30-Day Health Guarantee
              </h3>
              <p className="text-soft-bone/70 leading-relaxed">
                Plants are living things, and sometimes adjustments are needed.
                If your plant struggles, we'll help troubleshoot or replace it—no
                questions asked.
              </p>
            </div>

            <div className="bg-white/5 backdrop-blur-sm rounded-3xl p-8 border border-white/10 hover:border-gold/30 transition-all duration-500">
              <div className="w-16 h-16 rounded-2xl bg-gold/20 flex items-center justify-center mb-6">
                <Clock className="w-8 h-8 text-gold" />
              </div>
              <h3 className="text-xl font-serif font-semibold mb-4">
                24/7 AI Plant Doctor
              </h3>
              <p className="text-soft-bone/70 leading-relaxed">
                Upload a photo, describe symptoms, get instant expert advice.
                Our AI botanist analyzes thousands of plant health cases to keep
                your green friends thriving.
              </p>
            </div>
          </div>

          {/* Process Steps */}
          <div className="mt-20">
            <h3 className="text-center text-2xl font-serif font-semibold mb-12">
              How It Works
            </h3>
            <div className="flex flex-col md:flex-row items-center justify-center gap-8 md:gap-16">
              <div className="flex flex-col items-center text-center">
                <div className="w-20 h-20 rounded-full bg-gold/20 flex items-center justify-center mb-4">
                  <span className="text-3xl font-serif font-bold text-gold">1</span>
                </div>
                <h4 className="font-semibold mb-2">Tell Us About Your Space</h4>
                <p className="text-soft-bone/60 text-sm">
                  Light levels, room size, pets
                </p>
              </div>
              <div className="hidden md:block text-soft-bone/30 text-2xl">→</div>
              <div className="flex flex-col items-center text-center">
                <div className="w-20 h-20 rounded-full bg-gold/20 flex items-center justify-center mb-4">
                  <span className="text-3xl font-serif font-bold text-gold">2</span>
                </div>
                <h4 className="font-semibold mb-2">We Curate & Deliver</h4>
                <p className="text-soft-bone/60 text-sm">
                  Healthy plants arrive at your door
                </p>
              </div>
              <div className="hidden md:block text-soft-bone/30 text-2xl">→</div>
              <div className="flex flex-col items-center text-center">
                <div className="w-20 h-20 rounded-full bg-gold/20 flex items-center justify-center mb-4">
                  <span className="text-3xl font-serif font-bold text-gold">3</span>
                </div>
                <h4 className="font-semibold mb-2">Watch It Thrive</h4>
                <p className="text-soft-bone/60 text-sm">
                  With AI support on demand
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

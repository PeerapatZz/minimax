import React from 'react';
import { Droplets, Sun, XCircle } from 'lucide-react';

export function Problem() {
  const problems = [
    {
      icon: Droplets,
      title: 'Overwatering Anxiety',
      description: 'You water faithfully, yet your plants mysteriously wilt. The guessing game of soil moisture is exhausting.',
    },
    {
      icon: Sun,
      title: 'Light Level Confusion',
      description: 'Your apartment has "good light" but plants die anyway. Understanding indirect vs. direct light feels like a science degree.',
    },
    {
      icon: XCircle,
      title: 'The Dead Plant Cycle',
      description: 'Buy, nurture, mourn. Repeat. The emotional toll of watching plants struggle is silently draining.',
    },
  ];

  return (
    <section id="problem" className="py-24 bg-soft-bone">
      <div className="container mx-auto px-4 md:px-6">
        <div className="max-w-4xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16">
            <span className="inline-block px-4 py-1 rounded-full bg-cosmic-green/10 text-cosmic-green text-sm font-medium mb-4">
              The Struggle is Real
            </span>
            <h2 className="text-4xl md:text-5xl font-serif font-semibold text-cosmic-green mb-6">
              Why Indoor Plants
              <span className="text-cosmic-green-light"> Keep Dying</span>
            </h2>
            <p className="text-xl text-cosmic-green/70 max-w-2xl mx-auto">
              You're not failing as a plant parent. The truth is, most plant care
              advice is generic, outdated, or simply wrong for your specific space.
            </p>
          </div>

          {/* Problem Cards */}
          <div className="grid md:grid-cols-3 gap-8">
            {problems.map((problem, index) => (
              <div
                key={problem.title}
                className="bg-white rounded-3xl p-8 shadow-organic-sm hover:shadow-organic transition-all duration-500"
                style={{ animationDelay: `${index * 0.15}s` }}
              >
                <div className="w-16 h-16 rounded-2xl bg-cosmic-green/10 flex items-center justify-center mb-6">
                  <problem.icon className="w-8 h-8 text-cosmic-green" />
                </div>
                <h3 className="text-xl font-serif font-semibold text-cosmic-green mb-4">
                  {problem.title}
                </h3>
                <p className="text-cosmic-green/70 leading-relaxed">
                  {problem.description}
                </p>
              </div>
            ))}
          </div>

          {/* Emotional Connection */}
          <div className="mt-16 text-center">
            <p className="text-lg text-cosmic-green/60 italic">
              "I used to feel guilty every time a plant died. Like I was failing at
              something simple." — <span className="text-cosmic-green">Sarah, NYC</span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

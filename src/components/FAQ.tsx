import React, { useState } from 'react';
import { ChevronDown, ChevronUp, Box, Heart, RefreshCw } from 'lucide-react';

interface FAQItemProps {
  question: string;
  answer: string;
  icon: React.ReactNode;
  isOpen: boolean;
  onClick: () => void;
}

function FAQItem({ question, answer, icon, isOpen, onClick }: FAQItemProps) {
  return (
    <div className="bg-white rounded-3xl overflow-hidden shadow-organic-sm">
      <button
        onClick={onClick}
        className="w-full px-6 py-5 flex items-center justify-between text-left hover:bg-cosmic-green/5 transition-colors"
      >
        <div className="flex items-center gap-4">
          <div className="w-10 h-10 rounded-xl bg-cosmic-green/10 flex items-center justify-center text-cosmic-green">
            {icon}
          </div>
          <span className="font-serif font-semibold text-cosmic-green text-lg">
            {question}
          </span>
        </div>
        {isOpen ? (
          <ChevronUp className="w-5 h-5 text-cosmic-green" />
        ) : (
          <ChevronDown className="w-5 h-5 text-cosmic-green/50" />
        )}
      </button>
      <div
        className={`overflow-hidden transition-all duration-300 ${
          isOpen ? 'max-h-96' : 'max-h-0'
        }`}
      >
        <p className="px-6 pb-5 pt-2 ml-14 text-cosmic-green/70 leading-relaxed">
          {answer}
        </p>
      </div>
    </div>
  );
}

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqItems = [
    {
      question: 'How do you ensure plants survive shipping?',
      answer: 'We use specialized packaging with temperature-controlled inserts and moisture-retaining materials. Plants are shipped in custom boxes that protect leaves and roots. We only ship on Mondays and Tuesdays to avoid weekend delays. Every plant is inspected and certified healthy before shipping.',
      icon: <Box className="w-5 h-5" />,
    },
    {
      question: 'What if my plant arrives damaged?',
      answer: 'We pack meticulously, but if anything arrives less than perfect, simply email us a photo within 48 hours. We\'ll immediately ship a replacement or issue a full refund—no need to return the plant. Your satisfaction is our priority.',
      icon: <Heart className="w-5 h-5" />,
    },
    {
      question: 'How does the 30-day health guarantee work?',
      answer: 'If your plant struggles within 30 days of delivery, contact our Plant Doctor for diagnosis. If we can\'t revive it, we\'ll replace it or refund your purchase. We want you to succeed as a plant parent, so we\'re invested in helping your plants thrive.',
      icon: <RefreshCw className="w-5 h-5" />,
    },
    {
      question: 'Which plants are safe for pets?',
      answer: 'We clearly mark all pet-safe plants in our collection. Popular pet-safe options include Calathea Orbifolia, Boston Fern, Parlor Palm, and most pothos varieties. Always research before purchasing if you have curious pets—some plants can be toxic if ingested.',
      icon: <Heart className="w-5 h-5" />,
    },
    {
      question: 'How much light do my plants need?',
      answer: 'Each plant listing includes light requirements: Low (north-facing windows, offices), Medium (east/west windows), or Bright (south-facing windows). Our Plant Doctor can also help assess your specific space and recommend the perfect matches.',
      icon: <Box className="w-5 h-5" />,
    },
    {
      question: 'What\'s your return policy?',
      answer: 'We offer a 30-day return policy for unused items in original packaging. Plants are living things, so we handle them case-by-case—if something goes wrong within 30 days, we\'ll make it right. We don\'t require returns for health guarantee claims.',
      icon: <RefreshCw className="w-5 h-5" />,
    },
  ];

  return (
    <section id="faq" className="py-24 bg-soft-bone">
      <div className="container mx-auto px-4 md:px-6">
        <div className="max-w-3xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-12">
            <span className="inline-block px-4 py-1 rounded-full bg-cosmic-green/10 text-cosmic-green text-sm font-medium mb-4">
              Questions Answered
            </span>
            <h2 className="text-4xl md:text-5xl font-serif font-semibold text-cosmic-green mb-6">
              Frequently Asked
              <span className="text-cosmic-green-light"> Questions</span>
            </h2>
            <p className="text-xl text-cosmic-green/70">
              Everything you need to know before bringing home your new green companion.
            </p>
          </div>

          {/* FAQ Accordion */}
          <div className="space-y-4">
            {faqItems.map((item, index) => (
              <FAQItem
                key={index}
                question={item.question}
                answer={item.answer}
                icon={item.icon}
                isOpen={openIndex === index}
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
              />
            ))}
          </div>

          {/* Contact CTA */}
          <div className="mt-12 text-center">
            <p className="text-cosmic-green/70 mb-4">
              Still have questions? We're here to help.
            </p>
            <a
              href="mailto:hello@leafyspace.com"
              className="inline-block px-6 py-3 border-2 border-cosmic-green text-cosmic-green rounded-full font-medium hover:bg-cosmic-green hover:text-soft-bone transition-colors"
            >
              Contact Us
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

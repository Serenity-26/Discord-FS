import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';

const faqs = [
  {
    question: "How secure is my data?",
    answer: "We use bank-level 256-bit encryption for all files. Your data is encrypted both in transit and at rest. We never access your files without your permission.",
  },
  {
    question: "Can I upgrade or downgrade my plan anytime?",
    answer: "Yes! You can change your plan at any time. If you upgrade, you'll be charged the prorated difference. If you downgrade, the credit will be applied to your next billing cycle.",
  },
  {
    question: "What file types are supported?",
    answer: "We support all file types including documents, images, videos, audio files, archives, and more. There are no restrictions on file types.",
  },
  {
    question: "Is there a file size limit?",
    answer: "Free users can upload files up to 2GB each. Pro and Enterprise users have no file size limits.",
  },
  {
    question: "Can I share files with people who don't have an account?",
    answer: "Absolutely! You can generate secure sharing links that anyone can access, regardless of whether they have an account.",
  },
  {
    question: "Do you offer refunds?",
    answer: "Yes, we offer a 30-day money-back guarantee for all paid plans. If you're not satisfied, we'll refund your payment in full.",
  },
];

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(null);

  return (
    <section id="faq" className="py-28 lg:py-44 bg-background" data-testid="faq-section">
      <div className="max-w-6xl mx-auto px-6">
        <div className="max-w-3xl mx-auto text-center mb-20">
          {/* Section Badge */}
          <div className="inline-flex items-center gap-3 rounded-full border border-[#0052FF]/30 bg-[#0052FF]/5 px-5 py-2 mb-10">
            <span className="h-2 w-2 rounded-full bg-[#0052FF]" />
            <span className="font-mono text-xs uppercase tracking-[0.15em] text-[#0052FF]">
              Questions & Answers
            </span>
          </div>

          {/* Headline */}
          <h2 className="font-heading text-3xl md:text-5xl lg:text-6xl leading-[1.15] tracking-tight text-foreground mb-6" data-testid="faq-title">
            Frequently asked questions
          </h2>

          <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed" data-testid="faq-description">
            Everything you need to know about StashBox
          </p>
        </div>

        {/* FAQ Grid */}
        <div className="max-w-3xl mx-auto space-y-3">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className={`bg-card rounded-xl border transition-all duration-300 overflow-hidden ${
                openIndex === index
                  ? 'border-[#0052FF]/30 shadow-lg shadow-[#0052FF]/5'
                  : 'border-border hover:border-[#0052FF]/20'
              }`}
              data-testid={`faq-item-${index}`}
            >
              {/* Question Button */}
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full p-6 text-left flex items-center justify-between gap-4 hover:bg-muted/30 transition-colors"
              >
                <h3 className="text-lg font-semibold text-foreground">{faq.question}</h3>
                <ChevronDown
                  className={`h-5 w-5 text-[#0052FF] flex-shrink-0 transition-transform duration-300 ${
                    openIndex === index ? 'rotate-180' : ''
                  }`}
                  strokeWidth={2}
                />
              </button>

              {/* Answer */}
              <div
                className={`overflow-hidden transition-all duration-300 ${
                  openIndex === index ? 'max-h-96' : 'max-h-0'
                }`}
              >
                <p className="px-6 pb-6 text-muted-foreground leading-relaxed">
                  {faq.answer}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQ;
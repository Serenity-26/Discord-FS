import React, { useState } from 'react';
import { Check } from 'lucide-react';

const plans = [
  {
    name: "Starter",
    price: "0",
    desc: "Perfect for casual storage",
    features: ["10GB Encrypted Storage", "Basic Share Links", "Mobile Access", "Standard Support"],
    cta: "Join Free",
    featured: false
  },
  {
    name: "Pro",
    price: "12",
    desc: "The professional's choice",
    features: ["1TB Fast Storage", "Semantic AI Search", "Password Protection", "Priority Syncing", "Version History"],
    cta: "Start Free Trial",
    featured: true
  },
  {
    name: "Team",
    price: "49",
    desc: "Built for scaling teams",
    features: ["Unlimited Storage", "Custom Domain Links", "SSO/SAML Login", "Admin Dashboard", "Audit Logs"],
    cta: "Contact Sales",
    featured: false
  }
];

const Pricing = () => {
  const [isYearly, setIsYearly] = useState(false);

  return (
    <section id="pricing" className="py-28 lg:py-44 bg-background">
      <div className="max-w-6xl mx-auto px-6">
        <div className="max-w-3xl mx-auto text-center mb-20">
          {/* Section Badge */}
          <div className="inline-flex items-center gap-3 rounded-full border border-[#0052FF]/30 bg-[#0052FF]/5 px-5 py-2 mb-10">
            <span className="h-2 w-2 rounded-full bg-[#0052FF]" />
            <span className="font-mono text-xs uppercase tracking-[0.15em] text-[#0052FF]">
              Pricing Plans
            </span>
          </div>

          {/* Headline */}
          <h2 className="font-heading text-3xl md:text-5xl lg:text-6xl leading-[1.15] tracking-tight text-foreground mb-6">
            Simple, transparent pricing
          </h2>

          <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Choose a plan that scales with your needs. No hidden fees, no surprise charges.
          </p>
        </div>

        {/* Billing Toggle */}
        <div className="flex items-center justify-center gap-4 mb-16">
          <span className={`text-sm font-semibold transition-colors ${!isYearly ? 'text-foreground' : 'text-muted-foreground'}`}>
            Monthly
          </span>
          <button
            onClick={() => setIsYearly(!isYearly)}
            className="w-14 h-8 bg-muted rounded-full p-1 relative flex items-center transition-colors hover:bg-border"
          >
            <div className={`w-6 h-6 bg-white rounded-full shadow-sm transition-transform duration-300 ${isYearly ? 'translate-x-6' : 'translate-x-0'}`} />
          </button>
          <span className={`text-sm font-semibold transition-colors ${isYearly ? 'text-foreground' : 'text-muted-foreground'}`}>
            Yearly <span className="text-[#0052FF] font-bold ml-1">Save 20%</span>
          </span>
        </div>

        {/* Pricing Cards */}
        <div className="grid lg:grid-cols-3 gap-8">
          {plans.map((p, i) => (
            <div
              key={i}
              className={`relative p-10 rounded-2xl border transition-all duration-300 text-left ${
                p.featured
                  ? 'lg:scale-105 bg-gradient-to-br from-[#0052FF] to-[#4D7CFF] border-[#0052FF] shadow-accent-lg'
                  : 'bg-card border-border hover:border-[#0052FF]/30 hover:shadow-lg'
              }`}
            >
              {/* Featured Badge */}
              {p.featured && (
                <div className="absolute top-0 left-10 -translate-y-1/2 inline-flex items-center gap-2 bg-white text-foreground text-[10px] font-bold uppercase tracking-widest px-4 py-1.5 rounded-full shadow-lg">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#0052FF] animate-pulse" />
                  Most Popular
                </div>
              )}

              {/* Plan Header */}
              <h3 className={`text-xl font-bold mb-2 ${p.featured ? 'text-white' : 'text-foreground'}`}>
                {p.name}
              </h3>
              <p className={`text-sm mb-8 ${p.featured ? 'text-white/80' : 'text-muted-foreground'}`}>
                {p.desc}
              </p>

              {/* Price */}
              <div className="flex items-baseline gap-1 mb-8">
                <span className={`text-5xl font-bold ${p.featured ? 'text-white' : 'text-foreground'}`}>
                  ${isYearly ? Math.floor(parseInt(p.price) * 0.8) : p.price}
                </span>
                <span className={`font-medium ${p.featured ? 'text-white/70' : 'text-muted-foreground'}`}>
                  /mo
                </span>
              </div>

              {/* CTA Button */}
              <button
                className={`w-full py-4 rounded-xl font-semibold text-sm mb-10 transition-all duration-200 ${
                  p.featured
                    ? 'bg-white text-[#0052FF] hover:bg-white/90 hover:shadow-lg'
                    : 'bg-gradient-to-r from-[#0052FF] to-[#4D7CFF] text-white hover:shadow-accent hover:-translate-y-0.5 hover:brightness-110'
                }`}
              >
                {p.cta}
              </button>

              {/* Features List */}
              <ul className="space-y-4">
                {p.features.map((f, j) => (
                  <li
                    key={j}
                    className={`flex items-center gap-3 text-sm ${
                      p.featured ? 'text-white/90' : 'text-muted-foreground'
                    }`}
                  >
                    <div
                      className={`w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 ${
                        p.featured ? 'bg-white/20' : 'bg-[#0052FF]/10'
                      }`}
                    >
                      <Check size={14} className={p.featured ? 'text-white' : 'text-[#0052FF]'} strokeWidth={3} />
                    </div>
                    {f}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Pricing;

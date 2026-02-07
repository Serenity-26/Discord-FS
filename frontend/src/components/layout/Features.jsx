import React from 'react';
import { Upload, Share2, Shield, Folder, Zap, Users } from 'lucide-react';

const features = [
  {
    icon: Upload,
    title: "Easy File Upload",
    description: "Drag and drop files or click to upload. Support for all file types with bulk upload capability.",
  },
  {
    icon: Share2,
    title: "Secure Sharing",
    description: "Share files with anyone using secure links. Control access and set expiration dates.",
  },
  {
    icon: Shield,
    title: "Enterprise Security",
    description: "Bank-level encryption for your files. Your data is protected with industry-leading security.",
  },
  {
    icon: Folder,
    title: "Smart Organization",
    description: "Organize files into folders. Search and filter to find what you need instantly.",
  },
  {
    icon: Zap,
    title: "Lightning Fast",
    description: "Optimized for speed. Upload, download, and share files in seconds, not minutes.",
  },
  {
    icon: Users,
    title: "Team Collaboration",
    description: "Work together seamlessly. Share folders with your team and collaborate in real-time.",
  },
];

const Features = () => {
  return (
    <section id="features" className="py-28 lg:py-44 bg-background" data-testid="features-section">
      <div className="max-w-6xl mx-auto px-6">
        <div className="max-w-3xl mx-auto text-center mb-20">
          {/* Section Badge */}
          <div className="inline-flex items-center gap-3 rounded-full border border-[#0052FF]/30 bg-[#0052FF]/5 px-5 py-2 mb-10">
            <span className="h-2 w-2 rounded-full bg-[#0052FF]" />
            <span className="font-mono text-xs uppercase tracking-[0.15em] text-[#0052FF]">
              Core Capabilities
            </span>
          </div>

          {/* Headline */}
          <h2 className="font-heading text-3xl md:text-5xl lg:text-6xl leading-[1.15] tracking-tight text-foreground mb-6" data-testid="features-title">
            Built for your workflow
          </h2>

          <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed" data-testid="features-description">
            Powerful features designed to make file management effortless and secure
          </p>
        </div>

        {/* Feature Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <div
              key={index}
              className="group p-8 bg-card rounded-2xl border border-border hover:border-[#0052FF]/30 hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
              data-testid={`feature-card-${index}`}
            >
              {/* Icon Background with Gradient */}
              <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-[#0052FF] to-[#4D7CFF] flex items-center justify-center mb-6 shadow-lg shadow-[#0052FF]/20 group-hover:shadow-accent-lg transition-all">
                <feature.icon className="h-6 w-6 text-white" strokeWidth={2} />
              </div>

              {/* Content */}
              <h3 className="text-xl font-semibold text-foreground mb-3 tracking-tight">{feature.title}</h3>
              <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
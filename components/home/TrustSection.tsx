'use client';

import { motion } from 'framer-motion';
import { Shield, Gem, BookOpen, Store, MessageCircle, RefreshCw } from 'lucide-react';

const trustItems = [
  {
    icon: Shield,
    title: 'Made with Precision',
    body: 'Manufacturing expertise behind every piece. We know jewellery from the inside out — because we build it.',
  },
  {
    icon: Gem,
    title: 'Material Transparency',
    body: 'Clear, complete specifications for every metal and stone. No vague descriptions. No hidden details.',
  },
  {
    icon: BookOpen,
    title: 'Jewellery Education',
    body: 'Understand what you are buying before you buy. Our guides cover diamonds, gold, gemstones and more.',
  },
  {
    icon: Store,
    title: 'Online + Offline',
    body: 'Digital convenience, backed by real-world support. Every online order can be viewed, exchanged, and serviced in-store.',
  },
  {
    icon: MessageCircle,
    title: 'Personal Guidance',
    body: 'Our AI Concierge and human jewellery experts are here to help — whether you know exactly what you want or not.',
  },
  {
    icon: RefreshCw,
    title: 'Easy Exchange',
    body: 'Bring your existing gold. Upgrade your collection. Caratspun makes jewellery exchange transparent and fair.',
  },
];

export function TrustSection() {
  return (
    <section
      className="gc-section"
      style={{ backgroundColor: 'var(--gc-surface-muted)' }}
      aria-labelledby="trust-heading"
    >
      <div className="gc-container">
        {/* Header */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="mb-4"
          >
            <span className="gc-badge gc-badge-copper">Manufacturer Legacy</span>
          </motion.div>
          <motion.h2
            id="trust-heading"
            className="gc-section-title"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1, duration: 0.8 }}
          >
            What Makes Us <span className="gc-garnet-gradient-text">Different</span>
          </motion.h2>
          <motion.p
            className="text-[var(--gc-text-muted)] mt-4 max-w-[500px] mx-auto text-sm leading-relaxed"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            Caratspun combines the trust of a manufacturer with the service of a premium jewellery house. This combination is rare. We intend to keep it that way.
          </motion.p>
        </div>

        {/* Trust grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {trustItems.map((item, i) => {
            const Icon = item.icon;
            const themeColors = [
              { bg: 'rgba(92, 11, 12, 0.1)', border: 'rgba(92, 11, 12, 0.3)', text: '#0D47A1', line: '#0D47A1' },
              { bg: 'rgba(127, 26, 25, 0.1)', border: 'rgba(127, 26, 25, 0.3)', text: '#0D47A1', line: '#0D47A1' },
              { bg: 'rgba(113, 61, 25, 0.1)', border: 'rgba(113, 61, 25, 0.3)', text: '#B8975A', line: '#B8975A' },
              { bg: 'rgba(184, 151, 90, 0.12)', border: 'rgba(184, 151, 90, 0.35)', text: '#B8975A', line: '#B8975A' },
              { bg: 'rgba(92, 11, 12, 0.1)', border: 'rgba(92, 11, 12, 0.3)', text: '#0D47A1', line: '#0D47A1' },
              { bg: 'rgba(127, 26, 25, 0.1)', border: 'rgba(127, 26, 25, 0.3)', text: '#0D47A1', line: '#0D47A1' },
            ][i % 4]!;

            return (
              <motion.div
                key={item.title}
                className="flex flex-col p-6 rounded-sm bg-[var(--gc-surface)] border border-[var(--gc-border)] hover:border-[#0D47A1]/40 hover:shadow-card-hover transition-all duration-300"
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-30px' }}
                transition={{ delay: i * 0.1, duration: 0.7 }}
              >
                {/* Icon */}
                <div className="flex items-center gap-4 mb-4">
                  <div
                    className="w-10 h-10 rounded-sm flex items-center justify-center flex-shrink-0"
                    style={{ background: themeColors.bg, border: `1px solid ${themeColors.border}` }}
                  >
                    <Icon size={18} strokeWidth={1.5} style={{ color: themeColors.text }} />
                  </div>
                  <div
                    className="h-[1px] flex-1 opacity-25"
                    style={{ backgroundColor: themeColors.line }}
                    aria-hidden="true"
                  />
                </div>

                {/* Content */}
                <h3
                  className="text-base font-[500] text-[var(--gc-text)] mb-2 tracking-[-0.01em]"
                >
                  {item.title}
                </h3>
                <p className="text-sm text-[var(--gc-text-muted)] leading-relaxed">
                  {item.body}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

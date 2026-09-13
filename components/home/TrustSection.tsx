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
    body: 'Bring your existing gold. Upgrade your collection. GoldenCraft makes jewellery exchange transparent and fair.',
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
          <motion.p
            className="gc-eyebrow mb-4"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            Why GoldenCraft
          </motion.p>
          <motion.h2
            id="trust-heading"
            className="gc-section-title"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1, duration: 0.8 }}
          >
            What Makes Us Different
          </motion.h2>
          <motion.p
            className="text-[var(--gc-text-muted)] mt-4 max-w-[500px] mx-auto text-sm leading-relaxed"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            GoldenCraft combines the trust of a manufacturer with the service of a premium jewellery house. This combination is rare. We intend to keep it that way.
          </motion.p>
        </div>

        {/* Trust grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {trustItems.map((item, i) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                className="flex flex-col"
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-30px' }}
                transition={{ delay: i * 0.1, duration: 0.7 }}
              >
                {/* Icon */}
                <div className="flex items-center gap-4 mb-4">
                  <div
                    className="w-10 h-10 rounded-sm flex items-center justify-center flex-shrink-0"
                    style={{ background: 'rgba(200, 162, 74, 0.1)', border: '1px solid rgba(200, 162, 74, 0.2)' }}
                  >
                    <Icon size={18} strokeWidth={1.5} style={{ color: 'var(--gc-gold)' }} />
                  </div>
                  <div
                    className="h-[1px] flex-1 opacity-20"
                    style={{ backgroundColor: 'var(--gc-gold)' }}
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

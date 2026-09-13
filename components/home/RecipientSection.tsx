'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';

const recipients = [
  { key: 'mother', label: 'For Mother', href: '/gifting/recipient?for=mother', emoji: '🌸' },
  { key: 'father', label: 'For Father', href: '/gifting/recipient?for=father', emoji: '⌚' },
  { key: 'wife', label: 'For Wife', href: '/gifting/recipient?for=wife', emoji: '💍' },
  { key: 'husband', label: 'For Husband', href: '/gifting/recipient?for=husband', emoji: '🔗' },
  { key: 'sister', label: 'For Sister', href: '/gifting/recipient?for=sister', emoji: '💛' },
  { key: 'brother', label: 'For Brother', href: '/gifting/recipient?for=brother', emoji: '🏆' },
  { key: 'partner', label: 'For Partner', href: '/gifting/recipient?for=partner', emoji: '♾' },
  { key: 'yourself', label: 'For Yourself', href: '/gifting/recipient?for=yourself', emoji: '✨' },
];

// Colour themes for each recipient
const recipientThemes: Record<string, { bg: string; text: string; border: string }> = {
  mother: { bg: '#FBF0F0', text: '#7C3040', border: '#E8C4C4' },
  father: { bg: '#F0F2F7', text: '#2A3060', border: '#C4CCE8' },
  wife: { bg: '#FDF6EE', text: '#7C5C30', border: '#E8D4C4' },
  husband: { bg: '#F0F4F0', text: '#2A4830', border: '#C4D8C4' },
  sister: { bg: '#FFF8F0', text: '#7C5C20', border: '#E8D4A4' },
  brother: { bg: '#F0F0F4', text: '#303060', border: '#C4C4D8' },
  partner: { bg: '#F7F0F7', text: '#5C2A5C', border: '#D8C4D8' },
  yourself: { bg: '#FFFFF0', text: '#5C5C20', border: '#D8D8A4' },
};

export function RecipientSection() {
  return (
    <section className="gc-section" aria-labelledby="recipient-heading">
      <div className="gc-container">
        {/* Header */}
        <div className="text-center mb-14">
          <motion.p
            className="gc-eyebrow mb-4"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            Gifting
          </motion.p>
          <motion.h2
            id="recipient-heading"
            className="gc-section-title"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1, duration: 0.8 }}
          >
            A Gift for Everyone
          </motion.h2>
          <motion.p
            className="text-[var(--gc-text-muted)] mt-4 max-w-[420px] mx-auto text-sm"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.7 }}
          >
            Curated jewellery recommendations based on who you are gifting — and what they love.
          </motion.p>
        </div>

        {/* Recipient grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {recipients.map((r, i) => {
            const theme = recipientThemes[r.key] ?? { bg: '#F7F6F2', text: '#161616', border: '#D9D5CC' };
            return (
              <motion.div
                key={r.key}
                initial={{ opacity: 0, y: 20, scale: 0.97 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, margin: '-30px' }}
                transition={{ delay: i * 0.07, duration: 0.65 }}
              >
                <Link
                  href={r.href}
                  className="group flex flex-col items-center p-6 text-center border transition-all duration-400 rounded-sm hover:shadow-luxury-lg"
                  style={{
                    backgroundColor: theme.bg,
                    borderColor: theme.border,
                    color: theme.text,
                  }}
                >
                  {/* Emoji */}
                  <span className="text-3xl mb-4 group-hover:scale-110 transition-transform duration-400">
                    {r.emoji}
                  </span>
                  {/* Label */}
                  <span
                    className="text-xs font-[500] tracking-[0.14em] uppercase"
                    style={{ color: theme.text }}
                  >
                    {r.label}
                  </span>
                  {/* Hover underline */}
                  <span
                    className="mt-3 h-[1px] w-0 group-hover:w-8 transition-all duration-400"
                    style={{ backgroundColor: 'var(--gc-gold)' }}
                    aria-hidden="true"
                  />
                </Link>
              </motion.div>
            );
          })}
        </div>

        {/* CTA */}
        <motion.div
          className="text-center mt-12"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
        >
          <Link href="/gifting/find-a-gift" className="btn-primary">
            Find the Perfect Gift
          </Link>
        </motion.div>
      </div>
    </section>
  );
}

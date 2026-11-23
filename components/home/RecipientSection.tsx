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

// Colour themes for each recipient harmonized with royal garnet & amber palette
const recipientThemes: Record<string, { bg: string; text: string; border: string }> = {
  mother: { bg: '#FAF5EE', text: '#0D47A1', border: 'rgba(184,151,90,.42)' },
  father: { bg: '#FFFFFF', text: '#222222', border: 'rgba(184,151,90,.3)' },
  wife: { bg: '#FAF5EE', text: '#0D47A1', border: 'rgba(184,151,90,.42)' },
  husband: { bg: '#FFFFFF', text: '#222222', border: 'rgba(184,151,90,.3)' },
  sister: { bg: '#FAF5EE', text: '#0D47A1', border: 'rgba(184,151,90,.42)' },
  brother: { bg: '#FFFFFF', text: '#222222', border: 'rgba(184,151,90,.3)' },
  partner: { bg: '#FAF5EE', text: '#0D47A1', border: 'rgba(184,151,90,.42)' },
  yourself: { bg: '#FFFFFF', text: '#222222', border: 'rgba(184,151,90,.3)' },
};

export function RecipientSection() {
  return (
    <section className="gc-section" aria-labelledby="recipient-heading">
      <div className="gc-container">
        {/* Header */}
        <div className="text-center mb-14">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="mb-4"
          >
            <span className="gc-badge gc-badge-amber">Gifting Curation</span>
          </motion.div>
          <motion.h2
            id="recipient-heading"
            className="gc-section-title"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1, duration: 0.8 }}
          >
            A Gift for <span className="gc-ruby-gradient-text">Everyone</span>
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
            const theme = recipientThemes[r.key] ?? { bg: '#FFFFFF', text: '#222222', border: 'rgba(184,151,90,.3)' };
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
                  className="group flex flex-col items-center p-6 text-center border transition-all duration-400 rounded-sm hover:shadow-ruby hover:border-[#0D47A1]"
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
                    style={{ backgroundColor: '#0D47A1' }}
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
          <Link href="/gifting/find-a-gift" className="btn-garnet">
            Find the Perfect Gift
          </Link>
        </motion.div>
      </div>
    </section>
  );
}

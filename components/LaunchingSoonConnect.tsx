'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import { Instagram, MapPin, MessageCircle, Phone, Sparkles, X } from 'lucide-react';

const whatsappUrl = 'https://wa.me/919876543210?text=Hello%20Carat%20Spun';
const instagramUrl = 'https://www.instagram.com/caratspun/';
const phoneUrl = 'tel:+919876543210';
const storeLocationUrl =
  'https://www.google.com/maps/search/?api=1&query=Caratspun%20Jewellers%2C%20123%20Jewellers%20Quarter%2C%20Zaveri%20Bazaar%2C%20Mumbai%2C%20Maharashtra%20400002';

export function LaunchingSoonConnect() {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    if (!isOpen) return;

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setIsOpen(false);
    };

    document.addEventListener('keydown', closeOnEscape);
    return () => document.removeEventListener('keydown', closeOnEscape);
  }, [isOpen]);

  return (
    <>
      <div data-connect-panel className="contents">
        {isOpen && (
          <div
            aria-hidden="true"
            className="fixed inset-0 z-40 cursor-default bg-black/10"
            onClick={() => setIsOpen(false)}
          />
        )}

        <div className="fixed bottom-6 right-6 z-50 sm:bottom-8 sm:right-10">
        {isOpen && (
          <section
            aria-label="Connect with Caratspun"
            className="absolute bottom-[3.5rem] right-0 max-h-[calc(100dvh-7rem)] w-[min(76vw,340px)] overflow-y-auto rounded-[1.35rem] border border-white/35 bg-gradient-to-br from-white/25 via-[#dceaff]/15 to-white/[0.08] text-white shadow-[inset_0_1px_1px_rgba(255,255,255,0.4),0_24px_70px_rgba(1,12,30,0.4)] backdrop-blur-2xl sm:bottom-[4rem] sm:w-[min(30vw,340px)]"
          >
            <header className="flex items-center justify-between border-b border-white/20 bg-[#1653a8]/45 px-4 py-3 backdrop-blur-xl sm:px-5 sm:py-4">
              <div className="flex items-center gap-3">
                <Sparkles size={18} strokeWidth={1.6} className="text-[#c2e3ff]" aria-hidden="true" />
                <h2 className="font-[Georgia,serif] text-[clamp(1.35rem,2.5vw,1.9rem)] leading-none text-white">
                  Connect With Us
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                className="rounded-full p-1 text-white/80 transition hover:bg-white/10 hover:text-white"
                aria-label="Close Connect With Us"
              >
                <X size={24} strokeWidth={1.7} />
              </button>
            </header>

            <div className="space-y-2.5 px-4 py-4 sm:space-y-3 sm:px-5 sm:py-5">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="group flex min-h-[64px] items-center justify-center rounded-full border border-white/70 bg-white/70 transition hover:bg-white/85 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#9ed4ff] sm:min-h-[72px]"
                aria-label="Chat with Caratspun on WhatsApp"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[#20cf6a] text-white shadow-lg transition group-hover:scale-105 sm:h-14 sm:w-14">
                  <MessageCircle size={26} fill="currentColor" strokeWidth={1.4} />
                </span>
              </a>

              <a
                href={instagramUrl}
                target="_blank"
                rel="noreferrer"
                className="group flex min-h-[64px] items-center justify-center rounded-full border border-white/70 bg-white/70 transition hover:bg-white/85 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#9ed4ff] sm:min-h-[72px]"
                aria-label="Follow Caratspun on Instagram"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-white text-[#d7379c] shadow-lg transition group-hover:scale-105 sm:h-14 sm:w-14">
                  <Instagram size={26} strokeWidth={1.7} />
                </span>
              </a>

              <a
                href={phoneUrl}
                className="group flex min-h-[64px] items-center justify-center rounded-full border border-white/70 bg-white/70 transition hover:bg-white/85 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#9ed4ff] sm:min-h-[72px]"
                aria-label="Call Caratspun"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[#1452aa] text-white shadow-lg transition group-hover:scale-105 sm:h-14 sm:w-14">
                  <Phone size={26} fill="currentColor" strokeWidth={1.5} />
                </span>
              </a>

              <a
                href={storeLocationUrl}
                target="_blank"
                rel="noreferrer"
                className="group flex min-h-[64px] items-center justify-center rounded-full border border-white/70 bg-white/70 transition hover:bg-white/85 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#9ed4ff] sm:min-h-[72px]"
                aria-label="Find our offline store on Google Maps"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[#1452aa] text-white shadow-lg transition group-hover:scale-105 sm:h-14 sm:w-14">
                  <MapPin size={26} strokeWidth={1.8} />
                </span>
              </a>
            </div>
          </section>
        )}

        <button
          type="button"
          onClick={() => setIsOpen((open) => !open)}
          aria-label={isOpen ? 'Close Connect With Us' : 'Open Connect With Us'}
          aria-expanded={isOpen}
          className="flex h-10 w-10 items-center justify-center overflow-hidden rounded-full border border-white/55 bg-white/20 text-[#0b4ca2] shadow-[inset_0_1px_2px_rgba(255,255,255,0.65),0_7px_24px_rgba(0,0,0,0.25)] backdrop-blur-xl transition hover:scale-105 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#b6ddff] sm:h-11 sm:w-11"
        >
          {isOpen ? (
            <X size={24} />
          ) : (
            <Image
              src="/images/caratspun-logo.png"
              alt=""
              width={44}
              height={44}
              className="h-full w-full rounded-full object-cover p-1"
            />
          )}
        </button>
        </div>
      </div>
    </>
  );
}

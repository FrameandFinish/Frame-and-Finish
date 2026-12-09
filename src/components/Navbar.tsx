import { useState } from 'react';
import { Menu, MessageCircle, X } from 'lucide-react';
import { HERO_WHATSAPP_URL } from '../data/studioData';

const NAV_LINKS = [
  { label: 'Projects', href: '#projects' },
  { label: 'Services', href: '#services' },
  { label: 'Process', href: '#process' },
  { label: 'Project Inquiry', href: '#inquiry' },
  { label: 'Contact', href: '#contact' },
];

export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleBookSiteVisit = () => {
    setMobileMenuOpen(false);
    const el = document.getElementById('inquiry');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="sticky top-0 z-40 bg-[#F7F6F2]/95 backdrop-blur-md border-b border-[#E3DFD7]">
      <div className="max-w-[1280px] mx-auto px-5 md:px-10 h-[68px] flex items-center justify-between gap-8">
        {/* Zone 1: Single-line Brand Monogram + Wordmark */}
        <a
          href="#top"
          className="flex items-center gap-2.5 text-[#1E2022] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B5945B]"
        >
          <svg
            width="28"
            height="28"
            viewBox="0 0 36 36"
            fill="none"
            aria-hidden="true"
            className="shrink-0"
          >
            <path
              d="M7 30V13.5L18 5L29 13.5V30"
              stroke="#1E2022"
              strokeWidth="2.1"
              strokeLinecap="square"
            />
            <path
              d="M13 30V16.5L18 12.5L23 16.5V30"
              stroke="#B5945B"
              strokeWidth="2"
              strokeLinecap="square"
            />
            <path
              d="M5 23.5C11.5 27 21.5 22 30.5 14"
              stroke="#B5945B"
              strokeWidth="1.9"
              strokeLinecap="round"
            />
            <path
              d="M27.5 13.8L31 13.5L30.2 17"
              stroke="#B5945B"
              strokeWidth="1.9"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <span className="font-sans text-[15px] md:text-[16px] font-bold tracking-[0.14em] uppercase whitespace-nowrap shrink-0">
            FRAME &amp; FINISH
          </span>
        </a>

        {/* Zone 2: Center Navigation Links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-7 text-[14px] font-medium text-[#4A4D50]"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative py-1 whitespace-nowrap shrink-0 hover:text-[#1E2022] transition-colors duration-150 after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[1.5px] after:w-0 after:bg-[#B5945B] hover:after:w-full after:transition-all after:duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B5945B]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Primary Action + Quick WhatsApp */}
        <div className="hidden lg:flex items-center gap-2.5 shrink-0">
          <a
            href={HERO_WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Chat on WhatsApp with Frame & Finish"
            title="Chat on WhatsApp"
            className="inline-flex items-center justify-center w-10 h-10 border border-[#D7D2C8] bg-white text-[#1E2022] hover:border-[#B5945B] hover:text-[#977842] transition-colors duration-150 shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B5945B]"
          >
            <MessageCircle className="w-4 h-4" />
          </a>
          <button
            type="button"
            onClick={handleBookSiteVisit}
            className="px-5 py-2.5 bg-[#1E2022] text-[#F7F6F2] text-[13px] font-semibold tracking-wide hover:bg-[#B5945B] hover:text-[#1E2022] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B5945B]"
          >
            Book Free Site Visit
          </button>
        </div>

        {/* Mobile Actions */}
        <div className="flex lg:hidden items-center gap-2 shrink-0">
          <a
            href={HERO_WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Chat on WhatsApp"
            className="inline-flex items-center justify-center w-11 h-11 border border-[#D7D2C8] bg-white text-[#1E2022]"
          >
            <MessageCircle className="w-4 h-4" />
          </a>
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileMenuOpen}
            className="inline-flex items-center justify-center w-11 h-11 border border-[#D7D2C8] bg-white text-[#1E2022] cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-[#E3DFD7] bg-[#F7F6F2] px-5 py-5 space-y-4">
          <nav aria-label="Mobile Navigation" className="flex flex-col space-y-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="py-2.5 text-[15px] font-medium text-[#1E2022] border-b border-[#E3DFD7]/70 last:border-b-0"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <button
            type="button"
            onClick={handleBookSiteVisit}
            className="w-full py-3 px-4 bg-[#1E2022] text-[#F7F6F2] text-[14px] font-semibold tracking-wide cursor-pointer"
          >
            Book Free Site Visit
          </button>
        </div>
      )}
    </header>
  );
}

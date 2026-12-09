import { useState } from 'react';
import { ArrowDownRight, Building2, MessageCircle } from 'lucide-react';
import { HERO_WHATSAPP_URL } from '../data/studioData';

export function Hero() {
  const [heroImgFailed, setHeroImgFailed] = useState(false);

  const scrollToInquiry = () => {
    const el = document.getElementById('inquiry');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="top" className="bg-[#F7F6F2] pt-8 pb-12 md:pt-12 md:pb-16">
      <div className="max-w-[1280px] mx-auto px-5 md:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          {/* Left Column: Architectural Proposition */}
          <div className="lg:col-span-6 flex flex-col justify-center py-2 lg:py-8">
            <p className="text-[13px] font-medium text-[#7A6237] tracking-wide mb-4">
              Haridwar · Panchayanpur · Roorkee · Rishikesh · Dehradun
            </p>

            <h1 className="font-serif text-[clamp(2.35rem,4.1vw,3.75rem)] font-semibold leading-[1.06] tracking-[-0.02em] text-[#1E2022] text-balance mb-6">
              Precision Architecture. Turnkey Construction. Bespoke Interiors.
            </h1>

            <p className="text-[16px] md:text-[17px] leading-[1.68] text-[#4A4D50] max-w-[54ch] mb-8">
              We take your residential project in Haridwar &amp; Uttarakhand from bare plot and
              structural piling to Vastu-compliant architecture and fine interior finishes—under one
              accountable roof.
            </p>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 mb-8">
              <button
                type="button"
                onClick={scrollToInquiry}
                className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 bg-[#1E2022] text-[#F7F6F2] text-[14px] font-semibold tracking-wide hover:bg-[#B5945B] hover:text-[#1E2022] transition-colors duration-150 whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B5945B]"
              >
                <span>Submit Project Inquiry &amp; Book Site Visit</span>
                <ArrowDownRight className="w-4 h-4 shrink-0" />
              </button>

              <a
                href={HERO_WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-3.5 bg-white border border-[#D4CFC4] text-[#1E2022] text-[14px] font-semibold hover:border-[#B5945B] hover:text-[#977842] transition-colors duration-150 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B5945B]"
              >
                <MessageCircle className="w-4 h-4 text-[#977842] shrink-0" />
                <span>Chat on WhatsApp</span>
              </a>
            </div>

            <div className="pt-5 border-t border-[#E3DFD7] flex flex-wrap items-center gap-x-5 gap-y-2 text-[13px] text-[#5C5F62]">
              <span className="font-medium text-[#1E2022]">Direct Principal Consultations</span>
              <span aria-hidden="true" className="text-[#B5945B]">
                ·
              </span>
              <a
                href="tel:+919812291504"
                className="hover:text-[#1E2022] transition-colors tabular-nums"
              >
                Tanu Jain: +91 98122 91504
              </a>
              <span aria-hidden="true" className="text-[#B5945B]">
                ·
              </span>
              <a
                href="tel:+917814086802"
                className="hover:text-[#1E2022] transition-colors tabular-nums"
              >
                Vinit Jain: +91 78140 86802
              </a>
            </div>
          </div>

          {/* Right Column: Full-Height Architectural Showcase Card */}
          <div className="lg:col-span-6 flex">
            <figure className="relative w-full min-h-[420px] sm:min-h-[480px] lg:min-h-[540px] lg:h-full bg-[#1E2022] overflow-hidden border border-[#E3DFD7]">
              {!heroImgFailed ? (
                <img
                  src="/assets/aistudio/4451056f-ebee-41dc-8e99-0e84aefc98ad_033adb06.jpg"
                  alt="Modern G+1 contemporary residence with terrace pergola and mumty for water tank and solar in Panchayanpur, Haridwar featuring dual-tone grey and white facade, cantilevered balconies, timber-finished soffits, and MS vertical railings"
                  referrerPolicy="no-referrer"
                  onError={() => setHeroImgFailed(true)}
                  className="w-full h-full object-cover object-[50%_18%]"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-gradient-to-br from-[#2B2E31] to-[#1E2022] text-[#F7F6F2]">
                  <Building2 className="w-10 h-10 text-[#B5945B] mb-3" />
                  <p className="font-serif text-2xl">The Panchayanpur Residence</p>
                  <p className="text-sm text-[#C7C4BC] mt-1">
                    G+1 + Pergola &amp; Mumty Contemporary Architecture
                  </p>
                </div>
              )}

              {/* Measured Scrim & Subtle Architectural Caption */}
              <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#1E2022]/90 via-[#1E2022]/55 to-transparent pt-16 pb-5 px-6 text-[#F7F6F2]">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <span className="text-[13px] font-semibold tracking-wide text-[#E5C992]">
                    Featured Site: Panchayanpur, Haridwar
                  </span>
                  <span className="text-[12px] text-[#E6E3DC]">
                    G+1 + Terrace Pergola &amp; Mumty (Water Tank &amp; Solar)
                  </span>
                </div>
                <p className="text-[12px] text-[#D2CEC6] mt-1">
                  Dual-tone charcoal &amp; stone facade · Cantilevered timber soffits · MS vertical
                  railings
                </p>
              </figcaption>
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
}

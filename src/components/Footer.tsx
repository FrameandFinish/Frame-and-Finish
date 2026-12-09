import { MapPin, MessageCircle, Phone } from 'lucide-react';
import { STUDIO_PRINCIPALS } from '../data/studioData';

export function Footer() {
  return (
    <footer id="contact" className="bg-[#1E2022] text-[#F7F6F2] pt-16 pb-10">
      <div className="max-w-[1280px] mx-auto px-5 md:px-10">
        {/* Top Studio & Principals Row */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pb-12 border-b border-white/15">
          <div className="lg:col-span-5 space-y-4">
            <div>
              <h2 className="font-serif text-[30px] md:text-[34px] font-semibold tracking-tight text-white leading-tight">
                Frame &amp; Finish
              </h2>
              <p className="text-[13.5px] text-[#E5C992] tracking-wide mt-1">
                Design &amp; Construction Studio — From Structural Foundation to Bespoke Finishes
              </p>
            </div>

            <p className="text-[14.5px] leading-[1.65] text-[#C7C4BC] max-w-md">
              End-to-end architectural planning, turnkey residential construction, and custom modular
              interiors under one accountable roof.
            </p>

            <div className="flex items-start gap-2.5 pt-2 text-[13.5px] text-[#D2CEC6]">
              <MapPin className="w-4 h-4 text-[#B5945B] shrink-0 mt-0.5" aria-hidden="true" />
              <span>
                Haridwar · Panchayanpur · Roorkee · Rishikesh · Dehradun, Uttarakhand
                <br />
                <span className="text-[#9E9B93]">
                  Plus architectural &amp; interior design consultations for NCR clients
                </span>
              </span>
            </div>
          </div>

          {/* Direct Call & WhatsApp Cards for Principals */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
            {STUDIO_PRINCIPALS.map((principal) => (
              <div
                key={principal.name}
                className="bg-[#26292C] border border-white/12 p-6 flex flex-col justify-between"
              >
                <div>
                  <p className="text-[12px] text-[#E5C992] tracking-wide uppercase font-semibold">
                    Studio Principal
                  </p>
                  <h3 className="font-serif text-[26px] font-semibold text-white mt-1">
                    {principal.name}
                  </h3>
                  <p className="text-[13px] text-[#C7C4BC] mt-1">{principal.role}</p>
                </div>

                <div className="mt-6 pt-4 border-t border-white/10 space-y-3">
                  <p className="text-[16px] font-semibold text-white tabular-nums">
                    {principal.phoneDisplay}
                  </p>
                  <div className="flex items-center gap-2.5">
                    <a
                      href={`tel:${principal.phoneRaw}`}
                      className="flex-1 inline-flex items-center justify-center gap-1.5 py-2.5 px-3 bg-white text-[#1E2022] text-[13px] font-semibold hover:bg-[#E5C992] transition-colors whitespace-nowrap"
                    >
                      <Phone className="w-3.5 h-3.5 shrink-0" />
                      <span>Call Now</span>
                    </a>
                    <a
                      href={`${principal.whatsappUrl}?text=${encodeURIComponent(
                        `Hello ${principal.name}, I would like to discuss a residential project with Frame & Finish.`
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 inline-flex items-center justify-center gap-1.5 py-2.5 px-3 border border-[#B5945B] text-[#E5C992] text-[13px] font-semibold hover:bg-[#B5945B] hover:text-[#1E2022] transition-colors whitespace-nowrap"
                    >
                      <MessageCircle className="w-3.5 h-3.5 shrink-0" />
                      <span>WhatsApp</span>
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Legal & Navigation Strip */}
        <div className="pt-7 flex flex-col sm:flex-row items-center justify-between gap-4 text-[12.5px] text-[#9E9B93]">
          <p>
            &copy; {new Date().getFullYear()} Frame &amp; Finish — Design &amp; Construction Studio.
            All rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-5">
            <a href="#projects" className="hover:text-white transition-colors">
              Projects
            </a>
            <a href="#services" className="hover:text-white transition-colors">
              Services
            </a>
            <a href="#process" className="hover:text-white transition-colors">
              Process
            </a>
            <a href="#inquiry" className="hover:text-white transition-colors">
              Project Inquiry
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

import { useState } from 'react';
import { MessageCircle, X } from 'lucide-react';
import { STUDIO_PRINCIPALS } from '../data/studioData';

export function WhatsAppWidget() {
  const [open, setOpen] = useState(false);

  return (
    <div className="fixed bottom-4 right-4 md:bottom-6 md:right-6 z-40 flex flex-col items-end gap-2.5">
      {open && (
        <div
          role="dialog"
          aria-label="WhatsApp Consultation Contacts"
          className="w-[290px] bg-white border border-[#D4CFC4] shadow-xl p-4 text-[#1E2022]"
        >
          <div className="flex items-center justify-between pb-3 mb-3 border-b border-[#EFECE6]">
            <div>
              <p className="text-[13px] font-semibold text-[#1E2022]">
                WhatsApp Studio Desk
              </p>
              <p className="text-[11.5px] text-[#5C5F62]">
                Direct response from our principals
              </p>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close WhatsApp menu"
              className="w-8 h-8 inline-flex items-center justify-center text-[#5C5F62] hover:text-[#1E2022] cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="space-y-2.5">
            {STUDIO_PRINCIPALS.map((principal) => (
              <a
                key={principal.name}
                href={`${principal.whatsappUrl}?text=${encodeURIComponent(
                  `Hello ${principal.name} (Frame & Finish), I would like to book a consultation / site visit.`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between gap-2 p-2.5 bg-[#F7F6F2] border border-[#E3DFD7] hover:border-[#B5945B] transition-colors"
              >
                <div>
                  <p className="text-[13px] font-semibold text-[#1E2022]">{principal.name}</p>
                  <p className="text-[11.5px] text-[#5C5F62] tabular-nums">
                    {principal.phoneDisplay}
                  </p>
                </div>
                <MessageCircle className="w-4 h-4 text-[#977842] shrink-0" />
              </a>
            ))}
          </div>
        </div>
      )}

      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-label="Chat on WhatsApp with Frame & Finish"
        aria-expanded={open}
        className="inline-flex items-center gap-2 px-4 py-3 bg-[#1E2022] text-[#F7F6F2] border border-[#B5945B]/50 shadow-lg hover:bg-[#B5945B] hover:text-[#1E2022] transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B5945B]"
      >
        <MessageCircle className="w-4 h-4 shrink-0" />
        <span className="text-[13px] font-semibold whitespace-nowrap">WhatsApp</span>
      </button>
    </div>
  );
}

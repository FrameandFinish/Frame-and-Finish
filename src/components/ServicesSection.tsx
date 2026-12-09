import { Check } from 'lucide-react';
import { SERVICES } from '../data/studioData';

export function ServicesSection() {
  const scrollToInquiry = () => {
    const el = document.getElementById('inquiry');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="services" className="py-16 md:py-24 bg-[#F7F6F2]">
      <div className="max-w-[1280px] mx-auto px-5 md:px-10">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-[#E3DFD7]">
          <div className="max-w-2xl">
            <p className="text-[12.5px] font-semibold tracking-[0.14em] text-[#977842] uppercase mb-3">
              Integrated Design &amp; Build Scope
            </p>
            <h2 className="font-serif text-[clamp(2rem,3.4vw,2.95rem)] font-semibold leading-[1.1] tracking-[-0.015em] text-[#1E2022] text-balance">
              Three Disciplines, One Accountable Studio
            </h2>
          </div>
          <p className="text-[15px] leading-[1.6] text-[#5C5F62] max-w-md">
            Most residential delays happen between separate architects, contractors, and
            carpenters. We eliminate handover friction by owning the entire build chain.
          </p>
        </div>

        {/* 3-Column Architectural Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-10">
          {SERVICES.map((service) => (
            <article
              key={service.index}
              className="bg-white border border-[#E3DFD7] p-7 md:p-8 flex flex-col justify-between transition-colors duration-200 hover:border-[#B5945B]"
            >
              <div>
                <div className="flex items-center justify-between border-b border-[#EFECE6] pb-4 mb-5">
                  <span className="font-serif text-[28px] font-semibold text-[#B5945B] tabular-nums leading-none">
                    {service.index}.
                  </span>
                  <span className="text-[12px] font-medium text-[#5C5F62]">
                    {service.subtitle}
                  </span>
                </div>

                <h3 className="font-serif text-[26px] font-semibold leading-[1.2] text-[#1E2022] mb-3.5">
                  {service.title}
                </h3>

                <p className="text-[14.5px] leading-[1.65] text-[#4A4D50] mb-6">
                  {service.description}
                </p>

                <ul className="space-y-2.5 pt-4 border-t border-[#EFECE6]">
                  {service.deliverables.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-[13.5px] leading-[1.5] text-[#1E2022]"
                    >
                      <Check
                        className="w-4 h-4 text-[#977842] shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-7 mt-7 border-t border-[#EFECE6]">
                <button
                  type="button"
                  onClick={scrollToInquiry}
                  className="text-[13px] font-semibold text-[#1E2022] hover:text-[#977842] transition-colors inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <span>Inquire about this service</span>
                  <span aria-hidden="true">&rarr;</span>
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

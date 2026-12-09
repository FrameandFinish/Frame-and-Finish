import { PROCESS_STEPS } from '../data/studioData';

export function ProcessSection() {
  return (
    <section id="process" className="py-16 md:py-24 bg-white border-t border-[#E3DFD7]">
      <div className="max-w-[1280px] mx-auto px-5 md:px-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-[#E3DFD7]">
          <div className="max-w-2xl">
            <p className="text-[12.5px] font-semibold tracking-[0.14em] text-[#977842] uppercase mb-3">
              5-Step Design-Build Process
            </p>
            <h2 className="font-serif text-[clamp(2rem,3.4vw,2.95rem)] font-semibold leading-[1.1] tracking-[-0.015em] text-[#1E2022] text-balance">
              Structured Execution From Bare Plot to Key Handover
            </h2>
          </div>
          <p className="text-[15px] leading-[1.6] text-[#5C5F62] max-w-md">
            Serving homeowners across Haridwar, Panchayanpur, Roorkee, Rishikesh, and Dehradun—plus
            design consultations for NCR families building in Uttarakhand.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-5 divide-y md:divide-y-0 md:divide-x divide-[#E3DFD7] mt-10 border border-[#E3DFD7] bg-[#F7F6F2]">
          {PROCESS_STEPS.map((item) => (
            <div key={item.step} className="p-6 flex flex-col justify-between">
              <div>
                <span className="font-serif text-[32px] font-semibold text-[#B5945B] tabular-nums leading-none block mb-4">
                  {item.step}
                </span>
                <h3 className="font-sans text-[16px] font-semibold text-[#1E2022] leading-snug mb-2.5">
                  {item.title}
                </h3>
                <p className="text-[13.5px] leading-[1.6] text-[#4A4D50]">
                  {item.summary}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

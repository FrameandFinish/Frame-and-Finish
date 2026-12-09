import { TRUST_METRICS } from '../data/studioData';

export function TrustMetricsBar() {
  return (
    <section
      aria-label="Core Studio Pillars"
      className="bg-white border-y border-[#E3DFD7]"
    >
      <div className="max-w-[1280px] mx-auto px-5 md:px-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-[#E3DFD7]">
          {TRUST_METRICS.map((item) => (
            <div key={item.index} className="py-7 sm:px-6 first:sm:pl-0 last:sm:pr-0">
              <div className="text-[12px] font-semibold tracking-[0.14em] text-[#977842] tabular-nums mb-2">
                {item.index}
              </div>
              <h2 className="font-sans text-[16px] font-semibold text-[#1E2022] leading-snug mb-1.5">
                {item.title}
              </h2>
              <p className="text-[13.5px] leading-[1.55] text-[#5C5F62]">
                {item.detail}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

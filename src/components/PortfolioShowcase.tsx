import { useEffect, useState } from 'react';
import { Building2, ChevronLeft, ChevronRight, Expand, ShieldCheck, X } from 'lucide-react';
import {
  PORTFOLIO_ITEMS,
  PortfolioCategory,
  PortfolioItem,
  SITE_STANDARDS,
} from '../data/studioData';

const CATEGORIES: PortfolioCategory[] = [
  'All',
  'Exterior Elevation',
  'Living & Staircase',
  'Modular Kitchen',
  'Wardrobes',
];

function PortfolioCardImage({
  item,
  onClick,
}: {
  item: PortfolioItem;
  onClick: () => void;
}) {
  const [failed, setFailed] = useState(false);

  return (
    <button
      type="button"
      onClick={onClick}
      className="group relative w-full aspect-[4/3] overflow-hidden bg-[#1E2022] block text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B5945B]"
      aria-label={`Inspect ${item.title} in full view`}
    >
      {!failed ? (
        <img
          src={item.image}
          alt={item.alt}
          loading="lazy"
          referrerPolicy="no-referrer"
          onError={() => setFailed(true)}
          className={`w-full h-full object-cover ${item.focalCrop} transition-transform duration-300 ease-out group-hover:scale-[1.03]`}
        />
      ) : (
        <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-[#2B2E31] to-[#1E2022] text-[#F7F6F2]">
          <Building2 className="w-8 h-8 text-[#B5945B] mb-2" />
          <span className="font-serif text-lg">{item.title}</span>
          <span className="text-xs text-[#C7C4BC] mt-1">{item.siteLocation}</span>
        </div>
      )}

      {/* Subtle Bottom Scrim & Expand Affordance */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#1E2022]/70 via-transparent to-transparent opacity-80 group-hover:opacity-95 transition-opacity duration-200" />
      <div className="absolute bottom-3.5 left-4 right-4 flex items-center justify-between text-[#F7F6F2]">
        <span className="text-[12px] font-medium tracking-wide text-[#E5C992]">
          {item.category} · {item.siteLocation}
        </span>
        <span className="inline-flex items-center gap-1 text-[11.5px] font-medium text-white/90 bg-[#1E2022]/70 px-2.5 py-1 border border-white/15">
          <Expand className="w-3 h-3" aria-hidden="true" />
          <span>Inspect</span>
        </span>
      </div>
    </button>
  );
}

export function PortfolioShowcase() {
  const [activeCategory, setActiveCategory] = useState<PortfolioCategory>('All');
  const [showStandards, setShowStandards] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const filteredItems =
    activeCategory === 'All'
      ? PORTFOLIO_ITEMS
      : PORTFOLIO_ITEMS.filter((item) => item.category === activeCategory);

  const activeLightboxItem =
    selectedIndex !== null ? filteredItems[selectedIndex] ?? null : null;

  useEffect(() => {
    if (selectedIndex === null) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedIndex(null);
      } else if (e.key === 'ArrowRight') {
        setSelectedIndex((prev) =>
          prev !== null ? (prev + 1) % filteredItems.length : null
        );
      } else if (e.key === 'ArrowLeft') {
        setSelectedIndex((prev) =>
          prev !== null ? (prev - 1 + filteredItems.length) % filteredItems.length : null
        );
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedIndex, filteredItems.length]);

  const handleCategoryChange = (category: PortfolioCategory) => {
    setActiveCategory(category);
    setSelectedIndex(null);
  };

  return (
    <section id="projects" className="py-16 md:py-24 bg-white border-y border-[#E3DFD7]">
      <div className="max-w-[1280px] mx-auto px-5 md:px-10">
        {/* Project Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-[#E3DFD7]">
          <div className="max-w-2xl">
            <p className="text-[12.5px] font-semibold tracking-[0.14em] text-[#977842] uppercase mb-3">
              Featured Project Showcase · Real Site Documentation
            </p>
            <h2 className="font-serif text-[clamp(2rem,3.4vw,2.95rem)] font-semibold leading-[1.1] tracking-[-0.015em] text-[#1E2022] text-balance">
              The Panchayanpur Residence — Haridwar
            </h2>
            <p className="text-[15px] leading-[1.65] text-[#4A4D50] mt-3">
              On-site photographic proof of our ongoing G+1 + terrace pergola &amp; mumty (water
              tank &amp; solar) turnkey build in Panchayanpur, Uttarakhand—covering civil elevation,
              monolithic floating staircase, matte grey modular kitchen, and full-height wardrobes.
            </p>
          </div>

          {/* Toggle for Site Execution Progress & Material Standards */}
          <div className="shrink-0">
            <button
              type="button"
              onClick={() => setShowStandards((prev) => !prev)}
              aria-expanded={showStandards}
              className={`inline-flex items-center gap-2.5 px-4 py-2.5 border text-[13px] font-semibold transition-colors duration-150 whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B5945B] ${
                showStandards
                  ? 'bg-[#1E2022] text-[#F7F6F2] border-[#1E2022]'
                  : 'bg-[#F7F6F2] text-[#1E2022] border-[#D4CFC4] hover:border-[#B5945B]'
              }`}
            >
              <ShieldCheck className="w-4 h-4 text-[#B5945B] shrink-0" aria-hidden="true" />
              <span>Site Execution Progress &amp; Material Standards</span>
            </button>
          </div>
        </div>

        {/* Expandable Site Execution & Material Standards Panel */}
        {showStandards && (
          <div className="mt-6 bg-[#F7F6F2] border border-[#E3DFD7] p-6 md:p-8">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 mb-5 border-b border-[#E3DFD7]">
              <div>
                <h3 className="font-serif text-[22px] font-semibold text-[#1E2022]">
                  Verified Execution &amp; Material Benchmark
                </h3>
                <p className="text-[13.5px] text-[#5C5F62]">
                  Site coordinates: Panchayanpur, Haridwar (249405) · Open BOQ inspection available
                  for prospective clients
                </p>
              </div>
              <span className="text-[12.5px] font-medium text-[#7A6237]">
                Click any site photo below to inspect full GPS-tagged documentation
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {SITE_STANDARDS.map((std) => (
                <div key={std.category} className="space-y-1.5">
                  <h4 className="text-[14px] font-semibold text-[#1E2022]">{std.category}</h4>
                  <p className="text-[13.5px] leading-[1.6] text-[#4A4D50]">{std.spec}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Interactive Filter Tabs */}
        <div className="flex flex-wrap items-center justify-between gap-4 mt-8 mb-8">
          <div
            role="tablist"
            aria-label="Filter Panchayanpur Residence gallery"
            className="inline-flex flex-wrap items-center gap-1.5 p-1.5 bg-[#F7F6F2] border border-[#E3DFD7]"
          >
            {CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  role="tab"
                  type="button"
                  aria-selected={isActive}
                  onClick={() => handleCategoryChange(category)}
                  className={`px-3.5 py-2 text-[13px] font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B5945B] ${
                    isActive
                      ? 'bg-[#1E2022] text-[#F7F6F2]'
                      : 'text-[#4A4D50] hover:text-[#1E2022] hover:bg-white/70'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          <p className="text-[13px] text-[#5C5F62] tabular-nums">
            Showing {filteredItems.length} site{' '}
            {filteredItems.length === 1 ? 'photograph' : 'photographs'}
          </p>
        </div>

        {/* Portfolio Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {filteredItems.map((item, idx) => (
            <article
              key={item.id}
              className="bg-[#F7F6F2] border border-[#E3DFD7] flex flex-col justify-between"
            >
              <PortfolioCardImage item={item} onClick={() => setSelectedIndex(idx)} />

              <div className="p-6 flex flex-col justify-between flex-1">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 text-[12px] text-[#5C5F62] mb-2">
                    <span>{item.executionStage}</span>
                    <span className="text-[#977842] font-medium">{item.siteLocation}</span>
                  </div>

                  <h3 className="font-serif text-[24px] font-semibold leading-snug text-[#1E2022] mb-2">
                    {item.title}
                  </h3>

                  <p className="text-[14.5px] leading-[1.6] text-[#4A4D50] mb-4">
                    {item.caption}
                  </p>
                </div>

                <div className="pt-3.5 border-t border-[#E3DFD7] text-[12.5px] text-[#5C5F62]">
                  <span className="font-semibold text-[#1E2022]">Materials: </span>
                  <span>{item.materialHighlight}</span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Fullscreen Lightbox Modal */}
      {activeLightboxItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeLightboxItem.title}
          className="fixed inset-0 z-50 bg-[#1E2022]/95 backdrop-blur-sm flex flex-col justify-between p-4 md:p-8"
          onClick={() => setSelectedIndex(null)}
        >
          {/* Lightbox Top Bar */}
          <div
            className="flex items-center justify-between gap-4 text-[#F7F6F2] max-w-[1200px] w-full mx-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="min-w-0">
              <p className="text-[12px] text-[#E5C992] tracking-wide">
                {activeLightboxItem.category} · {activeLightboxItem.siteLocation} ·{' '}
                {activeLightboxItem.executionStage}
              </p>
              <h3 className="font-serif text-[24px] md:text-[28px] font-semibold truncate">
                {activeLightboxItem.title}
              </h3>
            </div>

            <button
              type="button"
              onClick={() => setSelectedIndex(null)}
              aria-label="Close photo viewer"
              className="w-11 h-11 inline-flex items-center justify-center border border-white/20 text-white hover:border-[#B5945B] hover:text-[#E5C992] transition-colors shrink-0 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Lightbox Main Image */}
          <div
            className="relative flex-1 flex items-center justify-center my-4 max-w-[1200px] w-full mx-auto min-h-0"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() =>
                setSelectedIndex((prev) =>
                  prev !== null ? (prev - 1 + filteredItems.length) % filteredItems.length : null
                )
              }
              aria-label="Previous photo"
              className="hidden sm:inline-flex items-center justify-center w-11 h-11 border border-white/20 bg-[#1E2022]/80 text-white hover:border-[#B5945B] transition-colors mr-4 shrink-0 cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            <div className="relative max-h-[70vh] w-full flex items-center justify-center overflow-hidden">
              <img
                src={activeLightboxItem.image}
                alt={activeLightboxItem.alt}
                referrerPolicy="no-referrer"
                className="max-h-[70vh] max-w-full object-contain border border-white/15"
              />
            </div>

            <button
              type="button"
              onClick={() =>
                setSelectedIndex((prev) =>
                  prev !== null ? (prev + 1) % filteredItems.length : null
                )
              }
              aria-label="Next photo"
              className="hidden sm:inline-flex items-center justify-center w-11 h-11 border border-white/20 bg-[#1E2022]/80 text-white hover:border-[#B5945B] transition-colors ml-4 shrink-0 cursor-pointer"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>

          {/* Lightbox Footer Metadata */}
          <div
            className="max-w-[1200px] w-full mx-auto flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-4 border-t border-white/15 text-[#D2CEC6] text-[13.5px]"
            onClick={(e) => e.stopPropagation()}
          >
            <p className="max-w-2xl">{activeLightboxItem.caption}</p>
            <div className="flex items-center gap-4 shrink-0">
              <span className="text-[#E5C992]">{activeLightboxItem.materialHighlight}</span>
              <span className="tabular-nums text-white/70">
                {(selectedIndex ?? 0) + 1} / {filteredItems.length}
              </span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

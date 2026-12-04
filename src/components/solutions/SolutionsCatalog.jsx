import { useState } from 'react';
import {
  Atom,
  Beaker,
  ChevronRight,
  ClipboardList,
  Droplets,
  FlaskConical,
} from 'lucide-react';
import { SOLUTION_CATEGORIES } from '../../data/solutionsCatalog';

const ICON_MAP = {
  flask: FlaskConical,
  molecule: Atom,
  beaker: Beaker,
  droplets: Droplets,
};

export default function SolutionsCatalog({ onNavigateContact }) {
  const [selectedId, setSelectedId] = useState(SOLUTION_CATEGORIES[0].id);

  const activeCategory =
    SOLUTION_CATEGORIES.find((cat) => cat.id === selectedId) || SOLUTION_CATEGORIES[0];

  return (
    <section
      className="relative z-10 pb-14 pt-2 sm:pb-16 lg:pb-20"
      aria-label="Product Categories and Product Listing"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start gap-6 lg:flex-row lg:gap-7">
          {/* LEFT COLUMN – Category Sidebar (~30% on desktop) */}
          <aside className="w-full shrink-0 lg:w-[30%]" aria-label="Chemical Categories">
            <div className="flex flex-col gap-3.5">
              {SOLUTION_CATEGORIES.map((category) => {
                const IconComponent = ICON_MAP[category.icon] || FlaskConical;
                const isSelected = category.id === activeCategory.id;

                return (
                  <button
                    key={category.id}
                    type="button"
                    onClick={() => setSelectedId(category.id)}
                    aria-pressed={isSelected}
                    className={`group relative flex w-full items-center justify-between gap-3 overflow-hidden rounded-xl px-4 py-4 text-left transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-[#0865B5] ${
                      isSelected
                        ? 'bg-gradient-to-r from-[#092B50] to-[#0865B5] text-white shadow-[0_8px_22px_rgba(9,43,80,0.18)]'
                        : 'bg-white text-[#152D50] shadow-[0_4px_16px_rgba(9,43,80,0.06)] hover:bg-[#F8FBFF] hover:shadow-[0_8px_20px_rgba(9,43,80,0.1)]'
                    }`}
                  >
                    {/* Red Vertical Accent Line on Left when Selected */}
                    {isSelected && (
                      <span
                        aria-hidden="true"
                        className="absolute bottom-0 left-0 top-0 w-1 bg-[#E51E32]"
                      />
                    )}

                    <div className="flex items-center gap-3.5 pl-1">
                      <span
                        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg transition-colors ${
                          isSelected
                            ? 'bg-white/15 text-white'
                            : 'bg-[#EDF5FC] text-[#092B50] group-hover:bg-[#E1EFFD]'
                        }`}
                      >
                        <IconComponent className="h-5 w-5" />
                      </span>

                      <span
                        className={`text-[13.5px] font-semibold leading-snug sm:text-[14px] ${
                          isSelected ? 'text-white' : 'text-[#092B50]'
                        }`}
                      >
                        {category.title}
                      </span>
                    </div>

                    {/* Circular Arrow Button */}
                    <span
                      aria-hidden="true"
                      className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full transition-all duration-200 ${
                        isSelected
                          ? 'bg-[#E51E32] text-white shadow-sm'
                          : 'border border-slate-200 bg-[#EDF5FC] text-[#092B50] group-hover:border-[#0865B5]/40 group-hover:bg-[#0865B5] group-hover:text-white'
                      }`}
                    >
                      <ChevronRight className="h-4 w-4" />
                    </span>
                  </button>
                );
              })}
            </div>
          </aside>

          {/* RIGHT COLUMN – Product Display Panel (~70% on desktop) */}
          <div className="w-full min-w-0 flex-1">
            <div
              key={activeCategory.id}
              className="animate-fade-in-up relative overflow-hidden rounded-xl bg-white p-6 shadow-[0_8px_28px_rgba(9,43,80,0.08)] sm:p-8"
            >
              {/* Light-Opacity Chemical Watermark Inside White Panel */}
              <img
                src="/images/bg-chemical-molecular.jpg"
                alt=""
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 h-full w-full object-cover object-right-bottom opacity-[0.18]"
              />

              <div className="relative z-10">
                {/* Selected Category Heading */}
                <div className="mb-6 border-b border-slate-200 pb-4">
                  <h2 className="text-[22px] font-bold leading-snug text-[#092B50] sm:text-[26px]">
                    {activeCategory.title}
                  </h2>
                </div>

              {/* Product Groups or Pending Catalogue Placeholder */}
              {activeCategory.catalogueAvailable ? (
                <div className="space-y-7">
                  {activeCategory.groups.map((group) => (
                    <div key={group.name}>
                      <h3 className="mb-3 text-[11.5px] font-bold uppercase tracking-[0.08em] text-[#E51E32]">
                        {group.name}
                      </h3>

                      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                        {group.items.map((item) => (
                          <div
                            key={item}
                            className="flex items-center gap-2.5 rounded-lg border border-[#D4E6FA] bg-[#EDF5FC] px-3.5 py-2.5 transition-colors hover:border-[#0865B5]/40"
                          >
                            <span
                              aria-hidden="true"
                              className="h-2 w-2 shrink-0 rounded-full bg-[#E51E32]"
                            />
                            <span className="text-[13px] font-medium leading-snug text-[#152D50]">
                              {item}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="rounded-xl border border-dashed border-[#B7D4F5] bg-[#EDF5FC]/70 p-6 text-center sm:p-10">
                  <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-white text-[#0865B5] shadow-sm">
                    <ClipboardList className="h-6 w-6" />
                  </div>
                  <p className="text-[11px] font-bold uppercase tracking-[0.08em] text-[#E51E32]">
                    Catalogue Content Pending
                  </p>
                  <h3 className="mt-1 text-base font-bold text-[#092B50] sm:text-lg">
                    {activeCategory.title}
                  </h3>
                  <p className="mx-auto mt-2 max-w-lg text-[13.5px] leading-relaxed text-[#152D50]">
                    {activeCategory.placeholderNote}
                  </p>
                  {onNavigateContact && (
                    <div className="mt-5">
                      <a
                        href="/contact"
                        onClick={(e) => {
                          e.preventDefault();
                          onNavigateContact();
                        }}
                        className="inline-flex items-center gap-2 rounded-md bg-[#092B50] px-4 py-2 text-[12.5px] font-semibold text-white transition-colors hover:bg-[#0865B5]"
                      >
                        <span>Request Product Details</span>
                        <ChevronRight className="h-4 w-4" />
                      </a>
                    </div>
                  )}
                </div>
              )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

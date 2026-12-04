import { ChevronRight } from 'lucide-react';

const PRODUCTS = [
  {
    id: 'acids-and-bases',
    title: 'Acids and Bases',
    image: '/images/product-acids.jpg',
    alt: 'Blue laboratory chemical glass flasks and beakers for industrial acids and bases',
  },
  {
    id: 'salts-compounds',
    title: 'Salts, Organic and Inorganic Compounds',
    image: '/images/product-salts.jpg',
    alt: 'White industrial salt crystals and chemical compounds in glass vessel',
  },
  {
    id: 'solvents',
    title: 'Solvents',
    image: '/images/product-solvents.jpg',
    alt: 'Transparent laboratory glassware containing clear solvent liquids on blue background',
  },
  {
    id: 'water-treatment',
    title: 'Water Treatment and Process Additives',
    image: '/images/product-water.jpg',
    alt: 'Industrial water treatment facility and blue water processing plant',
  },
];

export default function ProductsSection() {
  return (
    <section
      id="products"
      className="relative w-full overflow-hidden bg-light-bg py-14 sm:py-16 lg:py-20"
      aria-labelledby="products-heading"
    >
      {/* Light-Opacity Chemical Molecular Background */}
      <img
        src="/images/bg-chemical-molecular.jpg"
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center opacity-[0.22] mix-blend-multiply"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-8 sm:mb-10">
          <div className="mb-2 flex items-center gap-2.5">
            <span className="inline-block h-[2.5px] w-6 rounded-full bg-accent" />
            <span className="text-xs font-medium tracking-wide text-navy sm:text-[13px]">
              Our Products
            </span>
          </div>

          <h2
            id="products-heading"
            className="mb-2 text-[22px] font-bold leading-[1.25] text-navy sm:text-[26px] lg:text-[28px]"
          >
            A Comprehensive Range of Chemical Solutions
          </h2>

          <p className="max-w-3xl text-justify text-[13px] text-slate-600 sm:text-[14px]">
            High-quality products for diverse industrial applications across the Oil, Gas and
            Petrochemical sector.
          </p>
        </div>

        {/* Continuous Moving Product Carousel Track */}
        <div className="marquee-container relative overflow-hidden py-2">
          {/* Soft Edge Fades */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 z-10 w-6 bg-gradient-to-r from-light-bg to-transparent sm:w-10"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 z-10 w-6 bg-gradient-to-l from-light-bg to-transparent sm:w-10"
          />

          <div className="animate-products-marquee flex w-max items-stretch">
            {[...PRODUCTS, ...PRODUCTS].map((product, index) => (
              <div
                key={`${product.id}-${index}`}
                aria-hidden={index >= PRODUCTS.length}
                className="w-[275px] shrink-0 pr-5 sm:w-[310px] lg:w-[250px] xl:w-[304px]"
              >
                <a
                  href={`#${product.id}`}
                  tabIndex={index >= PRODUCTS.length ? -1 : undefined}
                  onClick={(e) => e.preventDefault()}
                  className="group flex h-full flex-col overflow-hidden rounded-xl bg-white shadow-[0_2px_12px_rgba(9,43,80,0.06)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_12px_28px_rgba(9,43,80,0.12)] focus:outline-none focus:ring-2 focus:ring-corporate"
                >
                  {/* Product Image */}
                  <div className="aspect-[5/3] w-full overflow-hidden bg-slate-100">
                    <img
                      src={product.image}
                      alt={product.alt}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                    />
                  </div>

                  {/* Card Body */}
                  <div className="flex flex-1 items-center justify-between gap-3 px-4 py-4">
                    <h3 className="text-[14px] font-bold leading-snug text-navy transition-colors group-hover:text-corporate sm:text-[14.5px]">
                      {product.title}
                    </h3>
                    <span
                      aria-hidden="true"
                      className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-slate-300 text-navy transition-all duration-200 group-hover:border-navy group-hover:bg-navy group-hover:text-white"
                    >
                      <ChevronRight className="h-4 w-4" />
                    </span>
                  </div>
                </a>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

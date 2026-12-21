import { useState } from "react";
import PropTypes from "prop-types";
import products from "../../../data/cohortProducts.json";

const INITIAL = 6;
const PAGE_SIZE = 6;

const ArrowIcon = () => (
  <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
    <path d="M3 13L13 3M13 3H6M13 3V10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

function ProductCard({ product }) {
  const hasLink = !!product.link;

  return (
    <div className="bg-white border border-black/10 rounded-[4px] overflow-hidden flex flex-col shadow-sm">
      <div className="h-[160px] md:h-[180px] w-full overflow-hidden flex-shrink-0">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover"
          loading="lazy"
        />
      </div>
      <div className="p-4 flex flex-col gap-2 flex-1">
        <p className="text-black/40 text-[10px] font-medium tracking-[1.5px] uppercase">
          Product
        </p>

        {hasLink ? (
          <a
            href={product.link}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 text-black text-[14px] md:text-[16px] font-semibold leading-snug hover:text-black/60 transition-colors group"
          >
            {product.name}
            <span className="text-black/30 group-hover:text-black/60 transition-colors flex-shrink-0">
              <ArrowIcon />
            </span>
          </a>
        ) : (
          <p className="text-black text-[14px] md:text-[16px] font-semibold leading-snug">
            {product.name}
          </p>
        )}

        <p className="text-black/50 text-[12px] md:text-[13px] font-normal leading-relaxed flex-1">
          {product.description}
        </p>

        <p className="text-black/30 text-[11px] font-normal mt-1">
          Built by {product.builtBy}
        </p>
      </div>
    </div>
  );
}

ProductCard.propTypes = {
  product: PropTypes.shape({
    id: PropTypes.number,
    image: PropTypes.string,
    name: PropTypes.string,
    description: PropTypes.string,
    builtBy: PropTypes.string,
    link: PropTypes.string,
  }).isRequired,
};

export default function CohortProducts() {
  const [visible, setVisible] = useState(INITIAL);
  const visibleProducts = products.slice(0, visible);
  const hasMore = visible < products.length;

  return (
    <div
      className="bg-white w-full font-fira-sans"
      style={{ borderBottom: "1px solid rgba(0,0,0,0.10)" }}
    >
      <div
        className="w-[90%] md:w-auto mx-auto md:mx-[153px]"
        style={{
          borderLeft: "1px solid rgba(0,0,0,0.10)",
          borderRight: "1px solid rgba(0,0,0,0.10)",
        }}
      >
        <div className="px-4 md:px-0 md:pl-[60px] md:pr-[60px] py-14">
          {/* Header */}
          <div className="mb-10">
            <p className="text-black/40 text-[13px] tracking-[1.75px] font-normal uppercase mb-3">
              What they built
            </p>
            <h2 className="text-black text-[22px] md:text-[32px] font-medium leading-tight mb-2">
              Products shipped by AIGF C7
            </h2>
            <p className="text-black/50 text-sm md:text-base font-normal max-w-xl">
              Real products built and deployed by fellows during the fellowship.
            </p>
          </div>

          {/* Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
            {visibleProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          {/* Load more */}
          {hasMore && (
            <div className="flex justify-center mt-10">
              <button
                type="button"
                onClick={() => setVisible((v) => v + PAGE_SIZE)}
                className="bg-transparent border border-black/30 text-black font-normal px-8 py-[10px] rounded-[4px] text-sm md:text-base hover:bg-black/5 transition-all duration-300"
              >
                Load more
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

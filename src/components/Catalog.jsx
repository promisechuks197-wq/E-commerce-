import React, { useState, useMemo } from "react";
import { Heart, Search, Star, ArrowUpDown } from "lucide-react";
import SneakerMark from "./SneakerMark";

const BRANDS = ["All", "Nike", "Adidas", "New Balance", "Puma", "Converse", "Vans"];

function Stars({ rating, size = 12 }) {
  return (
    <span className="inline-flex items-center gap-0.5">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          size={size}
          className="text-gold"
          fill={i < Math.round(rating) ? "var(--gold)" : "none"}
          strokeWidth={1.5}
        />
      ))}
    </span>
  );
}

export default function Catalog({
  products,
  activeBrand,
  setActiveBrand,
  query,
  onAddToCart,
  onProductClick,
  wishlist,
  onToggleWishlist,
  currencySymbol,
  currencyRate,
}) {
  const [sortBy, setSortBy] = useState("popular");

  const formatPrice = (usdPrice) => Math.round(usdPrice * currencyRate);

  const processedProducts = useMemo(() => {
    let items = products.filter((p) => {
      const matchesBrand = activeBrand === "All" || p.brand.toLowerCase() === activeBrand.toLowerCase();
      const matchesQuery =
        query.trim() === "" ||
        p.name.toLowerCase().includes(query.toLowerCase()) ||
        p.brand.toLowerCase().includes(query.toLowerCase()) ||
        (p.blurb && p.blurb.toLowerCase().includes(query.toLowerCase()));
      return matchesBrand && matchesQuery;
    });

    if (sortBy === "price-asc") items.sort((a, b) => a.price - b.price);
    else if (sortBy === "price-desc") items.sort((a, b) => b.price - a.price);
    else if (sortBy === "rating") items.sort((a, b) => b.rating - a.rating);
    else items.sort((a, b) => a.id - b.id);

    return items;
  }, [products, activeBrand, query, sortBy]);

  return (
    <section id="catalog" className="px-5 lg:px-12 py-12 lg:py-20 max-w-[1180px] mx-auto select-none">

      {/* BRAND SHELF */}
      <div id="brands" className="mb-12 border-b border-white/10 pb-6 overflow-x-auto flex items-center gap-6 lg:gap-10">
        {BRANDS.slice(1).map((b, i) => {
          const active = activeBrand === b;
          return (
            <div key={b} className="flex items-center whitespace-nowrap shrink-0">
              <span
                className={`as-serif text-xl sm:text-2xl font-medium cursor-pointer transition-all duration-200 ${active ? "text-gold-light" : "text-cream/70 hover:text-gold-light"}`}
                onClick={() => setActiveBrand(b)}
              >
                {b}
              </span>
              {i < BRANDS.length - 2 && (
                <span className="ml-6 lg:ml-10 text-white/10 font-light font-mono select-none">/</span>
              )}
            </div>
          );
        })}
      </div>

      {/* FILTER & SORT */}
      <div className="section-head">
        <div>
          <h2 className="as-serif text-3xl sm:text-4xl font-medium text-cream">Three colorways,<br />one thread.</h2>
          <p className="text-sm text-cream/60 mt-2 font-medium">
            {processedProducts.length} pairs &middot; Sourced and Authenticated
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <div className="flex gap-1.5 overflow-x-auto max-w-full pb-1">
            {BRANDS.map((b) => (
              <button key={b} className={`as-pill ${activeBrand === b ? "active" : ""}`} onClick={() => setActiveBrand(b)}>
                {b}
              </button>
            ))}
          </div>
          <div className="flex items-center gap-2 border border-white/10 rounded-full px-3.5 py-1.5 text-xs font-bold text-cream/60">
            <ArrowUpDown size={14} />
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="bg-transparent outline-none cursor-pointer text-cream font-semibold border-none text-xs"
            >
              <option value="popular">Popularity</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="rating">Top Rated</option>
            </select>
          </div>
        </div>
      </div>

      {/* PRODUCT GRID */}
      {processedProducts.length === 0 ? (
        <div className="text-center py-24 border border-dashed border-white/10 rounded-2xl bg-ink-2">
          <Search size={32} className="mx-auto mb-3 text-cream/30" />
          <p className="as-serif text-xl font-medium text-cream mb-1">No matching pairs found</p>
          <p className="text-sm text-cream/40 max-w-sm mx-auto">
            Try adjusting your search criteria or selecting a different brand.
          </p>
          <button className="btn-outline mt-6 text-xs" onClick={() => { setActiveBrand("All"); setSortBy("popular"); }}>
            Reset Catalog
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
          {processedProducts.map((p) => {
            const isWishlisted = wishlist.has(p.id);
            const accentColor = p.accent || "var(--gold)";
            return (
              <div key={p.id} className="as-card flex flex-col group">
                {/* Visual Header */}
                <div
                  className="relative p-6 cursor-pointer flex flex-col items-center justify-center h-52 overflow-hidden"
                  style={{ background: "var(--ink-3)" }}
                  onClick={() => onProductClick(p)}
                >
                  <div className="flex justify-between items-start w-full absolute top-4 left-4 right-4">
                    {p.badge ? (
                      <span className="as-badge as-mono text-[9px]">{p.badge}</span>
                    ) : (
                      <span className="w-1 h-1" />
                    )}
                    <button
                      className="as-icon-btn bg-ink-2 border border-white/10 shadow-sm z-10"
                      onClick={(e) => { e.stopPropagation(); onToggleWishlist(p.id); }}
                      aria-label="Wishlist toggle"
                    >
                      <Heart size={14} fill={isWishlisted ? "var(--gold)" : "none"} color={isWishlisted ? "var(--gold)" : "var(--cream)"} />
                    </button>
                  </div>
                  <SneakerMark
                    color={accentColor}
                    className="w-[85%] h-24 transition-all duration-500 ease-out group-hover:scale-110"
                  />
                </div>

                {/* Details */}
                <div className="p-5 flex flex-col flex-1 text-left">
                  <span className="as-mono text-[9px] uppercase font-bold text-cream/40">{p.brand}</span>
                  <h3 className="as-serif text-lg font-medium text-cream mt-1 group-hover:text-gold-light transition-colors duration-150">
                    {p.name}
                  </h3>
                  <div className="flex items-center gap-1.5 mt-1.5">
                    <Stars rating={p.rating} />
                    <span className="text-[10px] text-cream/40 font-bold">({p.reviews})</span>
                  </div>
                  <div className="mt-4 pt-3 border-t border-white/5 flex items-center justify-between">
                    <div className="flex items-baseline gap-2">
                      <span className="as-mono text-gold-light font-medium text-base">
                        {currencySymbol}{formatPrice(p.price).toLocaleString()}
                      </span>
                      {p.was && (
                        <span className="line-through text-[11px] text-cream/30 font-bold">
                          {currencySymbol}{formatPrice(p.was).toLocaleString()}
                        </span>
                      )}
                    </div>
                    <button
                      className="btn-gold py-1.5 px-4 text-xs justify-center"
                      onClick={() => onAddToCart(p)}
                    >
                      Add
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
}

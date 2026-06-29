import { useState, useMemo, Fragment } from "react";
import { Heart, Search, Star, ArrowUpDown } from "lucide-react";
import ProductImage from "./ProductImage";

const BRANDS = ["All", "Nike", "Adidas", "New Balance", "Puma", "Converse", "Vans"];

const brandConfig = {
  Nike: { color: "#111111", tagline: "Just Do It." },
  Adidas: { color: "#000000", tagline: "Impossible Is Nothing." },
  "New Balance": { color: "#8C8577", tagline: "Fearlessly Independent." },
  Puma: { color: "#1a1a1a", tagline: "Forever Faster." },
  Converse: { color: "#1a1a1a", tagline: "Shoes for the Revolution." },
  Vans: { color: "#1a1a1a", tagline: "Off The Wall." },
};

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

function BrandHeader({ brand, count }) {
  const config = brandConfig[brand] || { color: "#c9a227", tagline: "" };
  return (
    <div className="col-span-full mb-2 mt-8 first:mt-0">
      <div className="flex items-center gap-4 border-b border-white/10 pb-4">
        <div
          className="w-12 h-12 rounded-xl flex items-center justify-center"
          style={{ background: `linear-gradient(135deg, ${config.color}, ${config.color}cc)` }}
        >
          <span className="as-serif text-white text-lg font-bold">{brand.charAt(0)}</span>
        </div>
        <div>
          <h3 className="as-serif text-2xl sm:text-3xl font-medium text-cream">{brand}</h3>
          <p className="text-xs text-cream/40 font-medium mt-0.5">{config.tagline} &middot; {count} {count === 1 ? "style" : "styles"}</p>
        </div>
        <div className="ml-auto h-px flex-1 bg-gradient-to-r from-white/10 to-transparent hidden sm:block" />
      </div>
    </div>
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

  // Group by brand when "All" is selected
  const groupedProducts = useMemo(() => {
    if (activeBrand !== "All") return null;
    const groups = {};
    processedProducts.forEach((p) => {
      if (!groups[p.brand]) groups[p.brand] = [];
      groups[p.brand].push(p);
    });
    return groups;
  }, [processedProducts, activeBrand]);

  const renderProductCard = (p) => {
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
          <div className="flex justify-between items-center absolute top-4 left-4 right-4 z-10">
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
          <ProductImage
            className="w-full h-full absolute inset-0 transition-transform duration-500 ease-out group-hover:scale-110"
            accentColor={accentColor}
            image={p.image}
            name={p.name}
            brand={p.brand}
          />
        </div>

        {/* Details */}
        <div className="p-5 flex flex-col flex-1 text-left">
          <span className="as-mono text-[9px] uppercase font-bold text-cream/40">{p.brand}</span>
          <h3 className="as-serif text-lg font-medium text-cream mt-1 group-hover:text-gold-light transition-colors duration-150">
            {p.name}
          </h3>
          {p.blurb && (
            <p className="text-xs text-cream/50 mt-1.5 leading-relaxed line-clamp-2">{p.blurb}</p>
          )}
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
  };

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
      ) : activeBrand !== "All" ? (
        // Single brand view
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
          {processedProducts.map(renderProductCard)}
        </div>
      ) : (
        // Grouped by brand view
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
          {Object.entries(groupedProducts).map(([brand, items]) => (
            <Fragment key={brand}>
              <BrandHeader brand={brand} count={items.length} />
              {items.map(renderProductCard)}
            </Fragment>
          ))}
        </div>
      )}
    </section>
  );
}

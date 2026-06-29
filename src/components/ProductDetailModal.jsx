import { useState, useMemo } from "react";
import { X, Star, ShieldCheck, Heart, Camera, MessageSquare, HelpCircle } from "lucide-react";
import ProductImage from "./ProductImage";

function Stars({ rating, size = 16, interactive = false, onRatingChange }) {
  const [hoverRating, setHoverRating] = useState(0);
  const activeRating = hoverRating || rating;
  return (
    <span className="inline-flex items-center gap-1">
      {Array.from({ length: 5 }).map((_, i) => {
        const val = i + 1;
        return (
          <Star
            key={i}
            size={size}
            className={`text-gold ${interactive ? "cursor-pointer transition-transform duration-100 hover:scale-110" : ""}`}
            fill={val <= activeRating ? "var(--gold)" : "none"}
            strokeWidth={1.5}
            tabIndex={interactive ? 0 : undefined}
            role={interactive ? "button" : undefined}
            aria-label={interactive ? `Rate ${val} out of 5 stars` : undefined}
            onClick={() => interactive && onRatingChange && onRatingChange(val)}
            onKeyDown={(e) => { if (interactive && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); onRatingChange && onRatingChange(val); } }}
            onMouseEnter={() => interactive && setHoverRating(val)}
            onMouseLeave={() => interactive && setHoverRating(0)}
          />
        );
      })}
    </span>
  );
}

const getSizingConversion = (usSize) => {
  const numSize = parseFloat(usSize);
  if (isNaN(numSize)) return { uk: "-", eu: "-", cm: "-" };
  return {
    uk: (numSize - 0.5).toFixed(1),
    eu: (numSize + 33).toFixed(1),
    cm: (numSize * 0.8 + 19).toFixed(1),
  };
};

const getFitGuidance = (brand) => {
  switch (brand.toLowerCase()) {
    case "adidas": return "Runs slightly narrow. We recommend sizing up by 0.5.";
    case "nike": return "Fits true to size. Order your usual sneaker size.";
    case "new balance": return "Excellent arch support. True to size with a roomy toe box.";
    case "converse": return "Runs large. We recommend ordering a full size down.";
    case "vans": return "Flat profile. True to size, splits easily after breaking in.";
    default: return "Fits true to size. Standard width.";
  }
};

export default function ProductDetailModal({
  product,
  onClose,
  onAddToCart,
  wishlist,
  onToggleWishlist,
  currencySymbol,
  currencyRate,
  reviewsDatabase,
  onAddReview,
}) {
  const [selectedSize, setSelectedSize] = useState(product.sizes[Math.floor(product.sizes.length / 2)]);
  const [activeTab, setActiveTab] = useState("reviews");
  const isWishlisted = wishlist.has(product.id);

  const [reviewName, setReviewName] = useState("");
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewComment, setReviewComment] = useState("");
  const [reviewImage, setReviewImage] = useState(null);
  const [reviewFormError, setReviewFormError] = useState("");

  const formatPrice = (usdPrice) => Math.round(usdPrice * currencyRate);
  const currentReviews = useMemo(() => reviewsDatabase[product.id] || [], [reviewsDatabase, product.id]);
  const averageRating = useMemo(() => {
    if (currentReviews.length === 0) return product.rating;
    const sum = currentReviews.reduce((acc, r) => acc + r.rating, 0);
    return parseFloat((sum / currentReviews.length).toFixed(1));
  }, [currentReviews, product.rating]);
  const activeSizing = getSizingConversion(selectedSize);

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      if (file.size > 2 * 1024 * 1024) { setReviewFormError("Image size must be under 2MB."); return; }
      const reader = new FileReader();
      reader.onloadend = () => { setReviewImage(reader.result); setReviewFormError(""); };
      reader.readAsDataURL(file);
    }
  };

  const handleReviewSubmit = (e) => {
    e.preventDefault();
    if (!reviewName.trim()) { setReviewFormError("Please enter your name."); return; }
    if (!reviewComment.trim()) { setReviewFormError("Please write a comment."); return; }
    onAddReview(product.id, {
      id: Date.now(),
      name: reviewName,
      rating: reviewRating,
      comment: reviewComment,
      date: new Date().toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric" }),
      image: reviewImage,
      verified: true,
    });
    setReviewName(""); setReviewRating(5); setReviewComment(""); setReviewImage(null); setReviewFormError("");
  };

  return (
    <div className="as-overlay flex items-center justify-center p-4 z-50 overflow-y-auto">
      <div className="bg-ink-2 rounded-2xl max-w-4xl w-full grid md:grid-cols-12 overflow-hidden shadow-2xl relative max-h-[90vh] border border-white/10">
        <button
          className="absolute top-4 right-4 as-icon-btn z-50 bg-ink-3 border border-white/10 text-cream"
          onClick={onClose}
          aria-label="Close details"
        >
          <X size={20} />
        </button>

        {/* LEFT: Product Display */}
        <div
          className="md:col-span-5 p-6 flex flex-col justify-between items-center relative overflow-hidden select-none"
          style={{ background: "var(--ink-3)" }}
        >
          <div className="absolute inset-0 as-glow scale-125 opacity-30 pointer-events-none" />
          <div className="w-full flex justify-between items-start z-10">
            {product.badge && <span className="as-badge as-mono text-[10px]">{product.badge}</span>}
            <button className="as-icon-btn bg-ink-2 border border-white/10 ml-auto" onClick={() => onToggleWishlist(product.id)}>
              <Heart size={18} fill={isWishlisted ? "var(--gold)" : "none"} color={isWishlisted ? "var(--gold)" : "var(--cream)"} />
            </button>
          </div>
          <div className="relative w-full z-10 overflow-hidden">
            <ProductImage accentColor={product.accent || "var(--gold)"} image={product.image} name={product.name} brand={product.brand} />
          </div>
          <div className="w-full flex flex-col items-center gap-1.5 z-10 bg-ink/60 backdrop-blur-sm rounded-xl p-3 border border-white/10">
            <span className="as-mono text-[9px] uppercase tracking-wider text-cream/40">Authentication Guarantee</span>
            <div className="flex items-center gap-1.5 text-xs font-bold text-cream">
              <ShieldCheck size={16} className="text-gold" />
              Verified Authentic By Kickrift Experts
            </div>
          </div>
        </div>

        {/* RIGHT: Info Panel */}
        <div className="md:col-span-7 flex flex-col max-h-[90vh] md:max-h-[85vh] overflow-y-auto">
          <div className="p-6 pb-4 border-b border-white/5 text-left">
            <span className="as-mono text-[10px] uppercase font-bold text-cream/40">{product.brand}</span>
            <h2 className="as-serif text-3xl font-medium text-cream mt-0.5 leading-tight">{product.name}</h2>
            <div className="flex items-center gap-3 mt-2">
              <Stars rating={averageRating} />
              <span className="text-xs text-cream/40 font-bold">{averageRating} &bull; {currentReviews.length} Verified Reviews</span>
            </div>
            <div className="flex items-baseline gap-2.5 mt-4">
              <span className="as-mono font-medium text-2xl text-gold-light">{currencySymbol}{formatPrice(product.price).toLocaleString()}</span>
              {product.was && <span className="line-through text-sm text-cream/30 font-bold">{currencySymbol}{formatPrice(product.was).toLocaleString()}</span>}
            </div>
          </div>

          {/* Tabs */}
          <div className="flex border-b border-white/5 bg-ink-3 select-none text-xs font-bold text-cream/50">
            {["reviews", "sizing", "details"].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`flex-1 py-3 text-center border-b-2 transition-colors duration-150 ${activeTab === tab ? "border-gold text-cream bg-ink-2" : "border-transparent hover:text-cream"}`}
              >
                {tab === "reviews" && `Reviews (${currentReviews.length})`}
                {tab === "sizing" && "Size Conversions"}
                {tab === "details" && "Product Details"}
              </button>
            ))}
          </div>

          {/* Tab Content */}
          <div className="p-6 flex-1 overflow-y-auto text-left">
            {activeTab === "reviews" && (
              <div className="space-y-6">
                <div className="space-y-4 max-h-56 overflow-y-auto pr-2">
                  {currentReviews.length === 0 ? (
                    <div className="text-center py-6 text-cream/30 text-xs font-semibold">
                      <MessageSquare size={24} className="mx-auto mb-2 text-white/10" />
                      No reviews yet. Be the first to review!
                    </div>
                  ) : (
                    currentReviews.map((r) => (
                      <div key={r.id} className="border-b border-white/5 pb-4 last:border-b-0">
                        <div className="flex items-center justify-between">
                          <span className="font-bold text-sm text-cream">{r.name}</span>
                          <span className="text-[10px] text-cream/30 font-semibold">{r.date}</span>
                        </div>
                        <div className="flex items-center gap-2 mt-1">
                          <Stars rating={r.rating} size={11} />
                          {r.verified && (
                            <span className="as-mono text-[8px] bg-gold/10 text-gold border border-gold/20 rounded px-1.5 py-0.5 uppercase font-extrabold">
                              Verified Purchase
                            </span>
                          )}
                        </div>
                        <p className="text-xs text-cream/60 mt-2 font-medium leading-relaxed">{r.comment}</p>
                        {r.image && (
                          <div className="mt-3">
                            <img src={r.image} alt="Review" className="w-16 h-16 object-cover rounded-lg border border-white/10 hover:scale-105 transition-transform duration-200 cursor-zoom-in" />
                          </div>
                        )}
                      </div>
                    ))
                  )}
                </div>

                <form onSubmit={handleReviewSubmit} className="border-t border-white/10 pt-4 mt-4 bg-ink-3 p-4 rounded-xl border border-white/5">
                  <h4 className="text-xs font-extrabold text-cream uppercase tracking-wider mb-3">Write a Review</h4>
                  {reviewFormError && (
                    <p className="text-xs text-red-400 font-semibold mb-3 bg-red-500/10 border border-red-500/20 p-2 rounded-lg">{reviewFormError}</p>
                  )}
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[10px] font-bold text-cream/40 uppercase mb-1">Your Name</label>
                      <input type="text" placeholder="John Doe" className="as-input bg-ink-2 text-xs border-white/10" value={reviewName} onChange={(e) => setReviewName(e.target.value)} required />
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold text-cream/40 uppercase mb-1">Rating</label>
                      <div className="h-9 flex items-center bg-ink-2 px-3 rounded-full border border-white/10">
                        <Stars rating={reviewRating} interactive={true} onRatingChange={setReviewRating} size={15} />
                      </div>
                    </div>
                  </div>
                  <div className="mt-3">
                    <label className="block text-[10px] font-bold text-cream/40 uppercase mb-1">Comment</label>
                    <textarea
                      placeholder="Share your experience..."
                      className="as-input bg-ink-2 text-xs border-white/10 rounded-2xl min-h-[60px] resize-y py-2.5"
                      value={reviewComment}
                      onChange={(e) => setReviewComment(e.target.value)}
                      required
                    />
                  </div>
                  <div className="mt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div className="flex items-center gap-2">
                      <label className="cursor-pointer bg-ink-2 hover:bg-white/5 border border-white/10 rounded-full px-3 py-1.5 text-[10px] font-bold text-cream/50 inline-flex items-center gap-1.5 transition-colors">
                        <Camera size={13} /> Attach Photo
                        <input type="file" accept="image/*" className="hidden" onChange={handleImageChange} />
                      </label>
                      {reviewImage && (
                        <div className="relative w-8 h-8 rounded border border-gold overflow-hidden">
                          <img src={reviewImage} alt="Preview" className="w-full h-full object-cover" />
                          <button type="button" className="absolute inset-0 bg-black/40 text-white flex items-center justify-center hover:bg-black/60" onClick={() => setReviewImage(null)}>
                            <X size={10} />
                          </button>
                        </div>
                      )}
                    </div>
                    <button type="submit" className="btn-gold py-1.5 px-4 text-xs font-bold self-end">Submit Review</button>
                  </div>
                </form>
              </div>
            )}

            {activeTab === "sizing" && (
              <div className="space-y-6">
                <div className="bg-ink-3 border border-white/10 rounded-xl p-4">
                  <h4 className="text-xs font-extrabold text-cream flex items-center gap-1.5">
                    <HelpCircle size={15} className="text-gold" /> FIT ADVICE FOR {product.brand.toUpperCase()}
                  </h4>
                  <p className="text-xs text-cream/60 font-semibold mt-1.5">{getFitGuidance(product.brand)}</p>
                </div>
                <div>
                  <h4 className="text-xs font-extrabold text-cream/40 uppercase tracking-wider mb-2">Size Converter</h4>
                  <div className="grid grid-cols-4 gap-2 bg-ink-3 rounded-xl p-3 border border-white/10 text-center font-bold">
                    {[
                      { label: "US (Selected)", val: selectedSize },
                      { label: "UK", val: activeSizing.uk },
                      { label: "EU", val: activeSizing.eu },
                      { label: "Centimeters", val: `${activeSizing.cm} cm` },
                    ].map(({ label, val }) => (
                      <div key={label} className="flex flex-col">
                        <span className="text-[9px] text-cream/40 uppercase">{label}</span>
                        <span className="as-mono text-sm text-cream mt-1">{val}</span>
                      </div>
                    ))}
                  </div>
                </div>
                <div>
                  <span className="block text-xs font-bold text-cream/40 mb-2">Change Size for conversion:</span>
                  <div className="flex flex-wrap gap-1.5">
                    {product.sizes.map((s) => (
                      <button key={s} onClick={() => setSelectedSize(s)} className={`w-9 h-9 rounded-lg border text-xs font-bold flex items-center justify-center transition-all ${selectedSize === s ? "bg-gold text-ink border-gold" : "bg-ink-2 text-cream/60 border-white/10 hover:border-gold"}`}>
                        {s}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {activeTab === "details" && (
              <div className="space-y-4">
                <div>
                  <h4 className="text-xs font-extrabold text-cream uppercase tracking-wider mb-1">Product Description</h4>
                  <p className="text-xs text-cream/60 font-semibold leading-relaxed">{product.blurb || "No description available."}</p>
                </div>
                <div className="border-t border-white/5 pt-4 grid grid-cols-2 gap-4 text-xs font-semibold">
                  {[
                    { label: "Materials", val: "Premium Leather, Mesh Upper" },
                    { label: "Category", val: "Athletic Streetwear" },
                    { label: "Sourcing", val: "Lagos Hub & NY Warehouse" },
                    { label: "Auth Time", val: "Within 24 Hours" },
                  ].map(({ label, val }) => (
                    <div key={label}>
                      <span className="block text-cream/40 text-[10px] uppercase font-bold">{label}</span>
                      <span className="text-cream mt-0.5 block">{val}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Footer */}
          <div className="p-6 bg-ink-3 border-t border-white/10 flex flex-col gap-4">
            {activeTab !== "sizing" && (
              <div className="w-full">
                <div className="flex justify-between items-center mb-2 text-xs font-bold text-cream/40">
                  <span>Select Size (US Men)</span>
                  <span className="text-[10px] text-gold cursor-pointer" onClick={() => setActiveTab("sizing")}>Size guide</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {product.sizes.map((s) => (
                    <button key={s} onClick={() => setSelectedSize(s)} className={`as-size-pill ${selectedSize === s ? "active" : ""}`}>
                      {s}
                    </button>
                  ))}
                </div>
              </div>
            )}
            <button className="btn-gold justify-center w-full py-3.5" onClick={() => onAddToCart(product, selectedSize)}>
              Add to Bag &mdash; {currencySymbol}{formatPrice(product.price).toLocaleString()}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

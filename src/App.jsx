import { useState, useEffect, useRef } from "react";
import Navbar from "./components/Navbar";
import Marquee from "./components/Marquee";
import Hero from "./components/Hero";
import Catalog from "./components/Catalog";
import ProductDetailModal from "./components/ProductDetailModal";
import CheckoutDrawer from "./components/CheckoutDrawer";
import UserProfileModal from "./components/UserProfileModal";
import TrackingPortal from "./components/TrackingPortal";
import AdminDashboard from "./components/AdminDashboard";
import AuthModal from "./components/AuthModal";
import Cursor from "./components/Cursor";
import { ShieldCheck, Lock, Truck, RotateCcw } from "lucide-react";

const INITIAL_PRODUCTS = [
  { id: 1, brand: "Nike", name: "Air Force 1 '07 Premium", price: 250, was: null, badge: "Limited Gold", accent: "#D4AF37", rating: 4.9, reviews: 312, sizes: [7, 8, 9, 10, 11, 12], blurb: "A luxurious gold-accented classic, featuring premium materials finished in brushed gold tones with a hand-stitched leather welt.", image: "/images/nike_air_force_1_gold.png" },
  { id: 2, brand: "Adidas", name: "Samba OG", price: 110, was: null, badge: "Restocked", accent: "#f3ebd9", rating: 4.7, reviews: 241, sizes: [6, 7, 8, 9, 10, 11], blurb: "Classic terrace silhouette in cream suede and black stripes.", image: "/images/adidas_samba_og.png" },
  { id: 3, brand: "New Balance", name: "990v6", price: 185, was: null, badge: "New Arrival", accent: "#8a6d3b", rating: 4.9, reviews: 158, sizes: [7, 8, 9, 10, 11, 12, 13], blurb: "Made in USA cushioning with iconic grey overlays and gold trim.", image: "/images/new_balance_990v6.png" },
  { id: 4, brand: "Nike", name: "Air Max 1", price: 150, was: null, badge: "Limited", accent: "#e8c766", rating: 4.6, reviews: 97, sizes: [7, 8, 9, 10, 11, 12], blurb: "Visible Air cushioning in bronze mudguards and clean mesh panels.", image: "/images/nike_air_max_1.png" },
  { id: 5, brand: "Adidas", name: "Ultraboost Light", price: 190, was: null, badge: "Best Seller", accent: "#c9a227", rating: 4.7, reviews: 204, sizes: [6, 7, 8, 9, 10, 11, 12], blurb: "Ultralight energy-return foam, perfect for daily wear or performance.", image: "/images/adidas_ultraboost_light.png" },
  { id: 6, brand: "Converse", name: "Chuck 70", price: 95, was: 110, badge: "Sale", accent: "#f3ebd9", rating: 4.5, reviews: 176, sizes: [5, 6, 7, 8, 9, 10, 11], blurb: "Heavy-grade vintage canvas high-top in natural ivory.", image: "/images/converse_chuck_70.png" },
  { id: 7, brand: "Puma", name: "Suede Classic", price: 80, was: null, badge: "New Arrival", accent: "#e8c766", rating: 4.4, reviews: 88, sizes: [7, 8, 9, 10, 11, 12], blurb: "Vibrant soft suede upper with a metallic gold formstrip.", image: "/images/puma_suede_classic.png" },
  { id: 8, brand: "Vans", name: "Old Skool", price: 70, was: null, badge: "Best Seller", accent: "#8a6d3b", rating: 4.6, reviews: 265, sizes: [5, 6, 7, 8, 9, 10, 11, 12], blurb: "Classic skate shoe with signature leather side stripe.", image: "/images/vans_old_skool.png" },
  { id: 9, brand: "Nike", name: "Gold Edition", price: 2500, was: null, badge: "Limited", accent: "#FFD700", rating: 5.0, reviews: 0, sizes: [7, 8, 9, 10, 11, 12], blurb: "Luxurious gold-plated sneaker with premium leather and 24K gold accents.", image: "/images/nike_air_force_1_gold.png" },
];


const INITIAL_REVIEWS = {
  1: [
    { id: 101, name: "Tunde O.", rating: 5, comment: "Pure class. The gold trim looks amazing in sunlight. Extremely comfortable.", date: "Jun 12, 2026", verified: true },
    { id: 102, name: "Sarah M.", rating: 4, comment: "Super crisp whites. Hard to keep clean but they fit perfectly.", date: "May 28, 2026", verified: true },
  ],
  2: [{ id: 201, name: "Kunle A.", rating: 5, comment: "Sambas are the shoe of the summer. Gold details look very premium.", date: "Jun 14, 2026", verified: true }],
  3: [{ id: 301, name: "David K.", rating: 5, comment: "Comfort levels are unmatched. Worth every penny.", date: "Jun 16, 2026", verified: true }],
};

const CURRENCY_RATES = { USD: 1.0, NGN: 1500, GBP: 0.78, EUR: 0.92 };
const CURRENCY_SYMBOLS = { USD: "$", NGN: "\u20A6", GBP: "\u00A3", EUR: "\u20AC" };

export default function App() {
  const [view, setView] = useState("storefront");
  const [activeBrand, setActiveBrand] = useState("All");
  const [query, setQuery] = useState("");

  // Auth state - persisted in localStorage
  const [user, setUser] = useState(() => {
    try {
      const saved = localStorage.getItem("kickrift_session");
      if (!saved) return null;
      const parsed = JSON.parse(saved);
      if (!parsed || !parsed.id || !parsed.email) {
        localStorage.removeItem("kickrift_session");
        return null;
      }
      return parsed;
    } catch {
      localStorage.removeItem("kickrift_session");
      return null;
    }
  });
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [authModalMode, setAuthModalMode] = useState("login");

  const [products, setProducts] = useState(() => {
    try {
      const saved = localStorage.getItem("kickrift_products");
      if (saved) {
        const parsed = JSON.parse(saved);
        return parsed.map(p => ({
          ...p,
          image: INITIAL_PRODUCTS.find(ip => ip.id === p.id)?.image || p.image
        }));
      }
      return INITIAL_PRODUCTS;
    } catch { localStorage.removeItem("kickrift_products"); return INITIAL_PRODUCTS; }
  });
  const [ordersDatabase, setOrdersDatabase] = useState(() => {
    try {
      const saved = localStorage.getItem("kickrift_orders");
      return saved ? JSON.parse(saved) : {};
    } catch { localStorage.removeItem("kickrift_orders"); return {}; }
  });
  const [wishlist, setWishlist] = useState(() => {
    try {
      const saved = localStorage.getItem("kickrift_wishlist");
      return saved ? new Set(JSON.parse(saved)) : new Set();
    } catch { localStorage.removeItem("kickrift_wishlist"); return new Set(); }
  });
  const [cart, setCart] = useState(() => {
    try {
      const saved = localStorage.getItem("kickrift_cart");
      return saved ? JSON.parse(saved) : [];
    } catch { localStorage.removeItem("kickrift_cart"); return []; }
  });
  const [reviewsDatabase, setReviewsDatabase] = useState(() => {
    try {
      const saved = localStorage.getItem("kickrift_reviews");
      return saved ? JSON.parse(saved) : INITIAL_REVIEWS;
    } catch { localStorage.removeItem("kickrift_reviews"); return INITIAL_REVIEWS; }
  });
  const [currency, setCurrency] = useState(() => localStorage.getItem("kickrift_currency") || "USD");

  const [cartDrawerOpen, setCartDrawerOpen] = useState(false);
  const [checkoutStep, setCheckoutStep] = useState("cart");
  const [selectedPayment, setSelectedPayment] = useState("card");
  const [profileModalOpen, setProfileModalOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [trackOrderId, setTrackOrderId] = useState("");
  const [toast, setToast] = useState(null);
  const toastTimer = useRef(null);
  const pendingWishlistId = useRef(null);

  // Persist auth session
  useEffect(() => {
    if (user) {
      localStorage.setItem("kickrift_session", JSON.stringify(user));
    } else {
      localStorage.removeItem("kickrift_session");
    }
  }, [user]);

  useEffect(() => { localStorage.setItem("kickrift_products", JSON.stringify(products)); }, [products]);
  useEffect(() => { localStorage.setItem("kickrift_orders", JSON.stringify(ordersDatabase)); }, [ordersDatabase]);
  useEffect(() => { localStorage.setItem("kickrift_wishlist", JSON.stringify(Array.from(wishlist))); }, [wishlist]);
  useEffect(() => { localStorage.setItem("kickrift_cart", JSON.stringify(cart)); }, [cart]);
  useEffect(() => { localStorage.setItem("kickrift_reviews", JSON.stringify(reviewsDatabase)); }, [reviewsDatabase]);
  useEffect(() => { localStorage.setItem("kickrift_currency", currency); }, [currency]);

  useEffect(() => {
    document.body.style.overflow = (cartDrawerOpen || selectedProduct || profileModalOpen || authModalOpen) ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [cartDrawerOpen, selectedProduct, profileModalOpen, authModalOpen]);

  useEffect(() => {
    return () => { if (toastTimer.current) clearTimeout(toastTimer.current); };
  }, []);

  const showToast = (msg) => {
    setToast(msg);
    if (toastTimer.current) clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToast(null), 2500);
  };

  // Auth handlers
  const handleAuth = (authenticatedUser) => {
    setUser(authenticatedUser);
    setAuthModalOpen(false);
    showToast(`Welcome${authenticatedUser.name ? `, ${authenticatedUser.name.split(" ")[0]}` : ""}!`);
    // Auto-add pending wishlist item after login
    if (pendingWishlistId.current !== null) {
      const id = pendingWishlistId.current;
      pendingWishlistId.current = null;
      setWishlist((prev) => {
        if (prev.has(id)) return prev;
        const next = new Set(prev);
        next.add(id);
        showToast("Added to wishlist");
        return next;
      });
    }
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem("kickrift_session");
    showToast("Signed out successfully");
  };

  const openLogin = () => {
    setAuthModalMode("login");
    setAuthModalOpen(true);
  };

  const handleToggleWishlist = (id) => {
    if (!user) { pendingWishlistId.current = id; openLogin(); return; }
    setWishlist((prev) => {
      const next = new Set(prev);
      if (next.has(id)) { next.delete(id); showToast("Removed from wishlist"); }
      else { next.add(id); showToast("Added to wishlist"); }
      return next;
    });
  };

  const handleAddToCart = (product, size) => {
    const chosenSize = size || product.sizes[Math.floor(product.sizes.length / 2)];
    const cartId = `${product.id}-${chosenSize}`;
    setCart((prev) => {
      const existing = prev.find((item) => item.cartId === cartId);
      if (existing) return prev.map((item) => item.cartId === cartId ? { ...item, qty: item.qty + 1 } : item);
      return [...prev, { cartId, product: { ...product }, size: chosenSize, qty: 1 }];
    });
    showToast(`Added ${product.brand} ${product.name} to your bag`);
  };

  const handleUpdateQty = (cartId, delta) => {
    setCart((prev) => prev.map((item) => item.cartId === cartId ? { ...item, qty: item.qty + delta } : item).filter((item) => item.qty > 0));
  };

  const handleRemoveFromCart = (cartId) => {
    setCart((prev) => prev.filter((item) => item.cartId !== cartId));
    showToast("Removed from bag");
  };

  const handlePlaceOrder = (shippingDetails, totalUsd) => {
    const newOrderId = `AS-${Math.floor(100000 + Math.random() * 899999)}`;
    const currentCart = cart;
    setOrdersDatabase((prev) => ({
      ...prev,
      [newOrderId]: {
        id: newOrderId,
        items: currentCart.map((item) => ({ ...item, product: { ...item.product } })),
        shipping: { ...shippingDetails, userId: user?.id },
        total: totalUsd, paymentMethod: selectedPayment, status: "Placed",
        date: new Date().toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric" }),
      },
    }));
    setCheckoutStep("success");
    setCart([]);
  };

  const handleUpdateOrderStatus = (orderId, newStatus) => {
    setOrdersDatabase((prev) => {
      if (!prev[orderId]) return prev;
      return { ...prev, [orderId]: { ...prev[orderId], status: newStatus } };
    });
    showToast(`Order ${orderId} updated to: ${newStatus}`);
  };

  const handleUpdateProductDetails = (productId, updatedDetails) => {
    setProducts((prev) => prev.map((p) => (p.id === productId ? { ...p, ...updatedDetails } : p)));
    showToast("Inventory saved");
  };

  const handleRemoveProduct = (productId) => {
    setProducts((prev) => prev.filter((p) => p.id !== productId));
    showToast("Product removed");
  };

  const handleAddProduct = (newProduct) => {
    setProducts((prev) => [...prev, { ...newProduct, id: Date.now() }]);
    showToast("Product added");
  };

  const handleAddReview = (productId, newReview) => {
    setReviewsDatabase((prev) => ({ ...prev, [productId]: [newReview, ...(prev[productId] || [])] }));
    showToast("Review submitted");
  };

  const handleTrackOrderFromId = (orderId) => {
    setTrackOrderId(orderId);
    setView("tracking");
    setCartDrawerOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const pendingScroll = useRef(null);

  useEffect(() => {
    if (view === "storefront" && pendingScroll.current) {
      const id = pendingScroll.current;
      pendingScroll.current = null;
      requestAnimationFrame(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    } else if (view === "storefront") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }, [view]);

  const scrollToCatalog = () => {
    if (view !== "storefront") {
      pendingScroll.current = "catalog";
      setView("storefront");
    } else {
      document.getElementById("catalog")?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const scrollToCraft = () => {
    if (view !== "storefront") {
      pendingScroll.current = "craft";
      setView("storefront");
    } else {
      document.getElementById("craft")?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const cartCount = cart.reduce((sum, item) => sum + item.qty, 0);
  const currencyRate = CURRENCY_RATES[currency] || 1.0;
  const currencySymbol = CURRENCY_SYMBOLS[currency] || "$";

  return (
    <div className="as-root min-h-screen flex flex-col justify-between selection:bg-gold selection:text-ink">
      <Cursor />
      <Navbar
        activeBrand={activeBrand} setActiveBrand={setActiveBrand}
        query={query} setQuery={setQuery}
        wishlistCount={wishlist.size} cartCount={cartCount}
        onWishlistClick={() => setProfileModalOpen(true)}
        onCartClick={() => { if (checkoutStep === "success") setCheckoutStep("cart"); setCartDrawerOpen(true); }}
        currentCurrency={currency} setCurrentCurrency={setCurrency}
        onAdminClick={() => { setView("admin"); window.scrollTo({ top: 0, behavior: "smooth" }); }}
        onTrackOrderClick={() => { setTrackOrderId(""); setView("tracking"); window.scrollTo({ top: 0, behavior: "smooth" }); }}
        onProfileClick={() => setProfileModalOpen(true)}
        onHomeClick={() => { setView("storefront"); window.scrollTo({ top: 0, behavior: "smooth" }); }}
        scrollToCatalog={scrollToCatalog}
        scrollToCraft={scrollToCraft}
        user={user}
        onLoginClick={openLogin}
        onLogout={handleLogout}
      />

      <Marquee />

      <main className="flex-1">
        {view === "storefront" && (
          <>
            <Hero onShopNowClick={scrollToCatalog} onBrowseBrandsClick={scrollToCraft} />

            <Catalog
              products={products} activeBrand={activeBrand} setActiveBrand={setActiveBrand}
              query={query} onAddToCart={handleAddToCart} onProductClick={setSelectedProduct}
              wishlist={wishlist} onToggleWishlist={handleToggleWishlist}
              currencySymbol={currencySymbol} currencyRate={currencyRate}
            />

            {/* STITCH DIVIDER */}
            <div className="stitch"><svg preserveAspectRatio="none" viewBox="0 0 800 14"><path d="M0 7 H800" /></svg></div>

            {/* CRAFT SECTION */}
            <section id="craft" className="px-5 lg:px-12 py-16 lg:py-24 max-w-[1180px] mx-auto">
              <div className="grid lg:grid-cols-2 gap-16 items-start">
                <div className="bg-ink-2 border border-white/10 rounded-2xl p-9">
                  <svg viewBox="0 0 300 260" className="w-full h-auto">
                    <circle cx="150" cy="130" r="110" fill="none" stroke="#8a6d3b" strokeWidth="1" strokeDasharray="3 6" />
                    <path d="M70 170 C60 150 64 130 90 124 C106 120 118 122 128 112 C140 100 146 80 166 72 C190 62 222 66 250 78" fill="none" stroke="#c9a227" strokeWidth="3" />
                    <line x1="120" y1="100" x2="150" y2="84" stroke="#f3ebd9" strokeWidth="2" strokeLinecap="round" />
                    <line x1="128" y1="114" x2="160" y2="98" stroke="#f3ebd9" strokeWidth="2" strokeLinecap="round" />
                    <line x1="136" y1="128" x2="172" y2="112" stroke="#f3ebd9" strokeWidth="2" strokeLinecap="round" />
                  </svg>
                </div>
                <div>
                  <span className="eyebrow">The Process</span>
                  <h2 className="as-serif text-3xl lg:text-[36px] font-medium text-cream mt-3 mb-8">From hide to heel, four hands, four steps.</h2>
                  <div className="space-y-7">
                    {[
                      { num: "01", title: "Cut", desc: "Full-grain hides are inspected and hand-cut around the last, grain running the same direction on every panel." },
                      { num: "02", title: "Stitch", desc: "A single waxed gold-toned thread runs the welt, double-locked at the toe where wear starts first." },
                      { num: "03", title: "Cure", desc: "Soles are cold-cured for 48 hours under press, so the bond outlasts the leather around it." },
                      { num: "04", title: "Polish", desc: "Eyelets are gold-plated by hand and buffed to a finish that won't green with wear." },
                    ].map(({ num, title, desc }) => (
                      <div key={num} className="flex gap-5">
                        <span className="as-mono text-gold text-sm pt-1 flex-shrink-0 w-8">{num}</span>
                        <div>
                          <h3 className="as-serif text-lg text-cream mb-1.5">{title}</h3>
                          <p className="text-sm text-cream/60 leading-relaxed">{desc}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </section>

            {/* STITCH DIVIDER */}
            <div className="stitch"><svg preserveAspectRatio="none" viewBox="0 0 800 14"><path d="M0 7 H800" /></svg></div>

            {/* TESTIMONIAL */}
            <section className="px-5 lg:px-12 py-16 lg:py-24 text-center max-w-[680px] mx-auto">
              <div className="flex justify-center gap-1.5 mb-6">
                {Array.from({ length: 5 }).map((_, i) => (
                  <svg key={i} viewBox="0 0 20 20" className="w-[18px] h-[18px]" fill="var(--gold-light)">
                    <polygon points="10,1 12.6,7 19,7.5 14,11.8 15.6,18 10,14.5 4.4,18 6,11.8 1,7.5 7.4,7" />
                  </svg>
                ))}
              </div>
              <blockquote className="as-serif italic font-normal text-[clamp(22px,2.6vw,30px)] leading-relaxed text-cream mb-5">
                &ldquo;Three years in and the welt still hasn&apos;t separated once. The gold eyelets haven&apos;t dulled either, even after the rain.&rdquo;
              </blockquote>
              <cite className="text-sm text-cream/55 not-italic">&mdash; Femi A., Lagos</cite>
            </section>

            {/* TRUST SIGNALS */}
            <section className="px-5 lg:px-12 py-12 bg-ink-2 border-y border-white/10 select-none">
              <div className="max-w-[1180px] mx-auto grid grid-cols-2 lg:grid-cols-4 gap-8">
                {[
                  { icon: ShieldCheck, title: "Verified Authentic", sub: "Checked by experts before packing" },
                  { icon: Lock, title: "Secured Transacting", sub: "Fully encrypted gateways" },
                  { icon: Truck, title: "Fast Global Shipping", sub: "Tracked logistics networks" },
                  { icon: RotateCcw, title: "Exchange Guarantee", sub: "30 days easy returns" },
                ].map(({ icon: Icon, title, sub }, idx) => (
                  <div key={idx} className="flex flex-col items-center sm:items-start text-center sm:text-left gap-3 p-4">
                    <Icon size={22} className="text-gold" />
                    <div>
                      <span className="font-bold text-sm text-cream block">{title}</span>
                      <span className="text-xs text-cream/40 mt-1 block leading-normal">{sub}</span>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* NEWSLETTER CTA */}
            <section className="px-5 lg:px-12 py-16 max-w-[1180px] mx-auto">
              <div className="rounded-[28px] p-12 lg:p-14 flex flex-col lg:flex-row justify-between items-center gap-8" style={{ background: "linear-gradient(120deg, var(--gold-light), var(--gold))" }}>
                <div>
                  <h2 className="as-serif text-2xl lg:text-[34px] font-medium text-ink">Get first access to new colorways.</h2>
                  <p className="text-sm text-ink/70 mt-2">One email a month. No noise, just new releases and restocks.</p>
                </div>
                <form className="flex gap-3 flex-wrap" onSubmit={(e) => { e.preventDefault(); showToast("You're on the list!"); e.target.reset(); }}>
                  <label htmlFor="newsletter-email" className="sr-only">Email address</label>
                  <input id="newsletter-email" type="email" required placeholder="you@email.com" className="px-5 py-3.5 rounded-full border-none text-sm bg-ink/10 text-ink min-w-[240px] outline-none placeholder:text-ink/50" />
                  <button type="submit" className="bg-ink text-cream px-6 py-3.5 rounded-full text-sm font-semibold hover:opacity-85 transition-opacity">Notify Me</button>
                </form>
              </div>
            </section>
          </>
        )}

        {view === "tracking" && (
          <TrackingPortal key={trackOrderId || "tracking"} ordersDatabase={ordersDatabase} initialOrderId={trackOrderId} currencySymbol={currencySymbol} currencyRate={currencyRate} />
        )}

        {view === "admin" && user && (
          <AdminDashboard
            orders={Object.values(ordersDatabase)} onUpdateOrderStatus={handleUpdateOrderStatus}
            products={products} onUpdateProductDetails={handleUpdateProductDetails}
            onRemoveProduct={handleRemoveProduct} onAddProduct={handleAddProduct}
            reviewsDatabase={reviewsDatabase} currencySymbol={currencySymbol} currencyRate={currencyRate}
          />
        )}
      </main>

      {/* FOOTER */}
      <footer className="border-t border-white/10 mt-10 pt-16 pb-9" style={{ background: "var(--ink)" }}>
        <div className="max-w-[1180px] mx-auto px-5 lg:px-12">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 mb-12 border-b border-white/10">
            <div>
              <button className="as-serif italic text-xl tracking-wide text-cream cursor-pointer bg-transparent border-none" onClick={() => { setView("storefront"); window.scrollTo({ top: 0, behavior: "smooth" }); }}>
                KICK<span className="text-gold-light">RIFT</span>
              </button>
              <p className="text-sm text-cream/55 max-w-[280px] mt-3 leading-relaxed">Hand-stitched footwear finished in gold, made to be resoled, not replaced.</p>
            </div>
            {/* eslint-disable-next-line react-hooks/refs */}
            {[
              { title: "Shop", items: [
                { label: "New Arrivals", action: () => { setActiveBrand("All"); scrollToCatalog(); } },
                { label: "Best Sellers", action: () => { setActiveBrand("All"); scrollToCatalog(); } },
                { label: "Gift Cards", action: () => scrollToCatalog() },
              ]},
              { title: "Company", items: [
                { label: "Our Craft", action: () => scrollToCraft() },
                { label: "Sustainability", action: () => scrollToCraft() },
                { label: "Careers", action: () => scrollToCraft() },
              ]},
              { title: "Support", items: [
                { label: "Size Guide", action: () => scrollToCatalog() },
                { label: "Resole Program", action: () => scrollToCatalog() },
                { label: "Track Order", action: () => { setTrackOrderId(""); setView("tracking"); window.scrollTo({ top: 0, behavior: "smooth" }); } },
              ]},
            ].map((col) => (
              <div key={col.title}>
                <h3 className="text-[13px] text-gold-light mb-4 tracking-wider font-bold">{col.title}</h3>
                <ul className="space-y-2.5">
                  {col.items.map((item) => (
                    <li key={item.label}>
                      <button className="text-sm text-cream/65 hover:text-gold-light transition-colors cursor-pointer bg-transparent border-none p-0 text-left" onClick={item.action}>
                        {item.label}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3 text-[12.5px] text-cream/40 as-mono">
            <span>&copy; 2026 KICKRIFT</span>
            <span>MADE WITH GOLD THREAD</span>
          </div>
        </div>
      </footer>

      {/* MODALS */}
      {selectedProduct && (
        <ProductDetailModal
          product={selectedProduct} onClose={() => setSelectedProduct(null)}
          onAddToCart={handleAddToCart} wishlist={wishlist} onToggleWishlist={handleToggleWishlist}
          currencySymbol={currencySymbol} currencyRate={currencyRate}
          reviewsDatabase={reviewsDatabase} onAddReview={handleAddReview}
        />
      )}

      <CheckoutDrawer
        isOpen={cartDrawerOpen} onClose={() => setCartDrawerOpen(false)}
        cart={cart} updateQty={handleUpdateQty} removeFromCart={handleRemoveFromCart}
        checkoutStep={checkoutStep} setCheckoutStep={setCheckoutStep}
        selectedPayment={selectedPayment} setSelectedPayment={setSelectedPayment}
        currencySymbol={currencySymbol} currencyRate={currencyRate}
        onPlaceOrder={handlePlaceOrder}
        lastOrder={ordersDatabase[Object.keys(ordersDatabase)[Object.keys(ordersDatabase).length - 1]]}
        onTrackOrder={handleTrackOrderFromId}
        user={user}
        onRequireLogin={openLogin}
      />

      <UserProfileModal
        isOpen={profileModalOpen} onClose={() => setProfileModalOpen(false)}
        wishlist={wishlist} products={products} orders={Object.values(ordersDatabase)}
        onRemoveFromWishlist={handleToggleWishlist} onTrackOrder={handleTrackOrderFromId}
        onProductClick={(p) => { setSelectedProduct(p); setProfileModalOpen(false); }}
        currencySymbol={currencySymbol} currencyRate={currencyRate}
        user={user}
      />

      <AuthModal
        key={`${authModalOpen}-${authModalMode}`}
        isOpen={authModalOpen}
        onClose={() => setAuthModalOpen(false)}
        onAuth={handleAuth}
        mode={authModalMode}
      />

      {toast && (
        <div className="as-toast flex items-center gap-2">
          <ShieldCheck size={16} className="text-ink" />
          <span className="font-bold">{toast}</span>
        </div>
      )}
    </div>
  );
}

import { useState, useRef, useEffect } from "react";
import {
  Search, Heart, ShoppingBag, X, Star, ShieldCheck, Truck, RotateCcw,
  Lock, Menu, Plus, Minus, ChevronRight, CreditCard, Smartphone,
  Landmark, CheckCircle2,
} from "lucide-react";

// ---------------------------------------------------------------------------
// Data
// ---------------------------------------------------------------------------
const PRODUCTS = [
  { id: 1, brand: "Nike", name: "Air Force 1 '07", price: 130, was: null, badge: "Best Seller", accent: "#8A6D1F", rating: 4.8, reviews: 312, sizes: [7, 8, 9, 10, 11, 12], blurb: "Crisp white leather with a gold heel tab." },
  { id: 2, brand: "Adidas", name: "Samba OG", price: 110, was: null, badge: "Restocked", accent: "#1A1A1A", rating: 4.7, reviews: 241, sizes: [6, 7, 8, 9, 10, 11], blurb: "Classic terrace silhouette in cream and black." },
  { id: 3, brand: "New Balance", name: "990v6", price: 185, was: null, badge: "New Arrival", accent: "#8C8577", rating: 4.9, reviews: 158, sizes: [7, 8, 9, 10, 11, 12, 13], blurb: "Made in USA cushioning with grey and gold trim." },
  { id: 4, brand: "Nike", name: "Air Max 1", price: 150, was: null, badge: "Limited", accent: "#D4AF37", rating: 4.6, reviews: 97, sizes: [7, 8, 9, 10, 11, 12], blurb: "Visible Air cushioning in bronze and white." },
  { id: 5, brand: "Adidas", name: "Ultraboost Light", price: 190, was: null, badge: "Best Seller", accent: "#1A1A1A", rating: 4.7, reviews: 204, sizes: [6, 7, 8, 9, 10, 11, 12], blurb: "Energy-return foam built for daily mileage." },
  { id: 6, brand: "Converse", name: "Chuck 70", price: 95, was: 110, badge: "Sale", accent: "#8A6D1F", rating: 4.5, reviews: 176, sizes: [5, 6, 7, 8, 9, 10, 11], blurb: "Vintage canvas high-top in natural ivory." },
  { id: 7, brand: "Puma", name: "Suede Classic", price: 80, was: null, badge: "New Arrival", accent: "#D4AF37", rating: 4.4, reviews: 88, sizes: [7, 8, 9, 10, 11, 12], blurb: "Soft suede upper with a gold formstrip." },
  { id: 8, brand: "Vans", name: "Old Skool", price: 70, was: null, badge: "Best Seller", accent: "#1A1A1A", rating: 4.6, reviews: 265, sizes: [5, 6, 7, 8, 9, 10, 11, 12], blurb: "Signature side stripe in black and white." },
];

const BRANDS = ["All", "Nike", "Adidas", "New Balance", "Puma", "Converse", "Vans"];

const DROPS = [
  "NIKE AIR MAX 1 \u2014 RESTOCKED IN ALL SIZES",
  "ADIDAS SAMBA OG \u2014 ONLY 3 LEFT IN SIZE 9",
  "NEW BALANCE 990v6 \u2014 NEW ARRIVAL TODAY",
  "CONVERSE CHUCK 70 \u2014 SALE ENDS IN 04:12:36",
  "VERIFIED AUTHENTIC ON EVERY PAIR, ALWAYS",
];

const PAYMENT_METHODS = [
  { id: "card", label: "Debit / Credit Card", sub: "Visa, Mastercard, Verve", icon: CreditCard },
  { id: "paypal", label: "PayPal", sub: "Pay with your PayPal balance", icon: Landmark },
  { id: "wallet", label: "Apple Pay / Google Pay", sub: "One-tap mobile checkout", icon: Smartphone },
  { id: "transfer", label: "Bank Transfer / Mobile Money", sub: "Paystack and Flutterwave", icon: Landmark },
];

// ---------------------------------------------------------------------------
// Small building blocks
// ---------------------------------------------------------------------------
function SneakerMark({ color = "var(--gold)", className = "", strokeWidth = 2.4 }) {
  return (
    <svg viewBox="0 0 200 100" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
      <path
        d="M10,72 C10,57 24,51 39,49 C55,47 71,41 86,33 C97,27 108,23 118,25 C122,17 132,13 142,16 C152,19 157,27 161,35 L184,41 C192,43 196,49 194,57 C192,65 183,72 173,72 Z"
        stroke={color} strokeWidth={strokeWidth} strokeLinejoin="round" strokeLinecap="round"
      />
      <path d="M40,49 L54,69 M68,41 L80,69 M93,31 L103,69" stroke={color} strokeWidth={strokeWidth * 0.65} strokeLinecap="round" />
      <path d="M9,72 L195,72" stroke={color} strokeWidth={strokeWidth * 1.9} strokeLinecap="round" />
    </svg>
  );
}

function Stars({ rating, size = 13 }) {
  return (
    <span className="inline-flex items-center gap-0.5">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          size={size}
          color="var(--gold-deep)"
          fill={i < Math.round(rating) ? "var(--gold)" : "none"}
          strokeWidth={1.5}
        />
      ))}
    </span>
  );
}

function Badge({ text }) {
  return <span className="as-badge as-mono">{text}</span>;
}

// ---------------------------------------------------------------------------
// Main component
// ---------------------------------------------------------------------------
export default function AurumSoleStorefront() {
  const [activeBrand, setActiveBrand] = useState("All");
  const [query, setQuery] = useState("");
  const [wishlist, setWishlist] = useState(new Set());
  const [cart, setCart] = useState([]);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [checkoutStep, setCheckoutStep] = useState("cart"); // cart | payment | success
  const [selectedPayment, setSelectedPayment] = useState("card");
  const [quickView, setQuickView] = useState(null);
  const [quickSize, setQuickSize] = useState(null);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [toast, setToast] = useState(null);
  const [lastOrder, setLastOrder] = useState(null);
  const toastTimer = useRef(null);

  useEffect(() => {
    document.body.style.overflow = drawerOpen || quickView ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [drawerOpen, quickView]);

  const showToast = (msg) => {
    setToast(msg);
    if (toastTimer.current) clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToast(null), 2200);
  };

  const filteredProducts = PRODUCTS.filter((p) => {
    const matchesBrand = activeBrand === "All" || p.brand === activeBrand;
    const matchesQuery =
      query.trim() === "" ||
      p.name.toLowerCase().includes(query.toLowerCase()) ||
      p.brand.toLowerCase().includes(query.toLowerCase());
    return matchesBrand && matchesQuery;
  });

  const toggleWishlist = (id) => {
    setWishlist((prev) => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  };

  const addToCart = (product, size) => {
    const chosenSize = size || product.sizes[Math.floor(product.sizes.length / 2)];
    const cartId = `${product.id}-${chosenSize}`;
    setCart((prev) => {
      const existing = prev.find((i) => i.cartId === cartId);
      if (existing) {
        return prev.map((i) => (i.cartId === cartId ? { ...i, qty: i.qty + 1 } : i));
      }
      return [...prev, { cartId, product, size: chosenSize, qty: 1 }];
    });
    showToast(`Added ${product.brand} ${product.name} (size ${chosenSize}) to your bag`);
  };

  const updateQty = (cartId, delta) => {
    setCart((prev) =>
      prev
        .map((i) => (i.cartId === cartId ? { ...i, qty: Math.max(1, i.qty + delta) } : i))
        .filter((i) => i.qty > 0)
    );
  };

  const removeFromCart = (cartId) => setCart((prev) => prev.filter((i) => i.cartId !== cartId));

  const subtotal = cart.reduce((sum, i) => sum + i.product.price * i.qty, 0);
  const cartCount = cart.reduce((sum, i) => sum + i.qty, 0);

  const openCart = () => {
    if (checkoutStep === "success") {
      setCart([]);
      setCheckoutStep("cart");
    }
    setDrawerOpen(true);
  };

  const closeDrawer = () => {
    setDrawerOpen(false);
    if (checkoutStep === "success") {
      setTimeout(() => {
        setCart([]);
        setCheckoutStep("cart");
      }, 300);
    }
  };

  const placeOrder = () => {
    setLastOrder({ id: `AS-${Math.floor(100000 + Math.random() * 899999)}`, total: subtotal + (subtotal > 150 ? 0 : 8) });
    setCheckoutStep("success");
  };

  const openQuickView = (product) => {
    setQuickView(product);
    setQuickSize(product.sizes[Math.floor(product.sizes.length / 2)]);
  };

  const scrollToId = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
    setMobileNavOpen(false);
  };

  return (
    <div className="as-root">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,400;9..144,500;9..144,600;9..144,700&family=Manrope:wght@400;500;600;700;800&family=Space+Mono:wght@400;700&display=swap');

        .as-root {
          --white:#FFFFFF; --cream:#F7F2E7; --gold:#D4AF37; --gold-deep:#8A6D1F;
          --ink:#1A1A1A; --stone:#8C8577;
          font-family:'Manrope',sans-serif; color:var(--ink); background:var(--white);
          -webkit-font-smoothing:antialiased;
        }
        .as-serif{ font-family:'Fraunces',serif; }
        .as-mono{ font-family:'Space Mono',monospace; letter-spacing:.02em; }

        .as-root *:focus-visible{ outline:2px solid var(--gold); outline-offset:2px; }

        .as-btn-primary{
          background:var(--ink); color:var(--white); font-weight:600; border-radius:999px;
          padding:.85rem 1.7rem; display:inline-flex; align-items:center; gap:.5rem;
          transition:background .2s ease, color .2s ease, transform .15s ease; border:1px solid var(--ink);
        }
        .as-btn-primary:hover{ background:var(--gold); border-color:var(--gold); color:var(--ink); transform:translateY(-1px); }

        .as-btn-outline{
          background:transparent; color:var(--ink); font-weight:600; border-radius:999px;
          padding:.85rem 1.7rem; border:1.5px solid var(--ink); display:inline-flex; align-items:center; gap:.5rem;
          transition:background .2s ease, color .2s ease;
        }
        .as-btn-outline:hover{ background:var(--ink); color:var(--white); }

        .as-pill{
          font-size:.8rem; font-weight:600; padding:.5rem 1.05rem; border-radius:999px;
          border:1.5px solid #E4DCC6; color:var(--stone); background:var(--white); white-space:nowrap;
          transition:all .15s ease;
        }
        .as-pill:hover{ border-color:var(--gold); color:var(--ink); }
        .as-pill.active{ background:var(--ink); color:var(--white); border-color:var(--ink); }

        .as-badge{
          font-size:.62rem; font-weight:700; letter-spacing:.04em; padding:.3rem .6rem;
          border-radius:999px; background:var(--ink); color:var(--gold); text-transform:uppercase;
        }

        .as-card{ background:var(--white); border:1px solid #ECE5D2; border-radius:1.1rem; overflow:hidden; transition:box-shadow .25s ease, transform .25s ease; }
        .as-card:hover{ box-shadow:0 18px 34px -18px rgba(26,26,26,.25); transform:translateY(-3px); }

        .as-icon-btn{ position:relative; padding:.5rem; border-radius:999px; transition:background .15s ease; }
        .as-icon-btn:hover{ background:var(--cream); }

        .as-count{ position:absolute; top:-2px; right:-2px; background:var(--gold); color:var(--ink); font-size:.62rem; font-weight:800; width:1.05rem; height:1.05rem; border-radius:999px; display:flex; align-items:center; justify-content:center; }

        .as-marquee-wrap{ overflow:hidden; background:var(--ink); }
        .as-marquee-track{ display:flex; width:max-content; animation:as-marquee 32s linear infinite; }
        @keyframes as-marquee{ from{ transform:translateX(0); } to{ transform:translateX(-50%); } }
        @media (prefers-reduced-motion: reduce){ .as-marquee-track{ animation:none; } }

        .as-input{ background:var(--cream); border:1.5px solid transparent; border-radius:999px; padding:.6rem 1rem; font-size:.85rem; width:100%; }
        .as-input:focus{ border-color:var(--gold); outline:none; background:var(--white); }

        .as-glow{ background:radial-gradient(circle at 50% 50%, rgba(212,175,55,.35), rgba(212,175,55,0) 70%); }

        .as-overlay{ position:fixed; inset:0; background:rgba(26,26,26,.55); backdrop-filter:blur(2px); z-index:40; }
        .as-drawer{ position:fixed; top:0; right:0; height:100%; width:100%; max-width:420px; background:var(--white); z-index:50; display:flex; flex-direction:column; box-shadow:-20px 0 40px rgba(0,0,0,.15); }

        .as-pay-option{ display:flex; align-items:center; gap:.75rem; border:1.5px solid #ECE5D2; border-radius:.9rem; padding:.85rem 1rem; cursor:pointer; transition:border-color .15s ease, background .15s ease; }
        .as-pay-option:hover{ border-color:var(--gold); }
        .as-pay-option.active{ border-color:var(--gold); background:var(--cream); }

        .as-radio{ width:1.05rem; height:1.05rem; border-radius:999px; border:1.5px solid var(--stone); flex-shrink:0; display:flex; align-items:center; justify-content:center; }
        .as-radio.active{ border-color:var(--gold); }
        .as-radio.active::after{ content:''; width:.55rem; height:.55rem; border-radius:999px; background:var(--gold); }

        .as-toast{ position:fixed; bottom:1.5rem; left:50%; transform:translateX(-50%); background:var(--ink); color:var(--white); padding:.75rem 1.25rem; border-radius:999px; font-size:.82rem; z-index:60; box-shadow:0 12px 24px rgba(0,0,0,.25); }

        .as-size-pill{ width:2.4rem; height:2.4rem; border-radius:.6rem; border:1.5px solid #ECE5D2; display:flex; align-items:center; justify-content:center; font-size:.82rem; font-weight:600; cursor:pointer; transition:all .15s ease; }
        .as-size-pill:hover{ border-color:var(--gold); }
        .as-size-pill.active{ background:var(--ink); color:var(--white); border-color:var(--ink); }
      `}</style>

      {/* ===================== UTILITY BAR ===================== */}
      <div className="hidden sm:flex items-center justify-between px-6 lg:px-12 py-2 as-mono text-[11px]" style={{ background: "var(--ink)", color: "var(--cream)" }}>
        <span>FREE SHIPPING OVER $150 &middot; SHIPS FROM LAGOS &amp; NEW YORK</span>
        <span className="flex items-center gap-5">
          <span className="cursor-pointer hover:text-[var(--gold)]">TRACK ORDER</span>
          <span className="cursor-pointer hover:text-[var(--gold)]">HELP</span>
          <span className="cursor-pointer hover:text-[var(--gold)]">SIGN IN</span>
        </span>
      </div>

      {/* ===================== MAIN NAV ===================== */}
      <header className="sticky top-0 z-30 bg-white" style={{ borderBottom: "1px solid #ECE5D2" }}>
        <div className="flex items-center justify-between px-5 lg:px-12 py-4 gap-4">
          <button className="lg:hidden as-icon-btn" onClick={() => setMobileNavOpen((v) => !v)} aria-label="Open menu">
            <Menu size={22} />
          </button>

          <div className="flex items-center gap-2 cursor-pointer" onClick={() => scrollToId("top")}>
            <SneakerMark color="var(--gold)" className="w-7 h-4" />
            <span className="as-serif font-semibold text-xl tracking-tight">AURUM <span style={{ color: "var(--gold-deep)" }}>SOLE</span></span>
          </div>

          <nav className="hidden lg:flex items-center gap-7 text-sm font-semibold">
            <span className="cursor-pointer hover:text-[var(--gold-deep)]" onClick={() => scrollToId("catalog")}>New Arrivals</span>
            {["Nike", "Adidas", "New Balance"].map((b) => (
              <span key={b} className="cursor-pointer hover:text-[var(--gold-deep)]" onClick={() => { setActiveBrand(b); scrollToId("catalog"); }}>{b}</span>
            ))}
            <span className="cursor-pointer hover:text-[var(--gold-deep)]" onClick={() => scrollToId("catalog")}>Sale</span>
          </nav>

          <div className="hidden md:flex items-center flex-1 max-w-xs ml-2">
            <div className="relative w-full">
              <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2" style={{ color: "var(--stone)" }} />
              <input
                className="as-input pl-9"
                placeholder="Search sneakers, brands..."
                value={query}
                onChange={(e) => { setQuery(e.target.value); scrollToId("catalog"); }}
              />
            </div>
          </div>

          <div className="flex items-center gap-1">
            <button className="as-icon-btn" aria-label="Wishlist">
              <Heart size={21} fill={wishlist.size ? "var(--gold)" : "none"} color={wishlist.size ? "var(--gold)" : "var(--ink)"} />
              {wishlist.size > 0 && <span className="as-count">{wishlist.size}</span>}
            </button>
            <button className="as-icon-btn" aria-label="Cart" onClick={openCart}>
              <ShoppingBag size={21} />
              {cartCount > 0 && <span className="as-count">{cartCount}</span>}
            </button>
          </div>
        </div>

        {mobileNavOpen && (
          <div className="lg:hidden flex flex-col gap-3 px-5 pb-5 text-sm font-semibold border-t" style={{ borderColor: "#ECE5D2" }}>
            <div className="relative w-full mt-3">
              <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2" style={{ color: "var(--stone)" }} />
              <input className="as-input pl-9" placeholder="Search sneakers, brands..." value={query} onChange={(e) => setQuery(e.target.value)} />
            </div>
            {BRANDS.map((b) => (
              <span key={b} className="cursor-pointer py-1" onClick={() => { setActiveBrand(b); scrollToId("catalog"); }}>{b}</span>
            ))}
          </div>
        )}
      </header>

      {/* ===================== DROP TICKER (signature element) ===================== */}
      <div className="as-marquee-wrap py-2">
        <div className="as-marquee-track">
          {[...DROPS, ...DROPS].map((d, i) => (
            <span key={i} className="as-mono text-[11px] px-8 flex items-center gap-2" style={{ color: "var(--cream)" }}>
              <span className="w-1.5 h-1.5 rounded-full" style={{ background: "var(--gold)" }} />
              {d}
            </span>
          ))}
        </div>
      </div>

      {/* ===================== HERO ===================== */}
      <section id="top" className="relative px-5 lg:px-12 py-14 lg:py-20 grid lg:grid-cols-2 gap-10 items-center" style={{ background: "var(--cream)" }}>
        <div>
          <Badge text="Multi-Brand &middot; Verified Authentic" />
          <h1 className="as-serif font-semibold leading-[1.05] mt-5 text-4xl lg:text-6xl">
            The gold standard <br /> for sneakers.
          </h1>
          <p className="mt-5 text-base lg:text-lg max-w-md" style={{ color: "var(--stone)" }}>
            Nike, Adidas, New Balance, and the rest of the rotation, sourced and authenticated, then delivered to your door, wherever your door happens to be.
          </p>
          <div className="flex flex-wrap items-center gap-4 mt-8">
            <button className="as-btn-primary" onClick={() => scrollToId("catalog")}>
              Shop New Arrivals <ChevronRight size={16} />
            </button>
            <button className="as-btn-outline" onClick={() => scrollToId("brands")}>Browse Brands</button>
          </div>
          <p className="as-mono text-[11px] mt-7" style={{ color: "var(--stone)" }}>
            12,000+ verified pairs delivered &middot; authenticated within 24 hours
          </p>
        </div>

        <div className="relative h-64 lg:h-96 flex items-center justify-center">
          <div className="absolute inset-0 as-glow rounded-full" />
          <SneakerMark color="var(--gold-deep)" strokeWidth={2} className="relative w-[85%] max-w-md drop-shadow-sm" />
          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 lg:left-4 lg:translate-x-0 bg-white rounded-full px-4 py-2 flex items-center gap-2 shadow-md">
            <ShieldCheck size={16} color="var(--gold-deep)" />
            <span className="text-xs font-semibold">Verified Authentic</span>
          </div>
        </div>
      </section>

      {/* ===================== BRAND SHELF ===================== */}
      <section id="brands" className="px-5 lg:px-12 py-8 border-b" style={{ borderColor: "#ECE5D2" }}>
        <div className="flex items-center gap-6 lg:gap-10 overflow-x-auto pb-1">
          {["Nike", "Adidas", "New Balance", "Puma", "Converse", "Vans"].map((b, i) => (
            <span
              key={b}
              className="as-serif text-lg lg:text-2xl font-medium whitespace-nowrap cursor-pointer transition-colors"
              style={{ color: activeBrand === b ? "var(--gold-deep)" : "var(--ink)" }}
              onClick={() => { setActiveBrand(b); scrollToId("catalog"); }}
            >
              {b}{i < 5 && <span className="ml-6 lg:ml-10 text-[#ECE5D2]">/</span>}
            </span>
          ))}
        </div>
      </section>

      {/* ===================== CATALOG ===================== */}
      <section id="catalog" className="px-5 lg:px-12 py-12 lg:py-16">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-8">
          <div>
            <h2 className="as-serif text-3xl font-semibold">Trending right now</h2>
            <p className="text-sm mt-1" style={{ color: "var(--stone)" }}>{filteredProducts.length} pairs &middot; updated today</p>
          </div>
          <div className="flex flex-wrap gap-2">
            {BRANDS.map((b) => (
              <button key={b} className={`as-pill ${activeBrand === b ? "active" : ""}`} onClick={() => setActiveBrand(b)}>
                {b}
              </button>
            ))}
          </div>
        </div>

        {filteredProducts.length === 0 ? (
          <div className="text-center py-20" style={{ color: "var(--stone)" }}>
            <p className="as-serif text-xl mb-2">No pairs match that search.</p>
            <p className="text-sm">Try a different brand or clear the search field.</p>
          </div>
        ) : (
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
            {filteredProducts.map((p) => (
              <div key={p.id} className="as-card flex flex-col">
                <div
                  className="relative p-6 cursor-pointer"
                  style={{ background: `linear-gradient(135deg, ${p.accent}14, var(--cream))` }}
                  onClick={() => openQuickView(p)}
                >
                  <Badge text={p.badge} />
                  <button
                    className="absolute top-4 right-4 as-icon-btn"
                    onClick={(e) => { e.stopPropagation(); toggleWishlist(p.id); }}
                    aria-label="Toggle wishlist"
                  >
                    <Heart size={18} fill={wishlist.has(p.id) ? "var(--gold)" : "none"} color={wishlist.has(p.id) ? "var(--gold)" : "var(--ink)"} />
                  </button>
                  <SneakerMark color={p.accent} className="w-full h-20 mt-6" />
                </div>
                <div className="p-4 flex flex-col gap-1.5 flex-1">
                  <span className="as-mono text-[10px] uppercase" style={{ color: "var(--stone)" }}>{p.brand}</span>
                  <h3 className="font-semibold leading-snug">{p.name}</h3>
                  <Stars rating={p.rating} />
                  <div className="flex items-center gap-2 mt-1 as-mono">
                    <span className="font-bold">${p.price}</span>
                    {p.was && <span className="line-through text-xs" style={{ color: "var(--stone)" }}>${p.was}</span>}
                  </div>
                  <button className="as-btn-primary justify-center w-full mt-3 text-sm py-2" onClick={() => addToCart(p)}>
                    Add to Bag
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* ===================== TRUST STRIP ===================== */}
      <section className="px-5 lg:px-12 py-12" style={{ background: "var(--cream)" }}>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {[
            { icon: ShieldCheck, title: "Verified Authentic", sub: "Every pair checked before it ships" },
            { icon: Lock, title: "Secure Checkout", sub: "Encrypted payments, every order" },
            { icon: Truck, title: "Fast Delivery", sub: "Tracked shipping worldwide" },
            { icon: RotateCcw, title: "Easy Returns", sub: "30 days, no questions asked" },
          ].map(({ icon: Icon, title, sub }) => (
            <div key={title} className="flex flex-col gap-2">
              <Icon size={22} color="var(--gold-deep)" />
              <span className="font-semibold text-sm">{title}</span>
              <span className="text-xs" style={{ color: "var(--stone)" }}>{sub}</span>
            </div>
          ))}
        </div>
      </section>

      {/* ===================== DROP ALERT SIGNUP ===================== */}
      <section className="px-5 lg:px-12 py-14 text-center" style={{ background: "linear-gradient(120deg, var(--gold-deep), var(--gold))" }}>
        <h2 className="as-serif text-2xl lg:text-3xl font-semibold" style={{ color: "var(--ink)" }}>Never miss a drop</h2>
        <p className="text-sm mt-2 max-w-md mx-auto" style={{ color: "var(--ink)", opacity: 0.8 }}>
          Get an alert the moment a limited release or restock goes live.
        </p>
        <form className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto mt-6" onSubmit={(e) => { e.preventDefault(); showToast("You're on the list for drop alerts"); }}>
          <input className="as-input flex-1" style={{ background: "var(--white)" }} placeholder="you@email.com" type="email" required />
          <button className="as-btn-primary justify-center" type="submit">Notify Me</button>
        </form>
        <p className="as-mono text-[10px] mt-4" style={{ color: "var(--ink)", opacity: 0.7 }}>No spam. Unsubscribe anytime.</p>
      </section>

      {/* ===================== FOOTER ===================== */}
      <footer className="px-5 lg:px-12 pt-12 pb-8" style={{ background: "var(--ink)", color: "var(--cream)" }}>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 pb-10 border-b" style={{ borderColor: "#3A3528" }}>
          <div>
            <div className="flex items-center gap-2 mb-3">
              <SneakerMark color="var(--gold)" className="w-6 h-3.5" />
              <span className="as-serif font-semibold">AURUM SOLE</span>
            </div>
            <p className="text-xs" style={{ color: "var(--stone)" }}>The gold standard for sneaker shopping, online.</p>
          </div>
          {[
            { title: "Shop", items: ["New Arrivals", "All Brands", "Sale"] },
            { title: "Help", items: ["Shipping", "Returns", "Authenticity"] },
            { title: "Company", items: ["About Us", "Contact", "Careers"] },
          ].map((col) => (
            <div key={col.title}>
              <h4 className="font-semibold text-sm mb-3">{col.title}</h4>
              <ul className="flex flex-col gap-2 text-xs" style={{ color: "var(--stone)" }}>
                {col.items.map((it) => <li key={it} className="cursor-pointer hover:text-[var(--gold)]">{it}</li>)}
              </ul>
            </div>
          ))}
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pt-6">
          <div className="flex flex-wrap gap-2">
            {["Card", "PayPal", "Apple Pay", "Google Pay", "Paystack", "Flutterwave"].map((m) => (
              <span key={m} className="as-mono text-[10px] border rounded-full px-3 py-1" style={{ borderColor: "#3A3528", color: "var(--stone)" }}>{m}</span>
            ))}
          </div>
          <span className="as-mono text-[10px]" style={{ color: "var(--stone)" }}>&copy; 2026 Aurum Sole. All rights reserved.</span>
        </div>
      </footer>

      {/* ===================== QUICK VIEW MODAL ===================== */}
      {quickView && (
        <div className="as-overlay flex items-center justify-center p-4" onClick={() => setQuickView(null)}>
          <div className="bg-white rounded-2xl max-w-3xl w-full grid md:grid-cols-2 overflow-hidden" onClick={(e) => e.stopPropagation()}>
            <div className="relative p-10 flex items-center justify-center" style={{ background: `linear-gradient(135deg, ${quickView.accent}14, var(--cream))` }}>
              <button className="absolute top-4 right-4 as-icon-btn" onClick={() => setQuickView(null)} aria-label="Close">
                <X size={20} />
              </button>
              <Badge text={quickView.badge} />
              <SneakerMark color={quickView.accent} className="w-full h-32 mt-8" />
            </div>
            <div className="p-7 flex flex-col">
              <span className="as-mono text-[10px] uppercase" style={{ color: "var(--stone)" }}>{quickView.brand}</span>
              <h3 className="as-serif text-2xl font-semibold mt-1">{quickView.name}</h3>
              <div className="mt-2"><Stars rating={quickView.rating} /> <span className="text-xs ml-1" style={{ color: "var(--stone)" }}>({quickView.reviews} reviews)</span></div>
              <p className="text-sm mt-3" style={{ color: "var(--stone)" }}>{quickView.blurb}</p>

              <div className="flex items-center gap-2 mt-4 as-mono">
                <span className="font-bold text-lg">${quickView.price}</span>
                {quickView.was && <span className="line-through text-sm" style={{ color: "var(--stone)" }}>${quickView.was}</span>}
              </div>

              <div className="mt-5">
                <span className="text-xs font-semibold">Select size (US)</span>
                <div className="flex flex-wrap gap-2 mt-2">
                  {quickView.sizes.map((s) => (
                    <div key={s} className={`as-size-pill ${quickSize === s ? "active" : ""}`} onClick={() => setQuickSize(s)}>{s}</div>
                  ))}
                </div>
              </div>

              <div className="flex items-center gap-2 mt-5 text-xs" style={{ color: "var(--stone)" }}>
                <ShieldCheck size={15} color="var(--gold-deep)" /> Verified authentic, inspected before shipping
              </div>

              <button
                className="as-btn-primary justify-center w-full mt-6"
                onClick={() => { addToCart(quickView, quickSize); setQuickView(null); }}
              >
                Add to Bag &mdash; ${quickView.price}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ===================== CART / CHECKOUT DRAWER ===================== */}
      {drawerOpen && (
        <div className="as-overlay" onClick={closeDrawer}>
          <div className="as-drawer" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between p-5 border-b" style={{ borderColor: "#ECE5D2" }}>
              <h3 className="as-serif text-xl font-semibold">
                {checkoutStep === "cart" && `Your Bag (${cartCount})`}
                {checkoutStep === "payment" && "Choose Payment"}
                {checkoutStep === "success" && "Order Confirmed"}
              </h3>
              <button className="as-icon-btn" onClick={closeDrawer} aria-label="Close cart"><X size={20} /></button>
            </div>

            <div className="flex-1 overflow-y-auto p-5">
              {checkoutStep === "cart" && (
                cart.length === 0 ? (
                  <div className="text-center mt-16">
                    <ShoppingBag size={36} color="var(--stone)" className="mx-auto mb-3" />
                    <p className="font-semibold">Your bag is empty</p>
                    <p className="text-sm mt-1" style={{ color: "var(--stone)" }}>Time to find your next pair.</p>
                    <button className="as-btn-outline mt-5" onClick={closeDrawer}>Continue Shopping</button>
                  </div>
                ) : (
                  <div className="flex flex-col gap-4">
                    {cart.map((item) => (
                      <div key={item.cartId} className="flex gap-3 pb-4 border-b" style={{ borderColor: "#ECE5D2" }}>
                        <div className="w-16 h-16 rounded-lg flex items-center justify-center flex-shrink-0" style={{ background: `linear-gradient(135deg, ${item.product.accent}14, var(--cream))` }}>
                          <SneakerMark color={item.product.accent} className="w-12 h-6" />
                        </div>
                        <div className="flex-1">
                          <span className="as-mono text-[10px] uppercase" style={{ color: "var(--stone)" }}>{item.product.brand}</span>
                          <p className="font-semibold text-sm leading-tight">{item.product.name}</p>
                          <p className="text-xs mt-0.5" style={{ color: "var(--stone)" }}>Size {item.size}</p>
                          <div className="flex items-center justify-between mt-2">
                            <div className="flex items-center gap-2 border rounded-full px-2 py-0.5" style={{ borderColor: "#ECE5D2" }}>
                              <button onClick={() => updateQty(item.cartId, -1)} aria-label="Decrease quantity"><Minus size={12} /></button>
                              <span className="text-xs as-mono w-4 text-center">{item.qty}</span>
                              <button onClick={() => updateQty(item.cartId, 1)} aria-label="Increase quantity"><Plus size={12} /></button>
                            </div>
                            <span className="as-mono text-sm font-bold">${item.product.price * item.qty}</span>
                          </div>
                        </div>
                        <button className="self-start" onClick={() => removeFromCart(item.cartId)} aria-label="Remove item">
                          <X size={15} color="var(--stone)" />
                        </button>
                      </div>
                    ))}
                  </div>
                )
              )}

              {checkoutStep === "payment" && (
                <div className="flex flex-col gap-3">
                  <p className="text-xs mb-1" style={{ color: "var(--stone)" }}>Select how you would like to pay. All transactions are encrypted.</p>
                  {PAYMENT_METHODS.map((m) => {
                    const Icon = m.icon;
                    const active = selectedPayment === m.id;
                    return (
                      <div key={m.id} className={`as-pay-option ${active ? "active" : ""}`} onClick={() => setSelectedPayment(m.id)}>
                        <div className={`as-radio ${active ? "active" : ""}`} />
                        <Icon size={18} color="var(--gold-deep)" />
                        <div className="flex-1">
                          <p className="text-sm font-semibold">{m.label}</p>
                          <p className="text-xs" style={{ color: "var(--stone)" }}>{m.sub}</p>
                        </div>
                      </div>
                    );
                  })}
                  <div className="flex items-center gap-2 mt-3 text-xs" style={{ color: "var(--stone)" }}>
                    <Lock size={13} /> Secured with SSL encryption
                  </div>
                </div>
              )}

              {checkoutStep === "success" && lastOrder && (
                <div className="text-center mt-10">
                  <CheckCircle2 size={42} color="var(--gold-deep)" className="mx-auto mb-3" />
                  <p className="as-serif text-xl font-semibold">Thank you for your order</p>
                  <p className="text-sm mt-2" style={{ color: "var(--stone)" }}>A confirmation has been sent to your email.</p>
                  <div className="as-mono text-sm mt-4 inline-block border rounded-full px-4 py-1.5" style={{ borderColor: "#ECE5D2" }}>
                    {lastOrder.id}
                  </div>
                  <p className="font-bold mt-4">${lastOrder.total.toFixed(2)} total</p>
                </div>
              )}
            </div>

            {checkoutStep !== "success" && (
              <div className="p-5 border-t" style={{ borderColor: "#ECE5D2" }}>
                <div className="flex items-center justify-between text-sm mb-2">
                  <span style={{ color: "var(--stone)" }}>Subtotal</span>
                  <span className="as-mono font-semibold">${subtotal.toFixed(2)}</span>
                </div>
                <div className="flex items-center justify-between text-sm mb-4">
                  <span style={{ color: "var(--stone)" }}>Shipping</span>
                  <span className="as-mono font-semibold">{subtotal > 150 || subtotal === 0 ? "Free" : "$8.00"}</span>
                </div>
                {checkoutStep === "cart" ? (
                  <button className="as-btn-primary justify-center w-full" disabled={cart.length === 0} style={cart.length === 0 ? { opacity: 0.4, cursor: "not-allowed" } : {}} onClick={() => cart.length && setCheckoutStep("payment")}>
                    Proceed to Checkout
                  </button>
                ) : (
                  <div className="flex gap-3">
                    <button className="as-btn-outline flex-1 justify-center" onClick={() => setCheckoutStep("cart")}>Back</button>
                    <button className="as-btn-primary flex-1 justify-center" onClick={placeOrder}>Place Order</button>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      )}

      {/* ===================== TOAST ===================== */}
      {toast && <div className="as-toast">{toast}</div>}
    </div>
  );
}

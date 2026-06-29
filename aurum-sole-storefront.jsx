import { useState, useRef, useEffect } from "react";
import {
  Search, Heart, ShoppingBag, X, Star, ShieldCheck, Truck, RotateCcw,
  Lock, Menu, Plus, Minus, ChevronRight, CreditCard, Smartphone,
  Landmark, CheckCircle2, BarChart3, Package, Users, TrendingUp,
  Settings, LogOut, LayoutDashboard, ClipboardList, Box, DollarSign,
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

function NikeSneaker({ color = "#8A6D1F", className = "" }) {
  return (
    <svg viewBox="0 0 200 100" className={className} xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="nikeGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor={color} stopOpacity="0.9" />
          <stop offset="100%" stopColor={color} />
        </linearGradient>
      </defs>
      <path d="M15,68 C15,56 25,50 40,48 C58,46 75,39 90,31 C100,25 112,22 120,24 C125,16 135,12 145,15 C155,18 160,26 164,34 L185,40 C193,42 197,48 195,56 C193,64 184,68 175,68 Z" fill="white" stroke={color} strokeWidth="1.5" />
      <path d="M30,58 Q80,35 170,50" stroke={color} strokeWidth="2.5" fill="none" strokeLinecap="round" />
      <path d="M30,58 Q60,48 80,52" stroke={color} strokeWidth="4" fill="none" strokeLinecap="round" />
      <path d="M12,68 L192,68" stroke={color} strokeWidth="3.5" strokeLinecap="round" />
      <circle cx="155" cy="38" r="3" fill={color} opacity="0.3" />
    </svg>
  );
}

function AdidasSneaker({ color = "#1A1A1A", className = "" }) {
  return (
    <svg viewBox="0 0 200 100" className={className} xmlns="http://www.w3.org/2000/svg">
      <path d="M14,68 C14,55 26,49 42,47 C60,45 78,38 92,30 C102,24 114,21 122,23 C126,15 136,11 146,14 C156,17 161,25 165,33 L186,39 C194,41 198,47 196,55 C194,63 185,68 176,68 Z" fill="white" stroke={color} strokeWidth="1.5" />
      <path d="M80,32 L95,66" stroke={color} strokeWidth="2.2" strokeLinecap="round" />
      <path d="M95,30 L110,66" stroke={color} strokeWidth="2.2" strokeLinecap="round" />
      <path d="M110,28 L122,66" stroke={color} strokeWidth="2.2" strokeLinecap="round" />
      <path d="M12,68 L192,68" stroke={color} strokeWidth="3.5" strokeLinecap="round" />
      <path d="M15,56 Q50,44 75,48" stroke={color} strokeWidth="1.2" fill="none" strokeDasharray="3 2" />
    </svg>
  );
}

function NewBalanceSneaker({ color = "#8C8577", className = "" }) {
  return (
    <svg viewBox="0 0 200 100" className={className} xmlns="http://www.w3.org/2000/svg">
      <path d="M14,68 C14,55 26,49 42,47 C60,45 78,38 92,30 C102,24 114,21 122,23 C126,15 136,11 146,14 C156,17 161,25 165,33 L186,39 C194,41 198,47 196,55 C194,63 185,68 176,68 Z" fill="white" stroke={color} strokeWidth="1.5" />
      <text x="85" y="50" fontFamily="serif" fontSize="18" fontWeight="700" fill={color}>N</text>
      <path d="M60,35 L72,66" stroke={color} strokeWidth="1.5" strokeLinecap="round" opacity="0.4" />
      <path d="M12,68 L192,68" stroke={color} strokeWidth="3.5" strokeLinecap="round" />
      <path d="M170,35 C175,32 182,33 185,38" stroke={color} strokeWidth="2" fill="none" strokeLinecap="round" />
    </svg>
  );
}

function PumaSneaker({ color = "#D4AF37", className = "" }) {
  return (
    <svg viewBox="0 0 200 100" className={className} xmlns="http://www.w3.org/2000/svg">
      <path d="M14,68 C14,55 26,49 42,47 C60,45 78,38 92,30 C102,24 114,21 122,23 C126,15 136,11 146,14 C156,17 161,25 165,33 L186,39 C194,41 198,47 196,55 C194,63 185,68 176,68 Z" fill="white" stroke={color} strokeWidth="1.5" />
      <path d="M35,55 Q65,30 120,28 Q145,28 165,40" stroke={color} strokeWidth="3" fill="none" strokeLinecap="round" />
      <path d="M35,55 Q55,42 80,44" stroke={color} strokeWidth="5" fill="none" strokeLinecap="round" />
      <path d="M12,68 L192,68" stroke={color} strokeWidth="3.5" strokeLinecap="round" />
      <circle cx="100" cy="40" r="2" fill={color} opacity="0.3" />
    </svg>
  );
}

function ConverseSneaker({ color = "#8A6D1F", className = "" }) {
  return (
    <svg viewBox="0 0 200 100" className={className} xmlns="http://www.w3.org/2000/svg">
      <path d="M25,68 L25,32 C25,28 28,24 32,22 L60,16 C65,15 68,18 68,22 L68,68 Z" fill="white" stroke={color} strokeWidth="1.5" />
      <path d="M68,68 L68,28 C68,22 75,18 82,20 C90,22 105,26 120,24 C128,22 138,18 148,16 C158,14 168,18 172,26 L186,40 C194,42 198,48 196,55 C194,63 185,68 176,68 Z" fill="white" stroke={color} strokeWidth="1.5" />
      <circle cx="48" cy="38" r="4" fill="none" stroke={color} strokeWidth="1.2" />
      <circle cx="48" cy="50" r="4" fill="none" stroke={color} strokeWidth="1.2" />
      <path d="M44,38 L52,38 M44,50 L52,50" stroke={color} strokeWidth="0.8" />
      <path d="M12,68 L192,68" stroke={color} strokeWidth="3.5" strokeLinecap="round" />
      <path d="M12,65 L192,65" stroke={color} strokeWidth="0.8" opacity="0.4" />
    </svg>
  );
}

function VansSneaker({ color = "#1A1A1A", className = "" }) {
  return (
    <svg viewBox="0 0 200 100" className={className} xmlns="http://www.w3.org/2000/svg">
      <path d="M14,68 C14,55 26,49 42,47 C60,45 78,38 92,30 C102,24 114,21 122,23 C126,15 136,11 146,14 C156,17 161,25 165,33 L186,39 C194,41 198,47 196,55 C194,63 185,68 176,68 Z" fill="white" stroke={color} strokeWidth="1.5" />
      <path d="M40,56 Q70,32 110,30 Q140,28 165,38" stroke={color} strokeWidth="2.5" fill="none" strokeLinecap="round" />
      <path d="M165,38 Q175,42 180,50" stroke={color} strokeWidth="2.5" fill="none" strokeLinecap="round" />
      <path d="M12,68 L192,68" stroke={color} strokeWidth="3.5" strokeLinecap="round" />
      <path d="M30,52 L42,52" stroke={color} strokeWidth="1" opacity="0.3" />
      <path d="M170,42 L180,48" stroke={color} strokeWidth="1" opacity="0.3" />
    </svg>
  );
}

function GoldenSneaker({ className = "" }) {
  return (
    <svg viewBox="0 0 200 100" className={className} xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="goldBody" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#D4AF37" />
          <stop offset="35%" stopColor="#F2D06B" />
          <stop offset="65%" stopColor="#D4AF37" />
          <stop offset="100%" stopColor="#8A6D1F" />
        </linearGradient>
        <linearGradient id="goldSole" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#8A6D1F" />
          <stop offset="50%" stopColor="#D4AF37" />
          <stop offset="100%" stopColor="#8A6D1F" />
        </linearGradient>
        <linearGradient id="goldAccent" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#F7E7A0" />
          <stop offset="100%" stopColor="#C5A028" />
        </linearGradient>
        <filter id="goldShadow" x="-10%" y="-10%" width="130%" height="140%">
          <feDropShadow dx="0" dy="3" stdDeviation="4" floodColor="#8A6D1F" floodOpacity="0.35" />
        </filter>
        <filter id="goldGlow" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="6" result="blur" />
          <feFlood floodColor="#D4AF37" floodOpacity="0.3" result="color" />
          <feComposite in="color" in2="blur" operator="in" result="glow" />
          <feMerge>
            <feMergeNode in="glow" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>
      <g filter="url(#goldShadow)">
        <path
          d="M10,72 C10,57 24,51 39,49 C55,47 71,41 86,33 C97,27 108,23 118,25 C122,17 132,13 142,16 C152,19 157,27 161,35 L184,41 C192,43 196,49 194,57 C192,65 183,72 173,72 Z"
          fill="url(#goldBody)" stroke="#8A6D1F" strokeWidth="1.2" strokeLinejoin="round"
        />
        <path d="M40,49 L54,69 M68,41 L80,69 M93,31 L103,69" stroke="url(#goldAccent)" strokeWidth="1.5" strokeLinecap="round" />
        <path d="M9,72 L195,72" stroke="url(#goldSole)" strokeWidth="4" strokeLinecap="round" />
        <ellipse cx="155" cy="42" rx="14" ry="6" fill="url(#goldAccent)" opacity="0.5" />
        <circle cx="170" cy="44" r="2.5" fill="#F7E7A0" filter="url(#goldGlow)" />
      </g>
    </svg>
  );
}

const BRAND_SNEAKER = {
  Nike: NikeSneaker,
  Adidas: AdidasSneaker,
  "New Balance": NewBalanceSneaker,
  Puma: PumaSneaker,
  Converse: ConverseSneaker,
  Vans: VansSneaker,
};

function BrandSneaker({ brand, color, className = "" }) {
  const Component = BRAND_SNEAKER[brand] || SneakerMark;
  return <Component color={color} className={className} />;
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
  const [view, setView] = useState("store"); // store | admin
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
  const [adminTab, setAdminTab] = useState("dashboard");
  const [orders, setOrders] = useState([]);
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
    const newOrder = {
      id: `AS-${Math.floor(100000 + Math.random() * 899999)}`,
      items: [...cart],
      total: subtotal + (subtotal > 150 ? 0 : 8),
      date: new Date().toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric" }),
      status: "Processing",
    };
    setLastOrder(newOrder);
    setOrders((prev) => [newOrder, ...prev]);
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
          font-family:'Manrope',sans-serif; color:var(--ink); 
          background: 
            radial-gradient(ellipse 80% 60% at 10% 90%, rgba(212,175,55,0.08) 0%, transparent 50%),
            radial-gradient(ellipse 60% 80% at 95% 10%, rgba(138,109,31,0.06) 0%, transparent 45%),
            radial-gradient(ellipse 50% 50% at 50% 50%, rgba(247,242,231,0.6) 0%, transparent 70%),
            linear-gradient(180deg, #FAFAF7 0%, #F5F0E3 50%, #FAFAF7 100%);
          background-attachment: fixed;
          -webkit-font-smoothing:antialiased;
        }
        .as-root::before {
          content: '';
          position: fixed;
          top: 0; left: 0; right: 0; bottom: 0;
          background-image: 
            radial-gradient(circle 1.5px at 20% 30%, rgba(212,175,55,0.15) 0%, transparent 100%),
            radial-gradient(circle 1px at 80% 70%, rgba(212,175,55,0.12) 0%, transparent 100%),
            radial-gradient(circle 2px at 60% 20%, rgba(138,109,31,0.1) 0%, transparent 100%),
            radial-gradient(circle 1px at 35% 85%, rgba(212,175,55,0.14) 0%, transparent 100%),
            radial-gradient(circle 1.5px at 90% 45%, rgba(138,109,31,0.11) 0%, transparent 100%);
          pointer-events: none;
          z-index: 0;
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

        .as-admin{ background:var(--ink); color:var(--cream); min-height:100vh; }
        .as-admin-card{ background:#1E1C18; border:1px solid rgba(212,175,55,0.15); border-radius:1rem; padding:1.25rem; transition:border-color .2s ease; }
        .as-admin-card:hover{ border-color:rgba(212,175,55,0.35); }
        .as-admin-stat{ background:linear-gradient(135deg, #252218, #1E1C18); border:1px solid rgba(212,175,55,0.2); border-radius:1rem; padding:1.5rem; position:relative; overflow:hidden; }
        .as-admin-stat::before{ content:''; position:absolute; top:-50%; right:-50%; width:100%; height:100%; background:radial-gradient(circle, rgba(212,175,55,0.06) 0%, transparent 70%); }
        .as-admin-table{ width:100%; border-collapse:separate; border-spacing:0; }
        .as-admin-table th{ background:#252218; color:var(--gold); font-size:0.65rem; font-weight:700; letter-spacing:0.08em; text-transform:uppercase; padding:0.85rem 1rem; text-align:left; border-bottom:1px solid rgba(212,175,55,0.15); }
        .as-admin-table td{ padding:0.85rem 1rem; border-bottom:1px solid rgba(255,255,255,0.04); font-size:0.8rem; }
        .as-admin-table tr:hover td{ background:rgba(212,175,55,0.03); }
        .as-admin-badge{ display:inline-flex; align-items:center; gap:0.3rem; padding:0.25rem 0.6rem; border-radius:999px; font-size:0.65rem; font-weight:700; letter-spacing:0.03em; }
        .as-admin-badge.processing{ background:rgba(212,175,55,0.15); color:var(--gold); }
        .as-admin-badge.shipped{ background:rgba(52,211,153,0.15); color:#34D399; }
        .as-admin-badge.delivered{ background:rgba(96,165,250,0.15); color:#60A5FA; }
        .as-admin-badge.cancelled{ background:rgba(248,113,113,0.15); color:#F87171; }
        .as-admin-nav-item{ display:flex; align-items:center; gap:0.6rem; padding:0.65rem 1rem; border-radius:0.6rem; font-size:0.8rem; font-weight:600; color:rgba(247,242,231,0.5); cursor:pointer; transition:all .15s ease; }
        .as-admin-nav-item:hover{ background:rgba(212,175,55,0.08); color:var(--cream); }
        .as-admin-nav-item.active{ background:rgba(212,175,55,0.12); color:var(--gold); }
        .as-admin-chart-bar{ background:linear-gradient(180deg, var(--gold), var(--gold-deep)); border-radius:4px 4px 0 0; min-width:24px; transition:height .3s ease; }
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

          <div className="flex items-center gap-2 cursor-pointer" onClick={() => { setView("store"); scrollToId("top"); }}>
            <SneakerMark color="var(--gold)" className="w-7 h-4" />
            <span className="as-serif font-semibold text-xl tracking-tight">AURUM <span style={{ color: "var(--gold-deep)" }}>SOLE</span></span>
          </div>

          <nav className="hidden lg:flex items-center gap-7 text-sm font-semibold">
            <span className={`cursor-pointer transition-colors ${view === "store" ? "text-[var(--gold-deep)]" : ""}`} onClick={() => { setView("store"); scrollToId("top"); }}>Shop</span>
            <span className={`cursor-pointer transition-colors ${view === "admin" ? "text-[var(--gold-deep)]" : ""}`} onClick={() => setView("admin")}>Admin</span>
            <span className="cursor-pointer hover:text-[var(--gold-deep)]" onClick={() => scrollToId("catalog")}>New Arrivals</span>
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

      {view === "store" && (
      <>
      {/* ===================== HERO ===================== */}
      <section id="top" className="relative px-5 lg:px-12 py-14 lg:py-20 grid lg:grid-cols-2 gap-10 items-center overflow-hidden" style={{ background: "linear-gradient(135deg, rgba(247,242,231,0.95) 0%, rgba(212,175,55,0.08) 50%, rgba(247,242,231,0.9) 100%)" }}>
        <div className="absolute inset-0 z-0" style={{ opacity: 0.5 }}>
          <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="heroPattern" x="0" y="0" width="60" height="60" patternUnits="userSpaceOnUse">
                <circle cx="30" cy="30" r="1" fill="rgba(212,175,55,0.2)" />
                <path d="M0 30 L60 30" stroke="rgba(212,175,55,0.04)" strokeWidth="0.5" />
                <path d="M30 0 L30 60" stroke="rgba(212,175,55,0.04)" strokeWidth="0.5" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#heroPattern)" />
          </svg>
        </div>
        <div className="absolute top-10 right-10 w-72 h-72 rounded-full z-0" style={{ background: "radial-gradient(circle, rgba(212,175,55,0.12) 0%, transparent 70%)" }} />
        <div className="absolute bottom-10 left-10 w-48 h-48 rounded-full z-0" style={{ background: "radial-gradient(circle, rgba(138,109,31,0.1) 0%, transparent 70%)" }} />
        <div className="relative z-10">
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

        <div className="relative h-64 lg:h-96 flex items-center justify-center z-10">
          <div className="absolute inset-0 as-glow rounded-full" />
          <GoldenSneaker className="relative w-full h-full max-w-md drop-shadow-sm" />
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
      <section id="catalog" className="relative px-5 lg:px-12 py-12 lg:py-16 overflow-hidden" style={{ background: "linear-gradient(180deg, rgba(255,255,255,0.98) 0%, rgba(247,242,231,0.4) 50%, rgba(255,255,255,0.98) 100%)" }}>
        <div className="absolute inset-0 z-0" style={{ opacity: 0.3 }}>
          <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="catalogPattern" x="0" y="0" width="100" height="100" patternUnits="userSpaceOnUse">
                <circle cx="50" cy="50" r="0.8" fill="rgba(212,175,55,0.15)" />
                <path d="M0 50 L100 50" stroke="rgba(212,175,55,0.03)" strokeWidth="0.3" />
                <path d="M50 0 L50 100" stroke="rgba(212,175,55,0.03)" strokeWidth="0.3" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#catalogPattern)" />
          </svg>
        </div>
        <div className="relative z-10">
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
                  className="relative p-6 cursor-pointer flex items-center justify-center min-h-[200px]"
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
                  <BrandSneaker brand={p.brand} color={p.accent} className="w-full h-auto mt-4" />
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
        </div>
      </section>

      {/* ===================== TRUST STRIP ===================== */}
      <section className="relative px-5 lg:px-12 py-12 overflow-hidden" style={{ background: "linear-gradient(180deg, rgba(247,242,231,0.95) 0%, rgba(212,175,55,0.06) 50%, rgba(247,242,231,0.95) 100%)" }}>
        <div className="absolute inset-0 z-0" style={{ opacity: 0.25 }}>
          <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="trustPattern" x="0" y="0" width="120" height="120" patternUnits="userSpaceOnUse">
                <circle cx="60" cy="60" r="0.6" fill="rgba(212,175,55,0.18)" />
                <path d="M0 60 L120 60" stroke="rgba(212,175,55,0.025)" strokeWidth="0.3" />
                <path d="M60 0 L60 120" stroke="rgba(212,175,55,0.025)" strokeWidth="0.3" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#trustPattern)" />
          </svg>
        </div>
        <div className="relative z-10">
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
        </div>
      </section>

      {/* ===================== DROP ALERT SIGNUP ===================== */}
      <section className="relative px-5 lg:px-12 py-14 text-center overflow-hidden" style={{ background: "linear-gradient(135deg, var(--ink) 0%, #2A2520 50%, var(--ink) 100%)" }}>
        <div className="absolute inset-0 z-0" style={{ opacity: 0.3 }}>
          <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="signupPattern" x="0" y="0" width="80" height="80" patternUnits="userSpaceOnUse">
                <circle cx="40" cy="40" r="1.2" fill="rgba(212,175,55,0.25)" />
                <path d="M0 40 L80 40" stroke="rgba(212,175,55,0.06)" strokeWidth="0.4" />
                <path d="M40 0 L40 80" stroke="rgba(212,175,55,0.06)" strokeWidth="0.4" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#signupPattern)" />
          </svg>
        </div>
        <div className="absolute top-0 left-0 w-full h-full z-0" style={{ background: "radial-gradient(ellipse at center, rgba(212,175,55,0.1) 0%, transparent 60%)" }} />
        <div className="relative z-10">
          <h2 className="as-serif text-2xl lg:text-3xl font-semibold" style={{ color: "var(--cream)" }}>Never miss a drop</h2>
          <p className="text-sm mt-2 max-w-md mx-auto" style={{ color: "var(--cream)", opacity: 0.8 }}>
            Get an alert the moment a limited release or restock goes live.
          </p>
          <form className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto mt-6" onSubmit={(e) => { e.preventDefault(); showToast("You're on the list for drop alerts"); }}>
            <input className="as-input flex-1" style={{ background: "var(--white)" }} placeholder="you@email.com" type="email" required />
            <button className="as-btn-primary justify-center" type="submit">Notify Me</button>
          </form>
          <p className="as-mono text-[10px] mt-4" style={{ color: "var(--cream)", opacity: 0.7 }}>No spam. Unsubscribe anytime.</p>
        </div>
      </section>
      </>
      )}

      {/* ===================== ADMIN PAGE ===================== */}
      {view === "admin" && (
      <div className="as-admin">
        <div className="max-w-7xl mx-auto px-5 lg:px-12 py-8">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="as-serif text-3xl font-semibold" style={{ color: "var(--gold)" }}>Admin Dashboard</h1>
              <p className="text-sm mt-1" style={{ color: "rgba(247,242,231,0.5)" }}>Manage your store, orders, and inventory</p>
            </div>
            <button onClick={() => setView("store")} className="as-btn-outline" style={{ borderColor: "var(--gold)", color: "var(--gold)" }}>
              <ChevronRight size={14} style={{ transform: "rotate(180deg)" }} /> Back to Store
            </button>
          </div>

          {/* Admin Navigation */}
          <div className="flex gap-2 mb-8 p-1" style={{ background: "rgba(212,175,55,0.05)", borderRadius: "0.75rem" }}>
            {[
              { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
              { id: "orders", label: "Orders", icon: ClipboardList },
              { id: "products", label: "Products", icon: Box },
              { id: "analytics", label: "Analytics", icon: BarChart3 },
            ].map(({ id, label, icon: Icon }) => (
              <button key={id} onClick={() => setAdminTab(id)} className={`as-admin-nav-item ${adminTab === id ? "active" : ""}`}>
                <Icon size={16} /> {label}
              </button>
            ))}
          </div>

          {/* Dashboard Tab */}
          {adminTab === "dashboard" && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {[
                  { label: "Total Revenue", value: `$${orders.reduce((sum, o) => sum + o.total, 0).toLocaleString()}`, icon: DollarSign, change: "+12%" },
                  { label: "Total Orders", value: orders.length, icon: Package, change: "+8%" },
                  { label: "Products", value: PRODUCTS.length, icon: Box, change: "+2" },
                  { label: "Avg. Order Value", value: orders.length ? `$${Math.round(orders.reduce((sum, o) => sum + o.total, 0) / orders.length)}` : "$0", icon: TrendingUp, change: "+5%" },
                ].map(({ label, value, icon: Icon, change }) => (
                  <div key={label} className="as-admin-stat">
                    <div className="flex items-center justify-between mb-3">
                      <Icon size={20} style={{ color: "var(--gold)" }} />
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded-full" style={{ background: "rgba(52,211,153,0.15)", color: "#34D399" }}>{change}</span>
                    </div>
                    <p className="text-[11px] font-semibold uppercase tracking-wider" style={{ color: "rgba(247,242,231,0.4)" }}>{label}</p>
                    <p className="as-serif text-2xl font-semibold mt-1" style={{ color: "var(--cream)" }}>{value}</p>
                  </div>
                ))}
              </div>

              {/* Recent Orders */}
              <div className="as-admin-card">
                <h3 className="text-sm font-bold uppercase tracking-wider mb-4" style={{ color: "var(--gold)" }}>Recent Orders</h3>
                {orders.length === 0 ? (
                  <p className="text-center py-8 text-sm" style={{ color: "rgba(247,242,231,0.3)" }}>No orders yet. They'll appear here once customers start purchasing.</p>
                ) : (
                  <div className="overflow-x-auto">
                    <table className="as-admin-table">
                      <thead>
                        <tr>
                          <th>Order ID</th>
                          <th>Items</th>
                          <th>Total</th>
                          <th>Date</th>
                          <th>Status</th>
                        </tr>
                      </thead>
                      <tbody>
                        {orders.slice(0, 5).map((order) => (
                          <tr key={order.id}>
                            <td className="as-mono font-bold" style={{ color: "var(--gold)" }}>{order.id}</td>
                            <td>{order.items.map((i) => `${i.product.brand} ${i.product.name}`).join(", ")}</td>
                            <td className="as-mono font-bold">${order.total.toFixed(2)}</td>
                            <td style={{ color: "rgba(247,242,231,0.4)" }}>{order.date}</td>
                            <td><span className={`as-admin-badge ${order.status.toLowerCase()}`}>{order.status}</span></td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Orders Tab */}
          {adminTab === "orders" && (
            <div className="as-admin-card">
              <h3 className="text-sm font-bold uppercase tracking-wider mb-4" style={{ color: "var(--gold)" }}>All Orders ({orders.length})</h3>
              {orders.length === 0 ? (
                <p className="text-center py-12 text-sm" style={{ color: "rgba(247,242,231,0.3)" }}>No orders yet.</p>
              ) : (
                <div className="overflow-x-auto">
                  <table className="as-admin-table">
                    <thead>
                      <tr>
                        <th>Order ID</th>
                        <th>Customer</th>
                        <th>Items</th>
                        <th>Total</th>
                        <th>Date</th>
                        <th>Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {orders.map((order) => (
                        <tr key={order.id}>
                          <td className="as-mono font-bold" style={{ color: "var(--gold)" }}>{order.id}</td>
                          <td>Customer</td>
                          <td>{order.items.map((i) => `${i.product.brand} ${i.product.name} (x${i.qty})`).join(", ")}</td>
                          <td className="as-mono font-bold">${order.total.toFixed(2)}</td>
                          <td style={{ color: "rgba(247,242,231,0.4)" }}>{order.date}</td>
                          <td><span className={`as-admin-badge ${order.status.toLowerCase()}`}>{order.status}</span></td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          )}

          {/* Products Tab */}
          {adminTab === "products" && (
            <div className="as-admin-card">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-sm font-bold uppercase tracking-wider" style={{ color: "var(--gold)" }}>Product Catalog ({PRODUCTS.length})</h3>
              </div>
              <div className="overflow-x-auto">
                <table className="as-admin-table">
                  <thead>
                    <tr>
                      <th>Product</th>
                      <th>Brand</th>
                      <th>Price</th>
                      <th>Was</th>
                      <th>Badge</th>
                      <th>Rating</th>
                      <th>Stock</th>
                    </tr>
                  </thead>
                  <tbody>
                    {PRODUCTS.map((p) => (
                      <tr key={p.id}>
                        <td>
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-lg flex items-center justify-center" style={{ background: `linear-gradient(135deg, ${p.accent}20, rgba(26,26,26,0.5))` }}>
                              <SneakerMark color={p.accent} className="w-6 h-3" />
                            </div>
                            <span className="font-semibold text-sm" style={{ color: "var(--cream)" }}>{p.name}</span>
                          </div>
                        </td>
                        <td style={{ color: "rgba(247,242,231,0.5)" }}>{p.brand}</td>
                        <td className="as-mono font-bold" style={{ color: "var(--cream)" }}>${p.price}</td>
                        <td className="as-mono" style={{ color: "rgba(247,242,231,0.3)" }}>{p.was ? `$${p.was}` : "—"}</td>
                        <td>{p.badge ? <span className="as-admin-badge processing">{p.badge}</span> : "—"}</td>
                        <td><span style={{ color: "var(--gold)" }}>★</span> {p.rating}</td>
                        <td><span className="as-admin-badge shipped">In Stock</span></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Analytics Tab */}
          {adminTab === "analytics" && (
            <div className="space-y-6">
              <div className="as-admin-card">
                <h3 className="text-sm font-bold uppercase tracking-wider mb-6" style={{ color: "var(--gold)" }}>Revenue Overview</h3>
                <div className="flex items-end gap-3 h-48 px-4">
                  {[65, 45, 80, 55, 70, 90, 60, 75, 85, 50, 95, 70].map((height, i) => (
                    <div key={i} className="flex-1 flex flex-col items-center gap-2">
                      <div className="as-admin-chart-bar w-full" style={{ height: `${height}%` }} />
                      <span className="text-[9px] font-bold" style={{ color: "rgba(247,242,231,0.3)" }}>{["J","F","M","A","M","J","J","A","S","O","N","D"][i]}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="as-admin-card">
                  <h3 className="text-sm font-bold uppercase tracking-wider mb-4" style={{ color: "var(--gold)" }}>Top Brands</h3>
                  <div className="space-y-3">
                    {["Nike", "Adidas", "New Balance", "Puma", "Converse", "Vans"].map((brand, i) => {
                      const width = [85, 72, 58, 42, 35, 28][i];
                      return (
                        <div key={brand}>
                          <div className="flex items-center justify-between text-xs font-semibold mb-1" style={{ color: "var(--cream)" }}>
                            <span>{brand}</span>
                            <span className="as-mono" style={{ color: "var(--gold)" }}>{width}%</span>
                          </div>
                          <div className="h-2 rounded-full" style={{ background: "rgba(255,255,255,0.05)" }}>
                            <div className="h-full rounded-full" style={{ width: `${width}%`, background: "linear-gradient(90deg, var(--gold-deep), var(--gold))" }} />
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                <div className="as-admin-card">
                  <h3 className="text-sm font-bold uppercase tracking-wider mb-4" style={{ color: "var(--gold)" }}>Order Status Breakdown</h3>
                  <div className="space-y-3">
                    {[
                      { status: "Processing", count: orders.filter((o) => o.status === "Processing").length || 0, color: "var(--gold)" },
                      { status: "Shipped", count: orders.filter((o) => o.status === "Shipped").length || 0, color: "#34D399" },
                      { status: "Delivered", count: orders.filter((o) => o.status === "Delivered").length || 0, color: "#60A5FA" },
                      { status: "Cancelled", count: orders.filter((o) => o.status === "Cancelled").length || 0, color: "#F87171" },
                    ].map(({ status, count, color }) => (
                      <div key={status} className="flex items-center justify-between p-3 rounded-lg" style={{ background: "rgba(255,255,255,0.02)" }}>
                        <div className="flex items-center gap-3">
                          <div className="w-3 h-3 rounded-full" style={{ background: color }} />
                          <span className="text-sm font-semibold" style={{ color: "var(--cream)" }}>{status}</span>
                        </div>
                        <span className="as-mono text-sm font-bold" style={{ color }}>{count}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
      )}

      {/* ===================== FOOTER ===================== */}
      <footer className="relative px-5 lg:px-12 pt-12 pb-8 overflow-hidden" style={{ background: "linear-gradient(180deg, var(--ink) 0%, #0D0C0A 100%)", color: "var(--cream)" }}>
        <div className="absolute inset-0 z-0" style={{ opacity: 0.2 }}>
          <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="footerPattern" x="0" y="0" width="100" height="100" patternUnits="userSpaceOnUse">
                <circle cx="50" cy="50" r="1" fill="rgba(212,175,55,0.2)" />
                <path d="M0 50 L100 50" stroke="rgba(212,175,55,0.04)" strokeWidth="0.3" />
                <path d="M50 0 L50 100" stroke="rgba(212,175,55,0.04)" strokeWidth="0.3" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#footerPattern)" />
          </svg>
        </div>
        <div className="absolute top-0 right-0 w-96 h-96 z-0" style={{ background: "radial-gradient(circle, rgba(212,175,55,0.08) 0%, transparent 70%)" }} />
        <div className="relative z-10">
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
            { title: "Admin", items: ["Dashboard", "Orders", "Inventory", "Analytics"], is_admin: true },
          ].map((col) => (
            <div key={col.title}>
              <h4 className="font-semibold text-sm mb-3">{col.title}</h4>
              <ul className="flex flex-col gap-2 text-xs" style={{ color: "var(--stone)" }}>
                {col.items.map((it) => (
                  <li key={it} className="cursor-pointer hover:text-[var(--gold)]" onClick={() => {
                    if (col.is_admin) {
                      if (it === "Dashboard") setAdminTab("dashboard");
                      else if (it === "Orders") setAdminTab("orders");
                      else if (it === "Inventory") setAdminTab("products");
                      else if (it === "Analytics") setAdminTab("analytics");
                      setView("admin");
                      window.scrollTo({ top: 0, behavior: "smooth" });
                    }
                  }}>{it}</li>
                ))}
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
        </div>
      </footer>

      {/* ===================== QUICK VIEW MODAL ===================== */}
      {quickView && (
        <div className="as-overlay flex items-center justify-center p-4" onClick={() => setQuickView(null)}>
          <div className="bg-white rounded-2xl max-w-3xl w-full grid md:grid-cols-2 overflow-hidden" onClick={(e) => e.stopPropagation()}>
            <div className="relative p-10 flex items-center justify-center min-h-[280px]" style={{ background: `linear-gradient(135deg, ${quickView.accent}14, var(--cream))` }}>
              <button className="absolute top-4 right-4 as-icon-btn" onClick={() => setQuickView(null)} aria-label="Close">
                <X size={20} />
              </button>
              <Badge text={quickView.badge} />
              <BrandSneaker brand={quickView.brand} color={quickView.accent} className="w-full h-auto mt-6" />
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
                          <BrandSneaker brand={item.product.brand} color={item.product.accent} className="w-12 h-6" />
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

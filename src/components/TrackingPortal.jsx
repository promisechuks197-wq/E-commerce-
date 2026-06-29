import { useState } from "react";
import { Search, MapPin, Truck, ShieldCheck, CheckCircle2, Package, Clock, ShieldAlert } from "lucide-react";
import SneakerMark from "./SneakerMark";

export default function TrackingPortal({ ordersDatabase, initialOrderId = "", currencySymbol, currencyRate }) {
  const [searchId, setSearchId] = useState(initialOrderId);
  const [activeOrder, setActiveOrder] = useState(() => {
    if (initialOrderId && ordersDatabase[initialOrderId]) return ordersDatabase[initialOrderId];
    return null;
  });
  const [searchError, setSearchError] = useState("");

  const formatPrice = (usdPrice) => Math.round(usdPrice * currencyRate);

  const handleSearch = (e) => {
    e.preventDefault();
    if (!searchId.trim()) { setSearchError("Please enter an Order ID."); return; }
    const cleanedId = searchId.trim().toUpperCase();
    const order = ordersDatabase[cleanedId];
    if (order) { setActiveOrder(order); setSearchError(""); }
    else { setActiveOrder(null); setSearchError(`No order found with ID "${cleanedId}".`); }
  };

  const getStatusLevel = (status) => {
    switch (status.toLowerCase()) {
      case "placed": return 1;
      case "processing": case "authenticated": return 2;
      case "shipped": return 3;
      case "delivered": return 4;
      default: return 1;
    }
  };

  return (
    <section className="px-5 lg:px-12 py-12 lg:py-20 max-w-3xl mx-auto text-left select-none">
      <div className="mb-10 text-center">
        <h2 className="as-serif text-3xl sm:text-4xl font-medium text-cream">Order Tracker</h2>
        <p className="text-xs text-cream/40 mt-2 font-semibold uppercase tracking-wider">Verify purchase credentials &amp; inspect routing</p>
      </div>

      <form onSubmit={handleSearch} className="mb-10 max-w-md mx-auto">
        <div className="relative w-full flex items-center bg-ink-2 border border-white/10 rounded-full p-1.5 focus-within:border-gold transition-colors">
          <Search size={18} className="text-cream/40 ml-3 shrink-0 pointer-events-none" />
          <label htmlFor="tracking-search" className="sr-only">Order ID</label>
          <input id="tracking-search" className="as-input bg-transparent border-none text-sm pl-2 py-1.5 focus:bg-transparent" placeholder="Enter Order ID (e.g., AS-123456)" value={searchId} onChange={(e) => setSearchId(e.target.value)} />
          <button type="submit" className="btn-gold py-2 px-6 text-xs font-bold shrink-0">Track</button>
        </div>
        {searchError && (
          <p className="text-xs text-red-400 font-semibold mt-3 text-center bg-red-500/10 border border-red-500/20 p-2.5 rounded-xl flex items-center justify-center gap-1.5">
            <ShieldAlert size={14} /> {searchError}
          </p>
        )}
      </form>

      {activeOrder ? (
        <div className="bg-ink-2 border border-white/10 rounded-2xl p-6 sm:p-8 shadow-sm space-y-8">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 pb-6 border-b border-white/5">
            <div>
              <span className="text-[10px] text-cream/40 uppercase font-bold tracking-wider">Tracking Code</span>
              <h3 className="as-mono text-xl font-bold text-gold-light mt-0.5">{activeOrder.id}</h3>
            </div>
            <div className="text-left sm:text-right">
              <span className="text-[10px] text-cream/40 uppercase font-bold tracking-wider">Total</span>
              <p className="as-mono text-lg font-bold text-cream mt-0.5">{currencySymbol}{formatPrice(activeOrder.total).toLocaleString()}</p>
            </div>
          </div>

          <div className="bg-ink-3 border border-white/10 rounded-xl p-4 flex gap-4 items-center">
            <div className="w-16 h-16 rounded-lg bg-ink-2 border border-white/10 flex items-center justify-center shrink-0 overflow-hidden p-1">
              {activeOrder.items[0]?.product.image ? (
                <img src={activeOrder.items[0]?.product.image} alt={activeOrder.items[0]?.product.name} className="w-full h-full object-contain filter drop-shadow(0 2px 4px rgba(0,0,0,0.2))" />
              ) : (
                <SneakerMark color={activeOrder.items[0]?.product.accent || "var(--gold)"} className="w-12 h-8" />
              )}
            </div>
            <div className="flex-1 min-w-0">
              <span className="as-mono text-[9px] uppercase font-bold text-cream/40">Sourced Item</span>
              <h4 className="font-bold text-sm text-cream truncate mt-0.5">{activeOrder.items[0]?.product.brand} {activeOrder.items[0]?.product.name}</h4>
              <p className="text-xs text-cream/40 mt-0.5 font-bold">Size {activeOrder.items[0]?.size} (US) &middot; Qty {activeOrder.items[0]?.qty}</p>
            </div>
            <span className="text-[10px] font-bold text-cream uppercase tracking-wider bg-ink-2 border border-white/10 rounded-full px-3 py-1 font-mono">{activeOrder.status}</span>
          </div>

          <div className="grid sm:grid-cols-2 gap-6 text-xs font-semibold">
            <div>
              <span className="block text-[10px] text-cream/40 uppercase font-bold mb-1">Destination</span>
              <p className="text-cream leading-relaxed flex items-start gap-1">
                <MapPin size={13} className="text-gold shrink-0 mt-0.5" />
                <span>{activeOrder.shipping.name} <br />{activeOrder.shipping.address}</span>
              </p>
            </div>
            <div>
              <span className="block text-[10px] text-cream/40 uppercase font-bold mb-1">Delivery</span>
              <p className="text-cream leading-relaxed flex items-start gap-1">
                <Truck size={13} className="text-gold shrink-0 mt-0.5" />
                <span>{activeOrder.shipping.method === "express" ? "Express Air Freight" : "Standard Shipping"}</span>
              </p>
            </div>
          </div>

          <div className="border-t border-white/5 pt-8">
            <h4 className="text-xs font-extrabold text-cream/40 uppercase tracking-wider mb-6">Timeline</h4>
            <div className="relative pl-6 space-y-8 before:absolute before:left-[11px] before:top-2 before:bottom-2 before:w-0.5 before:bg-white/10">
              {[
                { level: 1, icon: Clock, title: "Order Placed", desc: `Logged on ${activeOrder.date}` },
                { level: 2, icon: ShieldCheck, title: "Inspected & Verified", desc: getStatusLevel(activeOrder.status) >= 2 ? "Verified 100% authentic by experts." : "Awaiting inspection." },
                { level: 3, icon: Truck, title: "In Transit", desc: getStatusLevel(activeOrder.status) >= 3 ? "Shipped from warehouse." : "Awaiting dispatch." },
                { level: 4, icon: CheckCircle2, title: "Delivered", desc: getStatusLevel(activeOrder.status) >= 4 ? "Package delivered." : "Pending delivery." },
              ].map(({ level, icon: Icon, title, desc }) => (
                <div key={level} className="relative flex gap-4">
                  <div className={`absolute left-[-21px] w-6 h-6 rounded-full flex items-center justify-center border-2 bg-ink-2 ${getStatusLevel(activeOrder.status) >= level ? "border-gold text-gold" : "border-white/10 text-white/10"}`}>
                    <Icon size={11} />
                  </div>
                  <div className="text-left">
                    <h5 className="font-bold text-xs text-cream">{title}</h5>
                    <p className="text-[10px] text-cream/40 font-semibold mt-0.5">{desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      ) : (
        searchId && !searchError && (
          <div className="text-center py-20 bg-ink-2 border border-white/10 rounded-2xl select-none">
            <Package size={36} className="mx-auto mb-3 text-cream/30" />
            <p className="as-serif text-lg font-medium text-cream">Enter your Order ID above</p>
            <p className="text-xs text-cream/40 mt-1 max-w-sm mx-auto">Found in your order confirmation (e.g., AS-103829).</p>
          </div>
        )
      )}
    </section>
  );
}

import { X, MapPin, Heart, History, ExternalLink } from "lucide-react";
import SneakerMark from "./SneakerMark";

export default function UserProfileModal({ isOpen, onClose, wishlist, products, orders, onRemoveFromWishlist, onTrackOrder, onProductClick, currencySymbol, currencyRate, user }) {
  if (!isOpen) return null;
  const formatPrice = (usdPrice) => Math.round(usdPrice * currencyRate);
  const wishlistedProducts = products.filter((p) => wishlist.has(p.id));
  const displayName = user?.name || "Guest User";
  const displayEmail = user?.email || "Sign in to sync your data";

  return (
    <div className="as-overlay flex items-center justify-center p-4 z-50 overflow-y-auto">
      <div className="bg-ink-2 rounded-2xl max-w-3xl w-full overflow-hidden shadow-2xl relative max-h-[90vh] flex flex-col text-left border border-white/10">
        <button className="absolute top-4 right-4 as-icon-btn z-10 bg-ink-3 border border-white/10 text-cream" onClick={onClose} aria-label="Close"><X size={20} /></button>

        <div className="bg-ink-3 p-6 border-b border-white/10 flex flex-col sm:flex-row items-center gap-4 select-none">
          <div className="w-16 h-16 rounded-full bg-ink-2 border-2 border-gold flex items-center justify-center shrink-0">
            <span className="as-serif text-2xl font-medium text-gold">{displayName.charAt(0).toUpperCase()}</span>
          </div>
          <div>
            <h3 className="as-serif text-xl font-medium text-cream">{displayName}</h3>
            <p className="text-xs text-cream/40 font-semibold mt-0.5 flex items-center gap-1">
              <MapPin size={12} className="text-gold" /> {displayEmail}
            </p>
          </div>
        </div>

        <div className="p-6 grid sm:grid-cols-2 gap-6 overflow-y-auto flex-1 max-h-[60vh]">
          <div className="space-y-4">
            <h4 className="text-xs font-extrabold text-cream/40 uppercase tracking-wider flex items-center gap-1.5 border-b border-white/5 pb-2">
              <Heart size={14} className="text-gold" /> Wishlist ({wishlistedProducts.length})
            </h4>
            {wishlistedProducts.length === 0 ? (
              <p className="text-xs text-cream/40 font-medium py-4 text-center">Your wishlist is empty.</p>
            ) : (
              <div className="space-y-3 max-h-72 overflow-y-auto pr-1">
                {wishlistedProducts.map((p) => (
                  <div key={p.id} className="flex items-center gap-3 p-2 bg-ink-3 border border-white/10 rounded-xl hover:border-gold cursor-pointer transition-colors" onClick={() => onProductClick(p)}>
                    <div className="w-12 h-12 bg-ink-2 rounded-lg border border-white/10 flex items-center justify-center shrink-0 overflow-hidden p-1">
                      {p.image ? (
                        <img src={p.image} alt={p.name} className="w-full h-full object-contain filter drop-shadow(0 2px 4px rgba(0,0,0,0.2))" />
                      ) : (
                        <SneakerMark color={p.accent || "var(--gold)"} className="w-9 h-6" />
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <h5 className="font-bold text-xs text-cream truncate">{p.name}</h5>
                      <span className="as-mono text-[9px] uppercase font-bold text-cream/40">{p.brand}</span>
                    </div>
                    <button className="text-cream/30 hover:text-red-400 px-2 text-xs font-bold" onClick={(e) => { e.stopPropagation(); onRemoveFromWishlist(p.id); }}>Remove</button>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="space-y-4">
            <h4 className="text-xs font-extrabold text-cream/40 uppercase tracking-wider flex items-center gap-1.5 border-b border-white/5 pb-2">
              <History size={14} className="text-gold" /> Order History ({orders.length})
            </h4>
            {orders.length === 0 ? (
              <p className="text-xs text-cream/40 font-medium py-4 text-center">No orders placed yet.</p>
            ) : (
              <div className="space-y-3 max-h-72 overflow-y-auto pr-1">
                {orders.map((o) => (
                  <div key={o.id} className="p-3 bg-ink-3 border border-white/10 rounded-xl text-xs font-semibold space-y-2">
                    <div className="flex justify-between items-center select-none">
                      <span className="as-mono text-gold-light font-bold">{o.id}</span>
                      <span className="text-[10px] text-cream/30">{o.date}</span>
                    </div>
                    <div className="text-cream text-[11px] truncate font-bold">{o.items[0]?.product.brand} {o.items[0]?.product.name}</div>
                    <div className="flex justify-between items-center pt-2 border-t border-white/5">
                      <span className="as-mono font-bold text-cream">{currencySymbol}{formatPrice(o.total).toLocaleString()}</span>
                      <button onClick={() => { onTrackOrder(o.id); onClose(); }} className="text-[10px] text-gold font-bold flex items-center gap-1 hover:underline uppercase">
                        Track <ExternalLink size={10} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        <div className="p-4 border-t border-white/10 bg-ink-3 text-center text-[10px] text-cream/30 font-bold select-none">
          Verified accounts enjoy early access drops and loyalty discounts.
        </div>
      </div>
    </div>
  );
}

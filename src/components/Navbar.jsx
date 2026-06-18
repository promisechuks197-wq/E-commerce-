import React, { useState } from "react";
import { Search, Menu, X, User, LogOut } from "lucide-react";

const CURRENCIES = [
  { code: "USD", symbol: "$", name: "United States Dollar" },
  { code: "NGN", symbol: "\u20A6", name: "Nigerian Naira" },
  { code: "GBP", symbol: "\u00A3", name: "British Pound" },
  { code: "EUR", symbol: "\u20AC", name: "Euro" },
];

export default function Navbar({
  activeBrand,
  setActiveBrand,
  query,
  setQuery,
  wishlistCount,
  cartCount,
  onWishlistClick,
  onCartClick,
  currentCurrency,
  setCurrentCurrency,
  onAdminClick,
  onTrackOrderClick,
  onProfileClick,
  onHomeClick,
  scrollToCatalog,
  user,
  onLoginClick,
  onLogout,
}) {
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [currencyDropdownOpen, setCurrencyDropdownOpen] = useState(false);
  const [userDropdownOpen, setUserDropdownOpen] = useState(false);

  const selectedCurrencyInfo = CURRENCIES.find((c) => c.code === currentCurrency) || CURRENCIES[0];

  const handleBrandSelect = (brand) => {
    setActiveBrand(brand);
    setMobileNavOpen(false);
    scrollToCatalog();
  };

  const handleSearchChange = (e) => {
    setQuery(e.target.value);
    scrollToCatalog();
  };

  const selectCurrency = (code) => {
    setCurrentCurrency(code);
    setCurrencyDropdownOpen(false);
  };

  return (
    <header className="sticky top-0 z-30" style={{ background: "rgba(14,12,8,0.86)", backdropFilter: "blur(10px)", borderBottom: "1px solid rgba(201,162,39,0.18)" }}>
      <nav className="flex items-center justify-between px-5 lg:px-12 py-5 max-w-[1180px] mx-auto">
        {/* LOGO */}
        <div className="flex items-center cursor-pointer shrink-0" onClick={onHomeClick}>
          <span className="as-serif italic text-2xl tracking-wide text-cream">
            AUR<span className="text-gold-light">UM</span>
          </span>
        </div>

        {/* NAV LINKS */}
        <ul className="hidden lg:flex items-center gap-9 list-none">
          <li>
            <span
              className="text-sm font-medium text-cream relative pb-1 cursor-pointer hover:text-gold-light transition-colors"
              onClick={() => handleBrandSelect("All")}
            >
              New Arrivals
            </span>
          </li>
          {["Nike", "Adidas", "New Balance"].map((b) => (
            <li key={b}>
              <span
                className={`text-sm font-medium cursor-pointer relative pb-1 transition-colors ${activeBrand === b ? "text-gold-light" : "text-cream hover:text-gold-light"}`}
                onClick={() => handleBrandSelect(b)}
              >
                {b}
              </span>
            </li>
          ))}
          <li>
            <span
              className="text-sm font-medium text-cream cursor-pointer hover:text-gold-light transition-colors"
              onClick={() => handleBrandSelect("Converse")}
            >
              Collections
            </span>
          </li>
        </ul>

        {/* SEARCH & ACTIONS */}
        <div className="hidden md:flex items-center flex-1 max-w-[200px] mx-4">
          <div className="relative w-full">
            <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-cream/40 pointer-events-none" />
            <input
              className="as-input pl-9 text-xs py-2"
              placeholder="Search sneakers..."
              value={query}
              onChange={handleSearchChange}
            />
            {query && (
              <button
                className="absolute right-3 top-1/2 -translate-y-1/2 text-cream/40 hover:text-cream"
                onClick={() => { setQuery(""); scrollToCatalog(); }}
              >
                <X size={14} />
              </button>
            )}
          </div>
        </div>

        {/* BUTTONS */}
        <div className="flex items-center gap-3">
          {/* Currency */}
          <div className="relative">
            <button
              className="as-pill px-3 py-1.5 flex items-center gap-1 text-[10px] select-none"
              onClick={() => setCurrencyDropdownOpen((v) => !v)}
            >
              <span className="font-bold text-gold-light">{selectedCurrencyInfo.symbol}</span>
              <span className="as-mono text-cream/60">{currentCurrency}</span>
            </button>
            {currencyDropdownOpen && (
              <>
                <div className="fixed inset-0 z-30" onClick={() => setCurrencyDropdownOpen(false)} />
                <div className="absolute right-0 mt-2 bg-ink-2 border border-white/10 rounded-xl shadow-2xl z-40 py-1.5 min-w-[160px]">
                  {CURRENCIES.map((c) => (
                    <button
                      key={c.code}
                      onClick={() => selectCurrency(c.code)}
                      className={`flex items-center justify-between w-full px-4 py-2 text-xs text-left hover:bg-white/5 transition-colors ${currentCurrency === c.code ? "font-bold text-gold-light bg-white/5" : "text-cream/60"}`}
                    >
                      <span>{c.name}</span>
                      <span className="font-bold as-mono ml-2">{c.symbol}</span>
                    </button>
                  ))}
                </div>
              </>
            )}
          </div>

          {/* Wishlist */}
          <button className="as-icon-btn" aria-label="Wishlist" onClick={onWishlistClick}>
            <svg viewBox="0 0 24 24" fill={wishlistCount > 0 ? "var(--gold)" : "none"} stroke={wishlistCount > 0 ? "var(--gold)" : "var(--cream)"} strokeWidth="1.6" className="w-5 h-5">
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
            </svg>
            {wishlistCount > 0 && <span className="as-count">{wishlistCount}</span>}
          </button>

          {/* Cart */}
          <button className="as-icon-btn" aria-label="Cart" onClick={onCartClick}>
            <svg viewBox="0 0 24 24" fill="none" stroke="var(--cream)" strokeWidth="1.6" className="w-5 h-5">
              <path d="M6 8h12l-1 12H7L6 8z" />
              <path d="M9 8a3 3 0 0 1 6 0" />
            </svg>
            {cartCount > 0 && <span className="as-count">{cartCount}</span>}
          </button>

          {/* User / Auth */}
          {user ? (
            <div className="relative">
              <button
                className="flex items-center gap-2 bg-ink-3 border border-white/10 rounded-full pl-1.5 pr-3 py-1 hover:border-gold/30 transition-colors"
                onClick={() => setUserDropdownOpen((v) => !v)}
              >
                <div className="w-7 h-7 rounded-full bg-gold/15 border border-gold/30 flex items-center justify-center">
                  <span className="text-[11px] font-bold text-gold">{user.name.charAt(0).toUpperCase()}</span>
                </div>
                <span className="text-xs font-semibold text-cream hidden lg:block">{user.name.split(" ")[0]}</span>
              </button>
              {userDropdownOpen && (
                <>
                  <div className="fixed inset-0 z-30" onClick={() => setUserDropdownOpen(false)} />
                  <div className="absolute right-0 mt-2 bg-ink-2 border border-white/10 rounded-xl shadow-2xl z-40 py-2 min-w-[180px]">
                    <div className="px-4 py-2 border-b border-white/5">
                      <p className="text-xs font-bold text-cream">{user.name}</p>
                      <p className="text-[10px] text-cream/40 mt-0.5">{user.email}</p>
                    </div>
                    <button
                      className="w-full px-4 py-2 text-xs text-left text-cream/60 hover:bg-white/5 hover:text-cream flex items-center gap-2 transition-colors"
                      onClick={() => { onProfileClick(); setUserDropdownOpen(false); }}
                    >
                      <User size={13} /> My Profile
                    </button>
                    <button
                      className="w-full px-4 py-2 text-xs text-left text-cream/60 hover:bg-white/5 hover:text-cream flex items-center gap-2 transition-colors"
                      onClick={() => { onTrackOrderClick(); setUserDropdownOpen(false); }}
                    >
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-3.5 h-3.5"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" /><circle cx="12" cy="10" r="3" /></svg>
                      Track Orders
                    </button>
                    <div className="border-t border-white/5 mt-1 pt-1">
                      <button
                        className="w-full px-4 py-2 text-xs text-left text-red-400 hover:bg-red-500/10 flex items-center gap-2 transition-colors"
                        onClick={() => { onLogout(); setUserDropdownOpen(false); }}
                      >
                        <LogOut size={13} /> Sign Out
                      </button>
                    </div>
                  </div>
                </>
              )}
            </div>
          ) : (
            <button className="btn-gold hidden lg:flex text-xs py-2 px-5" onClick={onLoginClick}>
              Sign In
            </button>
          )}

          {/* Shop Now (when logged in) */}
          {user && (
            <button className="btn-gold hidden lg:flex text-xs py-2 px-5" onClick={scrollToCatalog}>
              Shop Now
            </button>
          )}

          {/* Mobile Menu */}
          <button className="lg:hidden as-icon-btn" onClick={() => setMobileNavOpen((v) => !v)} aria-label="Menu">
            {mobileNavOpen ? (
              <svg viewBox="0 0 24 24" fill="none" stroke="var(--cream)" strokeWidth="1.6" className="w-6 h-6">
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            ) : (
              <svg viewBox="0 0 24 24" fill="none" stroke="var(--cream)" strokeWidth="1.6" className="w-6 h-6">
                <line x1="4" y1="7" x2="20" y2="7" />
                <line x1="4" y1="12" x2="20" y2="12" />
                <line x1="4" y1="17" x2="20" y2="17" />
              </svg>
            )}
          </button>
        </div>
      </nav>

      {/* Mobile Nav Panel */}
      {mobileNavOpen && (
        <div className="lg:hidden px-5 pb-5 bg-ink/97 border-t border-white/10">
          <div className="relative w-full mt-3">
            <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-cream/40 pointer-events-none" />
            <input className="as-input pl-9 text-xs" placeholder="Search sneakers..." value={query} onChange={handleSearchChange} />
          </div>
          <div className="flex flex-col gap-1 mt-4 font-medium text-sm text-cream/70">
            <span className="py-2.5 border-b border-white/5 cursor-pointer hover:text-gold-light" onClick={() => handleBrandSelect("All")}>
              All Sneakers
            </span>
            {["Nike", "Adidas", "New Balance", "Puma", "Converse", "Vans"].map((b) => (
              <span key={b} className="py-2.5 border-b border-white/5 flex items-center justify-between cursor-pointer hover:text-gold-light" onClick={() => handleBrandSelect(b)}>
                <span>{b}</span>
                {activeBrand === b && <span className="w-1.5 h-1.5 rounded-full bg-gold" />}
              </span>
            ))}
          </div>
          <div className="flex items-center justify-between pt-3 mt-2 border-t border-white/5 text-[11px] text-cream/40 font-mono">
            {user ? (
              <>
                <span className="text-gold-light font-bold">{user.name.split(" ")[0]}</span>
                <span className="cursor-pointer hover:text-gold-light" onClick={() => { setMobileNavOpen(false); onAdminClick(); }}>Admin</span>
                <span className="cursor-pointer hover:text-gold-light" onClick={() => { setMobileNavOpen(false); onTrackOrderClick(); }}>Track Order</span>
                <span className="cursor-pointer hover:text-red-400" onClick={() => { setMobileNavOpen(false); onLogout(); }}>Sign Out</span>
              </>
            ) : (
              <>
                <span className="cursor-pointer hover:text-gold-light" onClick={() => { setMobileNavOpen(false); onLoginClick(); }}>Sign In</span>
                <span className="cursor-pointer hover:text-gold-light" onClick={() => { setMobileNavOpen(false); onTrackOrderClick(); }}>Track Order</span>
                <span className="cursor-pointer hover:text-gold-light" onClick={() => { setMobileNavOpen(false); onAdminClick(); }}>Admin</span>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  );
}

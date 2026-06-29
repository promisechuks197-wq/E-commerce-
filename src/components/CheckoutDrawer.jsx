import { useState } from "react";
import { X, ShoppingBag, Minus, Plus, CreditCard, Landmark, Smartphone, Lock, CheckCircle2, ArrowRight } from "lucide-react";
import SneakerMark from "./SneakerMark";
import StripeProvider from "./StripeProvider";
import StripePaymentForm from "./StripePaymentForm";

const PAYMENT_METHODS = [
  { id: "card", label: "Debit / Credit Card", sub: "Visa, Mastercard, Verve", icon: CreditCard },
  { id: "paypal", label: "PayPal Checkout", sub: "Pay via balance / global card", icon: Landmark },
  { id: "wallet", label: "Apple / Google Pay", sub: "One-tap mobile wallet checkout", icon: Smartphone },
  { id: "transfer", label: "Bank Transfer / USSD", sub: "Paystack & Flutterwave channels", icon: Landmark },
];

export default function CheckoutDrawer({
  isOpen, onClose, cart, updateQty, removeFromCart,
  checkoutStep, setCheckoutStep, selectedPayment, setSelectedPayment,
  currencySymbol, currencyRate, onPlaceOrder, lastOrder, onTrackOrder,
  user, onRequireLogin,
}) {
  const [shippingName, setShippingName] = useState("");
  const [shippingEmail, setShippingEmail] = useState("");
  const [shippingAddress, setShippingAddress] = useState("");
  const [shippingCity, setShippingCity] = useState("");
  const [shippingCountry, setShippingCountry] = useState("Nigeria");
  const [shippingPhone, setShippingPhone] = useState("");
  const [shippingMethod, setShippingMethod] = useState("standard");
  const [formError, setFormError] = useState("");

  if (!isOpen) return null;

  const formatPrice = (usdPrice) => Math.round(usdPrice * currencyRate);
  const subtotal = cart.reduce((sum, item) => sum + item.product.price * item.qty, 0);
  const cartCount = cart.reduce((sum, item) => sum + item.qty, 0);
  const getShippingCostUsd = () => {
    if (cart.length === 0) return 0;
    if (shippingMethod === "express") return 20;
    return subtotal >= 150 ? 0 : 8;
  };
  const shippingCostUsd = getShippingCostUsd();
  const totalCostUsd = subtotal + shippingCostUsd;

  const validateShipping = () => {
    if (!shippingName.trim() || !shippingEmail.trim() || !shippingAddress.trim() || !shippingCity.trim() || !shippingPhone.trim()) {
      setFormError("Please fill in all shipping details.");
      return false;
    }
    setFormError("");
    return true;
  };

  const handleShippingSubmit = (e) => {
    e.preventDefault();
    if (validateShipping()) setCheckoutStep("payment");
  };

  const handleOrderSubmission = () => {
    onPlaceOrder({
      name: shippingName, email: shippingEmail,
      address: `${shippingAddress}, ${shippingCity}, ${shippingCountry}`,
      phone: shippingPhone, method: shippingMethod,
    }, totalCostUsd);
  };

  return (
    <div className="as-overlay" onClick={onClose}>
      <div className="as-drawer" onClick={(e) => e.stopPropagation()}>
        {/* Header */}
        <div className="flex items-center justify-between p-5 border-b border-white/10 select-none text-left">
          <div>
            <h3 className="as-serif text-xl font-medium text-cream">
              {checkoutStep === "cart" && `Your Bag (${cartCount})`}
              {checkoutStep === "shipping" && "Shipping Details"}
              {checkoutStep === "payment" && "Secure Checkout"}
              {checkoutStep === "success" && "Order Confirmed"}
            </h3>
            {checkoutStep !== "success" && (
              <div className="flex items-center gap-1 mt-1 text-[10px] as-mono text-cream/40">
                <span className={checkoutStep === "cart" ? "text-gold-light" : ""}>Bag</span>
                <span>&rarr;</span>
                <span className={checkoutStep === "shipping" ? "text-gold-light" : ""}>Shipping</span>
                <span>&rarr;</span>
                <span className={checkoutStep === "payment" ? "text-gold-light" : ""}>Payment</span>
              </div>
            )}
          </div>
          <button className="as-icon-btn text-cream" onClick={onClose} aria-label="Close"><X size={20} /></button>
        </div>

        <div className="flex-1 overflow-y-auto p-5 text-left">
          {/* CART STEP */}
          {checkoutStep === "cart" && (
            cart.length === 0 ? (
              <div className="text-center mt-20 select-none">
                <ShoppingBag size={48} className="mx-auto mb-4 text-white/10" />
                <p className="font-bold text-cream">Your bag is empty</p>
                <p className="text-xs text-cream/40 mt-1 font-semibold">Ready to find your next pair?</p>
                <button className="btn-outline mt-6 text-xs" onClick={onClose}>Continue Shopping</button>
              </div>
            ) : (
              <div className="flex flex-col gap-4">
                {cart.map((item) => (
                  <div key={item.cartId} className="flex gap-4 pb-4 border-b border-white/5 last:border-b-0">
                    <div className="w-20 h-20 rounded-xl flex items-center justify-center shrink-0 border border-white/10 bg-ink-3 overflow-hidden p-2">
                      {item.product.image ? (
                        <img src={item.product.image} alt={item.product.name} className="w-full h-full object-contain filter drop-shadow(0 4px 6px rgba(0,0,0,0.25))" />
                      ) : (
                        <SneakerMark color={item.product.accent || "var(--gold)"} className="w-14 h-10" />
                      )}
                    </div>
                    <div className="flex-1 flex flex-col justify-between">
                      <div>
                        <span className="as-mono text-[9px] uppercase font-bold text-cream/40">{item.product.brand}</span>
                        <p className="font-bold text-sm text-cream leading-tight">{item.product.name}</p>
                        <p className="text-xs text-cream/40 font-bold mt-0.5">Size {item.size} (US)</p>
                      </div>
                      <div className="flex items-center justify-between mt-2">
                        <div className="flex items-center gap-2 border border-white/10 rounded-full px-2.5 py-0.5 bg-ink-3 select-none">
                          <button onClick={() => updateQty(item.cartId, -1)} className="text-cream/40 hover:text-cream"><Minus size={11} /></button>
                          <span className="text-xs as-mono w-4 text-center font-bold text-cream">{item.qty}</span>
                          <button onClick={() => updateQty(item.cartId, 1)} className="text-cream/40 hover:text-cream"><Plus size={11} /></button>
                        </div>
                        <span className="as-mono text-sm font-bold text-gold-light">{currencySymbol}{formatPrice(item.product.price * item.qty).toLocaleString()}</span>
                      </div>
                    </div>
                    <button className="self-start text-cream/30 hover:text-red-400" onClick={() => removeFromCart(item.cartId)}><X size={16} /></button>
                  </div>
                ))}
              </div>
            )
          )}

          {/* SHIPPING STEP */}
          {checkoutStep === "shipping" && (
            <form onSubmit={handleShippingSubmit} className="space-y-4">
              {formError && <p className="text-xs text-red-400 font-semibold bg-red-500/10 border border-red-500/20 p-2.5 rounded-lg">{formError}</p>}
              <div>
                <label className="block text-[10px] font-bold text-cream/40 uppercase mb-1">Full Name</label>
                <input type="text" placeholder="Your full name" className="as-input text-xs bg-ink-3 border-white/10" value={shippingName} onChange={(e) => setShippingName(e.target.value)} required />
              </div>
              <div>
                <label className="block text-[10px] font-bold text-cream/40 uppercase mb-1">Email</label>
                <input type="email" placeholder="you@email.com" className="as-input text-xs bg-ink-3 border-white/10" value={shippingEmail} onChange={(e) => setShippingEmail(e.target.value)} required />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[10px] font-bold text-cream/40 uppercase mb-1">Phone</label>
                  <input type="tel" placeholder="+234 80 1234 5678" className="as-input text-xs bg-ink-3 border-white/10" value={shippingPhone} onChange={(e) => setShippingPhone(e.target.value)} required />
                </div>
                <div>
                  <label className="block text-[10px] font-bold text-cream/40 uppercase mb-1">Country</label>
                  <select className="as-input text-xs bg-ink-3 border-white/10 py-2.5 px-3" value={shippingCountry} onChange={(e) => setShippingCountry(e.target.value)}>
                    <option value="Nigeria">Nigeria</option>
                    <option value="United Kingdom">United Kingdom</option>
                    <option value="United States">United States</option>
                    <option value="Ghana">Ghana</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-[10px] font-bold text-cream/40 uppercase mb-1">Address</label>
                <input type="text" placeholder="Street address" className="as-input text-xs bg-ink-3 border-white/10" value={shippingAddress} onChange={(e) => setShippingAddress(e.target.value)} required />
              </div>
              <div>
                <label className="block text-[10px] font-bold text-cream/40 uppercase mb-1">City / State</label>
                <input type="text" placeholder="City, State" className="as-input text-xs bg-ink-3 border-white/10" value={shippingCity} onChange={(e) => setShippingCity(e.target.value)} required />
              </div>
              <div className="pt-3 border-t border-white/10">
                <label className="block text-[10px] font-bold text-cream/40 uppercase mb-2">Shipping Option</label>
                <div className="space-y-2 select-none">
                  {[
                    { id: "standard", title: "Standard Shipping", desc: "3-7 business days", cost: subtotal >= 150 ? "FREE" : `${currencySymbol}${formatPrice(8)}` },
                    { id: "express", title: "Express Air Freight", desc: "1-3 business days", cost: `${currencySymbol}${formatPrice(20)}` },
                  ].map((m) => (
                    <button key={m.id} type="button" onClick={() => setShippingMethod(m.id)} className={`flex items-center justify-between p-3 border rounded-xl cursor-pointer hover:border-gold transition-colors w-full text-left bg-transparent ${shippingMethod === m.id ? "border-gold bg-gold/5" : "border-white/10"}`}>
                      <div className="flex items-center gap-2.5">
                        <div className={`as-radio ${shippingMethod === m.id ? "active" : ""}`} />
                        <div>
                          <p className="text-xs font-bold text-cream">{m.title}</p>
                          <p className="text-[10px] text-cream/40 font-semibold">{m.desc}</p>
                        </div>
                      </div>
                      <span className="as-mono text-xs font-bold text-gold-light">{m.cost}</span>
                    </button>
                  ))}
                </div>
              </div>
              <input type="submit" className="hidden" />
            </form>
          )}

          {/* PAYMENT STEP */}
          {checkoutStep === "payment" && (
            <div className="space-y-4">
              <p className="text-xs text-cream/40 font-semibold select-none mb-1">Select your secure payment channel.</p>
              <div className="space-y-2 select-none">
                {PAYMENT_METHODS.map((m) => {
                  const Icon = m.icon;
                  const active = selectedPayment === m.id;
                  return (
                    <button key={m.id} type="button" className={`as-pay-option w-full text-left bg-transparent border-none p-0 cursor-pointer ${active ? "active" : ""}`} onClick={() => setSelectedPayment(m.id)}>
                      <div className={`as-radio ${active ? "active" : ""}`} />
                      <Icon size={18} className="text-gold shrink-0" />
                      <div className="flex-1 text-left">
                        <p className="text-xs font-bold text-cream">{m.label}</p>
                        <p className="text-[10px] text-cream/40 font-semibold">{m.sub}</p>
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Stripe Card Element */}
              {selectedPayment === "card" && (
                <StripeProvider amount={totalCostUsd}>
                  <div className="mt-4 pt-3 border-t border-white/10">
                    <p className="text-[10px] font-bold text-cream/40 uppercase mb-3">Enter Card Details</p>
                    <StripePaymentForm
                      onPaymentSuccess={handleOrderSubmission}
                    />
                  </div>
                </StripeProvider>
              )}

              {selectedPayment !== "card" && (
                <div className="flex items-center gap-2 mt-4 pt-3 border-t border-white/10 text-[10px] text-cream/40 font-semibold select-none">
                  <Lock size={12} className="text-gold" /> PCI DSS Compliant &bull; 256-bit SSL secured
                </div>
              )}
            </div>
          )}

          {/* SUCCESS STEP */}
          {checkoutStep === "success" && lastOrder && (
            <div className="text-center py-10 select-none">
              <CheckCircle2 size={56} className="text-gold mx-auto mb-4" />
              <h4 className="as-serif text-2xl font-medium text-cream">Order Confirmed</h4>
              <p className="text-xs text-cream/40 mt-2 font-semibold">Payment processed. Confirmation sent to your email.</p>
              <div className="mt-6 inline-block bg-ink-3 border border-white/10 rounded-xl px-5 py-3 text-center">
                <span className="block text-[9px] uppercase font-bold text-cream/40 tracking-wider">Tracking Order ID</span>
                <span className="as-mono font-bold text-base text-gold-light mt-1 block select-all">{lastOrder.id}</span>
              </div>
              <div className="mt-4 text-xs font-bold text-cream">
                Total: <span className="as-mono text-gold-light">{currencySymbol}{formatPrice(lastOrder.total).toLocaleString()}</span>
              </div>
              <div className="mt-10 space-y-3">
                <button className="btn-gold justify-center w-full" onClick={() => onTrackOrder(lastOrder.id)}>
                  Track Order <ArrowRight size={14} />
                </button>
                <button className="btn-outline justify-center w-full text-xs" onClick={onClose}>Continue Shopping</button>
              </div>
            </div>
          )}
        </div>

        {/* Bottom Bar */}
        {checkoutStep !== "success" && cart.length > 0 && (
          <div className="p-5 border-t border-white/10 bg-ink-3 select-none">
            <div className="space-y-1.5 mb-4 text-xs font-bold">
              <div className="flex justify-between items-center text-cream/50">
                <span>Subtotal ({cartCount} pairs)</span>
                <span className="as-mono text-cream">{currencySymbol}{formatPrice(subtotal).toLocaleString()}</span>
              </div>
              <div className="flex justify-between items-center text-cream/50">
                <span>Shipping</span>
                <span className="as-mono text-cream">{shippingCostUsd === 0 ? "FREE" : `${currencySymbol}${formatPrice(shippingCostUsd).toLocaleString()}`}</span>
              </div>
              <div className="flex justify-between items-center text-cream text-sm border-t border-white/10 pt-2.5">
                <span className="font-extrabold">Total</span>
                <span className="as-mono font-bold text-gold-light">{currencySymbol}{formatPrice(totalCostUsd).toLocaleString()}</span>
              </div>
            </div>
            {checkoutStep === "cart" && (
              <button className="btn-gold justify-center w-full py-3.5" onClick={() => {
                if (!user) { onRequireLogin(); return; }
                setCheckoutStep("shipping");
              }}>Proceed to Shipping</button>
            )}
            {checkoutStep === "shipping" && (
              <div className="flex gap-3">
                <button className="btn-outline flex-1 justify-center text-xs" onClick={() => setCheckoutStep("cart")}>Back</button>
                <button className="btn-gold flex-1 justify-center" onClick={() => { if (validateShipping()) setCheckoutStep("payment"); }}>Proceed to Payment</button>
              </div>
            )}
            {checkoutStep === "payment" && selectedPayment !== "card" && (
              <div className="flex gap-3">
                <button className="btn-outline flex-1 justify-center text-xs" onClick={() => setCheckoutStep("shipping")}>Back</button>
                <button className="btn-gold flex-1 justify-center" onClick={handleOrderSubmission}>Place Order</button>
              </div>
            )}
            {checkoutStep === "payment" && selectedPayment === "card" && (
              <button className="btn-outline justify-center w-full text-xs" onClick={() => setCheckoutStep("shipping")}>Back to Shipping</button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

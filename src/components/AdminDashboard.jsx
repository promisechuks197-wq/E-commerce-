import React, { useState } from "react";
import { Package, Edit3, Save, X, DollarSign, BarChart3 } from "lucide-react";

export default function AdminDashboard({ orders, onUpdateOrderStatus, products, onUpdateProductDetails, reviewsDatabase, currencySymbol, currencyRate }) {
  const [activeTab, setActiveTab] = useState("orders");
  const [editingProductId, setEditingProductId] = useState(null);
  const [editPrice, setEditPrice] = useState("");
  const [editWasPrice, setEditWasPrice] = useState("");
  const [editBadge, setEditBadge] = useState("");
  const [editBlurb, setEditBlurb] = useState("");

  const formatPrice = (usdPrice) => Math.round(usdPrice * currencyRate);
  const totalRevenueUsd = orders.reduce((sum, o) => sum + o.total, 0);
  const averageOrderValueUsd = orders.length > 0 ? totalRevenueUsd / orders.length : 0;

  const handleEditClick = (p) => {
    setEditingProductId(p.id);
    setEditPrice(p.price);
    setEditWasPrice(p.was || "");
    setEditBadge(p.badge || "");
    setEditBlurb(p.blurb || "");
  };

  const handleSaveProduct = (productId) => {
    const parsedPrice = parseFloat(editPrice);
    if (isNaN(parsedPrice)) { alert("Please enter a valid price."); return; }
    onUpdateProductDetails(productId, {
      price: parsedPrice,
      was: editWasPrice === "" ? null : parseFloat(editWasPrice),
      badge: editBadge || null,
      blurb: editBlurb,
    });
    setEditingProductId(null);
  };

  return (
    <section className="px-5 lg:px-12 py-12 lg:py-16 max-w-6xl mx-auto text-left select-none">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <h2 className="as-serif text-3xl font-medium text-cream">Admin Portal</h2>
          <p className="text-xs text-cream/40 mt-1 font-semibold uppercase tracking-wider">Monitor financials, dispatch orders, edit inventory</p>
        </div>
        <div className="flex bg-ink-2 p-1 border border-white/10 rounded-xl text-xs font-bold text-cream/50">
          {["orders", "inventory", "metrics"].map((tab) => (
            <button key={tab} onClick={() => setActiveTab(tab)} className={`px-4 py-2 rounded-lg transition-colors ${activeTab === tab ? "bg-gold text-ink" : "hover:text-cream"}`}>
              {tab === "orders" && `Orders (${orders.length})`}
              {tab === "inventory" && "Inventory"}
              {tab === "metrics" && "Analytics"}
            </button>
          ))}
        </div>
      </div>

      {/* ORDERS TAB */}
      {activeTab === "orders" && (
        <div className="bg-ink-2 border border-white/10 rounded-2xl overflow-hidden">
          <div className="p-5 border-b border-white/5 bg-ink-3">
            <h3 className="font-bold text-sm text-cream uppercase tracking-wider">Placed Orders</h3>
          </div>
          {orders.length === 0 ? (
            <div className="text-center py-16 text-cream/30 text-xs font-semibold">
              <Package size={32} className="mx-auto mb-2 text-white/10" /> No orders yet.
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-xs text-left">
                <thead className="bg-ink-3 border-b border-white/5 uppercase text-[9px] font-bold text-cream/40">
                  <tr>
                    <th className="p-4">Order ID</th>
                    <th className="p-4">Customer</th>
                    <th className="p-4">Item</th>
                    <th className="p-4">Total</th>
                    <th className="p-4">Date</th>
                    <th className="p-4">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5 font-semibold text-cream">
                  {orders.map((o) => (
                    <tr key={o.id} className="hover:bg-white/5 transition-colors">
                      <td className="p-4 as-mono text-gold-light font-bold">{o.id}</td>
                      <td className="p-4">
                        <div className="font-bold">{o.shipping.name}</div>
                        <div className="text-[10px] text-cream/40 mt-0.5">{o.shipping.email}</div>
                      </td>
                      <td className="p-4 font-bold truncate max-w-[180px]">{o.items[0]?.product.brand} {o.items[0]?.product.name}</td>
                      <td className="p-4 as-mono">{currencySymbol}{formatPrice(o.total).toLocaleString()}</td>
                      <td className="p-4 text-cream/40">{o.date}</td>
                      <td className="p-4">
                        <select value={o.status} onChange={(e) => onUpdateOrderStatus(o.id, e.target.value)} className="bg-ink-3 border border-white/10 rounded-full px-3 py-1 font-bold text-cream cursor-pointer focus:border-gold outline-none">
                          <option value="placed">Placed</option>
                          <option value="processing">Authenticated</option>
                          <option value="shipped">Shipped</option>
                          <option value="delivered">Delivered</option>
                        </select>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}

      {/* INVENTORY TAB */}
      {activeTab === "inventory" && (
        <div className="bg-ink-2 border border-white/10 rounded-2xl overflow-hidden">
          <div className="p-5 border-b border-white/5 bg-ink-3">
            <h3 className="font-bold text-sm text-cream uppercase tracking-wider">Catalog Configurations</h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-xs text-left">
              <thead className="bg-ink-3 border-b border-white/5 uppercase text-[9px] font-bold text-cream/40">
                <tr>
                  <th className="p-4">Product</th>
                  <th className="p-4">Price</th>
                  <th className="p-4">Was</th>
                  <th className="p-4">Badge</th>
                  <th className="p-4">Description</th>
                  <th className="p-4 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5 font-semibold text-cream">
                {products.map((p) => {
                  const isEditing = editingProductId === p.id;
                  return (
                    <tr key={p.id} className="hover:bg-white/5 transition-colors">
                      <td className="p-4 flex items-center gap-3">
                        <div className="w-10 h-10 rounded border border-white/10 bg-ink-3 flex items-center justify-center shrink-0">
                          <span className="text-[10px] text-cream/40 font-mono">{p.brand[0]}</span>
                        </div>
                        <div>
                          <div className="font-bold text-sm">{p.name}</div>
                          <div className="text-[10px] text-cream/40 mt-0.5">{p.brand}</div>
                        </div>
                      </td>
                      <td className="p-4">
                        {isEditing ? (
                          <div className="flex items-center border border-white/10 rounded-lg bg-ink-3 px-2 py-1 max-w-[80px]">
                            <span className="text-cream/40 font-bold mr-1">$</span>
                            <input type="number" className="w-full outline-none font-bold bg-transparent border-none p-0 text-xs text-cream" value={editPrice} onChange={(e) => setEditPrice(e.target.value)} />
                          </div>
                        ) : <span className="as-mono font-bold">${p.price}</span>}
                      </td>
                      <td className="p-4">
                        {isEditing ? (
                          <div className="flex items-center border border-white/10 rounded-lg bg-ink-3 px-2 py-1 max-w-[80px]">
                            <span className="text-cream/40 font-bold mr-1">$</span>
                            <input type="number" placeholder="None" className="w-full outline-none font-bold bg-transparent border-none p-0 text-xs text-cream" value={editWasPrice} onChange={(e) => setEditWasPrice(e.target.value)} />
                          </div>
                        ) : <span className="as-mono font-bold text-cream/40">{p.was ? `$${p.was}` : "None"}</span>}
                      </td>
                      <td className="p-4">
                        {isEditing ? (
                          <select value={editBadge} onChange={(e) => setEditBadge(e.target.value)} className="bg-ink-3 border border-white/10 rounded-lg p-1 text-xs text-cream">
                            <option value="">No Badge</option>
                            <option value="Best Seller">Best Seller</option>
                            <option value="New Arrival">New Arrival</option>
                            <option value="Limited">Limited</option>
                            <option value="Restocked">Restocked</option>
                            <option value="Sale">Sale</option>
                          </select>
                        ) : p.badge ? <span className="as-badge as-mono text-[9px]">{p.badge}</span> : <span className="text-cream/30 text-[10px]">None</span>}
                      </td>
                      <td className="p-4 max-w-xs">
                        {isEditing ? (
                          <textarea className="w-full outline-none border border-white/10 rounded-lg bg-ink-3 p-2 text-xs text-cream resize-y font-semibold" value={editBlurb} onChange={(e) => setEditBlurb(e.target.value)} />
                        ) : <p className="truncate text-cream/40 font-medium text-[11px]">{p.blurb || "No description"}</p>}
                      </td>
                      <td className="p-4 text-right">
                        {isEditing ? (
                          <div className="flex items-center justify-end gap-1.5">
                            <button onClick={() => handleSaveProduct(p.id)} className="p-1.5 rounded-lg bg-green-500/10 text-green-400 hover:bg-green-500/20 border border-green-500/20"><Save size={14} /></button>
                            <button onClick={() => setEditingProductId(null)} className="p-1.5 rounded-lg bg-red-500/10 text-red-400 hover:bg-red-500/20 border border-red-500/20"><X size={14} /></button>
                          </div>
                        ) : (
                          <button onClick={() => handleEditClick(p)} className="p-1.5 rounded-lg hover:bg-white/5 text-cream/40 hover:text-cream"><Edit3 size={14} /></button>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* METRICS TAB */}
      {activeTab === "metrics" && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {[
              { icon: DollarSign, label: "Gross Revenue", val: `${currencySymbol}${formatPrice(totalRevenueUsd).toLocaleString()}` },
              { icon: BarChart3, label: "Average Order", val: `${currencySymbol}${formatPrice(averageOrderValueUsd).toLocaleString()}` },
              { icon: Package, label: "Total Orders", val: `${orders.length} orders` },
            ].map(({ icon: Icon, label, val }) => (
              <div key={label} className="bg-ink-3 border border-white/10 rounded-2xl p-5 flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-ink-2 border border-white/10 flex items-center justify-center shrink-0">
                  <Icon size={20} className="text-gold" />
                </div>
                <div>
                  <span className="block text-[9px] uppercase font-bold text-cream/40 tracking-wider">{label}</span>
                  <span className="as-mono font-bold text-xl text-cream mt-0.5 block">{val}</span>
                </div>
              </div>
            ))}
          </div>

          <div className="bg-ink-2 border border-white/10 rounded-2xl overflow-hidden">
            <div className="p-5 border-b border-white/5 bg-ink-3">
              <h3 className="font-bold text-sm text-cream uppercase tracking-wider">Customer Reviews</h3>
            </div>
            <div className="p-6 divide-y divide-white/5 max-h-80 overflow-y-auto">
              {Object.keys(reviewsDatabase).length === 0 ? (
                <p className="text-center py-6 text-cream/30 text-xs font-semibold">No feedback records.</p>
              ) : (
                products.map((p) => {
                  const productReviews = reviewsDatabase[p.id] || [];
                  if (productReviews.length === 0) return null;
                  return (
                    <div key={p.id} className="py-4 first:pt-0 last:pb-0">
                      <h4 className="font-bold text-xs text-cream uppercase tracking-wider mb-2">{p.brand} {p.name}</h4>
                      <div className="space-y-2">
                        {productReviews.map((r) => (
                          <div key={r.id} className="bg-ink-3 p-3 rounded-lg border border-white/10 text-xs font-semibold">
                            <div className="flex justify-between items-center text-[10px] text-cream/40">
                              <span>{r.name} &bull; {r.date}</span>
                              <span className="text-gold font-bold">★ {r.rating}/5</span>
                            </div>
                            <p className="text-cream/60 mt-1.5 font-medium">{r.comment}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

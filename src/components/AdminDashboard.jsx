import { useState } from "react";
import { Package, Edit3, Save, X, DollarSign, BarChart3, Trash2, Plus } from "lucide-react";

const BRANDS = ["Nike", "Adidas", "New Balance", "Puma", "Converse", "Vans"];
const BADGES = ["Best Seller", "New Arrival", "Limited", "Restocked", "Sale"];

const emptyProduct = {
  brand: "Nike",
  name: "",
  price: "",
  was: "",
  badge: "",
  blurb: "",
  sizes: "7, 8, 9, 10, 11",
  accent: "#c9a227",
  rating: 4.5,
  reviews: 0,
};

export default function AdminDashboard({ orders, onUpdateOrderStatus, products, onUpdateProductDetails, onRemoveProduct, onAddProduct, reviewsDatabase, currencySymbol, currencyRate }) {
  const [activeTab, setActiveTab] = useState("orders");
  const [editingProductId, setEditingProductId] = useState(null);
  const [editFields, setEditFields] = useState({});
  const [showAddForm, setShowAddForm] = useState(false);
  const [newProduct, setNewProduct] = useState({ ...emptyProduct });
  const [confirmDelete, setConfirmDelete] = useState(null);

  const formatPrice = (usdPrice) => Math.round(usdPrice * currencyRate);
  const totalRevenueUsd = orders.reduce((sum, o) => sum + o.total, 0);
  const averageOrderValueUsd = orders.length > 0 ? totalRevenueUsd / orders.length : 0;

  const handleEditClick = (p) => {
    setEditingProductId(p.id);
    setEditFields({
      name: p.name,
      brand: p.brand,
      price: p.price,
      was: p.was || "",
      badge: p.badge || "",
      blurb: p.blurb || "",
      sizes: (p.sizes || []).join(", "),
      accent: p.accent || "#c9a227",
    });
  };

  const handleSaveProduct = (productId) => {
    const parsedPrice = parseFloat(editFields.price);
    if (isNaN(parsedPrice) || parsedPrice <= 0) { alert("Please enter a valid price."); return; }
    if (!editFields.name.trim()) { alert("Product name is required."); return; }
    onUpdateProductDetails(productId, {
      name: editFields.name.trim(),
      brand: editFields.brand,
      price: parsedPrice,
      was: editFields.was === "" ? null : parseFloat(editFields.was),
      badge: editFields.badge || null,
      blurb: editFields.blurb,
      sizes: editFields.sizes.split(",").map((s) => parseInt(s.trim())).filter((n) => !isNaN(n)),
      accent: editFields.accent,
    });
    setEditingProductId(null);
  };

  const handleAddNewProduct = () => {
    const parsedPrice = parseFloat(newProduct.price);
    if (isNaN(parsedPrice) || parsedPrice <= 0) { alert("Please enter a valid price."); return; }
    if (!newProduct.name.trim()) { alert("Product name is required."); return; }
    onAddProduct({
      brand: newProduct.brand,
      name: newProduct.name.trim(),
      price: parsedPrice,
      was: newProduct.was === "" ? null : parseFloat(newProduct.was),
      badge: newProduct.badge || null,
      blurb: newProduct.blurb,
      sizes: newProduct.sizes.split(",").map((s) => parseInt(s.trim())).filter((n) => !isNaN(n)),
      accent: newProduct.accent,
      rating: parseFloat(newProduct.rating) || 4.5,
      reviews: parseInt(newProduct.reviews) || 0,
    });
    setNewProduct({ ...emptyProduct });
    setShowAddForm(false);
  };

  const handleConfirmRemove = (p) => {
    setConfirmDelete(p);
  };

  const handleDoRemove = () => {
    if (confirmDelete) {
      onRemoveProduct(confirmDelete.id);
      setConfirmDelete(null);
    }
  };

  return (
    <section className="px-5 lg:px-12 py-12 lg:py-16 max-w-6xl mx-auto text-left select-none">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <h2 className="as-serif text-3xl font-medium text-cream">Admin Portal</h2>
          <p className="text-xs text-cream/40 mt-1 font-semibold uppercase tracking-wider">Monitor financials, dispatch orders, manage inventory</p>
        </div>
        <div className="flex bg-ink-2 p-1 border border-white/10 rounded-xl text-xs font-bold text-cream/50">
          {["orders", "inventory", "metrics"].map((tab) => (
            <button key={tab} onClick={() => setActiveTab(tab)} className={`px-4 py-2 rounded-lg transition-colors ${activeTab === tab ? "bg-gold text-ink" : "hover:text-cream"}`}>
              {tab === "orders" && `Orders (${orders.length})`}
              {tab === "inventory" && `Inventory (${products.length})`}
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
        <div className="space-y-6">
          {/* Add Product Button / Form */}
          <div className="bg-ink-2 border border-white/10 rounded-2xl overflow-hidden">
            <div className="p-5 border-b border-white/5 bg-ink-3 flex items-center justify-between">
              <h3 className="font-bold text-sm text-cream uppercase tracking-wider">Catalog Configurations</h3>
              <button
                onClick={() => setShowAddForm(!showAddForm)}
                className="flex items-center gap-1.5 bg-gold text-ink px-4 py-2 rounded-lg text-xs font-bold hover:opacity-85 transition-opacity"
              >
                <Plus size={14} />
                Add Product
              </button>
            </div>

            {/* Add Product Form */}
            {showAddForm && (
              <div className="p-6 border-b border-white/5 bg-ink-3/50">
                <h4 className="font-bold text-sm text-gold-light mb-4 uppercase tracking-wider">New Product</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-[10px] font-bold text-cream/40 uppercase mb-1">Brand</label>
                    <select value={newProduct.brand} onChange={(e) => setNewProduct({ ...newProduct, brand: e.target.value })} className="w-full bg-ink-2 border border-white/10 rounded-lg p-2.5 text-xs text-cream font-semibold">
                      {BRANDS.map((b) => <option key={b} value={b}>{b}</option>)}
                    </select>
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-cream/40 uppercase mb-1">Name *</label>
                    <input type="text" value={newProduct.name} onChange={(e) => setNewProduct({ ...newProduct, name: e.target.value })} placeholder="e.g. Air Force 1 '07" className="w-full bg-ink-2 border border-white/10 rounded-lg p-2.5 text-xs text-cream font-semibold outline-none focus:border-gold" />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-cream/40 uppercase mb-1">Price ($) *</label>
                    <input type="number" value={newProduct.price} onChange={(e) => setNewProduct({ ...newProduct, price: e.target.value })} placeholder="130" className="w-full bg-ink-2 border border-white/10 rounded-lg p-2.5 text-xs text-cream font-semibold outline-none focus:border-gold" />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-cream/40 uppercase mb-1">Was Price ($)</label>
                    <input type="number" value={newProduct.was} onChange={(e) => setNewProduct({ ...newProduct, was: e.target.value })} placeholder="Optional" className="w-full bg-ink-2 border border-white/10 rounded-lg p-2.5 text-xs text-cream font-semibold outline-none focus:border-gold" />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-cream/40 uppercase mb-1">Badge</label>
                    <select value={newProduct.badge} onChange={(e) => setNewProduct({ ...newProduct, badge: e.target.value })} className="w-full bg-ink-2 border border-white/10 rounded-lg p-2.5 text-xs text-cream font-semibold">
                      <option value="">No Badge</option>
                      {BADGES.map((b) => <option key={b} value={b}>{b}</option>)}
                    </select>
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-cream/40 uppercase mb-1">Sizes (comma separated)</label>
                    <input type="text" value={newProduct.sizes} onChange={(e) => setNewProduct({ ...newProduct, sizes: e.target.value })} placeholder="7, 8, 9, 10, 11" className="w-full bg-ink-2 border border-white/10 rounded-lg p-2.5 text-xs text-cream font-semibold outline-none focus:border-gold" />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-cream/40 uppercase mb-1">Rating</label>
                    <input type="number" step="0.1" min="0" max="5" value={newProduct.rating} onChange={(e) => setNewProduct({ ...newProduct, rating: e.target.value })} className="w-full bg-ink-2 border border-white/10 rounded-lg p-2.5 text-xs text-cream font-semibold outline-none focus:border-gold" />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-cream/40 uppercase mb-1">Accent Color</label>
                    <div className="flex items-center gap-2">
                      <input type="color" value={newProduct.accent} onChange={(e) => setNewProduct({ ...newProduct, accent: e.target.value })} className="w-10 h-10 rounded border border-white/10 cursor-pointer bg-transparent" />
                      <input type="text" value={newProduct.accent} onChange={(e) => setNewProduct({ ...newProduct, accent: e.target.value })} className="flex-1 bg-ink-2 border border-white/10 rounded-lg p-2.5 text-xs text-cream font-semibold outline-none focus:border-gold font-mono" />
                    </div>
                  </div>
                  <div className="sm:col-span-2 lg:col-span-1">
                    <label className="block text-[10px] font-bold text-cream/40 uppercase mb-1">Description</label>
                    <input type="text" value={newProduct.blurb} onChange={(e) => setNewProduct({ ...newProduct, blurb: e.target.value })} placeholder="Short product description" className="w-full bg-ink-2 border border-white/10 rounded-lg p-2.5 text-xs text-cream font-semibold outline-none focus:border-gold" />
                  </div>
                </div>
                <div className="flex items-center gap-3 mt-5">
                  <button onClick={handleAddNewProduct} className="flex items-center gap-1.5 bg-green-500 text-white px-5 py-2.5 rounded-lg text-xs font-bold hover:opacity-85 transition-opacity">
                    <Save size={14} /> Save Product
                  </button>
                  <button onClick={() => setShowAddForm(false)} className="flex items-center gap-1.5 bg-ink-3 border border-white/10 text-cream/60 px-5 py-2.5 rounded-lg text-xs font-bold hover:text-cream transition-colors">
                    <X size={14} /> Cancel
                  </button>
                </div>
              </div>
            )}

            {/* Products Table */}
            <div className="overflow-x-auto">
              <table className="w-full text-xs text-left">
                <thead className="bg-ink-3 border-b border-white/5 uppercase text-[9px] font-bold text-cream/40">
                  <tr>
                    <th className="p-4">Product</th>
                    <th className="p-4">Brand</th>
                    <th className="p-4">Price</th>
                    <th className="p-4">Was</th>
                    <th className="p-4">Badge</th>
                    <th className="p-4">Sizes</th>
                    <th className="p-4">Description</th>
                    <th className="p-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5 font-semibold text-cream">
                  {products.map((p) => {
                    const isEditing = editingProductId === p.id;
                    return (
                      <tr key={p.id} className="hover:bg-white/5 transition-colors">
                        <td className="p-4">
                          {isEditing ? (
                            <input type="text" value={editFields.name} onChange={(e) => setEditFields({ ...editFields, name: e.target.value })} className="w-full bg-ink-3 border border-white/10 rounded-lg p-1.5 text-xs text-cream font-bold outline-none focus:border-gold" />
                          ) : (
                            <div className="flex items-center gap-3">
                              <div className="w-10 h-10 rounded border border-white/10 bg-ink-3 flex items-center justify-center shrink-0">
                                <span className="text-[10px] text-cream/40 font-mono">{p.brand?.[0] || "?"}</span>
                              </div>
                              <div className="font-bold text-sm">{p.name}</div>
                            </div>
                          )}
                        </td>
                        <td className="p-4">
                          {isEditing ? (
                            <select value={editFields.brand} onChange={(e) => setEditFields({ ...editFields, brand: e.target.value })} className="bg-ink-3 border border-white/10 rounded-lg p-1.5 text-xs text-cream font-semibold">
                              {BRANDS.map((b) => <option key={b} value={b}>{b}</option>)}
                            </select>
                          ) : <span className="text-cream/50">{p.brand}</span>}
                        </td>
                        <td className="p-4">
                          {isEditing ? (
                            <div className="flex items-center border border-white/10 rounded-lg bg-ink-3 px-2 py-1 max-w-[80px]">
                              <span className="text-cream/40 font-bold mr-1">$</span>
                              <input type="number" className="w-full outline-none font-bold bg-transparent border-none p-0 text-xs text-cream" value={editFields.price} onChange={(e) => setEditFields({ ...editFields, price: e.target.value })} />
                            </div>
                          ) : <span className="as-mono font-bold">${p.price}</span>}
                        </td>
                        <td className="p-4">
                          {isEditing ? (
                            <div className="flex items-center border border-white/10 rounded-lg bg-ink-3 px-2 py-1 max-w-[80px]">
                              <span className="text-cream/40 font-bold mr-1">$</span>
                              <input type="number" placeholder="None" className="w-full outline-none font-bold bg-transparent border-none p-0 text-xs text-cream" value={editFields.was} onChange={(e) => setEditFields({ ...editFields, was: e.target.value })} />
                            </div>
                          ) : <span className="as-mono font-bold text-cream/40">{p.was ? `$${p.was}` : "None"}</span>}
                        </td>
                        <td className="p-4">
                          {isEditing ? (
                            <select value={editFields.badge} onChange={(e) => setEditFields({ ...editFields, badge: e.target.value })} className="bg-ink-3 border border-white/10 rounded-lg p-1.5 text-xs text-cream">
                              <option value="">No Badge</option>
                              {BADGES.map((b) => <option key={b} value={b}>{b}</option>)}
                            </select>
                          ) : p.badge ? <span className="as-badge as-mono text-[9px]">{p.badge}</span> : <span className="text-cream/30 text-[10px]">None</span>}
                        </td>
                        <td className="p-4">
                          {isEditing ? (
                            <input type="text" value={editFields.sizes} onChange={(e) => setEditFields({ ...editFields, sizes: e.target.value })} className="w-full bg-ink-3 border border-white/10 rounded-lg p-1.5 text-xs text-cream font-semibold outline-none focus:border-gold max-w-[120px]" />
                          ) : <span className="text-cream/50 text-[11px]">{(p.sizes || []).join(", ")}</span>}
                        </td>
                        <td className="p-4 max-w-xs">
                          {isEditing ? (
                            <input type="text" value={editFields.blurb} onChange={(e) => setEditFields({ ...editFields, blurb: e.target.value })} className="w-full outline-none border border-white/10 rounded-lg bg-ink-3 p-1.5 text-xs text-cream font-semibold" />
                          ) : <p className="truncate text-cream/40 font-medium text-[11px] max-w-[160px]">{p.blurb || "No description"}</p>}
                        </td>
                        <td className="p-4 text-right">
                          {isEditing ? (
                            <div className="flex items-center justify-end gap-1.5">
                              <button onClick={() => handleSaveProduct(p.id)} className="p-1.5 rounded-lg bg-green-500/10 text-green-400 hover:bg-green-500/20 border border-green-500/20" title="Save"><Save size={14} /></button>
                              <button onClick={() => setEditingProductId(null)} className="p-1.5 rounded-lg bg-red-500/10 text-red-400 hover:bg-red-500/20 border border-red-500/20" title="Cancel"><X size={14} /></button>
                            </div>
                          ) : (
                            <div className="flex items-center justify-end gap-1.5">
                              <button onClick={() => handleEditClick(p)} className="p-1.5 rounded-lg hover:bg-white/5 text-cream/40 hover:text-cream" title="Edit"><Edit3 size={14} /></button>
                              <button onClick={() => handleConfirmRemove(p)} className="p-1.5 rounded-lg hover:bg-red-500/10 text-cream/40 hover:text-red-400" title="Remove"><Trash2 size={14} /></button>
                            </div>
                          )}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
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

      {/* DELETE CONFIRMATION MODAL */}
      {confirmDelete && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-5">
          <div className="bg-ink-2 border border-white/10 rounded-2xl p-6 max-w-sm w-full shadow-2xl">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-red-500/10 border border-red-500/20 flex items-center justify-center">
                <Trash2 size={18} className="text-red-400" />
              </div>
              <div>
                <h3 className="font-bold text-sm text-cream">Remove Product</h3>
                <p className="text-[11px] text-cream/40 mt-0.5">This action cannot be undone.</p>
              </div>
            </div>
            <p className="text-xs text-cream/60 font-semibold mb-5">
              Are you sure you want to remove <span className="text-cream font-bold">{confirmDelete.brand} {confirmDelete.name}</span> from your catalog?
            </p>
            <div className="flex items-center gap-3 justify-end">
              <button onClick={() => setConfirmDelete(null)} className="px-4 py-2 rounded-lg bg-ink-3 border border-white/10 text-xs font-bold text-cream/60 hover:text-cream transition-colors">
                Cancel
              </button>
              <button onClick={handleDoRemove} className="px-4 py-2 rounded-lg bg-red-500 text-white text-xs font-bold hover:opacity-85 transition-opacity">
                Remove
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

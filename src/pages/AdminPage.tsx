import React, { useState, useEffect } from 'react';
import {
  LayoutDashboard,
  Package,
  ShoppingBag,
  TrendingUp,
  Plus,
  Trash2,
  Edit,
  CheckCircle2,
  Clock,
  Truck,
  X,
  Search,
  Lock,
  RefreshCw
} from 'lucide-react';
import { calculatePricePerLitre, formatTzs } from '../data/initialData';
import { AdminAnalytics, CategoryType, Order, Product, ProductVariant } from '../types';

interface AdminPageProps {
  products: Product[];
  onRefreshProducts: () => void;
}

export const AdminPage: React.FC<AdminPageProps> = ({ products, onRefreshProducts }) => {
  const [adminTab, setAdminTab] = useState<'analytics' | 'orders' | 'products'>('analytics');
  const [analytics, setAnalytics] = useState<AdminAnalytics | null>(null);
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(false);
  const [statusFilter, setStatusFilter] = useState('all');

  // New Product Modal State
  const [showAddModal, setShowAddModal] = useState(false);
  const [newProductName, setNewProductName] = useState('');
  const [newProductCategory, setNewProductCategory] = useState<CategoryType>('hand_soap');
  const [newProductScent, setNewProductScent] = useState('');
  const [newProductTagline, setNewProductTagline] = useState('');
  const [newProductDesc, setNewProductDesc] = useState('');
  const [newProductIngredients, setNewProductIngredients] = useState('');
  const [newProductImage, setNewProductImage] = useState('');

  // Variants state for new product
  const [newVariants, setNewVariants] = useState<{ volumeMl: number; priceTzs: number; stockQuantity: number }[]>([
    { volumeMl: 250, priceTzs: 6000, stockQuantity: 50 },
    { volumeMl: 500, priceTzs: 10000, stockQuantity: 50 },
    { volumeMl: 1000, priceTzs: 17000, stockQuantity: 30 },
    { volumeMl: 5000, priceTzs: 65000, stockQuantity: 15 },
  ]);

  const fetchAnalytics = async () => {
    try {
      const res = await fetch('/api/admin/analytics');
      if (res.ok) {
        const data = await res.json();
        setAnalytics(data);
      }
    } catch {
      // ignore
    }
  };

  const fetchOrders = async () => {
    setLoading(true);
    try {
      const res = await fetch(`/api/orders?status=${statusFilter}`);
      if (res.ok) {
        const data = await res.json();
        setOrders(data);
      }
    } catch {
      // ignore
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAnalytics();
    fetchOrders();
  }, [statusFilter]);

  const handleUpdateOrderStatus = async (orderId: string, orderStatus: string, paymentStatus?: string) => {
    try {
      const res = await fetch(`/api/orders/${orderId}/status`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ orderStatus, paymentStatus }),
      });
      if (res.ok) {
        fetchOrders();
        fetchAnalytics();
      }
    } catch {
      // ignore
    }
  };

  const handleCreateProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newProductName.trim()) return;

    try {
      const res = await fetch('/api/products', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: newProductName,
          category: newProductCategory,
          scent: newProductScent || 'Lemongrass & Natural Oils',
          tagline: newProductTagline || 'Gentle natural liquid soap formula.',
          description: newProductDesc || 'Handcrafted in Dar es Salaam with local Tanzanian botanicals.',
          ingredients: newProductIngredients ? newProductIngredients.split(',').map((s) => s.trim()) : ['Coconut Oil', 'Water', 'Glycerin'],
          mainImage: newProductImage || 'https://images.unsplash.com/photo-1607006344380-b6775a0824a7?q=80&w=800&auto=format&fit=crop',
          variants: newVariants,
        }),
      });

      if (res.ok) {
        setShowAddModal(false);
        setNewProductName('');
        onRefreshProducts();
        fetchAnalytics();
      }
    } catch {
      // ignore
    }
  };

  const handleDeleteProduct = async (id: string) => {
    if (!confirm('Are you sure you want to delete this liquid soap product?')) return;
    try {
      const res = await fetch(`/api/products/${id}`, { method: 'DELETE' });
      if (res.ok) {
        onRefreshProducts();
        fetchAnalytics();
      }
    } catch {
      // ignore
    }
  };

  return (
    <div className="py-10 bg-[#F5F5F0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-[#E9E9E0]">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#D97757] text-white text-xs font-bold mb-1 font-sans">
              <Lock className="w-3.5 h-3.5" />
              <span>Admin Control Portal</span>
            </div>
            <h1 className="font-serif text-3xl font-bold text-[#2D2D2A]">
              Store Operations Dashboard
            </h1>
            <p className="text-xs text-[#2D2D2A]/70 font-sans">
              Manage liquid soap inventory, stock per bottle size, orders, and sales analytics.
            </p>
          </div>

          {/* Tab Navigation */}
          <div className="flex items-center gap-2 bg-[#E9E9E0]/80 p-1.5 rounded-2xl border border-[#E9E9E0] font-sans">
            <button
              onClick={() => setAdminTab('analytics')}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 ${
                adminTab === 'analytics' ? 'bg-[#5A5A40] text-white shadow' : 'text-[#2D2D2A]/80 hover:bg-[#E0E7E1]'
              }`}
            >
              <TrendingUp className="w-4 h-4" />
              <span>Analytics</span>
            </button>

            <button
              onClick={() => setAdminTab('orders')}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 ${
                adminTab === 'orders' ? 'bg-[#5A5A40] text-white shadow' : 'text-[#2D2D2A]/80 hover:bg-[#E0E7E1]'
              }`}
            >
              <ShoppingBag className="w-4 h-4" />
              <span>Orders ({orders.length})</span>
            </button>

            <button
              onClick={() => setAdminTab('products')}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 ${
                adminTab === 'products' ? 'bg-[#5A5A40] text-white shadow' : 'text-[#2D2D2A]/80 hover:bg-[#E0E7E1]'
              }`}
            >
              <Package className="w-4 h-4" />
              <span>Products ({products.length})</span>
            </button>
          </div>
        </div>

        {/* TAB 1: ANALYTICS */}
        {adminTab === 'analytics' && analytics && (
          <div className="space-y-8 font-sans">
            
            {/* KPI Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="p-6 bg-white rounded-2xl border border-[#E9E9E0] shadow-sm">
                <span className="text-xs text-[#2D2D2A]/60 font-semibold block uppercase">Total Sales Revenue</span>
                <span className="font-serif text-2xl font-bold text-[#5A5A40] block mt-1">
                  {formatTzs(analytics.totalRevenueTzs)}
                </span>
                <span className="text-[10px] text-emerald-800 font-bold block mt-1">Via Selcom M-Pesa & Card</span>
              </div>

              <div className="p-6 bg-white rounded-2xl border border-[#E9E9E0] shadow-sm">
                <span className="text-xs text-[#2D2D2A]/60 font-semibold block uppercase">Total Orders</span>
                <span className="font-serif text-2xl font-bold text-[#2D2D2A] block mt-1">
                  {analytics.totalOrdersCount} Orders
                </span>
                <span className="text-[10px] text-[#2D2D2A]/60 block mt-1">{analytics.paidOrdersCount} Paid, {analytics.pendingOrdersCount} Pending</span>
              </div>

              <div className="p-6 bg-white rounded-2xl border border-[#E9E9E0] shadow-sm">
                <span className="text-xs text-[#2D2D2A]/60 font-semibold block uppercase">Active Soap Products</span>
                <span className="font-serif text-2xl font-bold text-[#2D2D2A] block mt-1">
                  {products.length} Products
                </span>
                <span className="text-[10px] text-[#5A5A40] font-bold block mt-1">
                  {products.reduce((acc, p) => acc + p.variants.length, 0)} Total Size Variants
                </span>
              </div>

              <div className="p-6 bg-white rounded-2xl border border-[#E9E9E0] shadow-sm">
                <span className="text-xs text-[#2D2D2A]/60 font-semibold block uppercase">Bulk 5L Refill Share</span>
                <span className="font-serif text-2xl font-bold text-[#D97757] block mt-1">
                  48% Volume
                </span>
                <span className="text-[10px] text-[#D97757] font-bold block mt-1">Popular with homes & cafés</span>
              </div>
            </div>

            {/* Sales by Region */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div className="bg-white p-6 rounded-2xl border border-[#E9E9E0] shadow-sm space-y-4">
                <h3 className="font-serif text-lg font-bold text-[#2D2D2A]">Sales Revenue by Tanzania Region</h3>
                <div className="space-y-3">
                  {analytics.salesByRegion.map((r, i) => (
                    <div key={i} className="space-y-1">
                      <div className="flex justify-between text-xs font-semibold">
                        <span>{r.region} ({r.orderCount} orders)</span>
                        <span className="text-[#5A5A40] font-bold">{formatTzs(r.revenueTzs)}</span>
                      </div>
                      <div className="w-full bg-[#E9E9E0] h-2 rounded-full overflow-hidden">
                        <div
                          className="bg-[#5A5A40] h-full rounded-full"
                          style={{
                            width: `${Math.min(100, (r.revenueTzs / (analytics.totalRevenueTzs || 1)) * 100)}%`,
                          }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-white p-6 rounded-2xl border border-[#E9E9E0] shadow-sm space-y-4">
                <h3 className="font-serif text-lg font-bold text-[#2D2D2A]">Top Selling Soap Products</h3>
                <div className="space-y-3">
                  {analytics.topProducts.map((p, i) => (
                    <div key={i} className="p-3 bg-[#F5F5F0] rounded-xl border border-[#E9E9E0] flex justify-between items-center text-xs">
                      <div>
                        <span className="font-bold text-[#2D2D2A] block">{p.name}</span>
                        <span className="text-[10px] text-[#5A5A40] font-semibold">{p.unitsSold} units sold</span>
                      </div>
                      <span className="font-serif font-bold text-sm text-[#2D2D2A]">
                        {formatTzs(p.revenueTzs)}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

          </div>
        )}

        {/* TAB 2: ORDER MANAGEMENT */}
        {adminTab === 'orders' && (
          <div className="bg-white p-6 rounded-2xl border border-[#E9E9E0] shadow-sm space-y-6 font-sans">
            <div className="flex items-center justify-between gap-4">
              <h3 className="font-serif text-lg font-bold text-[#2D2D2A]">Manage Store Orders</h3>
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="p-2 text-xs bg-[#E9E9E0]/60 border border-[#E9E9E0] rounded-xl font-bold"
              >
                <option value="all">All Statuses</option>
                <option value="pending">Pending</option>
                <option value="paid">Paid</option>
                <option value="shipped">Shipped</option>
                <option value="delivered">Delivered</option>
              </select>
            </div>

            <div className="divide-y divide-[#E9E9E0]">
              {orders.map((ord) => (
                <div key={ord.id} className="py-4 space-y-3">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <div>
                      <span className="font-serif font-bold text-sm text-[#2D2D2A]">
                        Order #{ord.orderNumber}
                      </span>
                      <span className="text-xs text-[#2D2D2A]/60 ml-2">
                        {new Date(ord.createdAt).toLocaleString('en-TZ')}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-emerald-100 text-emerald-800">
                        {ord.paymentStatus}
                      </span>
                      <span className="font-bold text-xs text-[#5A5A40]">
                        {formatTzs(ord.totalTzs)}
                      </span>
                    </div>
                  </div>

                  <div className="text-xs text-[#2D2D2A]/80 bg-[#F5F5F0] p-3 rounded-xl border border-[#E9E9E0] flex flex-col sm:flex-row justify-between gap-2">
                    <div>
                      <p className="font-bold">{ord.customer.fullName} ({ord.customer.phoneNumber})</p>
                      <p>{ord.customer.deliveryAddress}, {ord.customer.region}</p>
                    </div>

                    {/* Status Toggle buttons */}
                    <div className="flex items-center gap-2 pt-2 sm:pt-0">
                      <span className="text-[10px] font-bold text-[#2D2D2A]/60 uppercase">Update Status:</span>
                      <button
                        onClick={() => handleUpdateOrderStatus(ord.id, 'paid', 'SUCCESS')}
                        className={`px-2.5 py-1 rounded-lg text-[10px] font-bold ${
                          ord.orderStatus === 'paid' ? 'bg-[#5A5A40] text-white' : 'bg-[#E9E9E0] text-[#2D2D2A]'
                        }`}
                      >
                        Paid
                      </button>
                      <button
                        onClick={() => handleUpdateOrderStatus(ord.id, 'shipped')}
                        className={`px-2.5 py-1 rounded-lg text-[10px] font-bold ${
                          ord.orderStatus === 'shipped' ? 'bg-amber-800 text-white' : 'bg-[#E9E9E0] text-[#2D2D2A]'
                        }`}
                      >
                        Shipped
                      </button>
                      <button
                        onClick={() => handleUpdateOrderStatus(ord.id, 'delivered')}
                        className={`px-2.5 py-1 rounded-lg text-[10px] font-bold ${
                          ord.orderStatus === 'delivered' ? 'bg-emerald-800 text-white' : 'bg-[#E9E9E0] text-[#2D2D2A]'
                        }`}
                      >
                        Delivered
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 3: PRODUCT CATALOG & INVENTORY MANAGER */}
        {adminTab === 'products' && (
          <div className="space-y-6 font-sans">
            <div className="flex items-center justify-between">
              <h3 className="font-serif text-lg font-bold text-[#2D2D2A]">Liquid Soap Inventory</h3>
              <button
                onClick={() => setShowAddModal(true)}
                className="px-4 py-2 bg-[#5A5A40] text-white text-xs font-bold rounded-xl flex items-center gap-1.5 hover:bg-[#484832]"
                id="admin-add-product-btn"
              >
                <Plus className="w-4 h-4" />
                <span>Add New Product</span>
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {products.map((p) => (
                <div key={p.id} className="bg-white p-5 rounded-2xl border border-[#E9E9E0] shadow-sm space-y-3">
                  <div className="flex gap-4 items-center">
                    <img
                      src={p.mainImage}
                      alt={p.name}
                      className="w-16 h-16 object-cover rounded-xl bg-[#E9E9E0]"
                      referrerPolicy="no-referrer"
                    />
                    <div className="flex-1 min-w-0">
                      <h4 className="font-serif font-bold text-sm text-[#2D2D2A] truncate">{p.name}</h4>
                      <span className="text-[11px] text-[#5A5A40] font-semibold block">{p.scent}</span>
                      <span className="text-[10px] text-[#2D2D2A]/60 block">{p.variants.length} volume variants</span>
                    </div>

                    <button
                      onClick={() => handleDeleteProduct(p.id)}
                      className="p-2 text-red-600 hover:bg-red-50 rounded-lg"
                      title="Delete Product"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>

                  {/* Variants table */}
                  <div className="p-3 bg-[#F5F5F0] rounded-xl border border-[#E9E9E0] text-xs space-y-1">
                    <div className="font-bold text-[10px] text-[#2D2D2A]/60 uppercase grid grid-cols-4 pb-1 border-b border-[#E9E9E0]">
                      <span>Volume</span>
                      <span>Price (TZS)</span>
                      <span>Stock</span>
                      <span>Price/L</span>
                    </div>
                    {p.variants.map((v) => (
                      <div key={v.id} className="grid grid-cols-4 font-semibold text-[#2D2D2A]">
                        <span>{v.volumeMl >= 1000 ? `${v.volumeMl / 1000}L` : `${v.volumeMl}ml`}</span>
                        <span>{formatTzs(v.priceTzs)}</span>
                        <span className={v.stockQuantity < 10 ? 'text-amber-800 font-bold' : ''}>
                          {v.stockQuantity}
                        </span>
                        <span className="text-[#5A5A40] text-[10px]">
                          {formatTzs(calculatePricePerLitre(v.priceTzs, v.volumeMl))}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Add Product Modal */}
        {showAddModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm font-sans">
            <div className="bg-white w-full max-w-xl rounded-3xl p-6 sm:p-8 space-y-4 max-h-[90vh] overflow-y-auto">
              <div className="flex items-center justify-between border-b border-[#E9E9E0] pb-3">
                <h3 className="font-serif text-lg font-bold text-[#2D2D2A]">Add Liquid Soap Product</h3>
                <button onClick={() => setShowAddModal(false)} className="p-1 text-gray-500">
                  <X className="w-5 h-5" />
                </button>
              </div>

              <form onSubmit={handleCreateProduct} className="space-y-4 text-xs">
                <div>
                  <label className="font-bold text-[#2D2D2A] block mb-1">Product Name *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Mwanza Eucalyptus & Spearmint Body Wash"
                    value={newProductName}
                    onChange={(e) => setNewProductName(e.target.value)}
                    className="w-full p-2.5 bg-[#F5F5F0] border border-[#E9E9E0] rounded-xl text-[#2D2D2A]"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="font-bold text-[#2D2D2A] block mb-1">Category *</label>
                    <select
                      value={newProductCategory}
                      onChange={(e) => setNewProductCategory(e.target.value as CategoryType)}
                      className="w-full p-2.5 bg-[#F5F5F0] border border-[#E9E9E0] rounded-xl font-bold text-[#2D2D2A]"
                    >
                      <option value="hand_soap">Hand Soap</option>
                      <option value="body_wash">Body Wash</option>
                      <option value="dish_soap">Dish Soap</option>
                      <option value="laundry_liquid">Laundry Liquid</option>
                    </select>
                  </div>

                  <div>
                    <label className="font-bold text-[#2D2D2A] block mb-1">Scent Description</label>
                    <input
                      type="text"
                      placeholder="e.g. Cool Eucalyptus & Mint"
                      value={newProductScent}
                      onChange={(e) => setNewProductScent(e.target.value)}
                      className="w-full p-2.5 bg-[#F5F5F0] border border-[#E9E9E0] rounded-xl text-[#2D2D2A]"
                    />
                  </div>
                </div>

                <div>
                  <label className="font-bold text-[#2D2D2A] block mb-1">Ingredients (comma separated)</label>
                  <input
                    type="text"
                    placeholder="Water, Saponified Coconut Oil, Eucalyptus Oil"
                    value={newProductIngredients}
                    onChange={(e) => setNewProductIngredients(e.target.value)}
                    className="w-full p-2.5 bg-[#F5F5F0] border border-[#E9E9E0] rounded-xl text-[#2D2D2A]"
                  />
                </div>

                <div>
                  <label className="font-bold text-[#2D2D2A] block mb-1">Image URL</label>
                  <input
                    type="text"
                    placeholder="https://..."
                    value={newProductImage}
                    onChange={(e) => setNewProductImage(e.target.value)}
                    className="w-full p-2.5 bg-[#F5F5F0] border border-[#E9E9E0] rounded-xl text-[#2D2D2A]"
                  />
                </div>

                {/* Variants setup */}
                <div className="space-y-2 border-t border-[#E9E9E0] pt-3">
                  <span className="font-bold text-[#5A5A40] uppercase block">Bottle Variants (Volume, Price TZS, Stock):</span>
                  {newVariants.map((v, i) => (
                    <div key={i} className="grid grid-cols-3 gap-2">
                      <input
                        type="number"
                        placeholder="Volume (ml)"
                        value={v.volumeMl}
                        onChange={(e) => {
                          const updated = [...newVariants];
                          updated[i].volumeMl = Number(e.target.value);
                          setNewVariants(updated);
                        }}
                        className="p-2 border border-[#E9E9E0] rounded-lg bg-[#F5F5F0] text-[#2D2D2A]"
                      />
                      <input
                        type="number"
                        placeholder="Price (TZS)"
                        value={v.priceTzs}
                        onChange={(e) => {
                          const updated = [...newVariants];
                          updated[i].priceTzs = Number(e.target.value);
                          setNewVariants(updated);
                        }}
                        className="p-2 border border-[#E9E9E0] rounded-lg bg-[#F5F5F0] text-[#2D2D2A]"
                      />
                      <input
                        type="number"
                        placeholder="Stock Quantity"
                        value={v.stockQuantity}
                        onChange={(e) => {
                          const updated = [...newVariants];
                          updated[i].stockQuantity = Number(e.target.value);
                          setNewVariants(updated);
                        }}
                        className="p-2 border border-[#E9E9E0] rounded-lg bg-[#F5F5F0] text-[#2D2D2A]"
                      />
                    </div>
                  ))}
                </div>

                <div className="pt-2 flex justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => setShowAddModal(false)}
                    className="px-4 py-2 bg-[#E9E9E0] text-[#2D2D2A] font-bold rounded-xl"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-6 py-2 bg-[#5A5A40] text-white font-bold rounded-xl hover:bg-[#484832]"
                  >
                    Save Liquid Soap Product
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};

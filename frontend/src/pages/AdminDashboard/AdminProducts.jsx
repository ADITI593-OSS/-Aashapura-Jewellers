import React, { useState, useEffect } from 'react';
import api from '../../api/client';
import { useCurrency } from '../../context/CurrencyContext';
import {
  Package,
  Plus,
  Search,
  AlertTriangle,
  CheckCircle2,
  Trash2,
  Edit,
  X,
  Sparkles,
} from 'lucide-react';

export default function AdminProducts() {
  const { formatPrice } = useCurrency();

  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showAddModal, setShowAddModal] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');

  // Add product form state
  const [newProd, setNewProd] = useState({
    name: '',
    sku: '',
    slug: '',
    category: 1,
    description: '',
    gold_purity: '22K',
    gold_weight: '10.000',
    wastage_percentage: '3.50',
    making_charges: '3500.00',
    gst_percentage: '3.00',
    primary_image: 'https://images.unsplash.com/photo-1599643477877-530eb83abc8e?auto=format&fit=crop&w=600&q=80',
    stock_quantity: 5,
    gender: 'Women',
    occasion: 'Wedding',
    style: 'Traditional',
    is_diamond: false,
    diamond_price: '0.00',
    diamond_weight_carat: '0.00',
  });

  const fetchData = async () => {
    setLoading(true);
    try {
      const [prodRes, catRes] = await Promise.all([
        api.get('/products/'),
        api.get('/products/categories/'),
      ]);
      setProducts(prodRes.data || []);
      setCategories(catRes.data || []);
      if (catRes.data && catRes.data.length > 0) {
        setNewProd((prev) => ({ ...prev, category: catRes.data[0].id }));
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleCreateProduct = async (e) => {
    e.preventDefault();
    try {
      const slugVal = newProd.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '');
      await api.post('/products/admin/create/', {
        ...newProd,
        slug: slugVal || `item-${Date.now()}`,
      });
      setShowAddModal(false);
      fetchData();
    } catch (err) {
      console.error('Create product error:', err);
      alert('Could not add product. Please check fields.');
    }
  };

  const filteredProducts = products.filter(
    (p) =>
      p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.sku.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-serif-luxury text-2xl font-bold text-stone-900 tracking-tight">
            Catalogue & Inventory Vault
          </h1>
          <p className="text-xs text-stone-500 mt-0.5">
            Manage live stock counts, product pricing specifications, and add new mastercraft creations.
          </p>
        </div>

        <button
          onClick={() => setShowAddModal(true)}
          className="px-4 py-2.5 rounded-xl bg-stone-900 hover:bg-amber-700 text-white font-semibold text-xs flex items-center gap-2 shadow-xs cursor-pointer self-start sm:self-auto transition-colors"
        >
          <Plus className="w-4 h-4" />
          <span>Add New Product</span>
        </button>
      </div>

      {/* Search Bar */}
      <div className="max-w-md relative">
        <input
          type="text"
          placeholder="Filter by product title or SKU..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full pl-9 pr-4 py-2 bg-white border border-stone-200/90 rounded-xl text-xs text-stone-900 focus:outline-none focus:ring-1 focus:ring-amber-500 shadow-2xs"
        />
        <Search className="w-4 h-4 text-stone-400 absolute left-3 top-2.5" />
      </div>

      {/* Products Table */}
      <div className="bg-white rounded-2xl border border-stone-200/90 shadow-2xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-stone-50 text-stone-500 uppercase text-[10px] tracking-wider border-b border-stone-200/80">
              <tr>
                <th className="p-4">Item & SKU</th>
                <th className="p-4">Category</th>
                <th className="p-4">Purity & Net Wt</th>
                <th className="p-4">Dynamic Price</th>
                <th className="p-4">Stock Status</th>
                <th className="p-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-100">
              {filteredProducts.map((p) => (
                <tr key={p.id} className="hover:bg-stone-50/70 transition-colors">
                  <td className="p-4 flex items-center gap-3">
                    <img
                      src={p.primary_image}
                      alt=""
                      className="w-12 h-12 object-cover rounded-xl border border-stone-200 shrink-0"
                    />
                    <div>
                      <h5 className="font-semibold text-stone-900 line-clamp-1 max-w-xs">{p.name}</h5>
                      <span className="text-[10px] text-stone-400 font-mono">{p.sku}</span>
                    </div>
                  </td>
                  <td className="p-4 text-stone-600">{p.category_name}</td>
                  <td className="p-4">
                    <span className="font-bold text-amber-800">{p.gold_purity}</span> • {p.gold_weight}g
                  </td>
                  <td className="p-4 font-bold text-stone-900 font-serif-luxury">
                    {formatPrice(p.current_price)}
                  </td>
                  <td className="p-4">
                    {p.stock_quantity <= 3 ? (
                      <span className="px-2.5 py-1 rounded-md text-[10px] font-bold bg-rose-50 text-rose-700 border border-rose-200">
                        Low: {p.stock_quantity} left
                      </span>
                    ) : (
                      <span className="px-2.5 py-1 rounded-md text-[10px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">
                        {p.stock_quantity} in stock
                      </span>
                    )}
                  </td>
                  <td className="p-4 text-right">
                    <a
                      href={`/products/${p.id}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs font-semibold text-amber-700 hover:text-amber-800 hover:underline"
                    >
                      View Live →
                    </a>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add Product Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-stone-950/40 backdrop-blur-xs animate-in fade-in">
          <div className="bg-white text-stone-900 rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto border border-stone-200 shadow-xl p-6 sm:p-8 space-y-6">
            <div className="flex items-center justify-between border-b border-stone-100 pb-3">
              <h3 className="font-serif-luxury text-lg font-bold text-stone-900">
                Add New Jewellery Item
              </h3>
              <button
                onClick={() => setShowAddModal(false)}
                className="p-1 rounded-full text-stone-400 hover:text-stone-600 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleCreateProduct} className="space-y-4 text-xs">
              <div className="grid grid-cols-2 gap-3">
                <div className="col-span-2 sm:col-span-1">
                  <label className="font-semibold text-stone-700 block mb-1">
                    Product Title *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Royal Rajputana Gold Choker"
                    value={newProd.name}
                    onChange={(e) => setNewProd({ ...newProd, name: e.target.value })}
                    className="w-full px-3 py-2 bg-stone-50 border border-stone-300 rounded-xl text-stone-900 focus:outline-none focus:ring-1 focus:ring-amber-500"
                  />
                </div>

                <div className="col-span-2 sm:col-span-1">
                  <label className="font-semibold text-stone-700 block mb-1">
                    SKU Code *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. AJ-NCK-999"
                    value={newProd.sku}
                    onChange={(e) => setNewProd({ ...newProd, sku: e.target.value })}
                    className="w-full px-3 py-2 bg-stone-50 border border-stone-300 rounded-xl text-stone-900 focus:outline-none focus:ring-1 focus:ring-amber-500"
                  />
                </div>

                <div>
                  <label className="font-semibold text-stone-700 block mb-1">
                    Category *
                  </label>
                  <select
                    value={newProd.category}
                    onChange={(e) => setNewProd({ ...newProd, category: Number(e.target.value) })}
                    className="w-full px-3 py-2 bg-stone-50 border border-stone-300 rounded-xl text-stone-900 focus:outline-none focus:ring-1 focus:ring-amber-500 font-medium"
                  >
                    {categories.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="font-semibold text-stone-700 block mb-1">
                    Gold Purity *
                  </label>
                  <select
                    value={newProd.gold_purity}
                    onChange={(e) => setNewProd({ ...newProd, gold_purity: e.target.value })}
                    className="w-full px-3 py-2 bg-stone-50 border border-stone-300 rounded-xl text-stone-900 focus:outline-none focus:ring-1 focus:ring-amber-500 font-medium"
                  >
                    <option value="24K">24K Pure</option>
                    <option value="22K">22K Hallmark</option>
                    <option value="18K">18K Fine</option>
                  </select>
                </div>

                <div>
                  <label className="font-semibold text-stone-700 block mb-1">
                    Net Gold Weight (grams) *
                  </label>
                  <input
                    type="number"
                    step="0.001"
                    required
                    value={newProd.gold_weight}
                    onChange={(e) => setNewProd({ ...newProd, gold_weight: e.target.value })}
                    className="w-full px-3 py-2 bg-stone-50 border border-stone-300 rounded-xl text-stone-900 focus:outline-none focus:ring-1 focus:ring-amber-500"
                  />
                </div>

                <div>
                  <label className="font-semibold text-stone-700 block mb-1">
                    Making Charges (INR ₹) *
                  </label>
                  <input
                    type="number"
                    step="100"
                    required
                    value={newProd.making_charges}
                    onChange={(e) => setNewProd({ ...newProd, making_charges: e.target.value })}
                    className="w-full px-3 py-2 bg-stone-50 border border-stone-300 rounded-xl text-stone-900 focus:outline-none focus:ring-1 focus:ring-amber-500"
                  />
                </div>

                <div className="col-span-2">
                  <label className="font-semibold text-stone-700 block mb-1">
                    Primary Image URL *
                  </label>
                  <input
                    type="url"
                    required
                    value={newProd.primary_image}
                    onChange={(e) => setNewProd({ ...newProd, primary_image: e.target.value })}
                    className="w-full px-3 py-2 bg-stone-50 border border-stone-300 rounded-xl text-stone-900 focus:outline-none focus:ring-1 focus:ring-amber-500"
                  />
                </div>

                <div className="col-span-2">
                  <label className="font-semibold text-stone-700 block mb-1">
                    Description *
                  </label>
                  <textarea
                    rows={2}
                    required
                    value={newProd.description}
                    onChange={(e) => setNewProd({ ...newProd, description: e.target.value })}
                    className="w-full px-3 py-2 bg-stone-50 border border-stone-300 rounded-xl text-stone-900 focus:outline-none focus:ring-1 focus:ring-amber-500"
                  />
                </div>
              </div>

              <div className="pt-2 flex justify-end gap-3 border-t border-stone-100">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="px-4 py-2 bg-stone-100 hover:bg-stone-200 text-stone-700 rounded-xl font-medium cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-stone-900 hover:bg-amber-700 text-white font-semibold rounded-xl cursor-pointer"
                >
                  Save Product
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

import React, { useState, useEffect } from 'react';
import api from '../../api/client';
import { useCurrency } from '../../context/CurrencyContext';
import {
  ShoppingBag,
  Download,
  Truck,
  CheckCircle2,
  Clock,
  Edit,
  X,
  Sparkles,
} from 'lucide-react';

export default function AdminOrders() {
  const { formatPrice } = useCurrency();

  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [newStatus, setNewStatus] = useState('');
  const [trackingNumber, setTrackingNumber] = useState('');
  const [statusUpdating, setStatusUpdating] = useState(false);

  const fetchOrders = async () => {
    setLoading(true);
    try {
      const res = await api.get('/orders/admin/all/');
      setOrders(res.data || []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  const handleOpenModal = (order) => {
    setSelectedOrder(order);
    setNewStatus(order.order_status);
    setTrackingNumber(order.tracking_number || '');
  };

  const handleUpdateStatus = async (e) => {
    e.preventDefault();
    if (!selectedOrder) return;
    setStatusUpdating(true);
    try {
      await api.post(`/orders/admin/${selectedOrder.id}/update-status/`, {
        order_status: newStatus,
        tracking_number: trackingNumber,
      });
      setSelectedOrder(null);
      fetchOrders();
    } catch (err) {
      console.error(err);
      alert('Could not update status.');
    } finally {
      setStatusUpdating(false);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-serif-luxury text-2xl font-bold text-stone-900 tracking-tight">
          Customer Orders & Dispatch Pipeline
        </h1>
        <p className="text-xs text-stone-500 mt-0.5">
          Review placed customer orders, update delivery milestones, and download official GST tax invoices.
        </p>
      </div>

      <div className="bg-white rounded-2xl border border-stone-200/90 shadow-2xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-stone-50 text-stone-500 uppercase text-[10px] tracking-wider border-b border-stone-200/80">
              <tr>
                <th className="p-4">Order No.</th>
                <th className="p-4">Customer Details</th>
                <th className="p-4">Total Amount</th>
                <th className="p-4">Payment</th>
                <th className="p-4">Fulfillment Status</th>
                <th className="p-4">Placed On</th>
                <th className="p-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-100">
              {orders.length === 0 ? (
                <tr>
                  <td colSpan="7" className="p-6 text-center text-stone-400 italic">No customer orders recorded yet.</td>
                </tr>
              ) : (
                orders.map((o) => (
                  <tr key={o.id} className="hover:bg-stone-50/70 transition-colors">
                    <td className="p-4 font-mono font-bold text-stone-900">
                      #{o.order_number}
                    </td>
                    <td className="p-4">
                      <p className="font-semibold text-stone-900">{o.customer_name}</p>
                      <p className="text-[10px] text-stone-400">{o.customer_phone}</p>
                    </td>
                    <td className="p-4 font-bold text-stone-900 font-serif-luxury">
                      {formatPrice(o.total_amount)}
                    </td>
                    <td className="p-4">
                      <span
                        className={`px-2.5 py-0.5 rounded-md text-[10px] font-bold ${
                          o.payment_status === 'COMPLETED'
                            ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                            : 'bg-amber-50 text-amber-700 border border-amber-200'
                        }`}
                      >
                        {o.payment_status}
                      </span>
                    </td>
                    <td className="p-4">
                      <span className="px-2.5 py-1 rounded-md text-[10px] font-medium bg-stone-100 text-stone-700 border border-stone-200">
                        {o.status_display}
                      </span>
                    </td>
                    <td className="p-4 text-stone-500">
                      {new Date(o.created_at).toLocaleDateString('en-IN')}
                    </td>
                    <td className="p-4 text-right space-x-2">
                      <button
                        onClick={() => handleOpenModal(o)}
                        className="px-2.5 py-1 bg-white hover:bg-stone-100 border border-stone-300 text-stone-700 rounded-lg text-xs font-semibold cursor-pointer shadow-2xs"
                      >
                        Update
                      </button>
                      <a
                        href={`http://127.0.0.1:8000/api/orders/${o.order_number}/invoice/`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-2.5 py-1 bg-amber-50 hover:bg-amber-100 border border-amber-200 text-amber-800 rounded-lg text-xs font-semibold inline-flex items-center gap-1 cursor-pointer shadow-2xs"
                      >
                        <Download className="w-3 h-3" />
                        <span>PDF</span>
                      </a>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Update Status Modal */}
      {selectedOrder && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-stone-950/40 backdrop-blur-xs animate-in fade-in">
          <div className="bg-white text-stone-900 rounded-2xl max-w-md w-full border border-stone-200 shadow-xl p-6 space-y-5">
            <div className="flex items-center justify-between border-b border-stone-100 pb-3">
              <div>
                <h3 className="font-serif-luxury text-base font-bold text-stone-900">
                  Update Order Pipeline
                </h3>
                <p className="text-[11px] text-stone-500">Order #{selectedOrder.order_number}</p>
              </div>
              <button
                onClick={() => setSelectedOrder(null)}
                className="p-1 rounded-full text-stone-400 hover:text-stone-600 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleUpdateStatus} className="space-y-4 text-xs">
              <div>
                <label className="font-semibold text-stone-700 block mb-1">
                  Change Milestone Status
                </label>
                <select
                  value={newStatus}
                  onChange={(e) => setNewStatus(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-stone-50 border border-stone-300 rounded-xl text-stone-900 focus:outline-none focus:ring-1 focus:ring-amber-500 font-medium"
                >
                  <option value="PLACED">Order Placed</option>
                  <option value="PAYMENT_CONFIRMED">Payment Confirmed</option>
                  <option value="PROCESSING">Processing & Crafting</option>
                  <option value="PACKED">Quality Checked & Packed</option>
                  <option value="SHIPPED">Dispatched / In Transit</option>
                  <option value="OUT_FOR_DELIVERY">Out for Delivery</option>
                  <option value="DELIVERED">Delivered</option>
                  <option value="CANCELLED">Cancelled</option>
                </select>
              </div>

              <div>
                <label className="font-semibold text-stone-700 block mb-1">
                  AWB Tracking Number (BlueDart / Armoured Logistics)
                </label>
                <input
                  type="text"
                  placeholder="e.g. BD-98471209"
                  value={trackingNumber}
                  onChange={(e) => setTrackingNumber(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-stone-50 border border-stone-300 rounded-xl text-stone-900 focus:outline-none focus:ring-1 focus:ring-amber-500"
                />
              </div>

              <div className="pt-2 flex justify-end gap-3 border-t border-stone-100">
                <button
                  type="button"
                  onClick={() => setSelectedOrder(null)}
                  className="px-4 py-2 bg-stone-100 hover:bg-stone-200 text-stone-700 rounded-xl font-medium cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={statusUpdating}
                  className="px-5 py-2 bg-stone-900 hover:bg-amber-700 text-white font-semibold rounded-xl cursor-pointer disabled:opacity-50"
                >
                  {statusUpdating ? 'Saving...' : 'Update Milestone'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

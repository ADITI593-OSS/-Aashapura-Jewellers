import React, { useState, useEffect } from 'react';
import api from '../../api/client';
import { useGoldRate } from '../../context/GoldRateContext';
import { Coins, TrendingUp, RefreshCw, CheckCircle2, History, AlertCircle } from 'lucide-react';

export default function AdminGoldRates() {
  const { rates, rateList, fetchRates } = useGoldRate();

  const [purity, setPurity] = useState('24K');
  const [ratePerGram, setRatePerGram] = useState('');
  const [loading, setLoading] = useState(false);
  const [successMsg, setSuccessMsg] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [history, setHistory] = useState([]);
  const [syncingMarket, setSyncingMarket] = useState(false);

  const fetchHistory = async () => {
    try {
      const res = await api.get('/gold-rates/history/');
      setHistory(res.data || []);
    } catch (err) {
      console.error(err);
    }
  };

  const handleSyncMarket = async () => {
    setSyncingMarket(true);
    setErrorMsg('');
    setSuccessMsg('');
    try {
      const res = await api.post('/gold-rates/sync-live-market/');
      setSuccessMsg(res.data.message);
      await fetchRates();
      await fetchHistory();
      setTimeout(() => setSuccessMsg(''), 5000);
    } catch (err) {
      setErrorMsg(err.response?.data?.error || 'Failed to sync live market rates.');
    } finally {
      setSyncingMarket(false);
    }
  };

  useEffect(() => {
    fetchHistory();
  }, []);

  const handleUpdate = async (e) => {
    e.preventDefault();
    if (!ratePerGram || Number(ratePerGram) <= 0) return;
    setLoading(true);
    setErrorMsg('');
    setSuccessMsg('');

    try {
      const res = await api.post('/gold-rates/update/', {
        purity,
        rate_per_gram: Number(ratePerGram),
      });
      setSuccessMsg(res.data.message);
      await fetchRates();
      await fetchHistory();
      setRatePerGram('');
      setTimeout(() => setSuccessMsg(''), 4000);
    } catch (err) {
      setErrorMsg(err.response?.data?.error || 'Failed to update gold rate.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="font-serif-luxury text-2xl font-bold text-stone-900 tracking-tight">
            Live Bullion & Gold Rate Management
          </h1>
          <p className="text-xs text-stone-500 mt-0.5">
            Official benchmark rates for Aashapura Jewellers (IBJA Mumbai). Rates entered here dynamically update all catalogue prices.
          </p>
        </div>
        <button
          onClick={handleSyncMarket}
          disabled={syncingMarket}
          className="px-4 py-2 bg-gradient-to-r from-amber-600 to-amber-700 hover:from-amber-500 hover:to-amber-600 text-white font-bold text-xs rounded-xl transition-all shadow-xs flex items-center gap-1.5 cursor-pointer disabled:opacity-50 self-start sm:self-auto"
        >
          <span>{syncingMarket ? 'Syncing Market...' : '⚡ Auto-Sync Live Market Bullion'}</span>
        </button>
      </div>

      {/* Active Purity Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { p: '24K', desc: '99.9% Fine Gold', defaultRate: 15420 },
          { p: '22K', desc: '91.6% BIS Hallmark', defaultRate: 14135 },
          { p: '18K', desc: '75.0% Fine Gold', defaultRate: 11565 },
          { p: '14K', desc: '58.5% Gold', defaultRate: 8995 },
        ].map((item) => {
          const current = rates[item.p] || item.defaultRate;
          return (
            <div
              key={item.p}
              className="p-5 rounded-2xl bg-white border border-stone-200/90 shadow-2xs space-y-2"
            >
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-xs font-bold text-amber-800 uppercase">{item.p} Purity</span>
                  <span className="text-[10px] text-stone-400 block">{item.desc}</span>
                </div>
                <span className="px-2 py-0.5 rounded text-[10px] font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200">
                  Active
                </span>
              </div>
              <p className="text-2xl font-bold font-serif-luxury text-stone-950 pt-1">
                ₹{current.toLocaleString('en-IN')}
                <span className="text-xs font-normal text-stone-500"> / g</span>
              </p>
              <div className="text-[11px] text-stone-500 border-t border-stone-100 pt-2 flex justify-between">
                <span>10g: ₹{(current * 10).toLocaleString('en-IN')}</span>
                <span>100g: ₹{(current * 100).toLocaleString('en-IN')}</span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Update Form */}
      <div className="bg-white rounded-2xl p-6 sm:p-7 border border-stone-200/90 shadow-2xs space-y-5 max-w-xl">
        <h3 className="text-sm font-bold text-stone-900 flex items-center gap-2 border-b border-stone-100 pb-3">
          <Coins className="w-4 h-4 text-amber-600" />
          <span>Update Official Benchmark Rate</span>
        </h3>

        {successMsg && (
          <div className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs flex items-center gap-2 font-medium">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
            <span>{successMsg}</span>
          </div>
        )}

        {errorMsg && (
          <div className="p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 text-xs flex items-center gap-2 font-medium">
            <AlertCircle className="w-4 h-4 text-rose-600 shrink-0" />
            <span>{errorMsg}</span>
          </div>
        )}

        <form onSubmit={handleUpdate} className="space-y-4 text-xs">
          <div>
            <label className="font-semibold text-stone-700 block mb-1">
              Select Purity Grade
            </label>
            <select
              value={purity}
              onChange={(e) => setPurity(e.target.value)}
              className="w-full px-3.5 py-2.5 bg-stone-50 border border-stone-300 rounded-xl text-stone-900 focus:outline-none focus:ring-1 focus:ring-amber-500 font-medium"
            >
              <option value="24K">24K Fine Gold (99.9% - Sovereign Bullion)</option>
              <option value="22K">22K Hallmark Gold (91.6% - Standard Indian Jewellery)</option>
              <option value="18K">18K Fine Gold (75.0% - Diamond & Solitaire Mounts)</option>
              <option value="14K">14K Gold (58.5% - Daily Wear)</option>
            </select>
          </div>

          <div>
            <label className="font-semibold text-stone-700 block mb-1">
              New Official Rate per Gram (INR ₹)
            </label>
            <div className="relative">
              <span className="absolute left-3.5 top-1/2 -translate-y-1/2 font-bold text-stone-500">₹</span>
              <input
                type="number"
                step="1"
                placeholder={`Current: ₹${rates[purity] || 14135}`}
                value={ratePerGram}
                onChange={(e) => setRatePerGram(e.target.value)}
                required
                className="w-full pl-8 pr-3.5 py-2.5 bg-stone-50 border border-stone-300 rounded-xl text-stone-900 placeholder-stone-400 focus:outline-none focus:ring-1 focus:ring-amber-500 font-medium"
              />
            </div>
            {ratePerGram && Number(ratePerGram) > 0 && (
              <p className="text-[11px] text-stone-500 mt-1">
                Equivalent to ₹{(Number(ratePerGram) * 10).toLocaleString('en-IN')} per 10 grams (Tola)
              </p>
            )}
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-2.5 bg-stone-900 hover:bg-amber-700 text-white font-semibold rounded-xl transition-all shadow-xs cursor-pointer disabled:opacity-50 text-xs"
          >
            {loading ? 'Recalculating Catalogue...' : 'Save & Recalculate Store Prices'}
          </button>
        </form>
      </div>

      {/* Historical Audit Table */}
      <div className="bg-white rounded-2xl p-6 border border-stone-200/90 shadow-2xs space-y-4">
        <h3 className="text-xs font-bold text-stone-900 uppercase tracking-wide flex items-center gap-2">
          <History className="w-4 h-4 text-amber-600" />
          <span>Historical Rate Audit Trail</span>
        </h3>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-stone-50 text-stone-500 uppercase text-[10px] tracking-wider border-y border-stone-200/80">
              <tr>
                <th className="p-3">Purity</th>
                <th className="p-3">Recorded Rate / Gram</th>
                <th className="p-3">Per 10g Rate</th>
                <th className="p-3">Timestamp</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-100">
              {history.length === 0 ? (
                <tr>
                  <td colSpan="4" className="p-4 text-center text-stone-400 italic">No rate changes logged yet.</td>
                </tr>
              ) : (
                history.slice(0, 10).map((h) => (
                  <tr key={h.id} className="hover:bg-stone-50/80">
                    <td className="p-3 font-bold text-amber-800">{h.purity}</td>
                    <td className="p-3 font-semibold text-stone-900">₹{Number(h.rate_per_gram).toLocaleString('en-IN')}</td>
                    <td className="p-3 text-stone-500">₹{(Number(h.rate_per_gram) * 10).toLocaleString('en-IN')}</td>
                    <td className="p-3 text-stone-500">{new Date(h.recorded_at).toLocaleString('en-IN')}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

'use client';

import { useState } from 'react';

export default function RestaurantBusinessPlanPage() {
  const [form, setForm] = useState({
    cuisineType: '',
    location: '',
    targetMarket: '',
    seatCount: '',
    pricePoint: '',
    startupBudget: '',
  });
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setResult('');
    setError('');
    try {
      const res = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Generation failed');
      setResult(data.result);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Something went wrong');
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-950 to-gray-900 text-white">
      {/* Header */}
      <div className="border-b border-violet-500/20 bg-gray-950/80 backdrop-blur-sm sticky top-0 z-10">
        <div className="max-w-5xl mx-auto px-6 py-4 flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-violet-600 flex items-center justify-center text-xl">🍽️</div>
          <div>
            <h1 className="text-lg font-bold text-white">Restaurant Business Plan & Menu Engineering</h1>
            <p className="text-xs text-gray-400">AI-powered restaurant feasibility & menu analysis</p>
          </div>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-6 py-10">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
          {/* Form */}
          <div className="lg:col-span-2">
            <div className="bg-gray-900/60 border border-violet-500/20 rounded-2xl p-6">
              <h2 className="text-sm font-semibold text-violet-400 uppercase tracking-wider mb-4">Restaurant Details</h2>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs text-gray-400 mb-1.5">Cuisine Type</label>
                  <select
                    name="cuisineType"
                    value={form.cuisineType}
                    onChange={handleChange}
                    required
                    className="w-full bg-gray-800 border border-gray-700 rounded-lg px-3 py-2.5 text-sm text-white focus:border-violet-500 focus:outline-none transition"
                  >
                    <option value="">Select cuisine...</option>
                    <option value="Italian">Italian</option>
                    <option value="Japanese">Japanese</option>
                    <option value="Mexican">Mexican</option>
                    <option value="American">American</option>
                    <option value="Indian">Indian</option>
                    <option value="Thai">Thai</option>
                    <option value="French">French</option>
                    <option value="Chinese">Chinese</option>
                    <option value="Mediterranean">Mediterranean</option>
                    <option value="Korean">Korean</option>
                    <option value="Vietnamese">Vietnamese</option>
                    <option value="Spanish">Spanish</option>
                    <option value="Greek">Greek</option>
                    <option value="Ethiopian">Ethiopian</option>
                    <option value="Peruvian">Peruvian</option>
                    <option value="Farm-to-Table">Farm-to-Table</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs text-gray-400 mb-1.5">Location</label>
                  <input name="location" value={form.location} onChange={handleChange} required placeholder="e.g. Downtown Austin, TX" className="w-full bg-gray-800 border border-gray-700 rounded-lg px-3 py-2.5 text-sm text-white placeholder-gray-500 focus:border-violet-500 focus:outline-none transition" />
                </div>
                <div>
                  <label className="block text-xs text-gray-400 mb-1.5">Target Market</label>
                  <select name="targetMarket" value={form.targetMarket} onChange={handleChange} required className="w-full bg-gray-800 border border-gray-700 rounded-lg px-3 py-2.5 text-sm text-white focus:border-violet-500 focus:outline-none transition">
                    <option value="">Select market...</option>
                    <option value="Families with children">Families with children</option>
                    <option value="Young professionals (25-40)">Young professionals (25-40)</option>
                    <option value="Empty nesters (50+)">Empty nesters (50+)</option>
                    <option value="Foodies & culinary enthusiasts">Foodies & culinary enthusiasts</option>
                    <option value="Business diners">Business diners</option>
                    <option value="Date night couples">Date night couples</option>
                    <option value="Students & budget-conscious">Students & budget-conscious</option>
                    <option value="Tourists & visitors">Tourists & visitors</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs text-gray-400 mb-1.5">Seat Count</label>
                  <input name="seatCount" type="number" value={form.seatCount} onChange={handleChange} required placeholder="e.g. 80" min="10" max="500" className="w-full bg-gray-800 border border-gray-700 rounded-lg px-3 py-2.5 text-sm text-white placeholder-gray-500 focus:border-violet-500 focus:outline-none transition" />
                </div>
                <div>
                  <label className="block text-xs text-gray-400 mb-1.5">Price Point</label>
                  <select name="pricePoint" value={form.pricePoint} onChange={handleChange} required className="w-full bg-gray-800 border border-gray-700 rounded-lg px-3 py-2.5 text-sm text-white focus:border-violet-500 focus:outline-none transition">
                    <option value="">Select price point...</option>
                    <option value="Budget ($10-18 entree)">Budget ($10-18 entree)</option>
                    <option value="Moderate ($18-30 entree)">Moderate ($18-30 entree)</option>
                    <option value="Upscale ($30-50 entree)">Upscale ($30-50 entree)</option>
                    <option value="Fine Dining ($50+ entree)">Fine Dining ($50+ entree)</option>
                    <option value="Fast Casual">Fast Casual</option>
                    <option value="Fast Food / QSR">Fast Food / QSR</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs text-gray-400 mb-1.5">Startup Budget</label>
                  <select name="startupBudget" value={form.startupBudget} onChange={handleChange} required className="w-full bg-gray-800 border border-gray-700 rounded-lg px-3 py-2.5 text-sm text-white focus:border-violet-500 focus:outline-none transition">
                    <option value="">Select budget...</option>
                    <option value="$50,000 - $100,000">$50,000 - $100,000</option>
                    <option value="$100,000 - $250,000">$100,000 - $250,000</option>
                    <option value="$250,000 - $500,000">$250,000 - $500,000</option>
                    <option value="$500,000 - $1,000,000">$500,000 - $1,000,000</option>
                    <option value="$1,000,000 - $2,000,000">$1,000,000 - $2,000,000</option>
                    <option value="$2,000,000+">$2,000,000+</option>
                  </select>
                </div>
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-violet-600 hover:bg-violet-500 disabled:bg-violet-800 text-white font-semibold py-3 rounded-xl text-sm transition flex items-center justify-center gap-2"
                >
                  {loading ? (
                    <>
                      <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" /><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.4 0 0 5.4 0 12h4z" /></svg>
                      Generating Report...
                    </>
                  ) : (
                    <>🚀 Generate Business Plan</>
                  )}
                </button>
              </form>
              {error && <p className="mt-3 text-red-400 text-sm bg-red-900/20 border border-red-500/30 rounded-lg px-3 py-2">{error}</p>}
            </div>
          </div>

          {/* Output */}
          <div className="lg:col-span-3">
            {!result && !loading && (
              <div className="h-full flex flex-col items-center justify-center text-center p-12 border-2 border-dashed border-violet-500/20 rounded-2xl bg-gray-900/30">
                <div className="text-5xl mb-4">📊</div>
                <h3 className="text-lg font-semibold text-gray-300 mb-2">Your Report Will Appear Here</h3>
                <p className="text-sm text-gray-500 max-w-xs">Fill in the restaurant details on the left and click Generate to create your business plan & menu engineering report.</p>
              </div>
            )}
            {loading && (
              <div className="flex flex-col items-center justify-center h-64">
                <div className="relative w-16 h-16 mb-4">
                  <div className="absolute inset-0 border-4 border-violet-600/30 rounded-full"></div>
                  <div className="absolute inset-0 border-4 border-violet-500 border-t-transparent rounded-full animate-spin"></div>
                </div>
                <p className="text-violet-400 text-sm font-medium">Crafting your restaurant business plan...</p>
                <p className="text-gray-500 text-xs mt-1">Analyzing market, menu engineering, financials</p>
              </div>
            )}
            {result && (
              <div className="bg-gray-900/60 border border-violet-500/20 rounded-2xl p-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-sm font-semibold text-violet-400">📋 Generated Report</h3>
                  <button onClick={() => navigator.clipboard.writeText(result)} className="text-xs text-gray-400 hover:text-white transition">📋 Copy</button>
                </div>
                <div className="prose prose-invert prose-sm max-w-none text-gray-300 whitespace-pre-wrap leading-relaxed" dangerouslySetInnerHTML={{ __html: result.replace(/\n/g, '<br/>').replace(/##\s+(.*)/g, '<h2 class="text-violet-400 font-bold text-base mt-4 mb-2 uppercase tracking-wide">$1</h2>').replace(/###\s+(.*)/g, '<h3 class="text-white font-semibold text-sm mt-3 mb-1">$1</h3>').replace(/\*\*(.*?)\*\*/g, '<strong class="text-white">$1</strong>').replace(/^\d+\.\s+(.*)/gm, '<li class="ml-4 list-decimal">$1</li>').replace(/^-\s+(.*)/gm, '<li class="ml-4 list-disc">$1</li>') }} />
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

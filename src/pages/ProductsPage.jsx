import React, { useState, useMemo } from 'react';
import { LayoutGrid, Table2, Search, SearchX } from 'lucide-react';
import { seafoodProducts, seafoodCategories } from '../data/catalogData';
import SeafoodCard from '../components/SeafoodCard';

export default function ProductsPage({ onOpenModal }) {
  const [selectedCat, setSelectedCat] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [viewMode, setViewMode] = useState('card');

  const filteredProducts = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();
    return seafoodProducts.filter((item) => {
      const matchCat = selectedCat === 'All' || item.category === selectedCat;
      const matchSearch =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.localName.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        item.specs.toLowerCase().includes(q);
      return matchCat && matchSearch;
    });
  }, [selectedCat, searchQuery]);

  const resetFilters = () => {
    setSelectedCat('All');
    setSearchQuery('');
  };

  return (
    <section className="py-12 lg:py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-coastal-600 bg-coastal-50 border border-coastal-200 px-3 py-1 rounded-full">
            Daily Harvest &amp; Export Inventory
          </span>
          <h1 className="font-display text-2xl sm:text-4xl font-extrabold text-slate-900 mt-3">
            Seafood Products Catalog
          </h1>
          <p className="text-slate-600 text-sm sm:text-base mt-2 max-w-2xl">
            Sourced directly from Bay of Bengal landing centers and certified coastal shrimp farms. Available in whole, cleaned, or IQF frozen formats for wholesale, HORECA, and retail buyers.
          </p>
        </div>

        {/* View Toggle (Card / Rate Sheet Table) */}
        <div className="inline-flex items-center bg-white p-1 rounded-xl border border-slate-200 shadow-sm self-start md:self-auto">
          <button
            onClick={() => setViewMode('card')}
            className={`flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs sm:text-sm font-semibold transition cursor-pointer ${
              viewMode === 'card'
                ? 'bg-coastal-600 text-white'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <LayoutGrid className="w-4 h-4" />
            <span>Card View</span>
          </button>
          <button
            onClick={() => setViewMode('table')}
            className={`flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs sm:text-sm font-semibold transition cursor-pointer ${
              viewMode === 'table'
                ? 'bg-coastal-600 text-white'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Table2 className="w-4 h-4" />
            <span>Rate Sheet</span>
          </button>
        </div>
      </div>

      {/* Filter Bar */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200/90 shadow-sm mb-8 flex flex-col lg:flex-row justify-between gap-4">
        <div className="flex flex-wrap gap-2">
          {seafoodCategories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCat(cat)}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition cursor-pointer ${
                selectedCat === cat
                  ? 'bg-coastal-600 text-white'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200/70'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Search Input */}
        <div className="relative w-full lg:w-80">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search prawns, vanjaram, crab..."
            className="w-full pl-10 pr-4 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-coastal-500 focus:bg-white transition"
          />
        </div>
      </div>

      {/* Empty State vs Card View vs Table View */}
      {filteredProducts.length === 0 ? (
        <div className="text-center py-12 bg-white rounded-2xl border border-slate-200">
          <SearchX className="w-10 h-10 text-slate-400 mx-auto mb-3" />
          <h3 className="font-semibold text-slate-800">No matching seafood items found</h3>
          <p className="text-sm text-slate-500 mt-1">
            Try resetting the category filter or searching with a different keyword.
          </p>
          <button
            onClick={resetFilters}
            className="mt-4 px-4 py-2 rounded-xl bg-coastal-50 text-coastal-700 text-sm font-semibold hover:bg-coastal-100 transition cursor-pointer"
          >
            Reset Filters
          </button>
        </div>
      ) : viewMode === 'card' ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredProducts.map((item) => (
            <SeafoodCard key={item.id} item={item} onOpenModal={onOpenModal} />
          ))}
        </div>
      ) : (
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200 text-xs font-bold uppercase tracking-wider text-slate-500">
                  <th className="py-4 px-5">Product Name</th>
                  <th className="py-4 px-4">Category</th>
                  <th className="py-4 px-4">Condition</th>
                  <th className="py-4 px-4">Weight / Count Grade</th>
                  <th className="py-4 px-4">Indicative Rate</th>
                  <th className="py-4 px-5 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-sm">
                {filteredProducts.map((item) => (
                  <tr key={item.id} className="hover:bg-coastal-50/40 transition">
                    <td className="py-4 px-5">
                      <div className="font-bold text-slate-900">{item.name}</div>
                      <div className="text-xs text-slate-500">{item.origin}</div>
                    </td>
                    <td className="py-4 px-4 text-slate-600 text-xs font-medium">{item.category}</td>
                    <td className="py-4 px-4">
                      <span className={`px-2.5 py-1 rounded-lg text-[11px] font-bold border ${item.badgeColor}`}>
                        {item.badge}
                      </span>
                    </td>
                    <td className="py-4 px-4 text-slate-600 text-xs">{item.specs}</td>
                    <td className="py-4 px-4 font-display font-bold text-slate-900">
                      {item.price}{' '}
                      <span className="text-xs font-normal text-slate-500">{item.unit}</span>
                    </td>
                    <td className="py-4 px-5 text-right">
                      <button
                        onClick={() => onOpenModal(`${item.name} (${item.price}${item.unit})`, 'Seafood Order')}
                        className="inline-flex items-center gap-1 bg-coastal-600 hover:bg-coastal-700 text-white text-xs font-semibold px-3 py-2 rounded-xl transition cursor-pointer"
                      >
                        <span>Inquire</span>
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </section>
  );
}

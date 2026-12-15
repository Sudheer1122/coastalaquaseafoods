import React, { useState, useMemo } from 'react';
import { Search } from 'lucide-react';
import { aquaMedicines, medicineCategories } from '../data/catalogData';
import MedicineCard from '../components/MedicineCard';

export default function MedicinesPage({ onOpenModal }) {
  const [selectedCat, setSelectedCat] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredMedicines = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();
    return aquaMedicines.filter((med) => {
      const matchCat = selectedCat === 'All' || med.category === selectedCat;
      const matchSearch =
        !q ||
        med.name.toLowerCase().includes(q) ||
        med.composition.toLowerCase().includes(q) ||
        med.purpose.toLowerCase().includes(q);
      return matchCat && matchSearch;
    });
  }, [selectedCat, searchQuery]);

  return (
    <section className="py-12 lg:py-20 bg-gradient-to-b from-aqua-50/60 via-white to-slate-50 min-h-[80vh]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-3xl mb-10">
          <span className="text-xs font-bold uppercase tracking-wider text-aqua-700 bg-aqua-100/80 border border-aqua-200 px-3 py-1 rounded-full">
            Farm Health &amp; Biosecurity Division
          </span>
          <h1 className="font-display text-2xl sm:text-4xl font-extrabold text-slate-900 mt-3">
            Aquaculture Medicines &amp; Feed Supplements
          </h1>
          <p className="text-slate-600 text-sm sm:text-base mt-2">
            CAA-compliant, antibiotic-free pond health formulations engineered for high-density Vannamei shrimp and freshwater fish culture. Improve FCR, stabilize pond water parameters, and boost survival rates.
          </p>
        </div>

        {/* Filter Tabs + Search */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-8">
          <div className="flex flex-wrap gap-2">
            {medicineCategories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCat(cat)}
                className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition cursor-pointer ${
                  selectedCat === cat
                    ? 'bg-aqua-600 text-white shadow-sm'
                    : 'bg-white text-slate-700 border border-slate-200 hover:border-aqua-400'
                }`}
              >
                {cat === 'All' ? 'All Formulations' : cat}
              </button>
            ))}
          </div>

          <div className="relative w-full lg:w-72">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search probiotic, zeolite, BKC..."
              className="w-full pl-10 pr-4 py-2.5 text-sm bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-aqua-500 transition"
            />
          </div>
        </div>

        {/* Medicine Cards Grid */}
        {filteredMedicines.length === 0 ? (
          <div className="text-center py-12 bg-white rounded-2xl border border-slate-200">
            <h3 className="font-semibold text-slate-800">No matching aquaculture medicines found</h3>
            <p className="text-sm text-slate-500 mt-1">Try selecting "All Formulations" or clearing your search query.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredMedicines.map((med) => (
              <MedicineCard key={med.id} med={med} onOpenModal={onOpenModal} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

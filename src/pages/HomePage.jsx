import React from 'react';
import { Link } from 'react-router-dom';
import {
  Fish,
  FlaskConical,
  ArrowUpRight,
  ArrowRight,
  Anchor,
  ThermometerSnowflake,
  Microscope,
  PackageCheck
} from 'lucide-react';
import { seafoodProducts, aquaMedicines } from '../data/catalogData';
import SeafoodCard from '../components/SeafoodCard';
import MedicineCard from '../components/MedicineCard';

export default function HomePage({ onOpenModal }) {
  return (
    <div>
      {/* HERO SECTION */}
      <section className="relative overflow-hidden bg-gradient-to-b from-coastal-50/90 via-white to-slate-50 pt-10 pb-16 lg:pt-16 lg:pb-24 border-b border-slate-200/70">
        <div className="absolute top-0 right-0 -translate-y-12 translate-x-1/4 w-96 h-96 bg-coastal-200/30 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 translate-y-1/4 -translate-x-1/4 w-96 h-96 bg-aqua-200/30 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Copy */}
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-coastal-200 shadow-sm text-coastal-800 text-xs sm:text-sm font-semibold">
                <span className="w-2 h-2 rounded-full bg-aqua-500 animate-pulse" />
                <span>Trusted Coastal Supply &amp; Aqua Health Partner — Andhra Pradesh</span>
              </div>

              <h1 className="font-display text-3xl sm:text-5xl lg:text-[3.25rem] font-extrabold text-slate-900 tracking-tight leading-[1.15]">
                Fresh Coastal Seafood &amp;{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-coastal-600 to-aqua-600">
                  High-Grade Aquaculture
                </span>{' '}
                Medicines
              </h1>

              <p className="text-base sm:text-lg text-slate-600 max-w-2xl leading-relaxed">
                From farm-gate Vannamei shrimp and wild-caught Bay of Bengal marine fish to lab-verified pond probiotics, water conditioners, and feed supplements—delivered with strict cold-chain integrity.
              </p>

              {/* Primary Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-3.5 pt-2">
                <Link
                  to="/products"
                  className="inline-flex items-center justify-center gap-2.5 bg-coastal-600 hover:bg-coastal-700 text-white font-semibold px-6 py-3.5 rounded-xl shadow-md shadow-coastal-600/20 transition text-sm sm:text-base"
                >
                  <Fish className="w-5 h-5" />
                  <span>Browse Seafood Products</span>
                </Link>
                <Link
                  to="/medicines"
                  className="inline-flex items-center justify-center gap-2.5 bg-white hover:bg-aqua-50 text-slate-800 border border-slate-300 hover:border-aqua-500 font-semibold px-6 py-3.5 rounded-xl shadow-sm transition text-sm sm:text-base"
                >
                  <FlaskConical className="w-5 h-5 text-aqua-600" />
                  <span>Explore Aquaculture Medicines</span>
                </Link>
              </div>

              {/* Key Metrics Strip */}
              <div className="grid grid-cols-3 gap-4 pt-6 border-t border-slate-200/80 max-w-xl">
                <div>
                  <p className="font-display text-xl sm:text-2xl font-bold text-slate-900">-18°C / 0°C</p>
                  <p className="text-xs sm:text-sm text-slate-500">IQF &amp; Chilled Chain</p>
                </div>
                <div>
                  <p className="font-display text-xl sm:text-2xl font-bold text-slate-900">100% Tested</p>
                  <p className="text-xs sm:text-sm text-slate-500">Antibiotic-Free Catch</p>
                </div>
                <div>
                  <p className="font-display text-xl sm:text-2xl font-bold text-slate-900">500+ Farms</p>
                  <p className="text-xs sm:text-sm text-slate-500">Served Across AP &amp; TN</p>
                </div>
              </div>
            </div>

            {/* Right Visual Showcase Card */}
            <div className="lg:col-span-5">
              <div className="relative rounded-2xl bg-white p-3 sm:p-4 shadow-xl shadow-slate-200/80 border border-slate-200/80">
                <div className="relative rounded-xl overflow-hidden aspect-[4/3] bg-coastal-900">
                  <img
                    src="https://images.unsplash.com/photo-1559737558-2f5a35f4523b?auto=format&fit=crop&w=900&q=80"
                    onError={(e) => {
                      e.currentTarget.src =
                        'https://placehold.co/800x600/0c4a6e/ffffff?text=Fresh+Coastal+Seafood+%26+Aquaculture';
                    }}
                    alt="Fresh Coastal Prawns and Marine Catch on Ice"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/75 via-slate-900/20 to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4 text-white">
                    <span className="inline-block px-2.5 py-1 rounded-md bg-aqua-500/90 text-[11px] font-bold uppercase tracking-wider mb-1.5">
                      Direct Harbor &amp; Farm Harvest
                    </span>
                    <p className="font-display font-bold text-lg leading-snug">Kavali &amp; Nellore Processing Hub</p>
                    <p className="text-xs text-slate-200 mt-0.5">
                      Hygienic grading, ice-slurry chilling &amp; rapid insulated dispatch
                    </p>
                  </div>
                </div>

                {/* Dual Division Mini Cards */}
                <div className="grid grid-cols-2 gap-3 mt-3">
                  <Link
                    to="/products"
                    className="p-3 rounded-xl bg-coastal-50/80 hover:bg-coastal-100/70 border border-coastal-100 transition group"
                  >
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-xs font-bold text-coastal-700 uppercase">Division 01</span>
                      <ArrowUpRight className="w-4 h-4 text-coastal-600 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                    </div>
                    <p className="font-semibold text-sm text-slate-900">Fresh &amp; Frozen Seafood</p>
                    <p className="text-xs text-slate-500 mt-0.5">Prawns, Seer, Pomfret, Crabs</p>
                  </Link>
                  <Link
                    to="/medicines"
                    className="p-3 rounded-xl bg-aqua-50/80 hover:bg-aqua-100/70 border border-aqua-100 transition group"
                  >
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-xs font-bold text-aqua-700 uppercase">Division 02</span>
                      <ArrowUpRight className="w-4 h-4 text-aqua-600 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                    </div>
                    <p className="font-semibold text-sm text-slate-900">Aqua Health &amp; Feed</p>
                    <p className="text-xs text-slate-500 mt-0.5">Probiotics, Zeolite, Minerals</p>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURED SEAFOOD PREVIEW */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-coastal-600 bg-coastal-50 border border-coastal-200 px-3 py-1 rounded-full">
              Daily Harvest Highlights
            </span>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900 mt-3">
              Featured Seafood Products
            </h2>
            <p className="text-slate-600 text-sm mt-1">
              Sourced directly from Bay of Bengal landing centers and certified shrimp farms.
            </p>
          </div>
          <Link
            to="/products"
            className="inline-flex items-center gap-2 text-sm font-semibold text-coastal-700 bg-coastal-50 hover:bg-coastal-100 px-4 py-2.5 rounded-xl border border-coastal-200 transition self-start sm:self-auto"
          >
            <span>View Full Seafood Catalog</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {seafoodProducts.slice(0, 4).map((item) => (
            <SeafoodCard key={item.id} item={item} onOpenModal={onOpenModal} />
          ))}
        </div>
      </section>

      {/* FEATURED AQUACULTURE MEDICINES PREVIEW */}
      <section className="py-16 bg-gradient-to-b from-aqua-50/60 via-white to-slate-50 border-y border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-aqua-700 bg-aqua-100/80 border border-aqua-200 px-3 py-1 rounded-full">
                Farm Health &amp; Biosecurity
              </span>
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900 mt-3">
                Essential Aquaculture Medicines
              </h2>
              <p className="text-slate-600 text-sm mt-1">
                CAA-compliant probiotics, pond conditioners, and feed supplements for shrimp &amp; fish culture.
              </p>
            </div>
            <Link
              to="/medicines"
              className="inline-flex items-center gap-2 text-sm font-semibold text-aqua-700 bg-aqua-50 hover:bg-aqua-100 px-4 py-2.5 rounded-xl border border-aqua-200 transition self-start sm:self-auto"
            >
              <span>View All Formulations</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {aquaMedicines.slice(0, 3).map((med) => (
              <MedicineCard key={med.id} med={med} onOpenModal={onOpenModal} />
            ))}
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US SUMMARY */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="bg-white p-6 rounded-2xl border border-slate-200/90 shadow-sm">
            <div className="w-12 h-12 rounded-xl bg-coastal-50 text-coastal-600 flex items-center justify-center mb-4">
              <Anchor className="w-6 h-6" />
            </div>
            <h3 className="font-display font-bold text-lg text-slate-900 mb-1.5">Direct Coastal Sourcing</h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              Procured at dawn from Krishnapatnam, Kavali, and Nizampatnam harbors plus partner farms.
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-slate-200/90 shadow-sm">
            <div className="w-12 h-12 rounded-xl bg-sky-50 text-sky-600 flex items-center justify-center mb-4">
              <ThermometerSnowflake className="w-6 h-6" />
            </div>
            <h3 className="font-display font-bold text-lg text-slate-900 mb-1.5">IQF &amp; Cold-Chain</h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              Immediate flake-ice chilling, -40°C blast freezing, and GPS reefer vans (0°C to -18°C).
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-slate-200/90 shadow-sm">
            <div className="w-12 h-12 rounded-xl bg-aqua-50 text-aqua-600 flex items-center justify-center mb-4">
              <Microscope className="w-6 h-6" />
            </div>
            <h3 className="font-display font-bold text-lg text-slate-900 mb-1.5">Lab-Tested Aqua Inputs</h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              CFU potency verified and 100% free from banned antibiotics for export-compliant harvests.
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-slate-200/90 shadow-sm">
            <div className="w-12 h-12 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center mb-4">
              <PackageCheck className="w-6 h-6" />
            </div>
            <h3 className="font-display font-bold text-lg text-slate-900 mb-1.5">Bulk &amp; Retail Supply</h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              Flexible supply from 10 kg HORECA insulated boxes to multi-ton export and farm-dealer pallets.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}

import React from 'react';
import { Droplets, Package, FileText } from 'lucide-react';

export default function MedicineCard({ med, onOpenModal }) {
  return (
    <article className="bg-white rounded-2xl border border-slate-200/90 p-6 shadow-sm hover:shadow-lg hover:border-aqua-400 transition-all duration-200 flex flex-col justify-between">
      <div>
        <div className="flex items-center justify-between gap-2 mb-3">
          <span className="px-2.5 py-1 rounded-lg text-[11px] font-bold bg-aqua-50 text-aqua-700 border border-aqua-200">
            {med.category}
          </span>
          <span className="text-[11px] font-semibold text-slate-500 bg-slate-100 px-2.5 py-1 rounded-lg">
            {med.tag}
          </span>
        </div>

        <h3 className="font-display font-bold text-xl text-slate-900 mb-3">{med.name}</h3>

        <div className="space-y-3 text-xs sm:text-sm text-slate-600">
          <div className="p-3 rounded-xl bg-slate-50 border border-slate-100">
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 block mb-0.5">
              Active Composition
            </span>
            <p className="text-slate-700 font-medium leading-relaxed">{med.composition}</p>
          </div>

          <div>
            <span className="text-[11px] font-bold uppercase tracking-wider text-aqua-700 block mb-0.5">
              Key Benefits &amp; Purpose
            </span>
            <p className="leading-relaxed">{med.purpose}</p>
          </div>

          <div className="grid grid-cols-1 gap-2 pt-1">
            <div className="flex items-start gap-2">
              <Droplets className="w-4 h-4 text-aqua-600 shrink-0 mt-0.5" />
              <div>
                <span className="font-semibold text-slate-800">Dosage: </span>
                <span>{med.dosage}</span>
              </div>
            </div>
            <div className="flex items-start gap-2">
              <Package className="w-4 h-4 text-coastal-600 shrink-0 mt-0.5" />
              <div>
                <span className="font-semibold text-slate-800">Pack Sizes: </span>
                <span>{med.packSize}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="pt-5 mt-5 border-t border-slate-100">
        <button
          onClick={() => onOpenModal(`${med.name} (${med.packSize})`, 'Aquaculture Medicine / Datasheet')}
          className="w-full inline-flex items-center justify-center gap-2 bg-aqua-600 hover:bg-aqua-700 text-white text-xs sm:text-sm font-semibold py-2.5 px-4 rounded-xl shadow-sm transition cursor-pointer"
        >
          <FileText className="w-4 h-4" />
          <span>Request Datasheet / Order</span>
        </button>
      </div>
    </article>
  );
}

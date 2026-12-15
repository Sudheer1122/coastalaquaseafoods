import React from 'react';
import { Scale, MapPin, ArrowRight } from 'lucide-react';

export default function SeafoodCard({ item, onOpenModal }) {
  return (
    <article className="bg-white rounded-2xl border border-slate-200/90 shadow-sm hover:shadow-lg hover:border-coastal-300 transition-all duration-200 flex flex-col overflow-hidden group">
      <div className="relative aspect-[16/10] bg-slate-100 overflow-hidden">
        <img
          src={item.image}
          onError={(e) => {
            e.currentTarget.src = `https://placehold.co/600x400/e0f2fe/0369a1?text=${encodeURIComponent(item.name)}`;
          }}
          alt={item.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
        <span className={`absolute top-3 left-3 px-2.5 py-1 rounded-lg text-[11px] font-bold border shadow-sm ${item.badgeColor}`}>
          {item.badge}
        </span>
        <span className="absolute bottom-2.5 right-2.5 px-2.5 py-1 rounded-lg text-[11px] font-medium bg-slate-900/75 text-white backdrop-blur-sm">
          {item.category}
        </span>
      </div>

      <div className="p-5 flex-1 flex flex-col justify-between">
        <div>
          <h3 className="font-display font-bold text-lg text-slate-900 leading-snug">{item.name}</h3>
          <p className="text-xs italic text-slate-500 mt-0.5">{item.localName}</p>

          <div className="mt-3.5 space-y-1.5 text-xs text-slate-600">
            <p className="flex items-start gap-1.5">
              <Scale className="w-3.5 h-3.5 text-coastal-600 shrink-0 mt-0.5" />
              <span>{item.specs}</span>
            </p>
            <p className="flex items-start gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0 mt-0.5" />
              <span>{item.origin}</span>
            </p>
          </div>
        </div>

        <div className="pt-4 mt-4 border-t border-slate-100 flex items-center justify-between gap-2">
          <div>
            <span className="text-[11px] uppercase font-semibold text-slate-400 block">Indicative Rate</span>
            <span className="font-display font-extrabold text-xl text-slate-900">{item.price}</span>
            <span className="text-xs text-slate-500 font-medium"> {item.unit}</span>
          </div>
          <button
            onClick={() => onOpenModal(`${item.name} (${item.price}${item.unit})`, 'Seafood Order')}
            className="inline-flex items-center gap-1.5 bg-coastal-600 hover:bg-coastal-700 text-white text-xs font-semibold px-3.5 py-2.5 rounded-xl shadow-sm transition cursor-pointer"
          >
            <span>Inquire / Order</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </article>
  );
}

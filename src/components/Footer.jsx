import React from 'react';
import { Link } from 'react-router-dom';
import { Waves } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-slate-950 text-slate-400 border-t border-slate-800 pt-12 pb-8 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 pb-10 border-b border-slate-800/80">
          {/* Brand */}
          <div className="space-y-3">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-coastal-600 flex items-center justify-center text-white">
                <Waves className="w-5 h-5" />
              </div>
              <span className="font-display font-extrabold text-lg text-white">
                Coastal<span className="text-coastal-400">Aqua</span>
              </span>
            </div>
            <p className="text-xs leading-relaxed text-slate-400">
              Integrated coastal seafood processing and scientific aquaculture healthcare supplier serving farms, restaurants, and distributors from Andhra Pradesh.
            </p>
            <p className="text-xs text-slate-500">FSSAI &amp; CAA Registered Operations</p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold text-sm mb-3">Quick Navigation</h4>
            <ul className="space-y-2 text-xs">
              <li><Link to="/" className="hover:text-coastal-400 transition">Home</Link></li>
              <li><Link to="/products" className="hover:text-coastal-400 transition">Seafood Products Catalog</Link></li>
              <li><Link to="/medicines" className="hover:text-coastal-400 transition">Aquaculture Medicines</Link></li>
              <li><Link to="/quality" className="hover:text-coastal-400 transition">Quality &amp; Cold-Chain Standards</Link></li>
              <li><Link to="/contact" className="hover:text-coastal-400 transition">Contact &amp; Bulk Desk</Link></li>
            </ul>
          </div>

          {/* Seafood Categories */}
          <div>
            <h4 className="text-white font-semibold text-sm mb-3">Popular Products</h4>
            <ul className="space-y-2 text-xs">
              <li><Link to="/products" className="hover:text-coastal-400 transition">Vannamei White Prawns (30–60 Count)</Link></li>
              <li><Link to="/products" className="hover:text-coastal-400 transition">Black Tiger Shrimp &amp; Mud Crabs</Link></li>
              <li><Link to="/products" className="hover:text-coastal-400 transition">Seer Fish (Vanjaram) &amp; Silver Pomfret</Link></li>
              <li><Link to="/medicines" className="hover:text-aqua-400 transition">Gut Probiotic Plus &amp; Zeolite</Link></li>
              <li><Link to="/medicines" className="hover:text-aqua-400 transition">Mineral Forte &amp; Bio-Sanitizer</Link></li>
            </ul>
          </div>

          {/* Hub Location */}
          <div>
            <h4 className="text-white font-semibold text-sm mb-3">Kavali Coastal Hub</h4>
            <p className="text-xs leading-relaxed text-slate-400">
              NH-16 Coastal Corridor, Kavali, SPSR Nellore District, Andhra Pradesh - 524201
            </p>
            <p className="text-xs text-slate-300 mt-2 font-medium">+91 98490 12345</p>
            <p className="text-xs text-coastal-400 mt-0.5">orders@coastalaquaseafoods.in</p>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row justify-between items-center gap-3 text-xs text-slate-500">
          <p>&copy; 2026 CoastalAqua &amp; Seafoods Pvt. Ltd. All rights reserved.</p>
          <p>Indicative prices subject to daily harbor landing &amp; seasonal harvest updates.</p>
        </div>
      </div>
    </footer>
  );
}

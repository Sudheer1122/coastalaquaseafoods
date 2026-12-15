import React, { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Snowflake, Phone, Waves, ClipboardList, Menu, X } from 'lucide-react';

export default function Navbar({ onOpenModal }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems = [
    { to: '/', label: 'Home' },
    { to: '/products', label: 'Seafood Products' },
    { to: '/medicines', label: 'Aquaculture Medicines' },
    { to: '/quality', label: 'Quality & Cold Chain' },
    { to: '/contact', label: 'Contact' },
  ];

  return (
    <>
      {/* Top Announcement Bar */}
      <div className="bg-coastal-900 text-white text-xs sm:text-sm py-2 px-4">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-1 text-center sm:text-left">
          <p className="flex items-center gap-1.5 text-coastal-100">
            <Snowflake className="w-4 h-4 text-coastal-400 shrink-0" />
            <span>Daily Cold-Chain Dispatch from Kavali &amp; Nellore Coastal Hub, Andhra Pradesh</span>
          </p>
          <div className="flex items-center gap-4 text-coastal-200 font-medium">
            <a href="tel:+919849012345" className="hover:text-white flex items-center gap-1 transition">
              <Phone className="w-3.5 h-3.5" /> +91 98490 12345
            </a>
            <span className="hidden sm:inline text-coastal-700">|</span>
            <Link to="/contact" className="hover:text-white underline underline-offset-2 transition">
              Bulk &amp; Export Desk
            </Link>
          </div>
        </div>
      </div>

      {/* Main Sticky Header */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200/80 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            {/* Brand Logo */}
            <Link to="/" className="flex items-center gap-3 group" onClick={() => setMobileOpen(false)}>
              <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-coastal-600 to-aqua-600 flex items-center justify-center text-white shadow-md shadow-coastal-500/20 group-hover:scale-105 transition-transform">
                <Waves className="w-6 h-6" />
              </div>
              <div>
                <span className="font-display font-extrabold text-xl tracking-tight text-slate-900 block leading-none">
                  Coastal<span className="text-coastal-600">Aqua</span>
                </span>
                <span className="text-[11px] font-semibold uppercase tracking-widest text-slate-500 block mt-1">
                  &amp; Seafoods Pvt. Ltd.
                </span>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-8 text-sm font-semibold text-slate-600">
              {navItems.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === '/'}
                  className={({ isActive }) =>
                    isActive
                      ? 'text-coastal-600 font-bold border-b-2 border-coastal-600 py-1 transition'
                      : 'hover:text-coastal-600 transition py-1'
                  }
                >
                  {item.label}
                </NavLink>
              ))}
            </nav>

            {/* Quick Inquiry CTA & Mobile Toggle */}
            <div className="flex items-center gap-3">
              <button
                onClick={() => onOpenModal('General Bulk / Supply Inquiry', 'General')}
                className="hidden sm:inline-flex items-center gap-2 bg-coastal-600 hover:bg-coastal-700 text-white text-sm font-semibold px-5 py-2.5 rounded-xl shadow-sm shadow-coastal-600/20 transition cursor-pointer"
              >
                <ClipboardList className="w-4 h-4" />
                <span>Quick Inquiry</span>
              </button>
              <button
                onClick={() => setMobileOpen(!mobileOpen)}
                aria-label="Toggle Menu"
                className="lg:hidden p-2.5 rounded-xl text-slate-600 hover:bg-slate-100 transition"
              >
                {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu Dropdown */}
        {mobileOpen && (
          <div className="lg:hidden bg-white border-t border-slate-100 px-4 pt-3 pb-6 space-y-2 shadow-lg">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  `block px-4 py-2.5 rounded-xl text-base font-medium transition ${
                    isActive
                      ? 'bg-coastal-50 text-coastal-700 font-semibold'
                      : 'text-slate-700 hover:bg-coastal-50 hover:text-coastal-700'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
            <div className="pt-2 px-2">
              <button
                onClick={() => {
                  setMobileOpen(false);
                  onOpenModal('General Bulk / Supply Inquiry', 'General');
                }}
                className="w-full flex items-center justify-center gap-2 bg-coastal-600 text-white font-semibold py-3 rounded-xl shadow-sm"
              >
                <ClipboardList className="w-4 h-4" />
                <span>Quick Order / Quote</span>
              </button>
            </div>
          </div>
        )}
      </header>
    </>
  );
}

import React from 'react';
import { Link } from 'react-router-dom';
import { Anchor, ThermometerSnowflake, Microscope, PackageCheck, ArrowRight } from 'lucide-react';

export default function QualityPage() {
  const pillars = [
    {
      icon: Anchor,
      iconBg: 'bg-coastal-50 text-coastal-600',
      borderHover: 'hover:border-coastal-300',
      title: 'Direct Coastal Sourcing',
      desc: 'Procured directly at dawn from Krishnapatnam, Kavali, and Nizampatnam harbors plus audited partner farms—eliminating middlemen delays.'
    },
    {
      icon: ThermometerSnowflake,
      iconBg: 'bg-sky-50 text-sky-600',
      borderHover: 'hover:border-coastal-300',
      title: 'IQF & Cold-Chain Logistics',
      desc: 'Immediate flake-ice chilling at harvest, blast freezing at -40°C, and GPS-monitored reefer trucks maintaining 0°C to -18°C until delivery.'
    },
    {
      icon: Microscope,
      iconBg: 'bg-aqua-50 text-aqua-600',
      borderHover: 'hover:border-aqua-300',
      title: 'Lab-Tested Aqua Inputs',
      desc: 'Every probiotic and mineral batch undergoes CFU potency verification and residue screening—100% free from banned antibiotics.'
    },
    {
      icon: PackageCheck,
      iconBg: 'bg-indigo-50 text-indigo-600',
      borderHover: 'hover:border-coastal-300',
      title: 'Bulk & Retail Supply',
      desc: 'Flexible order volumes from 10 kg HORECA insulated boxes to multi-ton export containers and wholesale farm-dealer pallets.'
    }
  ];

  const complianceRows = [
    {
      standard: 'FSSAI Central Licensing',
      scope: 'Hygienic grading, ice-slurry chilling, IQF processing & cold storage',
      coverage: 'All Seafood Products'
    },
    {
      standard: 'CAA Compliance (Antibiotic-Free)',
      scope: 'Zero Chloramphenicol, Nitrofurans, or banned pharmacologically active substances',
      coverage: 'All Aquaculture Medicines & Shrimp'
    },
    {
      standard: 'Pond Water & Soil Diagnostics',
      scope: 'Complimentary pH, Salinity, Ammonia, Nitrite, DO & Vibrio load checks for partner farms',
      coverage: 'Kavali, Nellore & Ongole Belt'
    },
    {
      standard: 'GPS Reefer Logistics',
      scope: 'Dual-chamber chilled (0°C to +2°C) and deep-freeze (-18°C) insulated transport',
      coverage: 'Andhra Pradesh, Telangana & Tamil Nadu'
    }
  ];

  return (
    <section className="py-12 lg:py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center max-w-3xl mx-auto mb-14">
        <span className="text-xs font-bold uppercase tracking-wider text-coastal-600 bg-coastal-50 border border-coastal-200 px-3 py-1 rounded-full">
          End-to-End Standards
        </span>
        <h1 className="font-display text-2xl sm:text-4xl font-extrabold text-slate-900 mt-3">
          Cold-Chain Integrity &amp; Quality Assurance
        </h1>
        <p className="text-slate-600 text-sm sm:text-base mt-3">
          Whether supplying fresh catch to metropolitan kitchens or critical probiotics to shrimp farms, every batch is backed by rigorous traceability and temperature control.
        </p>
      </div>

      {/* 4 Pillars Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-14">
        {pillars.map((p) => {
          const IconComponent = p.icon;
          return (
            <div
              key={p.title}
              className={`bg-white p-6 rounded-2xl border border-slate-200/90 shadow-sm hover:shadow-md ${p.borderHover} transition`}
            >
              <div className={`w-12 h-12 rounded-xl ${p.iconBg} flex items-center justify-center mb-5`}>
                <IconComponent className="w-6 h-6" />
              </div>
              <h3 className="font-display font-bold text-lg text-slate-900 mb-2">{p.title}</h3>
              <p className="text-sm text-slate-600 leading-relaxed">{p.desc}</p>
            </div>
          );
        })}
      </div>

      {/* Compliance Matrix */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="font-display text-xl font-bold text-slate-900">
              Regulatory Certifications &amp; Technical Lab Support
            </h2>
            <p className="text-sm text-slate-500 mt-0.5">
              Traceable quality protocols across marine harvest and aquaculture healthcare divisions.
            </p>
          </div>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 bg-coastal-600 hover:bg-coastal-700 text-white text-xs sm:text-sm font-semibold px-4 py-2.5 rounded-xl transition self-start sm:self-auto"
          >
            <span>Book Farm Water Test</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-xs font-bold uppercase tracking-wider text-slate-500">
                <th className="py-4 px-6">Certification / Protocol</th>
                <th className="py-4 px-6">Operational Scope</th>
                <th className="py-4 px-6">Applicable Division</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-sm">
              {complianceRows.map((row) => (
                <tr key={row.standard} className="hover:bg-slate-50/70 transition">
                  <td className="py-4 px-6 font-bold text-slate-900">{row.standard}</td>
                  <td className="py-4 px-6 text-slate-600">{row.scope}</td>
                  <td className="py-4 px-6">
                    <span className="px-2.5 py-1 rounded-lg text-xs font-semibold bg-coastal-50 text-coastal-700 border border-coastal-200">
                      {row.coverage}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}

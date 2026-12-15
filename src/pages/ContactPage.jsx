import React, { useState } from 'react';
import { MessageCircle, Send, MapPin, PhoneCall, Mail, Clock } from 'lucide-react';

export default function ContactPage({ onSuccessToast }) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [division, setDivision] = useState('Fresh & Frozen Seafood');
  const [product, setProduct] = useState('');
  const [qty, setQty] = useState('');
  const [message, setMessage] = useState('');
  const [formError, setFormError] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim() || phone.trim().length < 8) {
      setFormError(true);
      return;
    }

    setFormError(false);
    onSuccessToast(
      'Inquiry Submitted Successfully!',
      `Thank you, ${name.trim()}. Your ${division} inquiry has been assigned to our Kavali Coastal Hub team. We will contact you on ${phone.trim()} within 2 hours.`
    );

    setName('');
    setPhone('');
    setEmail('');
    setDivision('Fresh & Frozen Seafood');
    setProduct('');
    setQty('');
    setMessage('');
  };

  return (
    <section className="py-16 lg:py-24 bg-slate-900 text-white min-h-[85vh]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column: Direct Contact Details */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-coastal-300 bg-coastal-900/90 border border-coastal-700 px-3 py-1 rounded-full">
                24/7 Dispatch &amp; Farmer Support
              </span>
              <h1 className="font-display text-2xl sm:text-4xl font-extrabold text-white mt-3">
                Connect With Our Coastal Desk
              </h1>
              <p className="text-slate-300 text-sm sm:text-base mt-3 leading-relaxed">
                Need today's harbor landing prices, bulk export quotes, or technical dosage guidance from our aquaculture field specialists? Reach out directly.
              </p>
            </div>

            {/* Quick WhatsApp Action Card */}
            <div className="p-5 rounded-2xl bg-emerald-950/60 border border-emerald-700/60 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <p className="font-semibold text-emerald-300 text-sm flex items-center gap-1.5">
                  <MessageCircle className="w-4 h-4" /> Instant WhatsApp Order Desk
                </p>
                <p className="text-xs text-slate-300 mt-1">Get live seafood rate list &amp; medicine stock status</p>
              </div>
              <a
                href="https://wa.me/919849012345?text=Hello%20CoastalAqua%2C%20I%20would%20like%20to%20inquire%20about%20your%20seafood%20products%20and%20aquaculture%20medicines."
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 bg-emerald-500 hover:bg-emerald-600 text-slate-950 font-bold text-xs sm:text-sm px-4 py-2.5 rounded-xl transition shrink-0"
              >
                <Send className="w-4 h-4" />
                <span>Chat on WhatsApp</span>
              </a>
            </div>

            {/* Contact Info List */}
            <div className="space-y-4 pt-2">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-slate-800 border border-slate-700 flex items-center justify-center text-coastal-400 shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-semibold text-white text-sm">Office &amp; Cold Storage Hub</h4>
                  <p className="text-sm text-slate-300 mt-0.5 leading-relaxed">
                    Plot No. 14, Coastal Aquaculture &amp; Marine Park, NH-16 Service Road, Kavali, SPSR Nellore District, Andhra Pradesh - 524201
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-slate-800 border border-slate-700 flex items-center justify-center text-coastal-400 shrink-0">
                  <PhoneCall className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-semibold text-white text-sm">Phone &amp; Dispatch Hotlines</h4>
                  <p className="text-sm text-slate-300 mt-0.5">
                    Seafood Sales:{' '}
                    <a href="tel:+919849012345" className="text-coastal-300 hover:underline">
                      +91 98490 12345
                    </a>
                    <br />
                    Aqua Medicine Desk:{' '}
                    <a href="tel:+919849067890" className="text-aqua-300 hover:underline">
                      +91 98490 67890
                    </a>
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-slate-800 border border-slate-700 flex items-center justify-center text-coastal-400 shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-semibold text-white text-sm">Email Inquiries</h4>
                  <p className="text-sm text-slate-300 mt-0.5">
                    Orders:{' '}
                    <a href="mailto:orders@coastalaquaseafoods.in" className="text-coastal-300 hover:underline">
                      orders@coastalaquaseafoods.in
                    </a>
                    <br />
                    Technical Support:{' '}
                    <a href="mailto:aquahealth@coastalaquaseafoods.in" className="text-aqua-300 hover:underline">
                      aquahealth@coastalaquaseafoods.in
                    </a>
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-slate-800 border border-slate-700 flex items-center justify-center text-coastal-400 shrink-0">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-semibold text-white text-sm">Business &amp; Cold-Store Hours</h4>
                  <p className="text-sm text-slate-300 mt-0.5">
                    Monday – Saturday: 6:00 AM – 8:30 PM IST
                    <br />
                    Sunday: Harbor Dispatch &amp; Emergency Farm Supply (7:00 AM – 2:00 PM)
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Bulk / Order Inquiry Form */}
          <div className="lg:col-span-7">
            <div className="bg-white text-slate-800 rounded-2xl p-6 sm:p-8 shadow-2xl">
              <div className="mb-6">
                <h2 className="font-display text-xl sm:text-2xl font-bold text-slate-900">
                  Send a Direct Order or Bulk Inquiry
                </h2>
                <p className="text-sm text-slate-500 mt-1">
                  Fill out your requirements below. Our Kavali sales or aquaculture technical team will respond within 2 business hours.
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4" noValidate>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wide text-slate-600 mb-1.5">
                      Full Name / Farm / Company *
                    </label>
                    <input
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      required
                      placeholder="e.g., Srinivas Rao / Bay Fresh Foods"
                      className="w-full px-4 py-2.5 text-sm rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-coastal-500"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wide text-slate-600 mb-1.5">
                      Phone / WhatsApp Number *
                    </label>
                    <input
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      required
                      placeholder="e.g., +91 98765 43210"
                      className="w-full px-4 py-2.5 text-sm rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-coastal-500"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wide text-slate-600 mb-1.5">
                      Email Address (Optional)
                    </label>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="name@company.com"
                      className="w-full px-4 py-2.5 text-sm rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-coastal-500"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wide text-slate-600 mb-1.5">
                      Inquiry Category *
                    </label>
                    <select
                      value={division}
                      onChange={(e) => setDivision(e.target.value)}
                      className="w-full px-4 py-2.5 text-sm rounded-xl border border-slate-300 bg-white focus:outline-none focus:ring-2 focus:ring-coastal-500"
                    >
                      <option value="Fresh & Frozen Seafood">Fresh &amp; Frozen Seafood (Wholesale / Retail)</option>
                      <option value="Aquaculture Medicines & Probiotics">Aquaculture Medicines &amp; Probiotics</option>
                      <option value="Both Seafood & Aqua Inputs">Both Seafood &amp; Aquaculture Inputs</option>
                      <option value="Dealership / Export Partnership">Dealership / Export Partnership</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wide text-slate-600 mb-1.5">
                      Product(s) of Interest
                    </label>
                    <input
                      type="text"
                      value={product}
                      onChange={(e) => setProduct(e.target.value)}
                      placeholder="e.g., Vannamei 40 Count, Gut Probiotic Plus"
                      className="w-full px-4 py-2.5 text-sm rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-coastal-500"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wide text-slate-600 mb-1.5">
                      Estimated Quantity &amp; Location
                    </label>
                    <input
                      type="text"
                      value={qty}
                      onChange={(e) => setQty(e.target.value)}
                      placeholder="e.g., 100 kg to Hyderabad / 20 Tubs to Bhimavaram"
                      className="w-full px-4 py-2.5 text-sm rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-coastal-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wide text-slate-600 mb-1.5">
                    Additional Specifications / Notes
                  </label>
                  <textarea
                    rows={3}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Mention preferred packing (IQF, chilled box, drum size), delivery timeline, or pond acreage..."
                    className="w-full px-4 py-2.5 text-sm rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-coastal-500"
                  />
                </div>

                {formError && (
                  <div className="text-xs font-semibold text-rose-600 bg-rose-50 border border-rose-200 px-3.5 py-2.5 rounded-xl">
                    Please enter your Name and a valid Phone / WhatsApp number to submit your inquiry.
                  </div>
                )}

                <button
                  type="submit"
                  className="w-full flex items-center justify-center gap-2 bg-coastal-600 hover:bg-coastal-700 text-white font-bold py-3.5 px-6 rounded-xl shadow-md shadow-coastal-600/20 transition cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  <span>Submit Inquiry &amp; Request Quote</span>
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

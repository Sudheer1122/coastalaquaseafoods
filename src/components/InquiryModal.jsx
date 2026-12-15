// import React, { useState, useEffect } from 'react';
// import { X, ShoppingBag, MessageCircle } from 'lucide-react';

// export default function InquiryModal({ isOpen, onClose, productName, badgeText, onSuccessToast }) {
//   const [name, setName] = useState('');
//   const [phone, setPhone] = useState('');
//   const [qty, setQty] = useState('');
//   const [city, setCity] = useState('');
//   const [notes, setNotes] = useState('');
//   const [error, setError] = useState(false);

//   useEffect(() => {
//     if (isOpen) {
//       setError(false);
//     }
//   }, [isOpen, productName]);

//   if (!isOpen) return null;

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     if (!name.trim() || !phone.trim() || !qty.trim()) {
//       setError(true);
//       return;
//     }
//     onSuccessToast(
//       'Order / Quote Request Sent!',
//       `Thank you ${name.trim()}. Our Kavali desk has received your inquiry for "${productName}" (${qty.trim()}) and will call ${phone.trim()} shortly.`
//     );
//     setName('');
//     setPhone('');
//     setQty('');
//     setCity('');
//     setNotes('');
//     onClose();
//   };

//   const handleWhatsApp = () => {
//     const msg = `Hello CoastalAqua,%0A*Product:* ${encodeURIComponent(productName)}%0A*Name:* ${encodeURIComponent(name.trim() || 'Customer')}%0A*Quantity:* ${encodeURIComponent(qty.trim() || 'Bulk / Standard')}${city.trim() ? `%0A*Location:* ${encodeURIComponent(city.trim())}` : ''}${notes.trim() ? `%0A*Notes:* ${encodeURIComponent(notes.trim())}` : ''}`;
//     window.open(`https://wa.me/919849012345?text=${msg}`, '_blank', 'noopener,noreferrer');
//   };

//   return (
//     <div
//       onClick={(e) => {
//         if (e.target === e.currentTarget) onClose();
//       }}
//       className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm"
//     >
//       <div className="bg-white rounded-2xl max-w-lg w-full p-6 sm:p-7 shadow-2xl border border-slate-200 relative">
//         <button
//           onClick={onClose}
//           aria-label="Close modal"
//           className="absolute top-4 right-4 p-2 rounded-xl text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition cursor-pointer"
//         >
//           <X className="w-5 h-5" />
//         </button>

//         <div className="flex items-center gap-3 mb-4">
//           <div className="w-10 h-10 rounded-xl bg-coastal-50 text-coastal-600 flex items-center justify-center">
//             <ShoppingBag className="w-5 h-5" />
//           </div>
//           <div>
//             <span className="text-[11px] font-bold uppercase tracking-wider text-coastal-600">
//               {badgeText || 'Product Inquiry'}
//             </span>
//             <h3 className="font-display font-bold text-lg text-slate-900 leading-tight">
//               Request Quote / Order
//             </h3>
//           </div>
//         </div>

//         <form onSubmit={handleSubmit} className="space-y-3.5" noValidate>
//           <div>
//             <label className="block text-xs font-semibold text-slate-600 mb-1">
//               Selected Item / Formulation
//             </label>
//             <input
//               type="text"
//               value={productName}
//               readOnly
//               className="w-full px-3.5 py-2 text-sm font-semibold bg-slate-100 text-slate-800 rounded-xl border border-slate-200"
//             />
//           </div>

//           <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
//             <div>
//               <label className="block text-xs font-semibold text-slate-600 mb-1">Your Name *</label>
//               <input
//                 type="text"
//                 value={name}
//                 onChange={(e) => setName(e.target.value)}
//                 required
//                 placeholder="Full Name"
//                 className="w-full px-3.5 py-2 text-sm rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-coastal-500"
//               />
//             </div>
//             <div>
//               <label className="block text-xs font-semibold text-slate-600 mb-1">Phone / WhatsApp *</label>
//               <input
//                 type="tel"
//                 value={phone}
//                 onChange={(e) => setPhone(e.target.value)}
//                 required
//                 placeholder="+91 98490 XXXXX"
//                 className="w-full px-3.5 py-2 text-sm rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-coastal-500"
//               />
//             </div>
//           </div>

//           <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
//             <div>
//               <label className="block text-xs font-semibold text-slate-600 mb-1">Quantity Needed *</label>
//               <input
//                 type="text"
//                 value={qty}
//                 onChange={(e) => setQty(e.target.value)}
//                 required
//                 placeholder="e.g., 25 kg / 10 Packs"
//                 className="w-full px-3.5 py-2 text-sm rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-coastal-500"
//               />
//             </div>
//             <div>
//               <label className="block text-xs font-semibold text-slate-600 mb-1">Delivery City / Town</label>
//               <input
//                 type="text"
//                 value={city}
//                 onChange={(e) => setCity(e.target.value)}
//                 placeholder="e.g., Nellore, Chennai, Hyd"
//                 className="w-full px-3.5 py-2 text-sm rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-coastal-500"
//               />
//             </div>
//           </div>

//           <div>
//             <label className="block text-xs font-semibold text-slate-600 mb-1">
//               Notes (Cutting style / Datasheet request)
//             </label>
//             <textarea
//               rows={2}
//               value={notes}
//               onChange={(e) => setNotes(e.target.value)}
//               placeholder="Optional details..."
//               className="w-full px-3.5 py-2 text-sm rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-coastal-500"
//             />
//           </div>

//           {error && (
//             <div className="text-xs font-semibold text-rose-600 bg-rose-50 border border-rose-200 px-3 py-2 rounded-xl">
//               Please fill in your Name, Phone number, and Quantity.
//             </div>
//           )}

//           <div className="pt-1 flex flex-col sm:flex-row gap-2.5">
//             <button
//               type="submit"
//               className="flex-1 bg-coastal-600 hover:bg-coastal-700 text-white font-semibold text-sm py-2.5 px-4 rounded-xl shadow-sm transition cursor-pointer"
//             >
//               Send Inquiry Now
//             </button>
//             <button
//               type="button"
//               onClick={handleWhatsApp}
//               className="inline-flex items-center justify-center gap-1.5 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-sm py-2.5 px-4 rounded-xl transition cursor-pointer"
//             >
//               <MessageCircle className="w-4 h-4" />
//               <span>WhatsApp</span>
//             </button>
//           </div>
//         </form>
//       </div>
//     </div>
//   );
// }





import React, { useState, useEffect } from 'react';
import { X, ShoppingBag, MessageCircle, Mail } from 'lucide-react';

// Ikkada mee Contact Person Email & WhatsApp Number matrame marchukondi (No API Key required)
const CONTACT_PERSON = {
  email: 'sudheer6275@gmail.com',
  whatsappNumber: '6302787365',
};

export default function InquiryModal({ isOpen, onClose, productName, badgeText, onSuccessToast }) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [qty, setQty] = useState('');
  const [city, setCity] = useState('');
  const [notes, setNotes] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    if (isOpen) {
      setError('');
    }
  }, [isOpen, productName]);

  if (!isOpen) return null;

  const buildMessageText = () => {
    return (
      `Hello CoastalAqua,\n\n` +
      `Inquiry Category: ${badgeText || 'Product Inquiry'}\n` +
      `Selected Item: ${productName}\n` +
      `Customer Name: ${name.trim() || 'Customer'}\n` +
      `Phone / WhatsApp: ${phone.trim() || 'Not provided'}\n` +
      `Quantity Needed: ${qty.trim() || 'Bulk / Standard'}\n` +
      `Delivery Location: ${city.trim() || 'Not specified'}\n` +
      `Notes: ${notes.trim() || 'None'}`
    );
  };

  const resetAndClose = () => {
    setName('');
    setPhone('');
    setQty('');
    setCity('');
    setNotes('');
    onClose();
  };

  // Send Inquiry Now -> Direct ga Contact Person Email (Gmail / Default Mail App) open chestundi
  const handleSendEmail = (e) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim() || !qty.trim()) {
      setError('Please fill in your Name, Phone number, and Quantity.');
      return;
    }

    setError('');
    const subject = encodeURIComponent(
      `New ${badgeText || 'Order'} Inquiry: ${productName} - ${name.trim()}`
    );
    const body = encodeURIComponent(buildMessageText());

    window.location.href = `mailto:${CONTACT_PERSON.email}?subject=${subject}&body=${body}`;

    onSuccessToast(
      'Email Ready to Send!',
      `Your email app opened with all details addressed to ${CONTACT_PERSON.email}. Click Send in your mail app to complete.`
    );
    resetAndClose();
  };

  // WhatsApp Button -> Direct ga Contact Person WhatsApp chat open chestundi
  const handleSendWhatsApp = () => {
    if (!name.trim() || !phone.trim() || !qty.trim()) {
      setError('Please fill in your Name, Phone number, and Quantity.');
      return;
    }

    setError('');
    const whatsappText =
      `Hello CoastalAqua,%0A` +
      `*Inquiry Type:* ${encodeURIComponent(badgeText || 'Product Inquiry')}%0A` +
      `*Product:* ${encodeURIComponent(productName)}%0A` +
      `*Name:* ${encodeURIComponent(name.trim())}%0A` +
      `*Phone:* ${encodeURIComponent(phone.trim())}%0A` +
      `*Quantity:* ${encodeURIComponent(qty.trim())}` +
      `${city.trim() ? `%0A*Location:* ${encodeURIComponent(city.trim())}` : ''}` +
      `${notes.trim() ? `%0A*Notes:* ${encodeURIComponent(notes.trim())}` : ''}`;

    window.open(
      `https://wa.me/${CONTACT_PERSON.whatsappNumber}?text=${whatsappText}`,
      '_blank',
      'noopener,noreferrer'
    );

    onSuccessToast(
      'Opening WhatsApp!',
      `Your inquiry for "${productName}" (${qty.trim()}) is ready to send on WhatsApp.`
    );
    resetAndClose();
  };

  return (
    <div
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm"
    >
      <div className="bg-white rounded-2xl max-w-lg w-full p-6 sm:p-7 shadow-2xl border border-slate-200 relative">
        <button
          onClick={onClose}
          aria-label="Close modal"
          className="absolute top-4 right-4 p-2 rounded-xl text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 rounded-xl bg-coastal-50 text-coastal-600 flex items-center justify-center">
            <ShoppingBag className="w-5 h-5" />
          </div>
          <div>
            <span className="text-[11px] font-bold uppercase tracking-wider text-coastal-600">
              {badgeText || 'Product Inquiry'}
            </span>
            <h3 className="font-display font-bold text-lg text-slate-900 leading-tight">
              Request Quote / Order
            </h3>
          </div>
        </div>

        <form onSubmit={handleSendEmail} className="space-y-3.5" noValidate>
          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">
              Selected Item / Formulation
            </label>
            <input
              type="text"
              value={productName}
              readOnly
              className="w-full px-3.5 py-2 text-sm font-semibold bg-slate-100 text-slate-800 rounded-xl border border-slate-200"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">Your Name *</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                placeholder="Full Name"
                className="w-full px-3.5 py-2 text-sm rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-coastal-500"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">Phone / WhatsApp *</label>
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                required
                placeholder="+91 98490 XXXXX"
                className="w-full px-3.5 py-2 text-sm rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-coastal-500"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">Quantity Needed *</label>
              <input
                type="text"
                value={qty}
                onChange={(e) => setQty(e.target.value)}
                required
                placeholder="e.g., 25 kg / 10 Packs"
                className="w-full px-3.5 py-2 text-sm rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-coastal-500"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">Delivery City / Town</label>
              <input
                type="text"
                value={city}
                onChange={(e) => setCity(e.target.value)}
                placeholder="e.g., Nellore, Chennai, Hyd"
                className="w-full px-3.5 py-2 text-sm rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-coastal-500"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">
              Notes (Cutting style / Datasheet request)
            </label>
            <textarea
              rows={2}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Optional details..."
              className="w-full px-3.5 py-2 text-sm rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-coastal-500"
            />
          </div>

          {error && (
            <div className="text-xs font-semibold text-rose-600 bg-rose-50 border border-rose-200 px-3 py-2 rounded-xl">
              {error}
            </div>
          )}

          <div className="pt-1 flex flex-col sm:flex-row gap-2.5">
            <button
              type="submit"
              className="flex-1 inline-flex items-center justify-center gap-2 bg-coastal-600 hover:bg-coastal-700 text-white font-semibold text-sm py-2.5 px-4 rounded-xl shadow-sm transition cursor-pointer"
            >
              <Mail className="w-4 h-4" />
              <span>Send via Email</span>
            </button>
            <button
              type="button"
              onClick={handleSendWhatsApp}
              className="flex-1 inline-flex items-center justify-center gap-1.5 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-sm py-2.5 px-4 rounded-xl transition cursor-pointer"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Send via WhatsApp</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
import React, { useState, useEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import InquiryModal from './components/InquiryModal';
import Toast from './components/Toast';
import HomePage from './pages/HomePage';
import ProductsPage from './pages/ProductsPage';
import MedicinesPage from './pages/MedicinesPage';
import QualityPage from './pages/QualityPage';
import ContactPage from './pages/ContactPage';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

export default function App() {
  const [modalState, setModalState] = useState({
    isOpen: false,
    productName: '',
    badgeText: 'Product Inquiry',
  });

  const [toast, setToast] = useState({
    visible: false,
    title: '',
    desc: '',
  });

  const openInquiryModal = (productName, badgeText = 'Product Inquiry') => {
    setModalState({
      isOpen: true,
      productName,
      badgeText,
    });
  };

  const closeInquiryModal = () => {
    setModalState((prev) => ({ ...prev, isOpen: false }));
  };

  const showToast = (title, desc) => {
    setToast({ visible: true, title, desc });
  };

  useEffect(() => {
    if (!toast.visible) return;
    const timer = setTimeout(() => {
      setToast((prev) => ({ ...prev, visible: false }));
    }, 6500);
    return () => clearTimeout(timer);
  }, [toast.visible]);

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-800">
      <ScrollToTop />
      <Navbar onOpenModal={openInquiryModal} />

      <main className="flex-1">
        <Routes>
          <Route path="/" element={<HomePage onOpenModal={openInquiryModal} />} />
          <Route path="/products" element={<ProductsPage onOpenModal={openInquiryModal} />} />
          <Route path="/medicines" element={<MedicinesPage onOpenModal={openInquiryModal} />} />
          <Route path="/quality" element={<QualityPage />} />
          <Route path="/contact" element={<ContactPage onSuccessToast={showToast} />} />
        </Routes>
      </main>

      <Footer />

      <InquiryModal
        isOpen={modalState.isOpen}
        onClose={closeInquiryModal}
        productName={modalState.productName}
        badgeText={modalState.badgeText}
        onSuccessToast={showToast}
      />

      <Toast
        toast={toast}
        onClose={() => setToast((prev) => ({ ...prev, visible: false }))}
      />
    </div>
  );
}

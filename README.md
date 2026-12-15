# CoastalAqua & Seafoods — React.js Multi-Page Website

Complete React.js + Vite + Tailwind CSS + Lucide Icons multi-page web application matching the CoastalAqua & Seafoods UI.

## Folder Structure

```text
coastalaqua-react-app/
├── index.html
├── package.json
├── postcss.config.js
├── tailwind.config.js
├── vite.config.js
└── src/
    ├── main.jsx
    ├── index.css
    ├── App.jsx
    ├── data/
    │   └── catalogData.js         # Seafood products & aquaculture medicines data
    ├── components/
    │   ├── Navbar.jsx             # Top announcement bar + sticky header + mobile menu
    │   ├── Footer.jsx             # 4-column footer with quick links & hub address
    │   ├── SeafoodCard.jsx        # Product card with image, badge, specs & rate
    │   ├── MedicineCard.jsx       # Aquaculture medicine card with composition & dosage
    │   ├── InquiryModal.jsx       # Quick order/quote modal with WhatsApp integration
    │   └── Toast.jsx              # Confirmation toast notification
    └── pages/
        ├── HomePage.jsx           # Hero banner, featured seafoods, medicines & highlights
        ├── ProductsPage.jsx       # Filterable seafood catalog (Card View & Rate Sheet Table)
        ├── MedicinesPage.jsx      # Filterable aquaculture medicines & supplements catalog
        ├── QualityPage.jsx        # Cold-chain integrity, FSSAI/CAA compliance & lab support
        └── ContactPage.jsx        # Kavali hub contact details, WhatsApp desk & inquiry form
```

## How to Run

1. Extract `coastalaqua-react-app.zip`.
2. Open PowerShell or Terminal inside `coastalaqua-react-app`:
   ```powershell
   npm install
   npm run dev
   ```
3. Open `http://localhost:3000` in your browser.

export const seafoodProducts = [
  {
    id: 'sf-1',
    name: 'Vannamei White Prawns',
    localName: 'Litopenaeus vannamei',
    category: 'Prawns & Shrimp',
    badge: 'Export Grade',
    badgeColor: 'bg-coastal-100 text-coastal-800 border-coastal-200',
    specs: '30–40 & 40–50 Count/kg • HOSO / PD / IQF',
    price: '₹440',
    unit: '/ kg',
    origin: 'Kavali & Nellore Farms',
    image: 'https://images.unsplash.com/photo-1565680018434-b513d5e5fd47?auto=format&fit=crop&w=700&q=80'
  },
  {
    id: 'sf-2',
    name: 'Black Tiger Shrimp',
    localName: 'Penaeus monodon',
    category: 'Prawns & Shrimp',
    badge: 'Fresh / IQF',
    badgeColor: 'bg-emerald-100 text-emerald-800 border-emerald-200',
    specs: '15–20 & 20–30 Count/kg • Jumbo Whole / Headless',
    price: '₹680',
    unit: '/ kg',
    origin: 'Bay of Bengal Coastal Creek',
    image: 'https://images.unsplash.com/photo-1615141982883-c7ad0e69fd62?auto=format&fit=crop&w=700&q=80'
  },
  {
    id: 'sf-3',
    name: 'Seer Fish (Vanjaram)',
    localName: 'Indo-Pacific King Mackerel',
    category: 'Marine Fish',
    badge: 'Fresh Catch',
    badgeColor: 'bg-sky-100 text-sky-800 border-sky-200',
    specs: '2.5 kg – 6 kg Whole / Curry Steaks (18mm)',
    price: '₹790',
    unit: '/ kg',
    origin: 'Krishnapatnam Harbor',
    image: 'https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&w=700&q=80'
  },
  {
    id: 'sf-4',
    name: 'Silver Pomfret (Chanduva)',
    localName: 'Pampus argenteus',
    category: 'Marine Fish',
    badge: 'Export Grade',
    badgeColor: 'bg-coastal-100 text-coastal-800 border-coastal-200',
    specs: '300g – 600g per piece • Whole Cleaned / Gutted',
    price: '₹650',
    unit: '/ kg',
    origin: 'Nizampatnam & Kavali Coast',
    image: 'https://images.unsplash.com/photo-1534943441045-1009d7cb0bb9?auto=format&fit=crop&w=700&q=80'
  },
  {
    id: 'sf-5',
    name: 'Live & Chilled Mud Crab',
    localName: 'Scylla serrata',
    category: 'Crabs & Lobsters',
    badge: 'Live / Chilled',
    badgeColor: 'bg-amber-100 text-amber-800 border-amber-200',
    specs: '400g – 800g+ XL Grade • Tied & Ventilated Box',
    price: '₹850',
    unit: '/ kg',
    origin: 'Pulicat & Estuarine Lagoons',
    image: 'https://images.unsplash.com/photo-1553659971-f01207815844?auto=format&fit=crop&w=700&q=80'
  },
  {
    id: 'sf-6',
    name: 'Spiny Rock Lobster',
    localName: 'Panulirus homarus',
    category: 'Crabs & Lobsters',
    badge: 'Frozen / Live',
    badgeColor: 'bg-purple-100 text-purple-800 border-purple-200',
    specs: '300g – 700g per piece • HORECA & Export Spec',
    price: '₹1,450',
    unit: '/ kg',
    origin: 'South AP Deep Sea Landing',
    image: 'https://images.unsplash.com/photo-1559737558-2f5a35f4523b?auto=format&fit=crop&w=700&q=80'
  },
  {
    id: 'sf-7',
    name: 'Rohu (Seelavathi)',
    localName: 'Labeo rohita',
    category: 'Freshwater Fish',
    badge: 'Fresh Harvest',
    badgeColor: 'bg-emerald-100 text-emerald-800 border-emerald-200',
    specs: '1.2 kg – 2.5 kg • Whole / Bengali Cut / Curry Cut',
    price: '₹185',
    unit: '/ kg',
    origin: 'Nellore & Kolleru Freshwater Tanks',
    image: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=700&q=80'
  },
  {
    id: 'sf-8',
    name: 'Katla (Bocha)',
    localName: 'Labeo catla',
    category: 'Freshwater Fish',
    badge: 'Fresh Harvest',
    badgeColor: 'bg-emerald-100 text-emerald-800 border-emerald-200',
    specs: '1.5 kg – 3.5 kg • Whole Cleaned / Steaks',
    price: '₹195',
    unit: '/ kg',
    origin: 'West Godavari & Nellore Farms',
    image: 'https://images.unsplash.com/photo-1510130387422-82bed34b37e9?auto=format&fit=crop&w=700&q=80'
  }
];

export const seafoodCategories = [
  'All',
  'Prawns & Shrimp',
  'Marine Fish',
  'Crabs & Lobsters',
  'Freshwater Fish'
];

export const aquaMedicines = [
  {
    id: 'med-1',
    name: 'Gut Probiotic Plus',
    category: 'Probiotics & Water Quality',
    tag: 'High Potency 10 Billion CFU/g',
    composition: 'Multi-strain Bacillus subtilis, Lactobacillus acidophilus, Saccharomyces cerevisiae & digestive enzymes.',
    purpose: 'Suppresses Vibrio pathogens in shrimp hepatopancreas, improves feed conversion ratio (FCR), and prevents white feces syndrome.',
    dosage: '5 – 10 g per kg of feed (mix with binder gel, shade dry 20 mins before feeding).',
    packSize: '1 kg Foil Pouch / 5 kg HDPE Drum'
  },
  {
    id: 'med-2',
    name: 'Pond Water Conditioner (Zeolite)',
    category: 'Probiotics & Water Quality',
    tag: 'Ammonia & H2S Binder',
    composition: 'Activated Aluminum Silicate (Clinoptilolite > 85% purity) enriched with Yucca schidigera extract.',
    purpose: 'Rapidly adsorbs toxic unionized ammonia, hydrogen sulfide, and heavy metals from pond bottom sludge; stabilizes DO levels.',
    dosage: '15 – 25 kg per acre (1m water depth) broadcast evenly during morning aeration.',
    packSize: '10 kg & 25 kg Moisture-Proof Bags'
  },
  {
    id: 'med-3',
    name: 'Vitamin C + Immunity Booster',
    category: 'Feed Supplements',
    tag: 'Coated Heat-Stable Formula',
    composition: 'L-Ascorbyl-2-Polyphosphate (35% active Vit-C), Beta-Glucans, Astaxanthin & chelated Selenium.',
    purpose: 'Builds non-specific immunity against WSSV/EHP stress, accelerates molting recovery, and enhances shell coloration.',
    dosage: '3 – 5 g per kg of feed during high-density culture or sudden weather/salinity fluctuations.',
    packSize: '500 g & 1 kg Jar'
  },
  {
    id: 'med-4',
    name: 'Mineral Forte',
    category: 'Mineral Mixes',
    tag: 'Bio-Available Chelated Blend',
    composition: 'Balanced Macro & Micro Minerals (Calcium, Magnesium, Potassium, Phosphorus, Zinc, Copper, Cobalt) in 1:3 Ca:Mg ratio.',
    purpose: 'Prevents loose shell, cramp tail, and molting mortality in low-salinity and bore-well shrimp ponds.',
    dosage: '10 kg per acre in pond water every 10 days, or 10 g/kg in daily feed.',
    packSize: '5 kg & 10 kg Bucket'
  },
  {
    id: 'med-5',
    name: 'Bio-Sanitizer (BKC 80% + Glutaraldehyde)',
    category: 'Disease Control & Sanitizers',
    tag: 'Broad-Spectrum Biosecurity',
    composition: 'Benzalkonium Chloride (80% w/v) synergized with stabilized Glutaraldehyde surfactant.',
    purpose: 'Controls external bacterial gill rot, tail rot, protozoan fouling, and disinfects pond water prior to stocking.',
    dosage: '1.5 – 2.5 Liters per acre diluted in 100L pond water with aerators running.',
    packSize: '1 Liter & 5 Liter Can'
  },
  {
    id: 'med-6',
    name: 'Oxy-Release Granules',
    category: 'Disease Control & Sanitizers',
    tag: 'Emergency DO Rescue',
    composition: 'Sodium Percarbonate coated slow-release oxygen complex (13.5% active available oxygen).',
    purpose: 'Provides immediate dissolved oxygen boost during night-time DO crashes, cloudy weather, or algal die-offs.',
    dosage: '2 – 4 kg per acre broadcast across pond bottom and feeding zones.',
    packSize: '1 kg & 5 kg Zip Pouch'
  }
];

export const medicineCategories = [
  'All',
  'Probiotics & Water Quality',
  'Feed Supplements',
  'Disease Control & Sanitizers',
  'Mineral Mixes'
];

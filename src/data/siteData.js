import ganChargerImg from '../assets/images/products/gan-charger.jpg';
import powerBankImg from '../assets/images/products/power-bank.jpg';
import powerStationImg from '../assets/images/products/power-station.jpg';
import wirelessDockImg from '../assets/images/products/wireless-dock.jpg';
import powerStripImg from '../assets/images/products/power-strip.jpg';
import usbcCableImg from '../assets/images/products/usbc-cable.jpg';
import iphoneProImg from '../assets/images/products/iphone-pro.jpg';
import iphoneStandardImg from '../assets/images/products/iphone-standard.svg';
import samsungUltraImg from '../assets/images/products/samsung-ultra.jpg';
import samsungFoldableImg from '../assets/images/products/samsung-foldable.svg';
import pixelProImg from '../assets/images/products/pixel-pro.jpg';
import pixelFoldImg from '../assets/images/products/pixel-fold.jpg';

export const siteConfig = {
  companyName: 'POWERKINGIEL',
  tagline: 'Power Gadget Company',
  fullTitle: 'POWERKINGIEL — Power Gadget Company',
  description:
    'Global wholesale supplier of flagship smartphones (Apple iPhone, Samsung Galaxy, Google Pixel) and next-generation GaN fast chargers, power banks, and power gadgets.',
  foundedYear: '2018',
  email: 'info@powerkingiel.hk',
  supportEmail: 'info@powerkingiel.hk',
  phone: '+852 55249421',
  phoneHref: 'tel:+85255249421',
  whatsapp: '+852 55249421',
  businessHours: 'Monday – Friday: 9:00 AM – 7:00 PM (HKT)',
  weekendNote: 'Saturday & Sunday: Closed (24/7 Online Inquiry Desk)',
  offices: [
    {
      name: 'Headquarters & Trade Office',
      addressLine1: 'RM A, 8F STAR MANSION, 3-5 MINDEN ROW',
      addressLine2: 'TSIM SHA TSUI, KOWLOON',
      phone: '+852 55249421',
      email: 'info@powerkingiel.hk',
    },
  ],
  socialLinks: [
    { label: 'LinkedIn', href: '#contact' },
    { label: 'WhatsApp', href: '#contact' },
    { label: 'Instagram', href: '#contact' },
  ],
};

export const navLinks = [
  { label: 'Home', path: '/' },
  { label: 'About Us', path: '/about' },
  { label: 'Products', path: '/products' },
  { label: 'Contact Us', path: '/contact' },
];

export const heroStats = [
  { value: '1–3 Days', label: 'Fast Order Dispatch' },
  { value: '100% QC', label: 'Factory Unlocked & Tested' },
  { value: '45+ Countries', label: 'Global B2B Fulfillment' },
  { value: '24/7', label: 'Dedicated Account Desk' },
];

export const corePillars = [
  {
    id: 'pricing',
    title: 'Competitive Wholesale Pricing',
    description:
      'Direct B2B sourcing on flagship smartphones and power electronics, ensuring healthy retail margins for distributors and resellers.',
    iconName: 'BadgeDollarSign',
  },
  {
    id: 'shipping',
    title: 'Rapid 1–3 Day Global Dispatch',
    description:
      'Streamlined export handling with trusted international couriers including FedEx, UPS, and DHL Express for reliable worldwide delivery.',
    iconName: 'Plane',
  },
  {
    id: 'quality',
    title: 'Verified Genuine Devices',
    description:
      'Every iPhone, Samsung Galaxy, Google Pixel, and power gadget undergoes strict IMEI, seal, and CE/FCC/RoHS compliance verification.',
    iconName: 'ShieldCheck',
  },
  {
    id: 'support',
    title: 'Dedicated Account Management',
    description:
      'Personalized pre-order sourcing and responsive post-sales technical support from a single point of contact.',
    iconName: 'Headphones',
  },
];

export const productCategories = [
  'All',
  'Apple iPhone',
  'Samsung',
  'Google Pixel',
  'Power Gadgets',
];

export const products = [
  // ================= APPLE IPHONE =================
  {
    id: 'apple-16-pro-max',
    name: 'Apple iPhone 16 Pro Max',
    category: 'Apple iPhone',
    badge: 'Flagship',
    powerSpec: '6.9" Super Retina XDR • A18 Pro',
    moq: 'MOQ: 5 Units',
    image: iphoneProImg,
    description:
      'Grade 5 Titanium flagship with 4K 120fps Dolby Vision capture, Camera Control, and global 5G factory-unlocked compatibility.',
    specs: ['256GB / 512GB / 1TB', 'Desert / Natural / Black / White', 'Global Dual-SIM & eSIM'],
  },
  {
    id: 'apple-16-pro',
    name: 'Apple iPhone 16 Pro',
    category: 'Apple iPhone',
    badge: 'Best Seller',
    powerSpec: '6.3" ProMotion 120Hz • A18 Pro',
    moq: 'MOQ: 5 Units',
    image: iphoneProImg,
    description:
      'Pro-grade titanium chassis featuring 5x Telephoto lens, studio-quality mics, and USB-C 10Gbps data transfer.',
    specs: ['128GB / 256GB / 512GB / 1TB', 'US / JP / EU / HK Specs', 'Sealed Brand New'],
  },
  {
    id: 'apple-16-plus',
    name: 'Apple iPhone 16 Plus',
    category: 'Apple iPhone',
    badge: 'Big Screen',
    powerSpec: '6.7" Super Retina XDR • A18 Chip',
    moq: 'MOQ: 5 Units',
    image: iphoneStandardImg,
    description:
      'Extended battery endurance with 48MP Fusion camera, Action button, and vibrant anodized aluminum finishes.',
    specs: ['128GB / 256GB / 512GB', 'All 5 Official Colors', 'Factory Unlocked'],
  },
  {
    id: 'apple-16',
    name: 'Apple iPhone 16',
    category: 'Apple iPhone',
    badge: 'High Demand',
    powerSpec: '6.1" OLED • A18 • Apple Intelligence',
    moq: 'MOQ: 10 Units',
    image: iphoneStandardImg,
    description:
      'Core iPhone 16 series built for Apple Intelligence with Camera Control and next-generation thermal efficiency.',
    specs: ['128GB / 256GB / 512GB', 'MagSafe & Qi2 Ready', '1–3 Day Export Dispatch'],
  },
  {
    id: 'apple-16e',
    name: 'Apple iPhone 16e',
    category: 'Apple iPhone',
    badge: 'Value Leader',
    powerSpec: '6.1" OLED • A18 • C1 5G Modem',
    moq: 'MOQ: 10 Units',
    image: iphoneStandardImg,
    description:
      'High-margin enterprise and retail model delivering A18 speed, Face ID, USB-C charging, and full Apple Intelligence support.',
    specs: ['128GB / 256GB / 512GB', 'Black & White Matte', 'Enterprise Bulk Ready'],
  },
  {
    id: 'apple-15-pro-series',
    name: 'Apple iPhone 15 Pro / 15 Pro Max',
    category: 'Apple iPhone',
    badge: 'Pro Wholesale',
    powerSpec: 'A17 Pro • Titanium • USB-C',
    moq: 'MOQ: 5 Units',
    image: iphoneProImg,
    description:
      'Proven wholesale volume favorite available in sealed new and Grade-A inspected configurations for international resellers.',
    specs: ['128GB / 256GB / 512GB / 1TB', 'IMEI Verified Clean', 'Global Band Support'],
  },
  {
    id: 'apple-15-14-series',
    name: 'Apple iPhone 15 / 14 / 13 Series',
    category: 'Apple iPhone',
    badge: 'Volume Stock',
    powerSpec: 'Global Unlocked • Multi-Generation',
    moq: 'MOQ: 10 Units',
    image: iphoneStandardImg,
    description:
      'Consistent wholesale allocation across iPhone 15, 14, and 13 series in retail-ready sealed or CPO boxes.',
    specs: ['64GB to 512GB Capacities', 'US / JP / Global Variants', 'FedEx & DHL Insured'],
  },

  // ================= SAMSUNG GALAXY =================
  {
    id: 'samsung-s25-ultra',
    name: 'Samsung Galaxy S25 Ultra',
    category: 'Samsung',
    badge: 'Flagship',
    powerSpec: '6.9" QHD+ AMOLED • Snapdragon 8 Elite',
    moq: 'MOQ: 5 Units',
    image: samsungUltraImg,
    description:
      'Titanium-framed Ultra flagship with integrated S Pen, 200MP ProVisual Engine camera, and Galaxy AI suite.',
    specs: ['256GB / 512GB / 1TB', 'Titanium Black / Gray / Silverblue', 'Global Unlocked 5G'],
  },
  {
    id: 'samsung-s25-plus',
    name: 'Samsung Galaxy S25 / S25+',
    category: 'Samsung',
    badge: 'Best Seller',
    powerSpec: '6.2" & 6.7" Dynamic AMOLED 2X • 120Hz',
    moq: 'MOQ: 5 Units',
    image: samsungUltraImg,
    description:
      'Slim flagship duo powered by Snapdragon 8 Elite for Galaxy with 12GB RAM across all storage tiers.',
    specs: ['128GB / 256GB / 512GB', 'Dual-SIM + eSIM', '45W Super Fast Charge'],
  },
  {
    id: 'samsung-s24-ultra',
    name: 'Samsung Galaxy S24 Ultra',
    category: 'Samsung',
    badge: 'Top Export',
    powerSpec: '6.8" Anti-Reflective • 200MP Quad Tele',
    moq: 'MOQ: 5 Units',
    image: samsungUltraImg,
    description:
      'High-demand wholesale titanium flagship featuring 5x optical periscope zoom and Gorilla Armor glass.',
    specs: ['256GB / 512GB / 1TB', 'Built-In S Pen', 'Global International Spec'],
  },
  {
    id: 'samsung-z-fold6',
    name: 'Samsung Galaxy Z Fold6',
    category: 'Samsung',
    badge: 'Foldable Pro',
    powerSpec: '7.6" Foldable AMOLED • Dual-Screen',
    moq: 'MOQ: 3 Units',
    image: samsungFoldableImg,
    description:
      'Ultra-slim Armor Aluminum foldable powerhouse with multi-window productivity and IP48 durability.',
    specs: ['256GB / 512GB / 1TB', 'Silver Shadow / Navy / Crafted Black', 'S Pen Fold Compatible'],
  },
  {
    id: 'samsung-z-flip6',
    name: 'Samsung Galaxy Z Flip6',
    category: 'Samsung',
    badge: 'Compact Fold',
    powerSpec: '3.4" FlexWindow • 50MP FlexCam',
    moq: 'MOQ: 5 Units',
    image: samsungFoldableImg,
    description:
      'Pocketable clamshell flagship with vapor chamber cooling, 4,000mAh battery, and AI-assisted cover screen.',
    specs: ['256GB / 512GB • 12GB RAM', 'All Official Retail Colors', 'Factory Sealed'],
  },
  {
    id: 'samsung-a55-a35',
    name: 'Samsung Galaxy A55 & A35 5G',
    category: 'Samsung',
    badge: 'Volume Seller',
    powerSpec: '6.6" 120Hz Super AMOLED • IP67',
    moq: 'MOQ: 15 Units',
    image: samsungUltraImg,
    description:
      'Fast-moving mid-range 5G lineup with metal frame (A55), OIS triple cameras, and 5,000mAh all-day battery.',
    specs: ['128GB / 256GB Expandable', 'Dual-SIM Global Firmware', 'High Retail Turnover'],
  },
  {
    id: 'samsung-tab-s10',
    name: 'Samsung Galaxy Tab S10+ / S10 Ultra',
    category: 'Samsung',
    badge: 'Enterprise Tab',
    powerSpec: '12.4" & 14.6" Anti-Reflection OLED',
    moq: 'MOQ: 5 Units',
    image: samsungFoldableImg,
    description:
      'Flagship Android tablets with bundled S Pen, IP68 resistance, and Samsung DeX desktop workstation mode.',
    specs: ['Wi-Fi & 5G Models', '256GB / 512GB / 1TB', 'Bundled S Pen Inside'],
  },

  // ================= GOOGLE PIXEL =================
  {
    id: 'pixel-9-pro-xl',
    name: 'Google Pixel 9 Pro XL',
    category: 'Google Pixel',
    badge: 'Flagship',
    powerSpec: '6.8" Super Actua • Tensor G4',
    moq: 'MOQ: 5 Units',
    image: pixelProImg,
    description:
      'Google’s largest Pro Pixel featuring 16GB RAM, triple 50MP/48MP/48MP pro camera bar, and 7 years of OS updates.',
    specs: ['128GB / 256GB / 512GB / 1TB', 'Obsidian / Hazel / Porcelain / Rose', 'Factory Unlocked'],
  },
  {
    id: 'pixel-9-pro',
    name: 'Google Pixel 9 Pro',
    category: 'Google Pixel',
    badge: 'Pro Compact',
    powerSpec: '6.3" LTPO Super Actua • 16GB RAM',
    moq: 'MOQ: 5 Units',
    image: pixelProImg,
    description:
      'Full Pro triple-lens camera system and Super Res Zoom in a sleek palm-friendly 6.3-inch matte glass form factor.',
    specs: ['128GB / 256GB / 512GB', 'Gemini Advanced Ready', 'US / JP / EU Global 5G'],
  },
  {
    id: 'pixel-9',
    name: 'Google Pixel 9',
    category: 'Google Pixel',
    badge: 'Best Seller',
    powerSpec: '6.3" Actua OLED • Tensor G4 • 12GB',
    moq: 'MOQ: 5 Units',
    image: pixelProImg,
    description:
      'Redesigned satin metal frame with 50MP main + 48MP ultrawide cameras and fast ultrasonic fingerprint unlock.',
    specs: ['128GB / 256GB', 'Obsidian / Porcelain / Wintergreen', 'Sealed Retail Box'],
  },
  {
    id: 'pixel-9-pro-fold',
    name: 'Google Pixel 9 Pro Fold',
    category: 'Google Pixel',
    badge: 'Ultra-Thin Fold',
    powerSpec: '8.0" Super Actua Flex • Tensor G4',
    moq: 'MOQ: 3 Units',
    image: pixelFoldImg,
    description:
      'Precision flat-folding flagship with dual 120Hz OLED displays, 16GB RAM, and triple rear camera bar.',
    specs: ['256GB / 512GB', 'Obsidian / Porcelain', 'Unlocked Worldwide 5G'],
  },
  {
    id: 'pixel-8a-8-series',
    name: 'Google Pixel 8a & Pixel 8 Series',
    category: 'Google Pixel',
    badge: 'Value Wholesale',
    powerSpec: 'Tensor G3 • 120Hz Actua • Unlocked',
    moq: 'MOQ: 10 Units',
    image: pixelFoldImg,
    description:
      'Top-performing value Pixel models with Best Take, Magic Editor, IP67 protection, and multi-year Android support.',
    specs: ['128GB / 256GB', 'US / JP / Global Variants', 'Competitive Bulk Pricing'],
  },

  // ================= POWER GADGETS =================
  {
    id: 'pk-gan-140',
    name: 'KingVolt 140W GaN Pro Charger',
    category: 'Power Gadgets',
    badge: 'Best Seller',
    powerSpec: '140W PD 3.1 • 4 Ports',
    moq: 'MOQ: 20 Units',
    image: ganChargerImg,
    description:
      'Compact gallium nitride desktop and wall adapter capable of charging two laptops and two mobile devices simultaneously with dynamic power allocation.',
    specs: ['3× USB-C + 1× USB-A', 'GaN III Thermal Architecture', 'US / EU / UK / JP Plugs'],
  },
  {
    id: 'pk-bank-27k',
    name: 'VoltCrown 27,000mAh PD Power Bank',
    category: 'Power Gadgets',
    badge: 'Airline Safe',
    powerSpec: '100W Bi-Directional • 99.9Wh',
    moq: 'MOQ: 25 Units',
    image: powerBankImg,
    description:
      'High-density lithium-polymer power bank featuring a real-time OLED wattage display, pass-through charging, and rugged aluminum chassis.',
    specs: ['99.9Wh Flight Approved', 'Smart OLED Wattage Meter', 'Dual 100W USB-C PD'],
  },
  {
    id: 'pk-station-600',
    name: 'TitanCore 600W Portable Power Station',
    category: 'Power Gadgets',
    badge: 'Enterprise Choice',
    powerSpec: '512Wh LiFePO4 • Pure Sine Wave',
    moq: 'MOQ: 5 Units',
    image: powerStationImg,
    description:
      'Long-life LiFePO4 battery station engineered for field teams, outdoor retail, and emergency backup with solar MPPT fast input.',
    specs: ['3,500+ Charge Cycles', 'AC + DC + USB-C Outputs', 'Solar MPPT Ready'],
  },
  {
    id: 'pk-dock-3in1',
    name: 'AeroCharge 3-in-1 Qi2 Magnetic Dock',
    category: 'Power Gadgets',
    badge: 'Qi2 Certified',
    powerSpec: '15W MagSafe + Watch + Earbuds',
    moq: 'MOQ: 30 Units',
    image: wirelessDockImg,
    description:
      'Foldable CNC-machined magnetic charging stand engineered for flagship smartphones, smartwatches, and wireless earbuds.',
    specs: ['15W Qi2 Fast Alignment', 'Foreign Object Detection', 'Travel-Ready Folding Design'],
  },
  {
    id: 'pk-strip-gan',
    name: 'SurgeGuard 65W Smart Power Strip',
    category: 'Power Gadgets',
    badge: 'Office Essential',
    powerSpec: '4000J Surge • 6 AC + 4 USB',
    moq: 'MOQ: 30 Units',
    image: powerStripImg,
    description:
      'Integrated GaN USB-C workstation strip with heavy-duty surge protection, overload breaker, and fire-retardant polycarbonate housing.',
    specs: ['65W Built-in USB-C PD', '4000J Surge Protection', '2m Braided Heavy Cord'],
  },
  {
    id: 'pk-cable-240',
    name: 'HyperLink 240W Kevlar USB-C Cable',
    category: 'Power Gadgets',
    badge: 'OEM Ready',
    powerSpec: '240W EPR • E-Marker Chip',
    moq: 'MOQ: 100 Units',
    image: usbcCableImg,
    description:
      'Ultra-durable aramid-fiber braided USB-C cable tested for 30,000+ bends with smart E-Marker voltage regulation.',
    specs: ['USB-IF E-Marker IC', 'Aluminum Strain Relief', '1.2m / 2m Lengths'],
  },
];

export const tradeSteps = [
  {
    step: '01',
    title: 'Request Stock & Wholesale List',
    description:
      'Submit your target smartphone models, power gadget categories, regional specs, and volume requirements via our inquiry desk.',
  },
  {
    step: '02',
    title: 'Quotation & Allocation',
    description:
      'Receive tiered B2B pricing, live inventory availability, and optional OEM branding specifications within 24 hours.',
  },
  {
    step: '03',
    title: 'Quality Check & Dispatch',
    description:
      'Orders undergo pre-shipment IMEI, seal, and voltage verification and leave our warehouse within 1–3 business days.',
  },
  {
    step: '04',
    title: 'Global Courier Delivery',
    description:
      'Track insured shipments end-to-end via FedEx, UPS, or DHL Express with full commercial export documentation.',
  },
];

export const shippingPartners = [
  { name: 'FedEx Express', note: 'Priority Air Freight & Door-to-Door' },
  { name: 'UPS Worldwide', note: 'Expedited Commercial Parcels' },
  { name: 'DHL Express', note: 'Global Customs-Cleared Delivery' },
  { name: 'OEM / ODM Ready', note: 'Custom Packaging & Private Label' },
];

export const faqItems = [
  {
    question: 'Are your Apple iPhone, Samsung Galaxy, and Google Pixel devices factory unlocked?',
    answer:
      'Yes. All wholesale smartphones supplied by POWERKINGIEL are factory unlocked with clean IMEIs and are sourced in US, JP, EU, or global international specifications according to your market needs.',
  },
  {
    question: 'How fast are orders processed and shipped after confirmation?',
    answer:
      'In-stock wholesale orders are typically packed, QC-verified, and dispatched within 1 to 3 business days via FedEx, UPS, or DHL Express.',
  },
  {
    question: 'Are POWERKINGIEL power gadgets certified for international markets?',
    answer:
      'All power gadgets are built with multi-protection circuitry (OVP, OCP, OTP, SCP) and carry CE, FCC, RoHS, and UN38.3 battery transport compliance documentation where applicable.',
  },
  {
    question: 'Can we mix smartphones and power accessories in a single wholesale shipment?',
    answer:
      'Yes. You can combine Apple iPhone, Samsung Galaxy, and Google Pixel units with POWERKINGIEL GaN chargers, power banks, and cables in one consolidated export order.',
  },
];

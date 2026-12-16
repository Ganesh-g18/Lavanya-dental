export type WeightKey = '250g' | '500g' | '1kg';
export interface Product {
  id: string; name: string; tagline: string; category: string; origin: string;
  benefit: string[]; image: string; badge?: string; rating: number; reviews: number;
  harvest: string; description: string;
  prices: Record<WeightKey, number>; mrp: Record<WeightKey, number>;
  nutrition: { label: string; value: string }[]; notes: string[];
}

const img = (id: string) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=1100&q=80`;

export const PRODUCTS: Product[] = [
  {
    id: 'root-canal', name: 'Root Canal Treatment', tagline: 'Painless single-visit RCT with rotary endodontics',
    category: 'Root Canal', origin: 'Annanur & Ayappakkam', benefit: ['Pain Relief', 'Tooth Saving'],
    image: img('photo-1609840114035-3c981b782dfe'), badge: 'Bestseller', rating: 4.9, reviews: 312,
    harvest: 'Single-visit · Rotary endodontics',
    description: 'Painless single-visit root canal treatment with rotary endodontics and post-core procedures to save your natural tooth.',
    prices: { '250g': 4500, '500g': 6500, '1kg': 8500 }, mrp: { '250g': 5500, '500g': 7500, '1kg': 9500 },
    nutrition: [{ label: 'Visits', value: '1' }, { label: 'Anaesthesia', value: 'Local' }, { label: 'Follow-up', value: 'Included' }, { label: 'Warranty', value: '1 yr' }],
    notes: ['Painless procedure', 'Rotary endodontics', 'Post-core included'],
  },
  {
    id: 'oral-surgery', name: 'Oral Surgery & Impaction', tagline: 'Safe removal of wisdom teeth by a specialist surgeon',
    category: 'Oral Surgery', origin: 'Annanur & Ayappakkam', benefit: ['Pain Relief', 'Surgical Care'],
    image: img('photo-1588776814546-1ffcf47267a5'), badge: 'Specialist', rating: 4.8, reviews: 198,
    harvest: 'Wisdom teeth · Minor oral surgery',
    description: 'Safe removal of wisdom teeth (impactions) and minor oral surgeries performed by an oral & maxillofacial surgeon.',
    prices: { '250g': 3500, '500g': 5500, '1kg': 7500 }, mrp: { '250g': 4500, '500g': 6500, '1kg': 8500 },
    nutrition: [{ label: 'Type', value: 'Surgical' }, { label: 'Anaesthesia', value: 'Local / GA' }, { label: 'Recovery', value: '3-5 days' }, { label: 'Follow-up', value: 'Included' }],
    notes: ['Specialist surgeon', 'Sterile OT', 'Pain management'],
  },
  {
    id: 'kids-dentistry', name: 'Kids Dentistry (Pedo Care)', tagline: 'Gentle, friendly dental care for children',
    category: 'Kids Dentistry', origin: 'Annanur & Ayappakkam', benefit: ['Kids Care', 'Preventive'],
    image: img('photo-1598256989800-fe5f95da9787'), badge: 'Kids Friendly', rating: 5.0, reviews: 245,
    harvest: 'Pedodontist · Fear-free visits',
    description: 'Gentle, friendly dental care for children by a dedicated pedodontist — making visits fun, not fearful.',
    prices: { '250g': 800, '500g': 1500, '1kg': 2500 }, mrp: { '250g': 1000, '500g': 1800, '1kg': 3000 },
    nutrition: [{ label: 'Age', value: '0-14 yrs' }, { label: 'Type', value: 'Pediatric' }, { label: 'Approach', value: 'Gentle' }, { label: 'Follow-up', value: 'Included' }],
    notes: ['Dedicated pedodontist', 'Fear-free', 'Fun visits'],
  },
  {
    id: 'orthodontics', name: 'Orthodontic Treatment', tagline: 'Invisalign clear aligners & braces',
    category: 'Orthodontics', origin: 'Annanur & Ayappakkam', benefit: ['Alignment', 'Aesthetics'],
    image: img('photo-1609840114035-3c981b782dfe'), badge: 'Invisalign', rating: 4.9, reviews: 167,
    harvest: 'Braces · Clear aligners',
    description: 'Invisalign clear aligners and braces by an experienced orthodontist for a perfectly aligned smile.',
    prices: { '250g': 35000, '500g': 55000, '1kg': 85000 }, mrp: { '250g': 40000, '500g': 60000, '1kg': 95000 },
    nutrition: [{ label: 'Duration', value: '6-18 mo' }, { label: 'Type', value: 'Aligners/Braces' }, { label: 'Consult', value: 'Free' }, { label: 'EMI', value: 'Available' }],
    notes: ['Invisalign certified', 'Modern solutions', 'EMI options'],
  },
  {
    id: 'implants', name: 'Dental Implants', tagline: 'Permanent, natural-looking tooth replacement',
    category: 'Implants', origin: 'Annanur & Ayappakkam', benefit: ['Restoration', 'Confidence'],
    image: img('photo-1629909613654-28e377c37b09'), badge: 'Permanent', rating: 4.9, reviews: 143,
    harvest: 'Titanium implants · Lifetime',
    description: 'Permanent, natural-looking tooth replacement to restore your bite, confidence and smile.',
    prices: { '250g': 25000, '500g': 35000, '1kg': 45000 }, mrp: { '250g': 30000, '500g': 40000, '1kg': 50000 },
    nutrition: [{ label: 'Material', value: 'Titanium' }, { label: 'Lifespan', value: 'Lifetime' }, { label: 'Surgery', value: 'Minor' }, { label: 'Warranty', value: '5 yr' }],
    notes: ['Natural look', 'Lifetime solution', 'Painless'],
  },
  {
    id: 'checkups', name: 'Dental Checkups', tagline: 'Routine exams & digital RVG X-rays',
    category: 'Checkups', origin: 'Annanur & Ayappakkam', benefit: ['Preventive', 'Screening'],
    image: img('photo-1588776814546-1ffcf47267a5'), badge: 'Routine', rating: 4.8, reviews: 420,
    harvest: 'Exam · Cleaning · X-ray',
    description: 'Routine dental exams, digital RVG X-rays and preventive care to catch problems before they begin.',
    prices: { '250g': 500, '500g': 1000, '1kg': 1500 }, mrp: { '250g': 700, '500g': 1200, '1kg': 1800 },
    nutrition: [{ label: 'Duration', value: '30 min' }, { label: 'X-ray', value: 'RVG' }, { label: 'Cleaning', value: 'Included' }, { label: 'Report', value: 'Same day' }],
    notes: ['RVG digital X-ray', 'Preventive care', 'Quick'],
  },
  {
    id: 'whitening', name: 'Teeth Whitening', tagline: 'Professional whitening for a brighter smile',
    category: 'Whitening', origin: 'Annanur & Ayappakkam', benefit: ['Aesthetics', 'Cosmetic'],
    image: img('photo-1609840114035-3c981b782dfe'), badge: 'Cosmetic', rating: 4.9, reviews: 189,
    harvest: 'In-clinic · Safe & quick',
    description: 'Professional teeth whitening for a brighter, radiant smile — safe, quick and long-lasting results.',
    prices: { '250g': 6000, '500g': 9000, '1kg': 12000 }, mrp: { '250g': 7500, '500g': 11000, '1kg': 15000 },
    nutrition: [{ label: 'Duration', value: '60 min' }, { label: 'Shades', value: 'Up to 8' }, { label: 'Method', value: 'In-clinic' }, { label: 'Sensitivity', value: 'Low' }],
    notes: ['Safe & quick', 'Long-lasting', 'Professional'],
  },
];

export const CATEGORIES = ['All', 'Root Canal', 'Oral Surgery', 'Kids Dentistry', 'Orthodontics', 'Implants', 'Checkups', 'Whitening'];
export const BENEFITS = ['All Benefits', 'Pain Relief', 'Kids Care', 'Preventive', 'Aesthetics', 'Restoration'];
export const ORIGINS = ['Annanur', 'Ayappakkam'];
export const FREE_SHIPPING = 999;

export const inr = (n: number) => '₹' + n.toLocaleString('en-IN');
export const per100 = (p: Product, w: WeightKey) => {
  const grams = w === '250g' ? 250 : w === '500g' ? 500 : 1000;
  return Math.round((p.prices[w] / grams) * 100);
};

export interface OriginStory { id: string; region: string; country: string; title: string; body: string; stat: string; statLabel: string; image: string; product: string; }
export const ORIGINS_STORY: OriginStory[] = [
  { id: 'annanur', region: 'Annanur (Main Branch)', country: 'Chennai · TNHB Colony', title: 'Our main branch on TNHB Road', body: '2771, TNHB Rd, Rajammal Nagar, TNHB Colony, Annanur, Ayappakkam, Tamil Nadu 600077. Equipped with in-clinic RVG digital X-ray.', stat: '2', statLabel: 'branches', image: img('photo-1629909613654-28e377c37b09'), product: 'Root Canal Treatment' },
  { id: 'ayappakkam', region: 'Ayappakkam Branch', country: 'Chennai · Thiruverkadu Main Rd', title: 'A second branch for your convenience', body: 'No: 5, Thiruverkadu Main Road, Near Sri Amman Traders, Ayappakkam, Chennai, Tamil Nadu 600077.', stat: '10+', statLabel: 'years of care', image: img('photo-1588776814546-1ffcf47267a5'), product: 'Dental Checkups' },
  { id: 'drnaveen', region: 'Dr. Naveen Kumar Vasan', country: 'Chief Dental Surgeon & Owner', title: 'Expert in root canal & rotary endodontics', body: 'Certified in Continuing Dental Education (CDE) in Rotary Endodontics, delivering precise, gentle and personalised care.', stat: '4+', statLabel: 'specialist doctors', image: img('photo-1609840114035-3c981b782dfe'), product: 'Root Canal Treatment' },
  { id: 'drpedo', region: 'Dr. Ekambareswaran', country: 'Pedodontist', title: 'Gentle, fear-free care for kids', body: 'Child dental specialist focused on gentle, fear-free treatments for kids — from routine checkups to paediatric dental procedures.', stat: '1000s', statLabel: 'happy smiles', image: img('photo-1598256989800-fe5f95da9787'), product: 'Kids Dentistry (Pedo Care)' },
];

export interface BoxFinish { id: string; name: string; desc: string; price: number; swatch: string; ring: string; }
export const BOX_FINISHES: BoxFinish[] = [
  { id: 'emerald', name: 'Consultation Visit', desc: 'Initial exam & treatment plan', price: 500, swatch: 'linear-gradient(135deg,#234237,#4A5D4E 60%,#1C1714)', ring: '#4A5D4E' },
  { id: 'brass', name: 'Follow-up Visit', desc: 'Review & adjustment', price: 300, swatch: 'linear-gradient(135deg,#FAF7F2,#E8D9B8 55%,#C58B38)', ring: '#C58B38' },
  { id: 'teakwood', name: 'Emergency Visit', desc: 'Same-day urgent care', price: 1000, swatch: 'linear-gradient(135deg,#7A4A21,#A8742A 55%,#3E2716)', ring: '#A8742A' },
];
export const HAMPER_ITEMS = PRODUCTS.slice(0, 8);
export const SLOT_OPTIONS = [4, 6, 9] as const;

export const PIN_HINTS: Record<string, { city: string; days: string }> = {
  '400': { city: 'Annanur', days: 'Mon-Sat' }, '110': { city: 'Ayappakkam', days: 'Mon-Sat' },
};

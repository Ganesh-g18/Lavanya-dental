export interface Service {
  id: string; name: string; tagline: string; category: string;
  benefit: string[]; image: string; badge?: string; rating: number; reviews: number;
  duration: string; description: string;
  details: { label: string; value: string }[];
  notes: string[];
}

export const CLINIC_NAME = 'Lavanya Dental Care';
export const CLINIC_BRANCHES = 'Annanur & Ayappakkam';
export const CLINIC_PHONE = '+91 93453 07232';
export const CLINIC_PHONE_HREF = 'tel:+919345307232';
export const CLINIC_WHATSAPP = '+91 73389 38672';
export const CLINIC_WHATSAPP_HREF = 'https://wa.me/917338938672';
export const CLINIC_EMAIL = 'lavanyadentalcare4u@gmail.com';
export const CLINIC_HOURS = 'Mon – Sat · 9:30 AM – 8:30 PM';

const img = (id: string) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=1100&q=80`;

export const SERVICES: Service[] = [
  {
    id: 'root-canal', name: 'Root Canal Treatment', tagline: 'Painless single-visit RCT with rotary endodontics',
    category: 'Root Canal', benefit: ['Pain Relief', 'Tooth Saving'],
    image: img('photo-1609840114035-3c981b782dfe'), badge: 'Most Requested', rating: 4.9, reviews: 312,
    duration: 'Single visit · 45–60 min',
    description: 'Painless single-visit root canal treatment with rotary endodontics and post-core procedures to save your natural tooth.',
    details: [{ label: 'Sitting', value: '1' }, { label: 'Anaesthesia', value: 'Local' }, { label: 'Follow-up', value: 'Included' }, { label: 'Care Plan', value: '1 yr' }],
    notes: ['Painless procedure', 'Rotary endodontics', 'Post-core included'],
  },
  {
    id: 'oral-surgery', name: 'Oral Surgery & Impaction', tagline: 'Safe removal of wisdom teeth by a specialist surgeon',
    category: 'Oral Surgery', benefit: ['Pain Relief', 'Surgical Care'],
    image: img('photo-1588776814546-1ffcf47267a5'), badge: 'Specialist', rating: 4.8, reviews: 198,
    duration: 'Wisdom teeth · Minor oral surgery',
    description: 'Safe removal of wisdom teeth (impactions) and minor oral surgeries performed by an oral & maxillofacial surgeon.',
    details: [{ label: 'Type', value: 'Surgical' }, { label: 'Anaesthesia', value: 'Local / GA' }, { label: 'Recovery', value: '3–5 days' }, { label: 'Follow-up', value: 'Included' }],
    notes: ['Specialist surgeon', 'Sterile OT', 'Pain management'],
  },
  {
    id: 'kids-dentistry', name: 'Kids Dentistry (Pedo Care)', tagline: 'Gentle, friendly dental care for children',
    category: 'Kids Dentistry', benefit: ['Kids Care', 'Preventive'],
    image: img('photo-1598256989800-fe5f95da9787'), badge: 'Kids Friendly', rating: 5.0, reviews: 245,
    duration: 'Pedodontist · Fear-free visits',
    description: 'Gentle, friendly dental care for children by a dedicated pedodontist — making visits fun, not fearful.',
    details: [{ label: 'Age', value: '0–14 yrs' }, { label: 'Type', value: 'Pediatric' }, { label: 'Approach', value: 'Gentle' }, { label: 'Follow-up', value: 'Included' }],
    notes: ['Dedicated pedodontist', 'Fear-free', 'Fun visits'],
  },
  {
    id: 'orthodontics', name: 'Orthodontic Treatment', tagline: 'Invisalign clear aligners & braces',
    category: 'Orthodontics', benefit: ['Alignment', 'Aesthetics'],
    image: img('photo-1609840114035-3c981b782dfe'), badge: 'Invisalign', rating: 4.9, reviews: 167,
    duration: 'Braces · Clear aligners',
    description: 'Invisalign clear aligners and braces by an experienced orthodontist for a perfectly aligned smile.',
    details: [{ label: 'Duration', value: '6–18 months' }, { label: 'Type', value: 'Aligners / Braces' }, { label: 'Consult', value: 'Included' }, { label: 'Follow-up', value: 'Included' }],
    notes: ['Invisalign certified', 'Modern solutions', 'Custom plan'],
  },
  {
    id: 'implants', name: 'Dental Implants', tagline: 'Permanent, natural-looking tooth replacement',
    category: 'Implants', benefit: ['Restoration', 'Confidence'],
    image: img('photo-1629909613654-28e377c37b09'), badge: 'Permanent', rating: 4.9, reviews: 143,
    duration: 'Titanium implants · Long lasting',
    description: 'Permanent, natural-looking tooth replacement to restore your bite, confidence and smile.',
    details: [{ label: 'Material', value: 'Titanium' }, { label: 'Lifespan', value: 'Long lasting' }, { label: 'Surgery', value: 'Minor' }, { label: 'Care Plan', value: '5 yr' }],
    notes: ['Natural look', 'Long-term solution', 'Painless'],
  },
  {
    id: 'checkups', name: 'Dental Checkups', tagline: 'Routine exams & digital RVG X-rays',
    category: 'Checkups', benefit: ['Preventive', 'Screening'],
    image: img('photo-1588776814546-1ffcf47267a5'), badge: 'Routine', rating: 4.8, reviews: 420,
    duration: 'Exam · Cleaning · X-ray',
    description: 'Routine dental exams, digital RVG X-rays and preventive care to catch problems before they begin.',
    details: [{ label: 'Duration', value: '30 min' }, { label: 'X-ray', value: 'RVG' }, { label: 'Cleaning', value: 'Included' }, { label: 'Report', value: 'Same day' }],
    notes: ['RVG digital X-ray', 'Preventive care', 'Quick'],
  },
  {
    id: 'whitening', name: 'Teeth Whitening', tagline: 'Professional whitening for a brighter smile',
    category: 'Whitening', benefit: ['Aesthetics', 'Cosmetic'],
    image: img('photo-1609840114035-3c981b782dfe'), badge: 'Cosmetic', rating: 4.9, reviews: 189,
    duration: 'In-clinic · Safe & quick',
    description: 'Professional teeth whitening for a brighter, radiant smile — safe, quick and long-lasting results.',
    details: [{ label: 'Duration', value: '60 min' }, { label: 'Shades', value: 'Up to 8' }, { label: 'Method', value: 'In-clinic' }, { label: 'Sensitivity', value: 'Low' }],
    notes: ['Safe & quick', 'Long-lasting', 'Professional'],
  },
];

export const CATEGORIES = ['All', 'Root Canal', 'Oral Surgery', 'Kids Dentistry', 'Orthodontics', 'Implants', 'Checkups', 'Whitening'];
export const BENEFITS = ['All Concerns', 'Pain Relief', 'Kids Care', 'Preventive', 'Aesthetics', 'Restoration', 'Alignment'];
export const BRANCH_LIST = ['Annanur', 'Ayappakkam'];

export interface SmilePackage {
  id: string; name: string; tagline: string; bestFor: string;
  includes: string[]; badge?: string; image: string;
}
export const PACKAGES: SmilePackage[] = [
  {
    id: 'healthy-smile', name: 'Healthy Smile Check-up', tagline: 'Preventive care to keep your teeth and gums healthy.',
    bestFor: 'Adults and teens', badge: 'Preventive', image: img('photo-1588776814546-1ffcf47267a5'),
    includes: ['Full dental examination', 'Digital RVG X-ray (if needed)', 'Professional scaling & polishing', 'Oral hygiene guidance', 'Personalised treatment plan'],
  },
  {
    id: 'bright-smile', name: 'Bright Smile Whitening', tagline: 'Professional in-clinic whitening for a brighter, confident smile.',
    bestFor: 'Stains from tea, coffee or smoking', badge: 'Cosmetic', image: img('photo-1609840114035-3c981b782dfe'),
    includes: ['Dental check-up before whitening', 'In-clinic professional whitening session', 'Shade comparison and aftercare advice', 'Sensitivity checks', 'Follow-up review'],
  },
  {
    id: 'complete-smile', name: 'Complete Smile Makeover', tagline: 'A planned combination of treatments for your best smile.',
    bestFor: 'Multiple dental concerns', badge: 'Custom Plan', image: img('photo-1629909613654-28e377c37b09'),
    includes: ['Detailed consultation with a specialist', 'Digital X-ray and full smile assessment', 'Priority treatment plan from your specialist', 'Root canal, implants, braces or whitening as needed', 'Dedicated follow-up visits'],
  },
  {
    id: 'family-care', name: 'Family Dental Care', tagline: 'One caring dental home for every member of your family.',
    bestFor: 'Parents and children', badge: 'Family', image: img('photo-1598256989800-fe5f95da9787'),
    includes: ['Check-ups for all family members', 'Kids dentistry with a dedicated pedodontist', 'Preventive scaling and polishing', 'Cavity and gum screening', 'Simple, clear advice for home care'],
  },
];

export interface BranchStory { id: string; region: string; country: string; title: string; body: string; stat: string; statLabel: string; image: string; product: string; }
export const BRANCH_STORY: BranchStory[] = [
  { id: 'annanur', region: 'Annanur (Main Branch)', country: 'Chennai · TNHB Colony', title: 'Our main branch on TNHB Road', body: '2771, TNHB Rd, Rajammal Nagar, TNHB Colony, Annanur, Ayappakkam, Tamil Nadu 600077. Equipped with in-clinic RVG digital X-ray.', stat: '2', statLabel: 'branches', image: img('photo-1629909613654-28e377c37b09'), product: 'Root Canal Treatment' },
  { id: 'ayappakkam', region: 'Ayappakkam Branch', country: 'Chennai · Thiruverkadu Main Rd', title: 'A second branch for your convenience', body: 'No: 5, Thiruverkadu Main Road, Near Sri Amman Traders, Ayappakkam, Chennai, Tamil Nadu 600077.', stat: '10+', statLabel: 'years of care', image: img('photo-1588776814546-1ffcf47267a5'), product: 'Dental Checkups' },
  { id: 'drnaveen', region: 'Dr. Naveen Kumar Vasan', country: 'Chief Dental Surgeon & Owner', title: 'Expert in root canal & rotary endodontics', body: 'Certified in Continuing Dental Education (CDE) in Rotary Endodontics, delivering precise, gentle and personalised care.', stat: '4+', statLabel: 'specialist doctors', image: img('photo-1609840114035-3c981b782dfe'), product: 'Root Canal Treatment' },
  { id: 'drpedo', region: 'Dr. Ekambareswaran', country: 'Pedodontist', title: 'Gentle, fear-free care for kids', body: 'Child dental specialist focused on gentle, fear-free treatments for kids — from routine checkups to paediatric dental procedures.', stat: '1000s', statLabel: 'happy smiles', image: img('photo-1598256989800-fe5f95da9787'), product: 'Kids Dentistry (Pedo Care)' },
];

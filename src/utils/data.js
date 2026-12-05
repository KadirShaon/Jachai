// Dummy data. Images: Unsplash (unsplash.com/license); SmartImg falls back to picsum.photos if one fails.
const u = (id, w = 800) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=70`;

export const CATEGORIES = ['All', 'Snacks', 'Beauty', 'Fashion', 'Home', 'Tech'];

export const CAMPAIGNS = [
  {
    id: 'chili-chips', name: 'Jhal Chili Chips', bn: 'ঝাল চিলি চিপস', category: 'Snacks',
    price: 40, unit: 'pack', goal: 500, deposits: 412, likes: 900, comments: 120, votes: 125, daysLeft: 9,
    image: u('1566478989037-eec170784d0b'),
    founder: { name: 'Nusrat Jahan', city: 'Mirpur, Dhaka', avatar: u('1494790108377-be9c29b29330', 120), verified: true },
    pitch: 'Kettle-cooked potato chips with naga chili and black salt. Small-batch, no MSG, sold in 40g packs for tiffin boxes.',
  },
  {
    id: 'mehedi-glow', name: 'Mehedi Glow Face Pack', bn: 'মেহেদি গ্লো ফেস প্যাক', category: 'Beauty',
    price: 350, unit: 'jar', goal: 300, deposits: 188, likes: 1400, comments: 210, votes: 160, daysLeft: 14,
    image: u('1556228578-8c89e6adf883'),
    founder: { name: 'Farzana Akter', city: 'Agrabad, Chattogram', avatar: u('1438761681033-6461ffad8d80', 120), verified: true },
    pitch: 'Herbal face pack with henna, multani mati and turmeric. Made for humid weather and oily skin.',
  },
  {
    id: 'jamdani-tote', name: 'Jamdani Tote Bag', bn: 'জামদানি টোট ব্যাগ', category: 'Fashion',
    price: 890, unit: 'bag', goal: 200, deposits: 61, likes: 620, comments: 74, votes: 58, daysLeft: 21,
    image: u('1590874103328-eac38a683ce7'),
    founder: { name: 'Tahmid Hasan', city: 'Narayanganj', avatar: u('1507003211169-0a1dd7228f2d', 120), verified: true },
    pitch: 'Everyday canvas tote with a hand-woven Jamdani panel from Rupganj weavers. Laptop sleeve inside.',
  },
  {
    id: 'clay-filter', name: 'Mati Clay Water Filter', bn: 'মাটির পানির ফিল্টার', category: 'Home',
    price: 1200, unit: 'set', goal: 150, deposits: 149, likes: 780, comments: 96, votes: 110, daysLeft: 2,
    image: u('1578749556568-bc2c40e68b61'),
    founder: { name: 'Rakib Uddin', city: 'Savar, Dhaka', avatar: u('1500648767791-00dcc994a43e', 120), verified: true },
    pitch: 'Two-tier terracotta filter with a ceramic candle. Keeps water cool without electricity.',
  },
  {
    id: 'solar-mini', name: 'Solar Mini Charger', bn: 'সোলার মিনি চার্জার', category: 'Tech',
    price: 1450, unit: 'unit', goal: 250, deposits: 40, likes: 510, comments: 88, votes: 34, daysLeft: 25,
    image: u('1509391366360-2e959784a276'),
    founder: { name: 'Sadia Islam', city: 'Sylhet', avatar: u('1544005313-94ddf0286df2', 120), verified: false },
    pitch: 'Foldable 10W panel with a 5,000 mAh battery for load-shedding hours and rickshaw drivers.',
  },
  {
    id: 'aam-achar', name: 'Nanu’s Aam Achar', bn: 'নানুর আমের আচার', category: 'Snacks',
    price: 220, unit: 'jar', goal: 400, deposits: 356, likes: 1650, comments: 240, votes: 190, daysLeft: 6,
    image: u('1606914501449-5a96b6ce24ca'),
    founder: { name: 'Mim Chowdhury', city: 'Rajshahi', avatar: u('1531123897727-8f129e1688ce', 120), verified: true },
    pitch: 'Grandmother’s mustard-oil mango pickle from Rajshahi Langra mangoes. 400g glass jar.',
  },
];

// AI-tagged comments from the Bangla/Banglish model (sample for every campaign).
export const COMMENTS = [
  { who: 'Ayesha R.', text: 'Eta ami office e niye jabo, 5 pack pre-order dilam 🔥', tag: 'Buy intent' },
  { who: 'Shuvo K.', text: 'ঝাল কতটা? বাচ্চারা খেতে পারবে?', tag: 'Question' },
  { who: 'Nabila S.', text: '40 taka ektu beshi lagche, 30 hole nitam', tag: 'Price concern' },
  { who: 'Imran H.', text: 'Delivery Chattogram e hobe? hole confirm', tag: 'Buy intent' },
  { who: 'user8812', text: 'nice nice nice best product', tag: 'Bot filtered' },
];

export const FOUNDER = {
  name: 'Nusrat Jahan', plan: 'Pro', campaignId: 'chili-chips',
  insights: [
    'Buyers in Mirpur and Uttara make up 46% of deposits — start delivery there.',
    '18% of comments mention price. A ৳35 launch offer could lift conversion.',
    '"Tiffin" and "office" are the top reasons to buy. Use them in the next post.',
  ],
  offers: [
    { id: 'factory', title: 'Factory quote', partner: 'Partner factory · Gazipur', detail: '5,000 packs/month at ৳18.50 each' },
    { id: 'retail', title: 'Retail intro', partner: 'Partner supermarket chain', detail: 'Shelf test in 12 Dhaka outlets' },
    { id: 'loan', title: 'Loan offer', partner: 'Partner SME lender', detail: '৳3 lakh against proven pre-orders' },
  ],
};

export const STATS = [
  { value: 95, suffix: '%', label: 'drop in Bangladesh startup funding, Jan–Jun 2026' },
  { value: 300000, suffix: '+', label: 'f-commerce pages selling on Facebook' },
  { value: 6.47, suffix: 'M', decimals: 2, label: 'business units report a capital shortage' },
];

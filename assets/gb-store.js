// Gift Basket — Shared Data & Backend Connector
// Works with live Supabase when configured, with automatic browser persistence fallback.

const GB_SUPABASE_URL = 'https://iexcwrpgnoiebkudhlcc.supabase.co';
const GB_SUPABASE_ANON_KEY = 'sb_publishable_kLkQgM-tA3Qh-_yB1c7bew_avzsLz84';

const GB_CATEGORIES = [
  { slug: 'all', name: 'All Collections', subtitle: 'Complete Gift Gallery', image_url: './assets/gift-3.jpg' },
  { slug: 'royal-portraits', name: 'Royal Throne Portraits', subtitle: 'Regal Heritage Frames', image_url: './assets/gift-5.jpg' },
  { slug: 'couple-portraits', name: 'Couple Oil Portraits', subtitle: 'Anniversary & Wedding', image_url: './assets/gift-3.jpg' },
  { slug: 'family-art', name: 'Family & Parents Art', subtitle: 'Warm Studio Canvas', image_url: './assets/gift-1.jpg' },
  { slug: 'father-son', name: 'Father & Son Frames', subtitle: 'Cherished Bond Art', image_url: './assets/gift-4.jpg' },
  { slug: 'tribute-portraits', name: 'Tribute & Keepsakes', subtitle: 'Timeless Wall Art', image_url: './assets/gift-2.jpg' }
];

const GB_DEFAULT_PRODUCTS = [
  {
    id: 1,
    name: 'Royal Golden Throne Heritage Portrait',
    category_slug: 'royal-portraits',
    price: 399,
    mrp: 799,
    discount_label: '50% OFF',
    size_info: '12x18 inch • Matte Canvas & Gold Trim',
    description: 'Grand golden royal throne custom oil portrait crafted from your photo, framed for milestone celebrations.',
    image_url: './assets/gift-5.jpg',
    is_featured: true,
    in_stock: true,
    sort_order: 1
  },
  {
    id: 2,
    name: 'Maharaja Carved Chair Classic Portrait',
    category_slug: 'royal-portraits',
    price: 399,
    mrp: 799,
    discount_label: '50% OFF',
    size_info: '12x18 inch • Carved Wooden Look',
    description: 'Regal carved-chair portrait artwork ideal for Father’s Day, retirement surprises, and family living rooms.',
    image_url: './assets/gift-2.jpg',
    is_featured: true,
    in_stock: true,
    sort_order: 2
  },
  {
    id: 3,
    name: 'Golden Studio Couple Oil Painting',
    category_slug: 'couple-portraits',
    price: 399,
    mrp: 799,
    discount_label: '50% OFF',
    size_info: '12x18 inch • Warm Canvas Finish',
    description: 'Romantic hand-blended oil paint portrait from any couple photo for anniversaries, engagements, and weddings.',
    image_url: './assets/gift-3.jpg',
    is_featured: true,
    in_stock: true,
    sort_order: 3
  },
  {
    id: 4,
    name: 'Mother & Son Golden Glow Portrait',
    category_slug: 'family-art',
    price: 399,
    mrp: 799,
    discount_label: '50% OFF',
    size_info: '12x18 inch • Fine Art Framed Print',
    description: 'Heartfelt painted keepsake turning cherished moments into a luminous heirloom portrait for Mom.',
    image_url: './assets/gift-1.jpg',
    is_featured: true,
    in_stock: true,
    sort_order: 4
  },
  {
    id: 5,
    name: 'Father & Son Espresso Studio Canvas',
    category_slug: 'father-son',
    price: 399,
    mrp: 799,
    discount_label: '50% OFF',
    size_info: '12x18 inch • Gallery Wrapped',
    description: 'Rich espresso-backdrop digital oil portrait celebrating the timeless father-and-son bond.',
    image_url: './assets/gift-4.jpg',
    is_featured: true,
    in_stock: true,
    sort_order: 5
  },
  {
    id: 6,
    name: 'Embrace Chair Father & Son Portrait',
    category_slug: 'father-son',
    price: 399,
    mrp: 799,
    discount_label: '50% OFF',
    size_info: '12x18 inch • Velvet Matte Finish',
    description: 'Warm oil-brush portrait combining lifelike expressions and rich textures for unforgettable gifting.',
    image_url: './assets/gift-6.jpg',
    is_featured: true,
    in_stock: true,
    sort_order: 6
  },
  {
    id: 7,
    name: 'Family Trio Sky-Aura Signature Frame',
    category_slug: 'family-art',
    price: 399,
    mrp: 799,
    discount_label: '50% OFF',
    size_info: '12x18 inch • Wide Wall Portrait',
    description: 'Vibrant family painted portrait uniting loved ones in a luminous heirloom wall frame.',
    image_url: './assets/gift-7.jpg',
    is_featured: true,
    in_stock: true,
    sort_order: 7
  },
  {
    id: 8,
    name: 'Luxury Gift Basket Boxed Tribute Edition',
    category_slug: 'tribute-portraits',
    price: 399,
    mrp: 799,
    discount_label: '50% OFF',
    size_info: '12x18 inch • Ribbon Gift Box',
    description: 'Premium framed oil portrait presented inside our crimson-and-gold Gift Basket ribbon box.',
    image_url: './assets/gift-3.jpg',
    is_featured: false,
    in_stock: true,
    sort_order: 8
  }
];

const GB_LOCAL_KEY = 'giftBasketStoreV1';
const GB_CFG_KEY = 'giftBasketSupabaseCfg';

function gbGetCfg() {
  let stored = {};
  try { stored = JSON.parse(localStorage.getItem(GB_CFG_KEY) || '{}'); } catch (e) {}
  return {
    url: (stored.url || GB_SUPABASE_URL || '').trim().replace(/\/+$/, ''),
    anonKey: (stored.anonKey || GB_SUPABASE_ANON_KEY || '').trim()
  };
}

function gbSetCfg(url, anonKey) {
  localStorage.setItem(GB_CFG_KEY, JSON.stringify({
    url: String(url || '').trim().replace(/\/+$/, ''),
    anonKey: String(anonKey || '').trim()
  }));
}

function gbGetClient() {
  const cfg = gbGetCfg();
  if (cfg.url && cfg.anonKey && window.supabase) {
    return window.supabase.createClient(cfg.url, cfg.anonKey);
  }
  return null;
}

async function gbAdminCall(method, body = null) {
  const cfg = gbGetCfg();
  if (!cfg.url || !cfg.anonKey) return null;
  const res = await fetch(cfg.url + '/functions/v1/gb-admin', {
    method,
    headers: {
      apikey: cfg.anonKey,
      Authorization: 'Bearer ' + cfg.anonKey,
      'Content-Type': 'application/json'
    },
    ...(body ? { body: JSON.stringify(body) } : {})
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data?.error || 'Admin API error');
  return data;
}

async function gbFetchMyOrders(phone) {
  const cfg = gbGetCfg();
  if (!cfg.url || !cfg.anonKey) return null;
  const res = await fetch(cfg.url + '/functions/v1/gb-my-orders', {
    method: 'POST',
    headers: {
      apikey: cfg.anonKey,
      Authorization: 'Bearer ' + cfg.anonKey,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({ phone })
  });
  if (!res.ok) return null;
  const data = await res.json();
  return Array.isArray(data?.orders) ? data.orders : null;
}

function gbReadLocal() {
  let data = null;
  try { data = JSON.parse(localStorage.getItem(GB_LOCAL_KEY) || 'null'); } catch (e) {}
  if (!data || !Array.isArray(data.products)) {
    data = {
      products: [...GB_DEFAULT_PRODUCTS],
      priceVer: 399,
      leads: [],
      orders: [],
      messages: [],
      nextId: 100
    };
    localStorage.setItem(GB_LOCAL_KEY, JSON.stringify(data));
  } else if (data.priceVer !== 399) {
    data.products = [...GB_DEFAULT_PRODUCTS];
    data.priceVer = 399;
    localStorage.setItem(GB_LOCAL_KEY, JSON.stringify(data));
  }
  return data;
}

function gbWriteLocal(data) {
  localStorage.setItem(GB_LOCAL_KEY, JSON.stringify(data));
}

function gbEsc(s) {
  return String(s ?? '').replace(/[&<>"']/g, m => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[m]));
}

function gbMoney(n) {
  return '₹' + Number(n || 0).toLocaleString('en-IN');
}

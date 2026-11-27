import express from 'express';
import cors from 'cors';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  JUICES,
  MOOD_PROFILES,
  INITIAL_REVIEWS,
  PROMO_CODES,
  FREE_SHIPPING_THRESHOLD,
  SHIPPING_FEE
} from './data/storeData.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const DATA_DIR = path.join(__dirname, 'data');
const ORDERS_FILE = path.join(DATA_DIR, 'orders.json');
const REVIEWS_FILE = path.join(DATA_DIR, 'reviews.json');
const SUBSCRIBERS_FILE = path.join(DATA_DIR, 'subscribers.json');
const CLIENT_DIST = path.resolve(__dirname, '../client/dist');
const CLIENT_PUBLIC_IMAGES = path.resolve(__dirname, '../client/public/images');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Ensure JSON persistence files exist
function readJsonFile(filePath, fallback) {
  try {
    if (!fs.existsSync(filePath)) {
      fs.writeFileSync(filePath, JSON.stringify(fallback, null, 2), 'utf8');
      return fallback;
    }
    const raw = fs.readFileSync(filePath, 'utf8');
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function writeJsonFile(filePath, data) {
  fs.mkdirSync(path.dirname(filePath), { recursive: true });
  fs.writeFileSync(filePath, JSON.stringify(data, null, 2), 'utf8');
}

// Health check
app.get('/api/health', (_req, res) => {
  res.json({
    status: 'ok',
    service: 'solea-juicery-api',
    timestamp: new Date().toISOString()
  });
});

// GET /api/juices (with optional category, search, and sort filters)
app.get('/api/juices', (req, res) => {
  const { category = 'all', search = '', sort = 'featured' } = req.query;
  const q = String(search).trim().toLowerCase();

  let results = JUICES.filter((item) => {
    const matchesCategory = category === 'all' || item.category === category;
    const matchesSearch =
      !q ||
      item.name.toLowerCase().includes(q) ||
      item.description.toLowerCase().includes(q) ||
      item.ingredients.some((ing) => ing.toLowerCase().includes(q));
    return matchesCategory && matchesSearch;
  });

  if (sort === 'price-asc') {
    results = [...results].sort((a, b) => a.price - b.price);
  } else if (sort === 'price-desc') {
    results = [...results].sort((a, b) => b.price - a.price);
  } else if (sort === 'cal-asc') {
    results = [...results].sort((a, b) => a.calories - b.calories);
  }

  res.json({ juices: results, total: results.length });
});

// GET /api/juices/:id
app.get('/api/juices/:id', (req, res) => {
  const juice = JUICES.find((j) => j.id === req.params.id);
  if (!juice) {
    return res.status(404).json({ error: 'Juice blend not found' });
  }
  return res.json(juice);
});

// GET /api/moods
app.get('/api/moods', (_req, res) => {
  const enriched = MOOD_PROFILES.map((profile) => ({
    ...profile,
    juice: JUICES.find((j) => j.id === profile.juiceId) || null
  }));
  res.json({ moods: enriched });
});

// GET /api/reviews
app.get('/api/reviews', (_req, res) => {
  const reviews = readJsonFile(REVIEWS_FILE, INITIAL_REVIEWS);
  res.json({ reviews });
});

// POST /api/reviews
app.post('/api/reviews', (req, res) => {
  const { name, role = 'Verified Buyer', rating = 5, quote } = req.body || {};
  if (!name || !String(name).trim() || !quote || !String(quote).trim()) {
    return res.status(400).json({ error: 'Name and review message are required.' });
  }

  const cleanName = String(name).trim();
  const initials = cleanName
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() || '')
    .join('');

  const tones = ['forest', 'citrus', 'berry', 'gold'];
  const reviews = readJsonFile(REVIEWS_FILE, INITIAL_REVIEWS);

  const newReview = {
    id: `rev-${Date.now()}`,
    name: cleanName,
    role: String(role).trim() || 'Verified Buyer',
    initials: initials || 'SL',
    tone: tones[reviews.length % tones.length],
    rating: Math.min(5, Math.max(1, Number(rating) || 5)),
    quote: String(quote).trim()
  };

  const updated = [newReview, ...reviews];
  writeJsonFile(REVIEWS_FILE, updated);
  return res.status(201).json({ review: newReview, reviews: updated });
});

// POST /api/promo/validate
app.post('/api/promo/validate', (req, res) => {
  const rawCode = String(req.body?.code || '').trim().toUpperCase();
  const rate = PROMO_CODES[rawCode];
  if (!rate) {
    return res.status(404).json({ valid: false, error: 'Invalid promo code. Try FRESH15 or ORCHARD10.' });
  }
  return res.json({ valid: true, code: rawCode, discountRate: rate });
});

// POST /api/orders — Calculates authoritative totals on server and persists order
app.post('/api/orders', (req, res) => {
  const { items, promoCode = '', customer = {} } = req.body || {};

  if (!Array.isArray(items) || items.length === 0) {
    return res.status(400).json({ error: 'Your bag is empty.' });
  }

  const customerName = String(customer.name || '').trim();
  const customerEmail = String(customer.email || '').trim();
  const customerAddress = String(customer.address || '').trim();

  if (!customerName || !customerEmail || !customerAddress) {
    return res.status(400).json({ error: 'Please provide name, email, and delivery address.' });
  }

  const normalizedItems = [];
  let subtotal = 0;

  for (const item of items) {
    const qty = Math.max(1, Math.min(24, Number(item.qty) || 1));

    if (item.id === 'custom-6pack' && Array.isArray(item.boxIds) && item.boxIds.length === 6) {
      const boxRaw = item.boxIds.reduce((sum, jId) => {
        const found = JUICES.find((j) => j.id === jId);
        return sum + (found ? found.price : 0);
      }, 0);
      const unitPrice = Number((boxRaw * 0.85).toFixed(2));
      subtotal += unitPrice * qty;
      normalizedItems.push({
        id: 'custom-6pack',
        name: 'Custom 6-Pack Box (15% Off)',
        variant: item.variant || '6 Cold-Pressed Bottles',
        unitPrice,
        qty
      });
    } else {
      const catalogJuice = JUICES.find((j) => j.id === item.id);
      if (!catalogJuice) {
        return res.status(400).json({ error: `Unknown product: ${item.id}` });
      }
      const is500 = item.variant === '500ml' && catalogJuice.category !== 'bundles';
      const unitPrice = catalogJuice.price + (is500 ? 3.5 : 0);
      subtotal += unitPrice * qty;
      normalizedItems.push({
        id: catalogJuice.id,
        name: catalogJuice.name,
        variant: item.variant || (catalogJuice.category === 'bundles' ? 'Curated Pack' : '250ml'),
        unitPrice,
        qty
      });
    }
  }

  const normalizedPromo = String(promoCode).trim().toUpperCase();
  const discountRate = PROMO_CODES[normalizedPromo] || 0;
  const discountAmount = Number((subtotal * discountRate).toFixed(2));
  const afterDiscount = subtotal - discountAmount;
  const shipping = afterDiscount >= FREE_SHIPPING_THRESHOLD ? 0 : SHIPPING_FEE;
  const total = Number((afterDiscount + shipping).toFixed(2));

  const order = {
    orderNumber: `SL-${Math.floor(1000 + Math.random() * 9000)}`,
    createdAt: new Date().toISOString(),
    status: 'Queued for 5:00 AM Press',
    estimatedArrival: 'Tomorrow, 7:00 AM – 9:00 AM',
    customer: {
      name: customerName,
      email: customerEmail,
      address: customerAddress
    },
    items: normalizedItems,
    promoCode: discountRate > 0 ? normalizedPromo : null,
    pricing: {
      subtotal: Number(subtotal.toFixed(2)),
      discountAmount,
      shipping,
      total
    }
  };

  const orders = readJsonFile(ORDERS_FILE, []);
  orders.unshift(order);
  writeJsonFile(ORDERS_FILE, orders);

  return res.status(201).json({ order });
});

// GET /api/orders
app.get('/api/orders', (_req, res) => {
  const orders = readJsonFile(ORDERS_FILE, []);
  res.json({ orders });
});

// POST /api/newsletter
app.post('/api/newsletter', (req, res) => {
  const email = String(req.body?.email || '').trim().toLowerCase();
  const isValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  if (!isValid) {
    return res.status(400).json({ error: 'Please enter a valid email address.' });
  }

  const subscribers = readJsonFile(SUBSCRIBERS_FILE, []);
  if (!subscribers.some((s) => s.email === email)) {
    subscribers.push({ email, subscribedAt: new Date().toISOString() });
    writeJsonFile(SUBSCRIBERS_FILE, subscribers);
  }

  return res.status(201).json({
    subscribed: true,
    promoCode: 'FRESH15',
    message: 'Welcome to SOLÉA! Use code FRESH15 for 15% off.'
  });
});

// Serve static images and production React build if available
if (fs.existsSync(CLIENT_PUBLIC_IMAGES)) {
  app.use('/images', express.static(CLIENT_PUBLIC_IMAGES));
}

if (fs.existsSync(CLIENT_DIST)) {
  app.use(express.static(CLIENT_DIST));
  app.get('*', (_req, res) => {
    res.sendFile(path.join(CLIENT_DIST, 'index.html'));
  });
}

app.listen(PORT, () => {
  console.log(`SOLÉA Node.js API running on http://localhost:${PORT}`);
});

import { Router } from 'express';
import Order, { ORDER_STATUSES } from '../models/Order.js';
import Product from '../models/Product.js';
import { requireAuth } from '../middleware/auth.js';
import { asyncHandler } from '../middleware/errors.js';

const router = Router();

// Public: place an order. Prices are always taken from the database, never from the browser.
router.post('/', asyncHandler(async (req, res) => {
  const { customer = {}, items = [] } = req.body;
  const c = { name: String(customer.name || '').trim(), phone: String(customer.phone || '').trim(), address: String(customer.address || '').trim() };
  if (!c.name || !c.phone || !c.address) return res.status(400).json({ message: 'Name, phone and delivery address are required.' });
  if (!Array.isArray(items) || !items.length) return res.status(400).json({ message: 'Your bag is empty.' });

  const lines = [];
  for (const it of items.slice(0, 50)) {
    const qty = Math.min(Math.max(parseInt(it.quantity, 10) || 1, 1), 20);
    const p = await Product.findById(it.productId).catch(() => null);
    if (!p) return res.status(400).json({ message: 'A product in your bag is no longer available. Please remove it and try again.' });
    lines.push({ product: p._id, name: p.name, price: p.price, quantity: qty, image: p.image });
  }
  const total = lines.reduce((s, l) => s + l.price * l.quantity, 0);
  const orderId = `FH-${Date.now().toString().slice(-7)}${Math.floor(Math.random() * 90 + 10)}`;
  const order = await Order.create({ orderId, customer: c, items: lines, total });
  res.status(201).json({ orderId: order.orderId, total: order.total });
}));

router.get('/', requireAuth, asyncHandler(async (_req, res) => res.json(await Order.find().sort({ createdAt: -1 }).limit(500))));

router.patch('/:id', requireAuth, asyncHandler(async (req, res) => {
  if (!ORDER_STATUSES.includes(req.body.status)) return res.status(400).json({ message: 'Invalid status.' });
  const order = await Order.findByIdAndUpdate(req.params.id, { status: req.body.status }, { new: true });
  if (!order) return res.status(404).json({ message: 'Order not found.' });
  res.json(order);
}));

export default router;

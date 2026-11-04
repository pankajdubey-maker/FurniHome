import { Router } from 'express';
import rateLimit from 'express-rate-limit';
import Subscriber from '../models/Subscriber.js';
import { asyncHandler } from '../middleware/errors.js';

const router = Router();
const limiter = rateLimit({ windowMs: 10 * 60 * 1000, limit: 10, standardHeaders: true, legacyHeaders: false, message: { message: 'Too many attempts. Please try again later.' } });

router.post('/', limiter, asyncHandler(async (req, res) => {
  const email = String(req.body.email || '').trim().toLowerCase();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return res.status(400).json({ message: 'Please enter a valid email address.' });
  await Subscriber.updateOne({ email }, { $setOnInsert: { email } }, { upsert: true });
  res.status(201).json({ message: 'Thank you! You are subscribed.' });
}));

export default router;

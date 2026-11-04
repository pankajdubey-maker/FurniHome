import { Router } from 'express';
import bcrypt from 'bcryptjs';
import rateLimit from 'express-rate-limit';
import Admin from '../models/Admin.js';
import { signToken, requireAuth } from '../middleware/auth.js';
import { asyncHandler } from '../middleware/errors.js';

const router = Router();
const limiter = rateLimit({ windowMs: 15 * 60 * 1000, limit: 20, standardHeaders: true, legacyHeaders: false, message: { message: 'Too many attempts. Try again in a few minutes.' } });

// Tells the admin page whether first-time setup (Create Admin) is still open.
router.get('/setup-status', asyncHandler(async (_req, res) => {
  res.json({ canRegister: (await Admin.countDocuments()) === 0 });
}));

// Only the very first admin can self-register. After that, create admins via seed/DB.
router.post('/register', limiter, asyncHandler(async (req, res) => {
  if (await Admin.countDocuments()) return res.status(403).json({ message: 'An admin already exists. Sign in instead.' });
  const name = String(req.body.name || '').trim();
  const email = String(req.body.email || '').trim().toLowerCase();
  const password = String(req.body.password || '');
  if (!name || !email) return res.status(400).json({ message: 'Name and email are required.' });
  if (password.length < 8) return res.status(400).json({ message: 'Use at least 8 characters for the password.' });
  const admin = await Admin.create({ name, email, passwordHash: await bcrypt.hash(password, 12) });
  res.status(201).json({ token: signToken(admin), admin });
}));

router.post('/login', limiter, asyncHandler(async (req, res) => {
  const email = String(req.body.email || '').trim().toLowerCase();
  const password = String(req.body.password || '');
  const admin = await Admin.findOne({ email }).select('+passwordHash');
  if (!admin || !(await bcrypt.compare(password, admin.passwordHash))) {
    return res.status(401).json({ message: 'Email or password did not match.' });
  }
  res.json({ token: signToken(admin), admin });
}));

router.get('/me', requireAuth, asyncHandler(async (req, res) => {
  const admin = await Admin.findById(req.admin.sub);
  if (!admin) return res.status(401).json({ message: 'Account no longer exists.' });
  res.json({ admin });
}));

export default router;

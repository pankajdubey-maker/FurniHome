import { Router } from 'express';
import { requireAuth } from '../middleware/auth.js';
import { asyncHandler } from '../middleware/errors.js';
import Category from '../models/Category.js';
import Product from '../models/Product.js';
import { getContent } from './content.js';
import { seedStoreData } from '../seedData.js';

const router = Router();
router.use(requireAuth);

router.get('/export', asyncHandler(async (_req, res) => {
  res.json({ content: await getContent(), categories: await Category.find(), products: await Product.find() });
}));

router.post('/reset', asyncHandler(async (_req, res) => {
  await seedStoreData();
  res.json({ message: 'Starter content restored.' });
}));

export default router;

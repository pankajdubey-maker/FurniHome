import { Router } from 'express';
import Product from '../models/Product.js';
import { requireAuth } from '../middleware/auth.js';
import { uploadImage, imageUrlFor, removeLocalImage } from '../middleware/upload.js';
import { asyncHandler } from '../middleware/errors.js';

const router = Router();
const str = v => String(v ?? '').trim();
const num = (v, fallback = 0) => (Number.isFinite(Number(v)) && v !== '' && v != null ? Number(v) : fallback);

function pick(b) {
  return {
    name: str(b.name), category: str(b.category), price: num(b.price, NaN), oldPrice: num(b.oldPrice),
    rating: num(b.rating), reviews: num(b.reviews), badge: str(b.badge), size: str(b.size),
    material: str(b.material), description: str(b.description)
  };
}

router.get('/', asyncHandler(async (_req, res) => res.json(await Product.find().sort({ createdAt: 1 }))));

router.get('/:id', asyncHandler(async (req, res) => {
  const p = await Product.findById(req.params.id);
  if (!p) return res.status(404).json({ message: 'Product not found.' });
  res.json(p);
}));

router.post('/', requireAuth, uploadImage, asyncHandler(async (req, res) => {
  const data = pick(req.body);
  if (!data.name || !data.category || Number.isNaN(data.price)) {
    removeLocalImage(imageUrlFor(req.file));
    return res.status(400).json({ message: 'Name, category and price are required.' });
  }
  // image is optional: the storefront shows a branded placeholder when empty
  res.status(201).json(await Product.create({ ...data, image: imageUrlFor(req.file) || str(req.body.image) }));
}));

router.put('/:id', requireAuth, uploadImage, asyncHandler(async (req, res) => {
  const product = await Product.findById(req.params.id);
  if (!product) return res.status(404).json({ message: 'Product not found.' });
  const data = pick(req.body);
  if (!data.name || !data.category || Number.isNaN(data.price)) {
    removeLocalImage(imageUrlFor(req.file));
    return res.status(400).json({ message: 'Name, category and price are required.' });
  }
  Object.assign(product, data);
  const newImage = imageUrlFor(req.file);
  if (newImage) { removeLocalImage(product.image); product.image = newImage; }
  await product.save();
  res.json(product);
}));

router.delete('/:id', requireAuth, asyncHandler(async (req, res) => {
  const p = await Product.findByIdAndDelete(req.params.id);
  if (!p) return res.status(404).json({ message: 'Product not found.' });
  removeLocalImage(p.image);
  res.status(204).end();
}));

export default router;

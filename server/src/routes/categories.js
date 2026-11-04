import { Router } from 'express';
import Category from '../models/Category.js';
import { requireAuth } from '../middleware/auth.js';
import { uploadImage, imageUrlFor, removeLocalImage } from '../middleware/upload.js';
import { asyncHandler } from '../middleware/errors.js';

const router = Router();
const pick = b => ({ name: String(b.name || '').trim(), filter: String(b.filter || '').trim(), description: String(b.description || '').trim() });

router.get('/', asyncHandler(async (_req, res) => res.json(await Category.find().sort({ createdAt: 1 }))));

router.post('/', requireAuth, uploadImage, asyncHandler(async (req, res) => {
  const image = imageUrlFor(req.file) || String(req.body.image || '').trim();
  if (!image) return res.status(400).json({ message: 'Please choose an image for this category.' });
  const data = pick(req.body);
  if (await Category.findOne({ filter: new RegExp(`^${data.filter.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}$`, 'i') })) {
    removeLocalImage(image);
    return res.status(409).json({ message: 'This product filter already exists. Use a unique filter value.' });
  }
  res.status(201).json(await Category.create({ ...data, image }));
}));

router.put('/:id', requireAuth, uploadImage, asyncHandler(async (req, res) => {
  const cat = await Category.findById(req.params.id);
  if (!cat) return res.status(404).json({ message: 'Category not found.' });
  const data = pick(req.body);
  const clash = await Category.findOne({ _id: { $ne: cat._id }, filter: new RegExp(`^${data.filter.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}$`, 'i') });
  if (clash) { removeLocalImage(imageUrlFor(req.file)); return res.status(409).json({ message: 'This product filter already exists. Use a unique filter value.' }); }
  Object.assign(cat, data);
  const newImage = imageUrlFor(req.file);
  if (newImage) { removeLocalImage(cat.image); cat.image = newImage; }
  await cat.save();
  res.json(cat);
}));

router.delete('/:id', requireAuth, asyncHandler(async (req, res) => {
  const cat = await Category.findByIdAndDelete(req.params.id);
  if (!cat) return res.status(404).json({ message: 'Category not found.' });
  removeLocalImage(cat.image);
  res.status(204).end();
}));

export default router;

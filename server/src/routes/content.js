import { Router } from 'express';
import SiteContent from '../models/SiteContent.js';
import { requireAuth } from '../middleware/auth.js';
import { uploadImage, imageUrlFor, removeLocalImage } from '../middleware/upload.js';
import { asyncHandler } from '../middleware/errors.js';

const router = Router();
const FIELDS = ['heroEyebrow', 'heroLine1', 'heroLine2', 'heroDescription', 'heroButton1', 'heroButton2'];

export const getContent = () =>
  SiteContent.findOneAndUpdate({ key: 'main' }, { $setOnInsert: { key: 'main' } }, { upsert: true, new: true, setDefaultsOnInsert: true });

router.get('/', asyncHandler(async (_req, res) => res.json(await getContent())));

router.put('/', requireAuth, uploadImage, asyncHandler(async (req, res) => {
  const doc = await getContent();
  if (!String(req.body.heroLine1 || '').trim() || !String(req.body.heroLine2 || '').trim() || !String(req.body.heroDescription || '').trim()) {
    return res.status(400).json({ message: 'Heading lines and description are required.' });
  }
  FIELDS.forEach(f => { if (req.body[f] !== undefined) doc[f] = String(req.body[f]).trim(); });
  const newImage = imageUrlFor(req.file);
  if (newImage) { removeLocalImage(doc.bannerImage); doc.bannerImage = newImage; }
  await doc.save();
  res.json(doc);
}));

export default router;

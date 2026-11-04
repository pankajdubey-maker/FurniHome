import mongoose from 'mongoose';
import { cleanJSON } from './plugin.js';
import { DEFAULT_CONTENT } from '../data/defaults.js';

const d = DEFAULT_CONTENT;
const siteSchema = new mongoose.Schema({
  key: { type: String, default: 'main', unique: true },
  bannerImage: { type: String, default: d.bannerImage },
  heroEyebrow: { type: String, default: d.heroEyebrow, maxlength: 100 },
  heroLine1: { type: String, default: d.heroLine1, maxlength: 100 },
  heroLine2: { type: String, default: d.heroLine2, maxlength: 100 },
  heroDescription: { type: String, default: d.heroDescription, maxlength: 300 },
  heroButton1: { type: String, default: d.heroButton1, maxlength: 50 },
  heroButton2: { type: String, default: d.heroButton2, maxlength: 50 }
}, { timestamps: true });

cleanJSON(siteSchema);
export default mongoose.model('SiteContent', siteSchema);

import mongoose from 'mongoose';
import { cleanJSON } from './plugin.js';

const productSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true, maxlength: 100 },
  category: { type: String, required: true, trim: true, maxlength: 40, index: true },
  price: { type: Number, required: true, min: 0 },
  oldPrice: { type: Number, default: 0, min: 0 },
  rating: { type: Number, default: 4.5, min: 0, max: 5 },
  reviews: { type: Number, default: 0, min: 0 },
  badge: { type: String, trim: true, maxlength: 30, default: '' },
  size: { type: String, trim: true, maxlength: 140, default: '' },
  material: { type: String, trim: true, maxlength: 140, default: '' },
  description: { type: String, trim: true, maxlength: 700, default: '' },
  image: { type: String, default: '' }
}, { timestamps: true });

cleanJSON(productSchema);
export default mongoose.model('Product', productSchema);

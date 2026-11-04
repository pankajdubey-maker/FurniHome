import mongoose from 'mongoose';
import { cleanJSON } from './plugin.js';

const categorySchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true, maxlength: 80 },
  filter: { type: String, required: true, trim: true, maxlength: 40, unique: true },
  description: { type: String, trim: true, maxlength: 250, default: '' },
  image: { type: String, required: true }
}, { timestamps: true });

cleanJSON(categorySchema);
export default mongoose.model('Category', categorySchema);

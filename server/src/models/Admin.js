import mongoose from 'mongoose';
import { cleanJSON } from './plugin.js';

const adminSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true, maxlength: 60 },
  email: { type: String, required: true, unique: true, lowercase: true, trim: true },
  passwordHash: { type: String, required: true, select: false }
}, { timestamps: true });

cleanJSON(adminSchema);
export default mongoose.model('Admin', adminSchema);

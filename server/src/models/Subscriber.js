import mongoose from 'mongoose';
import { cleanJSON } from './plugin.js';

const subscriberSchema = new mongoose.Schema({
  email: { type: String, required: true, unique: true, lowercase: true, trim: true }
}, { timestamps: true });

cleanJSON(subscriberSchema);
export default mongoose.model('Subscriber', subscriberSchema);

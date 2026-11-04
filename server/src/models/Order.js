import mongoose from 'mongoose';
import { cleanJSON } from './plugin.js';

export const ORDER_STATUSES = ['Pending', 'Confirmed', 'Shipped', 'Delivered', 'Cancelled'];

const itemSchema = new mongoose.Schema({
  product: { type: mongoose.Schema.Types.ObjectId, ref: 'Product' },
  name: String,
  price: Number,
  quantity: Number,
  image: String
}, { _id: false });

const orderSchema = new mongoose.Schema({
  orderId: { type: String, required: true, unique: true },
  customer: {
    name: { type: String, required: true, trim: true, maxlength: 100 },
    phone: { type: String, required: true, trim: true, maxlength: 20 },
    address: { type: String, required: true, trim: true, maxlength: 400 }
  },
  items: { type: [itemSchema], validate: v => v.length > 0 },
  total: { type: Number, required: true },
  status: { type: String, enum: ORDER_STATUSES, default: 'Pending' },
  paymentMode: { type: String, default: 'Demo (no real payment)' }
}, { timestamps: true });

cleanJSON(orderSchema);
export default mongoose.model('Order', orderSchema);

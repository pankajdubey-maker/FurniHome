import 'dotenv/config';
import bcrypt from 'bcryptjs';
import { connectDB } from './config/db.js';
import { seedStoreData } from './seedData.js';
import Admin from './models/Admin.js';
import mongoose from 'mongoose';

await connectDB();
await seedStoreData();
console.log('Starter content loaded (hero, categories, products).');

const { ADMIN_NAME = 'Store Admin', ADMIN_EMAIL, ADMIN_PASSWORD } = process.env;
if (ADMIN_EMAIL && ADMIN_PASSWORD) {
  if (ADMIN_PASSWORD.length < 8) throw new Error('ADMIN_PASSWORD must be at least 8 characters.');
  const exists = await Admin.findOne({ email: ADMIN_EMAIL.toLowerCase() });
  if (!exists) {
    await Admin.create({ name: ADMIN_NAME, email: ADMIN_EMAIL, passwordHash: await bcrypt.hash(ADMIN_PASSWORD, 12) });
    console.log(`Admin created: ${ADMIN_EMAIL}`);
  } else console.log('Admin already exists, skipped.');
}
await mongoose.disconnect();

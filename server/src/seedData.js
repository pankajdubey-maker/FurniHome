import SiteContent from './models/SiteContent.js';
import Category from './models/Category.js';
import Product from './models/Product.js';
import { DEFAULT_CONTENT, DEFAULT_CATEGORIES, DEFAULT_PRODUCTS } from './data/defaults.js';

// Replaces hero content, categories and products with the starter data.
export async function seedStoreData() {
  await Promise.all([Category.deleteMany({}), Product.deleteMany({})]);
  await SiteContent.findOneAndUpdate({ key: 'main' }, { key: 'main', ...DEFAULT_CONTENT }, { upsert: true, new: true, setDefaultsOnInsert: true });
  await Category.insertMany(DEFAULT_CATEGORIES);
  await Product.insertMany(DEFAULT_PRODUCTS);
}

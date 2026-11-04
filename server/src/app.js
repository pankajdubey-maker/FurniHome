import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import { UPLOAD_DIR } from './middleware/upload.js';
import { notFound, errorHandler } from './middleware/errors.js';
import authRoutes from './routes/auth.js';
import contentRoutes from './routes/content.js';
import categoryRoutes from './routes/categories.js';
import productRoutes from './routes/products.js';
import orderRoutes from './routes/orders.js';
import newsletterRoutes from './routes/newsletter.js';
import adminRoutes from './routes/admin.js';

if (!process.env.JWT_SECRET) throw new Error('JWT_SECRET is not set. Add it to server/.env (local) or the Vercel environment variables.');

const app = express();

// Vercel/Render sit behind a proxy; needed so rate limiting sees the real visitor IP.
app.set('trust proxy', 1);

// CSP is off because the storefront loads fonts/images from Google Fonts, Unsplash and Cloudinary.
app.use(helmet({ contentSecurityPolicy: false, crossOriginResourcePolicy: { policy: 'cross-origin' } }));
app.use(cors({ origin: (process.env.CLIENT_ORIGIN || 'http://localhost:5173').split(',') }));
app.use(express.json({ limit: '1mb' }));
app.use('/uploads', express.static(UPLOAD_DIR, { maxAge: '7d' }));

app.get('/api/health', (_req, res) => res.json({ ok: true }));
app.use('/api/auth', authRoutes);
app.use('/api/content', contentRoutes);
app.use('/api/categories', categoryRoutes);
app.use('/api/products', productRoutes);
app.use('/api/orders', orderRoutes);
app.use('/api/newsletter', newsletterRoutes);
app.use('/api/admin', adminRoutes);
app.use('/api', notFound);
app.use(errorHandler);

export default app;

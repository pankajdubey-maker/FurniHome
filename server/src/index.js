// Local / traditional-server entry point. (Vercel uses /api/index.js instead.)
import 'dotenv/config';
import express from 'express';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';
import { connectDB } from './config/db.js';
import app from './app.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

// If the React app has been built, serve it from this same server.
const dist = path.resolve(__dirname, '../../client/dist');
if (fs.existsSync(dist)) {
  app.use(express.static(dist));
  app.get('*', (_req, res) => res.sendFile(path.join(dist, 'index.html')));
}

const port = process.env.PORT || 5000;
connectDB()
  .then(() => app.listen(port, () => console.log(`FurniHome API running on http://localhost:${port}`)))
  .catch(err => { console.error(err.message); process.exit(1); });

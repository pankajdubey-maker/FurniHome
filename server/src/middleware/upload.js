import multer from 'multer';
import path from 'path';
import fs from 'fs';
import crypto from 'crypto';
import { fileURLToPath } from 'url';
import { v2 as cloudinary } from 'cloudinary';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
export const UPLOAD_DIR = path.resolve(__dirname, '../../uploads');

// If all three Cloudinary variables are set, images go to Cloudinary.
// Otherwise they are saved on the server's disk (fine for local development only).
const useCloud = Boolean(process.env.CLOUDINARY_CLOUD_NAME && process.env.CLOUDINARY_API_KEY && process.env.CLOUDINARY_API_SECRET);
const onVercel = Boolean(process.env.VERCEL);

if (useCloud) {
  cloudinary.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET,
    secure: true
  });
  console.log('Image uploads: Cloudinary');
} else {
  if (!onVercel) { try { fs.mkdirSync(UPLOAD_DIR, { recursive: true }); } catch { /* ignore */ } }
  console.log('Image uploads: local disk (server/uploads)');
}

// Vercel limits a request body to about 4.5 MB, so keep images under 4 MB.
export const MAX_IMAGE_MB = 4;

// SVG is intentionally not allowed (can carry scripts).
const EXT = { 'image/jpeg': '.jpg', 'image/png': '.png', 'image/webp': '.webp', 'image/gif': '.gif' };

const diskStorage = multer.diskStorage({
  destination: (_req, _file, cb) => cb(null, UPLOAD_DIR),
  filename: (_req, file, cb) => cb(null, `${Date.now()}-${crypto.randomBytes(6).toString('hex')}${EXT[file.mimetype]}`)
});

const parser = multer({
  storage: useCloud ? multer.memoryStorage() : diskStorage,
  limits: { fileSize: MAX_IMAGE_MB * 1024 * 1024 },
  fileFilter: (_req, file, cb) => {
    if (EXT[file.mimetype]) return cb(null, true);
    cb(Object.assign(new Error('Please upload a JPG, PNG, WEBP or GIF image.'), { status: 400 }));
  }
}).single('image');

// On Vercel the disk is read-only, so uploads only work with Cloudinary.
function requireStorage(_req, _res, next) {
  if (!useCloud && onVercel) {
    return next(Object.assign(new Error('Image uploads are not configured on the server. Add the Cloudinary variables in Vercel.'), { status: 503 }));
  }
  next();
}

function pushToCloud(req, _res, next) {
  if (!useCloud || !req.file) return next();
  const stream = cloudinary.uploader.upload_stream(
    { folder: 'furnihome', asset_folder: 'furnihome', resource_type: 'image' },
    (err, result) => {
      if (err) return next(Object.assign(new Error('Image upload failed. Please try again.'), { status: 502 }));
      req.file.cloudUrl = result.secure_url;
      next();
    }
  );
  stream.end(req.file.buffer);
}

// Used in routes exactly like before; Express accepts an array of middleware.
export const uploadImage = [requireStorage, parser, pushToCloud];

export const imageUrlFor = file => (file ? file.cloudUrl || `/uploads/${file.filename}` : null);

// Deletes an image we stored earlier (local file or Cloudinary). External URLs like Unsplash are ignored.
export function removeLocalImage(url) {
  if (typeof url !== 'string') return;
  if (url.startsWith('/uploads/')) {
    fs.promises.unlink(path.join(UPLOAD_DIR, path.basename(url))).catch(() => {});
    return;
  }
  if (useCloud && url.includes('res.cloudinary.com')) {
    const match = url.match(/\/upload\/(?:v\d+\/)?(.+)\.[a-z0-9]+$/i);
    if (match) cloudinary.uploader.destroy(match[1]).catch(() => {});
  }
}

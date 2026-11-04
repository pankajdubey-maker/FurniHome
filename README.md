# FurniHome (React + Express + MongoDB)

Your HTML/CSS/JS prototype rebuilt as a full-stack app. The design and CSS are unchanged.

```
furnihome/
├── client/   React (Vite) storefront + /admin dashboard
└── server/   Express REST API, MongoDB (Mongoose), JWT auth, image uploads
```

## What moved from localStorage to the database

| Before (localStorage)            | Now                                                    |
|----------------------------------|--------------------------------------------------------|
| Hero, categories, products       | MongoDB, edited from `/admin`, visible to every visitor |
| Images as base64 in the browser  | Uploaded files in `server/uploads`, URL saved in MongoDB |
| Fake admin login in the browser  | Real login: bcrypt-hashed password + JWT               |
| Demo checkout (nothing saved)    | Orders saved to MongoDB; prices re-checked on the server; status managed in admin |
| Newsletter (message only)        | Emails saved to MongoDB                                |
| Cart and wishlist                | Still in the visitor's browser (normal for guests)     |

## Run locally

You need Node 18+ and MongoDB (local install, or a free MongoDB Atlas connection string).

**1. Backend**
```bash
cd server
npm install
cp .env.example .env        # then edit MONGODB_URI and set a long random JWT_SECRET
npm run seed                # loads your starter hero/categories/products (+ admin if ADMIN_* are set in .env)
npm run dev                 # http://localhost:5000
```

**2. Frontend** (second terminal)
```bash
cd client
npm install
npm run dev                 # http://localhost:5173
```

Open http://localhost:5173 for the store and http://localhost:5173/admin for the dashboard.
If you did not set `ADMIN_EMAIL`/`ADMIN_PASSWORD` for the seed, the first visit to `/admin` shows **Create Admin**. That sign-up closes as soon as one admin exists.

## Production (single server)
```bash
cd client && npm run build
cd ../server && NODE_ENV=production npm start
```
Express serves `client/dist` and the API from one URL.

## API summary
Public: `GET /api/content`, `/api/categories`, `/api/products`, `POST /api/orders`, `POST /api/newsletter`
Admin (Bearer token): `PUT /api/content`, `POST/PUT/DELETE /api/categories`, `/api/products`, `GET/PATCH /api/orders`, `GET /api/admin/export`, `POST /api/admin/reset`

## Before you go live
- **Hosting:** your current site is on Vercel, but this backend is a long-running server with files on disk. Use Render, Railway or a VPS for the whole app, plus MongoDB Atlas for the database.
- **Images:** those hosts have temporary disks, so uploaded images can disappear on redeploy. Attach a persistent disk, or switch `server/src/middleware/upload.js` to Cloudinary or S3.
- **WhatsApp:** set `VITE_WHATSAPP_NUMBER` in `client/.env` (copy `.env.example`). It was still `91XXXXXXXXXX`.
- **Payments:** checkout is still the demo (dummy bank details, non-scannable QR). Real payments need a gateway such as Razorpay, which is a separate integration.
- **Secrets:** never commit `server/.env`.

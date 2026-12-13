# ASP Parivaar - Backend Deployment Guide

This Node.js/Express API service powers the dynamic functionality of the **Ajeevan Samarpan Parivaar** website:
- **Online Donations**: Razorpay order creation and HMAC-SHA256 payment verification.
- **Volunteer Applications**: Validated submission and atomic JSON persistence.
- **Contact Form**: Validated message submissions.
- **Admin Dashboard**: Timing-safe, rate-limited access to donations, volunteers, and inquiries via `ADMIN_PIN`.

---

## 1. Quick Start (Run Locally)

1. Navigate to the backend folder:
   ```bash
   cd backend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the server in development mode (`NODE_ENV` not `production`):
   ```bash
   npm start
   ```
   - In non-production mode, if `ADMIN_PIN` is unset it falls back to `asp2025` for local testing, and Razorpay runs in simulation mode (`order_sim_*`) when keys are unset.
4. Run automated tests:
   ```bash
   npm test
   ```
5. The server runs at `http://localhost:5000`.
   - Service status: `http://localhost:5000/`
   - Health check: `http://localhost:5000/api/health`

---

## 2. Production Security Requirements (`NODE_ENV=production`)

In `NODE_ENV=production`, the backend fails closed (`503`) if required secrets are missing or left as `.env.example` placeholders:
- `ADMIN_PIN`: **Required.** Set a strong, unique secret (never use `'asp2025'` in production).
- `RAZORPAY_KEY_ID` & `RAZORPAY_KEY_SECRET`: **Required.** Replace `your_razorpay_key_id_here` and `your_razorpay_key_secret_here` with live credentials from [Razorpay Dashboard](https://dashboard.razorpay.com/#/app/keys).
- `CORS_ORIGIN`: Optional comma-separated extra origins in addition to `https://www.aspparivaar.in`, `https://aspparivaar.in`, and `https://*.vercel.app` previews.
- `DATA_DIR`: Optional directory path for persistent JSON storage.

---

## 3. Deploy to Render.com

1. Push this repository to GitHub (or connect your repo with the `backend/` folder).
2. Log into [Render Dashboard](https://dashboard.render.com).
3. Click **New +** -> **Web Service**.
4. Configure settings:
   - **Root Directory**: `backend`
   - **Environment**: `Node`
   - **Build Command**: `npm install`
   - **Start Command**: `node server.js`
5. Add Environment Variables in Render:
   - `NODE_ENV`: `production`
   - `ADMIN_PIN`: *(Your strong secret PIN)*
   - `RAZORPAY_KEY_ID`: `rzp_live_S2VewO1jmc2WbS`
   - `RAZORPAY_KEY_SECRET`: *(Your secret from Razorpay Dashboard)*
6. Click **Create Web Service**.

---

## 4. Deploy to Railway or VPS

Run directly using Docker or PM2:
```bash
npm install -g pm2
pm2 start server.js --name "asp-backend"
```

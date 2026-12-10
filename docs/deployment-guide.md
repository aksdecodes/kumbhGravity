# Kumbh Support — Free Live Deployment Guide (No Credit Card Required)

This guide deploys **Kumbh Support** live at **$0/month** with automatic HTTPS and custom domain support, while keeping **Oracle 26ai Free** intact for local development (`dev` profile).

## Architecture
- **Database:** [Neon](https://neon.tech) Free PostgreSQL (no credit card, SSL enabled, does not expire)
- **Backend API:** [Render](https://render.com) Free Web Service using `backend/Dockerfile` (Java 21 + Spring Boot)
- **Frontend Web App:** [Vercel](https://vercel.com) Hobby Tier (React + Vite static build + `frontend/vercel.json`)

---

## Step 1: Push Project to GitHub
Create a GitHub repository and push the `d:\KumbhGravity` project.

---

## Step 2: Create Free Database on Neon
1. Sign up at **neon.tech** (GitHub login works, no credit card needed).
2. Create a new project (e.g. `kumbh-support-prod`, region closest to India such as **AWS Singapore `ap-southeast-1`**).
3. Copy your connection details from **Connection Details**:
   - Host: e.g. `ep-xxxx.ap-southeast-1.aws.neon.tech`
   - Database name: e.g. `neondb`
   - Username & Password
4. Build your JDBC URL:
   ```text
   jdbc:postgresql://<HOST>/<DB_NAME>?sslmode=require
   ```

---

## Step 3: Deploy Backend on Render (Docker, Free)
1. Sign up at **render.com** with GitHub (no credit card needed).
2. Click **New + → Web Service** (or **Blueprint** using `render.yaml`), connect your GitHub repo:
   - **Root Directory:** `backend`
   - **Runtime:** `Docker`
   - **Instance Type:** `Free`
   - **Health Check Path:** `/actuator/health`
3. Add **Environment Variables**:
   - `SPRING_PROFILES_ACTIVE` = `prod`
   - `KUMBH_DB_URL` = `jdbc:postgresql://<HOST>/<DB_NAME>?sslmode=require`
   - `KUMBH_DB_USERNAME` = `<NEON_USER>`
   - `KUMBH_DB_PASSWORD` = `<NEON_PASSWORD>`
   - `KUMBH_JWT_SECRET` = `<RANDOM_STRING_AT_LEAST_64_CHARS>`
   - `CORS_ALLOWED_ORIGINS` = `https://your-app.vercel.app` (update with your custom domain too, comma-separated)
   - `KUMBH_ADMIN_NAME` = `Mela Command Admin`
   - `KUMBH_ADMIN_EMAIL` = `<YOUR_REAL_ADMIN_EMAIL>`
   - `KUMBH_ADMIN_MOBILE` = `<YOUR_10_DIGIT_MOBILE>`
   - `KUMBH_ADMIN_PASSWORD` = `<STRONG_ADMIN_PASSWORD_MIN_8_CHARS>`
4. Deploy and copy your live backend URL (e.g. `https://kumbh-support-api.onrender.com`).
   - Verify health: `https://kumbh-support-api.onrender.com/actuator/health` → `{"status":"UP"}`.

---

## Step 4: Deploy Frontend on Vercel (Free)
1. Sign up at **vercel.com** with GitHub (no credit card needed).
2. Click **Add New → Project** and import your GitHub repo:
   - **Root Directory:** `frontend`
   - **Framework Preset:** `Vite`
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
3. Add **Environment Variable**:
   - `VITE_API_BASE_URL` = `https://kumbh-support-api.onrender.com` (no trailing slash)
4. Click **Deploy**.
5. Once Vercel gives you `https://<your-site>.vercel.app`, go back to Render's `CORS_ALLOWED_ORIGINS` and make sure that exact URL is listed!

---

## Step 5: Custom Domain & HTTPS (Optional)
- **Frontend (`kumbhsupport.in` / `www.kumbhsupport.in`):** In Vercel → **Settings → Domains**, add your domain and add the DNS `A` / `CNAME` records shown by Vercel. HTTPS is provisioned automatically.
- **Backend (`api.kumbhsupport.in`):** In Render → **Settings → Custom Domains**, add `api.<your-domain>` and point the `CNAME` record in your DNS provider. Update `VITE_API_BASE_URL` on Vercel and `CORS_ALLOWED_ORIGINS` on Render to match.

---

## Step 6: Production Admin & Staff Provisioning
- On first boot, `AdminBootstrapRunner` creates your single initial `ADMIN` account using `KUMBH_ADMIN_*` env vars (if no admin exists yet).
- Sign in on `/auth` with your production Admin credentials, open **`/admin` → Staff & Users**, and create your real `STAFF_POLICE`, `STAFF_MEDICAL`, and `STAFF_TRANSPORT` accounts.
- Demo passwords are automatically disabled in `prod` (`StaffSeedRunner` runs only in `dev`/`test`, and the demo card on `/auth` is hidden in production builds).

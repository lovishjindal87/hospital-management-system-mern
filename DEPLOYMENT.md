# Hospital Management System - Deployment Guide

## Issues Fixed

1. ✅ **Port Inconsistency**: Fixed all API calls to use port 5001 (matching backend config)
2. ✅ **Hardcoded URLs**: Replaced all hardcoded `localhost` URLs with environment variables
3. ✅ **Missing Dependencies**: Added `nodemon` to backend devDependencies
4. ✅ **Environment Variables**: Set up environment variable support for all projects
5. ✅ **Vercel Configuration**: Created Vercel config files for all three projects

## Local Development Setup

### Prerequisites
- Node.js (v16 or higher)
- MongoDB Atlas account (or local MongoDB)
- Cloudinary account (for image uploads)
- npm or yarn

### Step 1: Backend Setup

1. Navigate to the backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file (copy from `config.env` and update with your values):
```env
PORT=5001

JWT_SECRET_KEY=your_jwt_secret_key_here
COOKIE_EXPIRE=5
MONGO_URI=your_mongodb_connection_string_here

CLOUDINARY_CLOUD_NAME=your_cloudinary_cloud_name
CLOUDINARY_API_KEY=your_cloudinary_api_key
CLOUDINARY_API_SECRET=your_cloudinary_api_secret

FRONTEND_URL_ONE=http://localhost:5173
FRONTEND_URL_TWO=http://localhost:5174
JWT_EXPIRES=5d
```

4. Start the backend server:
```bash
# Development mode (with nodemon)
npm run dev

# Production mode
npm start
```

The backend will run on `http://localhost:5001`

### Step 2: Frontend Setup

1. Navigate to the frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file:
```env
VITE_API_URL=http://localhost:5001
```

4. Start the development server:
```bash
npm run dev
```

The frontend will run on `http://localhost:5173`

### Step 3: Dashboard Setup

1. Navigate to the dashboard directory:
```bash
cd dashboard
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file:
```env
VITE_API_URL=http://localhost:5001
```

4. Start the development server:
```bash
npm run dev
```

The dashboard will run on `http://localhost:5174`

## Vercel Deployment Guide

### Important Notes:
- Vercel has a **free tier** with limitations
- Backend will be deployed as **serverless functions** (may have cold starts)
- Each project (backend, frontend, dashboard) needs to be deployed **separately**
- You'll need to update environment variables in Vercel dashboard after deployment

### Step 1: Prepare Your Repository

1. Make sure all changes are committed:
```bash
git add .
git commit -m "Prepare for Vercel deployment"
git push
```

### Step 2: Deploy Backend to Vercel

1. **Install Vercel CLI** (if not already installed):
```bash
npm install -g vercel
```

2. **Login to Vercel**:
```bash
vercel login
```

3. **Navigate to backend directory**:
```bash
cd backend
```

4. **Deploy backend**:
```bash
vercel
```
   - Follow the prompts:
     - Set up and deploy? **Yes**
     - Which scope? (Select your account)
     - Link to existing project? **No** (first time)
     - Project name? (e.g., `hospital-backend`)
     - Directory? **./** (current directory)
     - Override settings? **No**

5. **Set Environment Variables in Vercel Dashboard**:
   - Go to [vercel.com](https://vercel.com)
   - Select your backend project
   - Go to **Settings** → **Environment Variables**
   - Add the following variables:
     ```
     PORT=5001
     JWT_SECRET_KEY=your_jwt_secret_key
     COOKIE_EXPIRE=5
     MONGO_URI=your_mongodb_connection_string
     CLOUDINARY_CLOUD_NAME=your_cloudinary_cloud_name
     CLOUDINARY_API_KEY=your_cloudinary_api_key
     CLOUDINARY_API_SECRET=your_cloudinary_api_secret
     FRONTEND_URL_ONE=https://your-frontend-url.vercel.app
     FRONTEND_URL_TWO=https://your-dashboard-url.vercel.app
     JWT_EXPIRES=5d
     NODE_ENV=production
     ```
   - **Important**: Update `FRONTEND_URL_ONE` and `FRONTEND_URL_TWO` after deploying frontend and dashboard

6. **Redeploy** after adding environment variables:
```bash
vercel --prod
```

7. **Copy the backend URL** (e.g., `https://hospital-backend.vercel.app`)

### Step 3: Deploy Frontend to Vercel

1. **Navigate to frontend directory**:
```bash
cd ../frontend
```

2. **Deploy frontend**:
```bash
vercel
```
   - Follow the prompts:
     - Set up and deploy? **Yes**
     - Link to existing project? **No**
     - Project name? (e.g., `hospital-frontend`)
     - Directory? **./**
     - Override settings? **No**

3. **Set Environment Variables**:
   - Go to Vercel dashboard → Your frontend project → Settings → Environment Variables
   - Add:
     ```
     VITE_API_URL=https://your-backend-url.vercel.app
     ```
   - Replace `your-backend-url.vercel.app` with your actual backend URL from Step 2

4. **Redeploy**:
```bash
vercel --prod
```

5. **Copy the frontend URL** (e.g., `https://hospital-frontend.vercel.app`)

### Step 4: Deploy Dashboard to Vercel

1. **Navigate to dashboard directory**:
```bash
cd ../dashboard
```

2. **Deploy dashboard**:
```bash
vercel
```
   - Follow the prompts:
     - Set up and deploy? **Yes**
     - Link to existing project? **No**
     - Project name? (e.g., `hospital-dashboard`)
     - Directory? **./**
     - Override settings? **No**

3. **Set Environment Variables**:
   - Go to Vercel dashboard → Your dashboard project → Settings → Environment Variables
   - Add:
     ```
     VITE_API_URL=https://your-backend-url.vercel.app
     ```
   - Use the same backend URL as frontend

4. **Redeploy**:
```bash
vercel --prod
```

5. **Copy the dashboard URL** (e.g., `https://hospital-dashboard.vercel.app`)

### Step 5: Update Backend CORS Settings

1. Go back to **backend project** in Vercel dashboard
2. Update environment variables:
   - `FRONTEND_URL_ONE` = Your frontend Vercel URL
   - `FRONTEND_URL_TWO` = Your dashboard Vercel URL
3. **Redeploy backend**:
```bash
cd backend
vercel --prod
```

### Step 6: Verify Deployment

1. **Test Frontend**: Visit your frontend URL and check if it loads
2. **Test Dashboard**: Visit your dashboard URL and try logging in
3. **Test API**: Try making API calls from frontend/dashboard

## Alternative: Deploy via Vercel Dashboard (GUI)

### For Each Project (Backend, Frontend, Dashboard):

1. Go to [vercel.com](https://vercel.com) and sign in
2. Click **"Add New Project"**
3. Import your Git repository
4. Configure the project:
   - **Framework Preset**: 
     - Backend: **Other**
     - Frontend/Dashboard: **Vite**
   - **Root Directory**: 
     - Backend: `backend`
     - Frontend: `frontend`
     - Dashboard: `dashboard`
   - **Build Command**: 
     - Backend: Leave empty (or `npm install`)
     - Frontend/Dashboard: `npm run build`
   - **Output Directory**: 
     - Backend: Leave empty
     - Frontend/Dashboard: `dist`
5. Add **Environment Variables** (as described above)
6. Click **Deploy**

## Troubleshooting

### Backend Issues:

1. **Cold Starts**: Vercel serverless functions may have cold starts. This is normal.
2. **Environment Variables**: Make sure all environment variables are set correctly
3. **CORS Errors**: Update `FRONTEND_URL_ONE` and `FRONTEND_URL_TWO` in backend env vars
4. **Database Connection**: Ensure MongoDB Atlas allows connections from anywhere (0.0.0.0/0) or add Vercel IPs

### Frontend/Dashboard Issues:

1. **API Not Working**: Check `VITE_API_URL` environment variable
2. **Build Errors**: Make sure all dependencies are in `package.json`
3. **404 on Refresh**: Vercel config should handle this with rewrites (already configured)

### Common Errors:

- **"Module not found"**: Run `npm install` in the project directory
- **"Port already in use"**: Change the port in config or kill the process using it
- **"CORS error"**: Update backend CORS settings with correct frontend URLs
- **"MongoDB connection failed"**: Check your MongoDB connection string and network access

## Environment Variables Summary

### Backend (.env):
```
PORT=5001
JWT_SECRET_KEY=your_secret
COOKIE_EXPIRE=5
MONGO_URI=your_mongodb_uri
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
FRONTEND_URL_ONE=http://localhost:5173 (or production URL)
FRONTEND_URL_TWO=http://localhost:5174 (or production URL)
JWT_EXPIRES=5d
```

### Frontend (.env):
```
VITE_API_URL=http://localhost:5001 (or production backend URL)
```

### Dashboard (.env):
```
VITE_API_URL=http://localhost:5001 (or production backend URL)
```

## Production URLs Update Flow

1. Deploy backend → Get backend URL
2. Deploy frontend → Get frontend URL (use backend URL in frontend env)
3. Deploy dashboard → Get dashboard URL (use backend URL in dashboard env)
4. Update backend env vars with frontend and dashboard URLs
5. Redeploy backend

## Support

If you encounter issues:
1. Check Vercel deployment logs
2. Check browser console for errors
3. Verify all environment variables are set
4. Ensure MongoDB and Cloudinary are accessible

---

**Note**: For production, consider:
- Using a custom domain
- Setting up proper error monitoring
- Implementing rate limiting
- Using a dedicated database (not free tier)
- Setting up CI/CD pipelines


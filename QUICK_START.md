# Quick Start Guide

## 🚀 Get Running in 5 Minutes

### Prerequisites Check
- ✅ Node.js installed (v16+)
- ✅ MongoDB Atlas account (free tier works)
- ✅ Cloudinary account (free tier works)

### Step 1: Backend (2 minutes)

```bash
cd backend
npm install
```

Create `backend/.env` file (or use `config.env`):
```env
PORT=5001
JWT_SECRET_KEY=your_secret_key_here
COOKIE_EXPIRE=5
MONGO_URI=your_mongodb_connection_string
CLOUDINARY_CLOUD_NAME=your_cloudinary_name
CLOUDINARY_API_KEY=your_cloudinary_key
CLOUDINARY_API_SECRET=your_cloudinary_secret
FRONTEND_URL_ONE=http://localhost:5173
FRONTEND_URL_TWO=http://localhost:5174
JWT_EXPIRES=5d
```

Start backend:
```bash
npm run dev
```

✅ Backend running on http://localhost:5001

### Step 2: Frontend (1 minute)

```bash
cd frontend
npm install
```

Create `frontend/.env`:
```env
VITE_API_URL=http://localhost:5001
```

Start frontend:
```bash
npm run dev
```

✅ Frontend running on http://localhost:5173

### Step 3: Dashboard (1 minute)

```bash
cd dashboard
npm install
```

Create `dashboard/.env`:
```env
VITE_API_URL=http://localhost:5001
```

Start dashboard:
```bash
npm run dev
```

✅ Dashboard running on http://localhost:5174

## 🎉 You're Done!

- **Frontend**: http://localhost:5173 (Patient portal)
- **Dashboard**: http://localhost:5174 (Admin portal)
- **Backend API**: http://localhost:5001

## 📝 Next Steps

1. Register a patient account on the frontend
2. Login as admin on the dashboard (you'll need to create an admin account first via API or database)
3. Start booking appointments!

## 🐛 Troubleshooting

**Port already in use?**
- Change PORT in backend/.env
- Or kill the process: `lsof -ti:5001 | xargs kill`

**API not connecting?**
- Check `VITE_API_URL` in frontend/dashboard .env files
- Make sure backend is running
- Check browser console for CORS errors

**Database connection failed?**
- Verify MongoDB URI is correct
- Check MongoDB Atlas network access (allow 0.0.0.0/0 for development)

For detailed deployment instructions, see [DEPLOYMENT.md](./DEPLOYMENT.md)


# MERN Stack Hospital Management System

A full-stack hospital management system built with MongoDB, Express, React, and Node.js.

## Project Structure

```
├── backend/          # Express.js API server
├── frontend/         # React frontend for patients
├── dashboard/        # React dashboard for admins
└── DEPLOYMENT.md     # Detailed deployment instructions
```

## Features

- Patient registration and authentication
- Appointment booking system
- Doctor management
- Admin dashboard
- Message system
- Image uploads (Cloudinary)

## Quick Start (Local Development)

### 1. Backend Setup

```bash
cd backend
npm install
# Create .env file with your configuration (see DEPLOYMENT.md)
npm run dev
```

Backend runs on `http://localhost:5001`

### 2. Frontend Setup

```bash
cd frontend
npm install
# Create .env file: VITE_API_URL=http://localhost:5001
npm run dev
```

Frontend runs on `http://localhost:5173`

### 3. Dashboard Setup

```bash
cd dashboard
npm install
# Create .env file: VITE_API_URL=http://localhost:5001
npm run dev
```

Dashboard runs on `http://localhost:5174`

## Environment Variables

See `DEPLOYMENT.md` for detailed environment variable setup.

## Deployment

See `DEPLOYMENT.md` for complete Vercel deployment instructions.

## Technologies Used

- **Backend**: Node.js, Express.js, MongoDB, Mongoose, JWT, Cloudinary
- **Frontend**: React, Vite, React Router, Axios, React Toastify
- **Dashboard**: React, Vite, React Router, Axios, React Toastify

## Issues Fixed

✅ Port inconsistency (all APIs now use port 5001)
✅ Hardcoded URLs replaced with environment variables
✅ Added nodemon for development
✅ Vercel deployment configuration added
✅ Environment variable support for all projects

## License

ISC


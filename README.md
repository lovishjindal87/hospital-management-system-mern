# MERN Stack Hospital Management System

A full-stack hospital management system built with MongoDB, Express, React, and Node.js. This project consists of three separate applications: a patient-facing frontend, an admin dashboard, and a RESTful API backend.

## Project Structure

```
├── backend/          # Express.js API server
├── frontend/         # React frontend for patients
├── dashboard/        # React dashboard for admins
```

## Features

- Patient registration and authentication
- Appointment booking system
- Doctor management
- Admin dashboard with appointment management
- Message/Contact form system
- Image uploads for doctor profiles (Cloudinary)
- Role-based access control (Patient, Doctor, Admin)

## Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** (v16 or higher)
- **npm** (comes with Node.js)
- **MongoDB Atlas account** (free tier works) - [Sign up here](https://www.mongodb.com/cloud/atlas/register)
- **Cloudinary account** (free tier works) - [Sign up here](https://cloudinary.com/users/register/free)

## Local Development Setup

### Step 1: Clone and Install Dependencies

```bash
# Navigate to project directory
cd MERN-Stack-Hospital-Management-System-Web-Application

# Install backend dependencies
cd backend
npm install

# Install frontend dependencies
cd ../frontend
npm install

# Install dashboard dependencies
cd ../dashboard
npm install
```

### Step 2: Set Up MongoDB Atlas

1. Create a MongoDB Atlas account at [mongodb.com/cloud/atlas](https://www.mongodb.com/cloud/atlas/register)
2. Create a free cluster (M0)
3. Create a database user (save username and password)
4. Configure network access (add your IP or `0.0.0.0/0` for all IPs)
5. Get your connection string:
   - Click "Connect" on your cluster
   - Choose "Connect your application"
   - Copy the connection string
   - Replace `<username>` and `<password>` with your credentials
   - Add database name: `/HOSPITAL?retryWrites=true&w=majority`

**Example connection string:**
```
mongodb+srv://username:password@cluster0.xxxxx.mongodb.net/HOSPITAL?retryWrites=true&w=majority
```

### Step 3: Set Up Cloudinary

1. Create a Cloudinary account at [cloudinary.com](https://cloudinary.com/users/register/free)
2. Go to Dashboard and copy:
   - **Cloud Name**
   - **API Key**
   - **API Secret** (click "Reveal" to see it)

### Step 4: Configure Backend Environment Variables

Create a `.env` file in the `backend/` directory (or use `config.env`):

```env
PORT=5001

JWT_SECRET_KEY=your_random_secret_key_here
COOKIE_EXPIRE=5
MONGO_URI=your_mongodb_connection_string_here

CLOUDINARY_CLOUD_NAME=your_cloudinary_cloud_name
CLOUDINARY_API_KEY=your_cloudinary_api_key
CLOUDINARY_API_SECRET=your_cloudinary_api_secret

FRONTEND_URL_ONE=http://localhost:5173
FRONTEND_URL_TWO=http://localhost:5174
JWT_EXPIRES=5d
```

**To generate a JWT secret key:**
```bash
# On Mac/Linux:
openssl rand -hex 32

# Or use an online generator
```

### Step 5: Configure Frontend Environment Variables

Create a `.env` file in the `frontend/` directory:

```env
VITE_API_URL=http://localhost:5001
```

### Step 6: Configure Dashboard Environment Variables

Create a `.env` file in the `dashboard/` directory:

```env
VITE_API_URL=http://localhost:5001
```

### Step 7: Start the Applications

You'll need **three terminal windows** (one for each application):

**Terminal 1 - Backend:**
```bash
cd backend
npm run dev
```
Backend will run on `http://localhost:5001`

**Terminal 2 - Frontend:**
```bash
cd frontend
npm run dev
```
Frontend will run on `http://localhost:5173`

**Terminal 3 - Dashboard:**
```bash
cd dashboard
npm run dev
```
Dashboard will run on `http://localhost:5174`

## Usage

### Accessing the Applications

- **Frontend (Patient Portal)**: http://localhost:5173
- **Dashboard (Admin Portal)**: http://localhost:5174
- **Backend API**: http://localhost:5001

### Getting Started

1. **Register a Patient Account**:
   - Go to http://localhost:5173
   - Click "Register" and fill in the form
   - You'll be automatically logged in after registration

2. **Create an Admin Account** (for dashboard access):
   - You can create an admin via the API or directly in MongoDB
   - Or use the dashboard's "Add New Admin" feature (if you have admin access)

3. **Book an Appointment**:
   - Login as a patient
   - Navigate to "Appointment" page
   - Your details will be auto-filled
   - Select department, doctor, date, and address
   - Submit the appointment

4. **Manage Appointments** (Admin):
   - Login to dashboard at http://localhost:5174
   - View all appointments
   - Update appointment status (Pending/Accepted/Rejected)

## Environment Variables Summary

### Backend (`backend/.env` or `backend/config.env`):
- `PORT` - Server port (default: 5001)
- `JWT_SECRET_KEY` - Secret key for JWT tokens
- `COOKIE_EXPIRE` - Cookie expiration in days
- `MONGO_URI` - MongoDB connection string
- `CLOUDINARY_CLOUD_NAME` - Cloudinary cloud name
- `CLOUDINARY_API_KEY` - Cloudinary API key
- `CLOUDINARY_API_SECRET` - Cloudinary API secret
- `FRONTEND_URL_ONE` - Frontend URL for CORS
- `FRONTEND_URL_TWO` - Dashboard URL for CORS
- `JWT_EXPIRES` - JWT token expiration (e.g., "5d")

### Frontend (`frontend/.env`):
- `VITE_API_URL` - Backend API URL (http://localhost:5001)

### Dashboard (`dashboard/.env`):
- `VITE_API_URL` - Backend API URL (http://localhost:5001)

## Technologies Used

- **Backend**: 
  - Node.js
  - Express.js
  - MongoDB (Mongoose ODM)
  - JWT (JSON Web Tokens)
  - bcrypt (password hashing)
  - Cloudinary (image storage)
  - express-fileupload
  - cookie-parser
  - cors

- **Frontend**: 
  - React 18.2.0
  - Vite 5.1.4
  - React Router DOM
  - Axios
  - React Toastify
  - React Icons
  - React Multi Carousel

- **Dashboard**: 
  - React 18.2.0
  - Vite 5.1.4
  - React Router DOM
  - Axios
  - React Toastify
  - React Icons

## Project Details

- **Aadhar Number**: 12 digits (replaces NIC)
- **Phone Number**: 10 digits
- **Authentication**: JWT tokens stored in HTTP-only cookies
- **User Roles**: Patient, Doctor, Admin
- **Auto-fill Forms**: Logged-in patients have their details auto-filled in appointment and message forms

## Troubleshooting

### Port Already in Use
```bash
# Kill process on port 5001
lsof -ti:5001 | xargs kill

# Or change PORT in backend/.env
```

### Database Connection Failed
- Verify MongoDB connection string is correct
- Check MongoDB Atlas network access settings
- Ensure username and password are URL-encoded if they contain special characters

### API Not Connecting
- Verify `VITE_API_URL` in frontend/dashboard `.env` files
- Ensure backend is running
- Check browser console for CORS errors

### Permission Denied (npm run dev)
```bash
# Fix permissions
chmod -R +x node_modules/.bin/

# Or clean reinstall
rm -rf node_modules package-lock.json
npm install
```

## License

ISC

## Author

Made by LOVISH JINDAL

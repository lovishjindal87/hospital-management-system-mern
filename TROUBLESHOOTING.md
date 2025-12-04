# Troubleshooting Guide

## Common Issues and Solutions

---

## 🔴 Permission Denied Error

### Error:
```
sh: /path/to/node_modules/.bin/vite: Permission denied
```

### Solution 1: Fix Permissions (Quick Fix)
```bash
# In the project directory (frontend or dashboard)
chmod -R +x node_modules/.bin/
```

### Solution 2: Clean Reinstall (Recommended)
```bash
# Remove node_modules and package-lock.json
rm -rf node_modules package-lock.json

# Reinstall dependencies
npm install

# Try running again
npm run dev
```

### Solution 3: Use npx (Alternative)
```bash
# Instead of npm run dev, use:
npx vite
```

### Solution 4: Fix All Projects at Once
```bash
# From project root
cd frontend && chmod -R +x node_modules/.bin/ && cd ..
cd dashboard && chmod -R +x node_modules/.bin/ && cd ..
cd backend && chmod -R +x node_modules/.bin/ && cd ..
```

---

## 🔴 Port Already in Use

### Error:
```
Error: listen EADDRINUSE: address already in use :::5001
```

### Solution 1: Kill the Process
```bash
# Find the process using the port
lsof -ti:5001

# Kill it
lsof -ti:5001 | xargs kill

# Or on Windows:
# netstat -ano | findstr :5001
# taskkill /PID <PID> /F
```

### Solution 2: Change the Port
Edit `backend/.env` or `backend/config.env`:
```env
PORT=5002  # or any other available port
```

### Solution 3: Use Different Ports
```bash
# Backend: 5001
# Frontend: 5173 (default Vite)
# Dashboard: 5174 (change in vite.config.js)
```

---

## 🔴 Module Not Found

### Error:
```
Error: Cannot find module 'xyz'
```

### Solution:
```bash
# Make sure you're in the correct directory
cd frontend  # or dashboard, or backend

# Remove and reinstall
rm -rf node_modules package-lock.json
npm install
```

---

## 🔴 MongoDB Connection Failed

### Error:
```
Some error occured while connecting to database: MongoNetworkError
```

### Solutions:

1. **Check Connection String:**
   - Verify `MONGO_URI` in `backend/.env`
   - Format: `mongodb+srv://username:password@cluster0.xxx.mongodb.net/HOSPITAL?retryWrites=true&w=majority`
   - Make sure username and password are URL-encoded if they contain special characters

2. **Check Network Access:**
   - Go to MongoDB Atlas → Network Access
   - Add your IP address or `0.0.0.0/0` for all IPs

3. **Check Database User:**
   - Verify username and password in MongoDB Atlas
   - Make sure user has read/write permissions

4. **Test Connection:**
   ```bash
   # Try connecting with MongoDB Compass using your connection string
   ```

---

## 🔴 CORS Error

### Error:
```
Access to XMLHttpRequest has been blocked by CORS policy
```

### Solution:

1. **Check Backend CORS Settings:**
   - In `backend/app.js`, verify:
     ```javascript
     origin: [process.env.FRONTEND_URL_ONE, process.env.FRONTEND_URL_TWO]
     ```

2. **Check Environment Variables:**
   - `FRONTEND_URL_ONE` should match your frontend URL
   - `FRONTEND_URL_TWO` should match your dashboard URL
   - Include protocol: `http://localhost:5173` not just `localhost:5173`

3. **For Production:**
   - Update `FRONTEND_URL_ONE` and `FRONTEND_URL_TWO` with production URLs
   - Redeploy backend

---

## 🔴 Vite Build Errors

### Error:
```
Failed to resolve import
```

### Solution:
```bash
# Clear Vite cache
rm -rf node_modules/.vite
rm -rf dist

# Reinstall and rebuild
npm install
npm run build
```

---

## 🔴 Environment Variables Not Working

### Issue:
- `import.meta.env.VITE_API_URL` is undefined

### Solution:

1. **Create `.env` file:**
   ```bash
   # In frontend or dashboard directory
   touch .env
   ```

2. **Add variable:**
   ```env
   VITE_API_URL=http://localhost:5001
   ```

3. **Restart Dev Server:**
   - Stop the server (Ctrl+C)
   - Start again: `npm run dev`

4. **Note:** Vite only reads `.env` files that start with `VITE_`

---

## 🔴 Cloudinary Upload Fails

### Error:
```
Cloudinary upload error
```

### Solution:

1. **Check Credentials:**
   - Verify `CLOUDINARY_CLOUD_NAME`
   - Verify `CLOUDINARY_API_KEY`
   - Verify `CLOUDINARY_API_SECRET` (make sure it's revealed in Cloudinary dashboard)

2. **Check File Size:**
   - Free tier limit: 10MB per image
   - Compress images if needed

3. **Check File Format:**
   - Supported: JPG, PNG, GIF, WebP, etc.
   - Check Cloudinary settings for allowed formats

---

## 🔴 npm install Fails

### Error:
```
npm ERR! code ERESOLVE
npm ERR! ERESOLVE unable to resolve dependency tree
```

### Solution:

1. **Clear npm cache:**
   ```bash
   npm cache clean --force
   ```

2. **Delete and reinstall:**
   ```bash
   rm -rf node_modules package-lock.json
   npm install
   ```

3. **Use legacy peer deps:**
   ```bash
   npm install --legacy-peer-deps
   ```

---

## 🔴 Vercel Deployment Issues

### Issue: Build fails on Vercel

### Solution:

1. **Check Build Logs:**
   - Go to Vercel dashboard → Deployments → Click on failed deployment
   - Check the build logs for specific errors

2. **Verify Environment Variables:**
   - Settings → Environment Variables
   - Make sure all required variables are set
   - Check variable names (case-sensitive)

3. **Check Node Version:**
   - Vercel uses Node 18.x by default
   - If you need a different version, add `.nvmrc` file:
     ```
     16
     ```

4. **Check Build Command:**
   - Frontend/Dashboard: Should be `npm run build`
   - Backend: Leave empty or `npm install`

---

## 🔴 Cannot Find Module in Production

### Issue:
- Works locally but fails on Vercel

### Solution:

1. **Check package.json:**
   - All dependencies should be in `dependencies`, not `devDependencies`
   - For production builds, Vercel may not install devDependencies

2. **Check Import Paths:**
   - Use relative paths: `./components/App` not `components/App`
   - Check file extensions if needed

---

## 🛠️ General Debugging Tips

### 1. Check Node Version
```bash
node --version  # Should be v16 or higher
npm --version
```

### 2. Clear All Caches
```bash
# npm cache
npm cache clean --force

# Vite cache
rm -rf node_modules/.vite

# Build outputs
rm -rf dist build
```

### 3. Fresh Start
```bash
# Remove everything
rm -rf node_modules package-lock.json

# Reinstall
npm install

# Try again
npm run dev
```

### 4. Check Logs
- **Backend:** Check terminal output for errors
- **Frontend/Dashboard:** Check browser console (F12)
- **Network:** Check Network tab in browser DevTools

### 5. Verify File Structure
```bash
# Make sure you're in the right directory
pwd

# Check if files exist
ls -la
```

---

## 📞 Still Having Issues?

1. **Check the specific error message** - it usually tells you what's wrong
2. **Check the logs** - both terminal and browser console
3. **Verify environment variables** - make sure they're set correctly
4. **Try a clean reinstall** - remove node_modules and reinstall
5. **Check file permissions** - especially on macOS/Linux

---

## ✅ Quick Health Check

Run these commands to verify everything is set up:

```bash
# Check Node version
node --version

# Check if dependencies are installed
cd frontend && ls node_modules | head -5
cd ../dashboard && ls node_modules | head -5
cd ../backend && ls node_modules | head -5

# Check if .env files exist (they should)
cd ../frontend && [ -f .env ] && echo "Frontend .env exists" || echo "Frontend .env missing"
cd ../dashboard && [ -f .env ] && echo "Dashboard .env exists" || echo "Dashboard .env missing"
cd ../backend && [ -f .env ] && echo "Backend .env exists" || echo "Backend .env missing"
```

---

**Remember:** Most issues can be solved by:
1. Fixing permissions
2. Clean reinstall (rm -rf node_modules && npm install)
3. Checking environment variables
4. Verifying file paths and imports


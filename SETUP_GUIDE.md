# Setup Guide: MongoDB Atlas & Cloudinary

This guide will walk you through setting up MongoDB Atlas and Cloudinary accounts and getting your credentials.

---

## 📦 Part 1: MongoDB Atlas Setup

### Step 1: Create MongoDB Atlas Account

1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas/register)
2. Click **"Try Free"** or **"Sign Up"**
3. Fill in your details:
   - Email address
   - Password
   - First Name
   - Last Name
4. Click **"Create your Atlas account"**
5. Verify your email if prompted

### Step 2: Create a New Cluster

1. After logging in, you'll see the **"Deploy a Cloud Database"** screen
2. Choose **"M0 FREE"** (Free tier) - Click **"Create"**
3. Select a **Cloud Provider** (AWS, Google Cloud, or Azure)
4. Choose a **Region** closest to you (e.g., `us-east-1`)
5. Click **"Create Cluster"**
6. Wait 3-5 minutes for the cluster to be created

### Step 3: Create Database User

1. Once cluster is created, you'll see a **"Create Database User"** dialog
2. Choose **"Password"** authentication
3. Enter:
   - **Username**: (e.g., `admin` or your preferred username)
   - **Password**: Create a strong password (save this!)
4. Click **"Create Database User"**

**⚠️ Important**: Save your username and password - you'll need them for the connection string!

### Step 4: Configure Network Access

1. You'll see **"Add Your Current IP Address"** dialog
2. For **development**, click **"Add My Current IP Address"**
3. For **production/Vercel**, you'll need to allow all IPs:
   - Click **"Add IP Address"**
   - Click **"Allow Access from Anywhere"** (or enter `0.0.0.0/0`)
   - Click **"Confirm"**

**Note**: For production, allowing all IPs is fine. For better security, you can add specific IPs later.

### Step 5: Get Your Connection String

1. Click **"Connect"** button on your cluster
2. Choose **"Connect your application"**
3. Select **"Node.js"** as the driver
4. Copy the connection string - it will look like:
   ```
   mongodb+srv://<username>:<password>@cluster0.xxxxx.mongodb.net/?retryWrites=true&w=majority
   ```
5. **Replace the placeholders**:
   - Replace `<username>` with your database username
   - Replace `<password>` with your database password
   - Add your database name at the end: `/HOSPITAL` (or your preferred name)

**Final connection string should look like:**
```
mongodb+srv://admin:yourpassword@cluster0.xxxxx.mongodb.net/HOSPITAL?retryWrites=true&w=majority
```

### Step 6: Test Connection (Optional)

You can test the connection by:
1. Clicking **"Connect"** → **"MongoDB Compass"** (download if needed)
2. Or use the connection string in your application

---

## ☁️ Part 2: Cloudinary Setup

### Step 1: Create Cloudinary Account

1. Go to [Cloudinary](https://cloudinary.com/users/register/free)
2. Click **"Sign Up for Free"**
3. Fill in the registration form:
   - **Full Name**
   - **Email Address**
   - **Password**
   - **Company/Organization** (optional)
4. Click **"Create Account"**
5. Verify your email if prompted

### Step 2: Get Your Cloudinary Credentials

1. After logging in, you'll be taken to the **Dashboard**
2. On the dashboard, you'll see your **Account Details**:
   - **Cloud Name** (e.g., `dcaq5wpp9`)
   - **API Key** (e.g., `723313648312426`)
   - **API Secret** (click "Reveal" to see it)

3. **Copy these three values** - you'll need them for your backend `.env` file:
   - `CLOUDINARY_CLOUD_NAME`
   - `CLOUDINARY_API_KEY`
   - `CLOUDINARY_API_SECRET`

### Step 3: Configure Upload Settings (Optional)

1. Go to **Settings** → **Upload**
2. You can configure:
   - **Upload presets** (default settings work fine)
   - **Allowed file types** (images are enabled by default)
   - **Max file size** (free tier: 10MB per image)

---

## 🔧 Part 3: Add Credentials to Your Project

### For Local Development:

1. **Navigate to backend directory:**
   ```bash
   cd backend
   ```

2. **Create or edit `.env` file** (or use `config.env`):
   ```env
   PORT=5001

   JWT_SECRET_KEY=your_random_secret_key_here
   COOKIE_EXPIRE=5
   MONGO_URI=mongodb+srv://your_username:your_password@cluster0.xxxxx.mongodb.net/HOSPITAL?retryWrites=true&w=majority

   CLOUDINARY_CLOUD_NAME=your_cloud_name
   CLOUDINARY_API_KEY=your_api_key
   CLOUDINARY_API_SECRET=your_api_secret

   FRONTEND_URL_ONE=http://localhost:5173
   FRONTEND_URL_TWO=http://localhost:5174
   JWT_EXPIRES=5d
   ```

3. **Replace the values:**
   - `MONGO_URI`: Your MongoDB connection string from Step 5 above
   - `CLOUDINARY_CLOUD_NAME`: Your Cloudinary cloud name
   - `CLOUDINARY_API_KEY`: Your Cloudinary API key
   - `CLOUDINARY_API_SECRET`: Your Cloudinary API secret
   - `JWT_SECRET_KEY`: Generate a random string (e.g., use `openssl rand -hex 32`)

### Generate JWT Secret Key (Optional):

```bash
# On Mac/Linux:
openssl rand -hex 32

# Or use an online generator:
# https://randomkeygen.com/
```

---

## ✅ Part 4: Verify Setup

### Test MongoDB Connection:

1. Start your backend:
   ```bash
   cd backend
   npm run dev
   ```

2. Look for this message in the console:
   ```
   Connected to database!
   ```

3. If you see an error, check:
   - MongoDB connection string is correct
   - Username and password are correct
   - Network access allows your IP address
   - Database name is correct

### Test Cloudinary Connection:

1. Try uploading an image through your application
2. Check Cloudinary dashboard → **Media Library** to see if images appear
3. If upload fails, verify:
   - Cloudinary credentials are correct
   - API Secret is revealed and copied correctly

---

## 🚀 Part 5: For Vercel Deployment

When deploying to Vercel, you'll need to add these as **Environment Variables** in the Vercel dashboard:

### Backend Environment Variables:

1. Go to your backend project in Vercel
2. Navigate to **Settings** → **Environment Variables**
3. Add each variable:

   | Variable Name | Value | Example |
   |--------------|-------|---------|
   | `MONGO_URI` | Your MongoDB connection string | `mongodb+srv://...` |
   | `CLOUDINARY_CLOUD_NAME` | Your cloud name | `dcaq5wpp9` |
   | `CLOUDINARY_API_KEY` | Your API key | `723313648312426` |
   | `CLOUDINARY_API_SECRET` | Your API secret | `KpR0evAhfC4JRRidoC4sOCbugUw` |
   | `JWT_SECRET_KEY` | Your JWT secret | `your_secret_key` |
   | `FRONTEND_URL_ONE` | Frontend URL | `https://your-frontend.vercel.app` |
   | `FRONTEND_URL_TWO` | Dashboard URL | `https://your-dashboard.vercel.app` |
   | `PORT` | Port (optional) | `5001` |
   | `COOKIE_EXPIRE` | Cookie expiry | `5` |
   | `JWT_EXPIRES` | JWT expiry | `5d` |

4. **Important**: After adding variables, **redeploy** your backend:
   ```bash
   cd backend
   vercel --prod
   ```

---

## 🔒 Security Best Practices

### MongoDB:
- ✅ Use strong passwords
- ✅ For production, consider IP whitelisting specific IPs instead of `0.0.0.0/0`
- ✅ Regularly rotate database passwords
- ✅ Don't commit connection strings to Git

### Cloudinary:
- ✅ Keep your API Secret secure
- ✅ Don't expose API Secret in frontend code
- ✅ Use signed uploads for sensitive content
- ✅ Set up upload presets with size/format restrictions

### General:
- ✅ Never commit `.env` files to Git
- ✅ Use different credentials for development and production
- ✅ Regularly update your dependencies

---

## 🆘 Troubleshooting

### MongoDB Connection Issues:

**Error: "MongoServerError: bad auth"**
- Check username and password in connection string
- Make sure special characters in password are URL-encoded

**Error: "MongoNetworkError: connection timeout"**
- Check network access settings in MongoDB Atlas
- Verify your IP is whitelisted

**Error: "MongoParseError: Invalid connection string"**
- Check connection string format
- Ensure database name is included

### Cloudinary Issues:

**Error: "Invalid API Key"**
- Verify API Key is correct
- Check if account is active

**Error: "Upload failed"**
- Check file size (free tier: 10MB limit)
- Verify API Secret is correct
- Check file format is supported

---

## 📚 Additional Resources

- [MongoDB Atlas Documentation](https://docs.atlas.mongodb.com/)
- [Cloudinary Documentation](https://cloudinary.com/documentation)
- [MongoDB Connection String Guide](https://docs.mongodb.com/manual/reference/connection-string/)
- [Cloudinary Node.js SDK](https://cloudinary.com/documentation/node_integration)

---

## ✅ Checklist

Before starting your application, make sure you have:

- [ ] MongoDB Atlas account created
- [ ] MongoDB cluster created and running
- [ ] Database user created
- [ ] Network access configured
- [ ] Connection string copied and formatted correctly
- [ ] Cloudinary account created
- [ ] Cloudinary credentials (Cloud Name, API Key, API Secret) copied
- [ ] Backend `.env` file created with all credentials
- [ ] Tested MongoDB connection (backend starts without errors)
- [ ] Ready to deploy? Added all credentials to Vercel environment variables

---

**You're all set!** 🎉 Now you can start your backend server and it should connect to both MongoDB and Cloudinary successfully.


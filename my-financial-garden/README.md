# My Financial Garden 🌱

A beautiful Studio Ghibli-inspired financial tracking PWA.

## Deploy to Netlify via GitHub

### Step 1: Upload to GitHub
1. Go to [github.com](https://github.com) and create a new repository called "my-financial-garden"
2. Upload ALL the files from this folder to the repository
3. Make sure to include the hidden files too if any

### Step 2: Connect to Netlify
1. Go to [netlify.com](https://netlify.com)
2. Click "Add new site" → "Import an existing project"
3. Choose "GitHub" and authorize Netlify
4. Select your "my-financial-garden" repository
5. Build settings should auto-detect:
   - Build command: `npm run build`
   - Publish directory: `build`
6. Click "Deploy site"

### Step 3: Wait for Build (2-3 minutes)
Netlify will automatically:
- Install dependencies
- Build your React app
- Deploy it to a URL

### Step 4: Install as PWA
Once deployed, visit your URL and install the app on your devices!

**Desktop:** Look for the install icon in the address bar
**iPhone:** Safari → Share → Add to Home Screen  
**Android:** Chrome → Menu → Install app

## Local Development (Optional)
```bash
npm install
npm start
```

Your app will open at http://localhost:3000

## Features
- 📊 Annual web sales tracking
- 💰 Annual savings tracking  
- 💳 Monthly debt payments
- ✨ Life milestones
- 📥 Export/Import data
- 🌱 Beautiful Ghibli-inspired design

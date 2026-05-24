# Netlify Deployment Guide

**Buning bilan siz Node.js o'rnatmasdan Netlify-da to'liq saytni joylashtira olasiz!** ✅

## 🚀 Netlify-da Deploy qilish

### Step 1: GitHub-ga push qiling

```powershell
git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/YOUR_USERNAME/portfolio.git
git branch -M main
git push -u origin main
```

### Step 2: Netlify-da account yarating

1. [netlify.com](https://netlify.com) ga o'ting
2. GitHub bilan login qiling
3. "New site from Git" ni bosing

### Step 3: Repository tanlang

- Repository tanlang (Portfolio)
- Deploy settings:
  - **Build command**: `npm install && npm run build`
  - **Publish directory**: `frontend/build`
  - **Base directory**: (empty qoldiring)

### Step 4: Environment Variables o'rnating

Netlify panelda "Site settings" → "Build & deploy" → "Environment" ga o'ting:

```
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```

### Step 5: Deploy!

Netlify avtomatik deploy qiladi. URL oching - **TAMOM!** 🎉

---

## 📝 MongoDB Cloud (Atlas) o'rnating

Free database uchun:

1. [mongodb.com/cloud/atlas](https://mongodb.com/cloud/atlas) ga o'ting
2. Free cluster yarating
3. Connection string ko'ching
4. Netlify environment variables-ga qo'ying

---

## 🔧 Local Development (Netlify Functions bilan)

```powershell
npm install netlify-cli -g
netlify dev
```

Frontend: `http://localhost:3000`
Backend Functions: `http://localhost:8888/.netlify/functions/`

---

## 📁 Project Structure for Netlify

```
Portfolio/
├── frontend/          # React app
├── netlify/
│   └── functions/     # Serverless backend
├── netlify.toml       # Netlify config
└── README.md
```

---

## ✅ Deploy checklist

- [ ] GitHub repo yaratdingiz
- [ ] MongoDB Atlas account yaratdingiz
- [ ] Netlify account yaratdingiz
- [ ] Environment variables o'rnatdingiz
- [ ] Deploy qildingiz
- [ ] Saytni test qildingiz

**Barcha qilindi! Siz cloud-da ishchi saytga egasiz!** 🌍

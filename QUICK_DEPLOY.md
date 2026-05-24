# 🚀 Netlify-da Deploy (Node.js siz!)

**Siz FAQAT browser va GitHub-dan foydalanib deploy qilishingiz mumkin!**

## ⚡ Eng tez usul (3 daqiqa)

### 1️⃣ GitHub Desktop o'rnatish

- [desktop.github.com](https://desktop.github.com) dan o'rnatib oling
- Account yarating yoki login qiling

### 2️⃣ Repository yaratish

1. GitHub-ga o'ting: [github.com](https://github.com)
2. **"New repository"** bosing
3. Nomi: `portfolio`
4. **"Create repository"** bosing
5. GitHub Desktop-da clone qiling

### 3️⃣ Fayllarni GitHub Desktop-ga qo'shish

```
Portfolio folder → GitHub Desktop-ga drag & drop qiling
```

Yoki command-da:
```powershell
cd c:\Users\user\Desktop\My Portfolio\Portfolio
git init
git add .
git commit -m "My portfolio website"
```

### 4️⃣ GitHub-da push qiling

- GitHub Desktop-da **"Publish repository"** bosing
- Public qilib, publish qiling

### 5️⃣ Netlify-da connect qiling

1. [netlify.com](https://netlify.com) ga o'ting
2. **"Sign up"** → GitHub tanlang
3. **"New site from Git"** bosing
4. Portfolio repository-ni tanlang

### 6️⃣ Build settings

```
Build command: npm install && npm run build
Publish directory: frontend/build
```

### 7️⃣ Environment Variables

Site Settings → Build & deploy → Environment ga:

```
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/portfolio
JWT_SECRET=mysupersecretkey123
```

### 8️⃣ Deploy!

**Netlify avtomatik deploy qiladi** ✅

---

## 📊 Nima sodir bo'ladi?

1. Netlify GitHub-ni kuzatib turadi
2. Har commit-da avtomatik build + deploy qiladi
3. URL olib, dunyoga ko'rsatishingiz mumkin

---

## 🔗 MongoDB Atlas (Free Database)

**Database kerak bo'lmasa, siz qimmatli ko'rinmaysiz!**

1. [mongodb.com/cloud/atlas](https://mongodb.com/cloud/atlas)
2. Sign up → Free cluster
3. Connection string ko'chib, Netlify environment-ga qo'ying

---

## ❌ Agar build fail bo'lsa?

1. GitHub-da `.gitignore` fayli bor ekanini tekshiring
2. `node_modules/` va `.env` faylni qo'shmaginingni tekshiring
3. `netlify.toml` to'g'ri joylashganligini tekshiring

---

## 🎉 Tamam!

Siz hozir dunyodan istalgan joydan saytni ko'rsatishingiz mumkin:

```
https://YOUR_SITE.netlify.app
```

**Node.js, MongoDB, server - hechnarsa yoqqa kerak emas!** 🌍

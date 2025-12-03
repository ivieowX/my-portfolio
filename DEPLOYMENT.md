# Deploy to GitHub + Vercel - Step by Step Guide

## 📦 Step 1: ติดตั้ง Vercel Analytics

```bash
npm install @vercel/analytics
```

## 🔧 Step 2: Setup ได้แล้ว!
- ✅ เพิ่ม Analytics component ใน App.jsx แล้ว
- ✅ Import package แล้ว

## 🌐 Step 3: Push to GitHub

### 3.1 สร้าง Repository บน GitHub
1. ไปที่ https://github.com/new
2. ตั้งชื่อ repository: `my-portfolio`
3. คลิก "Create repository"

### 3.2 Push โค้ดขึ้น GitHub

```bash
# เข้าไปในโฟลเดอร์โปรเจกต์
cd c:\ProjectReactJS\my-portfolio

# ติดตั้ง dependencies ก่อน
npm install

# Initialize Git (ถ้ายังไม่ได้ทำ)
git init
git add .
git commit -m "Initial commit: My Portfolio with Analytics"

# เชื่อม GitHub (เปลี่ยน YOUR_USERNAME เป็นชื่อของคุณ)
git remote add origin https://github.com/YOUR_USERNAME/my-portfolio.git
git branch -M main
git push -u origin main
```

## 🚀 Step 4: Deploy to Vercel

### 4.1 วิธี 1: ใช้ Vercel Website (แนะนำ - ง่ายที่สุด)
1. ไปที่ https://vercel.com
2. คลิก "Sign Up" หรือ "Login" ด้วย GitHub
3. คลิก "Add New..." → "Project"
4. เลือก repository `my-portfolio`
5. คลิก "Import"
6. **ไม่ต้องแก้อะไร** Vercel จะ detect Vite อัตโนมัติ
7. คลิก "Deploy"
8. รอ 1-2 นาที... เสร็จ! 🎉

### 4.2 วิธี 2: ใช้ Vercel CLI

```bash
# ติดตั้ง Vercel CLI
npm install -g vercel

# Login
vercel login

# Deploy
vercel

# Deploy to Production
vercel --prod
```

## 📊 Step 5: ดู Analytics

### 5.1 เปิด Analytics บน Vercel Dashboard
1. ไปที่ https://vercel.com/dashboard
2. คลิกที่โปรเจกต์ของคุณ
3. ไปที่แท็บ "Analytics"
4. เปิดใช้งาน "Web Analytics" (ฟรี)

### 5.2 ข้อมูลที่ดูได้:
- 👥 **จำนวนผู้เข้าชม** (Visitors)
- 🌍 **ประเทศ** (Countries)
- 🏙️ **เมือง/จังหวัด** (Cities) - ใน Pro plan
- 📱 **อุปกรณ์** (Devices: Mobile/Desktop)
- 🌐 **เบราว์เซอร์** (Browsers)
- 🔗 **หน้าที่ดูมากที่สุด** (Top Pages)
- ⚡ **Performance Metrics**

### 5.3 Upgrade สำหรับข้อมูลเพิ่มเติม:
- **Free Plan**: ดูได้ทั่วไป (ประเทศ, เบราว์เซอร์, อุปกรณ์)
- **Pro Plan** ($20/เดือน): ดูจังหวัด/เมือง, Real-time, Export data

## 🎯 URL ของคุณจะเป็น:
```
https://my-portfolio-YOUR_USERNAME.vercel.app
```

## 🔄 อัปเดตเว็บในอนาคต:

```bash
# แก้โค้ด แล้ว push
git add .
git commit -m "Update: your changes"
git push

# Vercel จะ deploy อัตโนมัติทันที!
```

## ⚠️ หมายเหตุสำคัญ:

1. **ติดตั้ง package ก่อน deploy:**
   ```bash
   npm install
   ```

2. **ถ้า Analytics ไม่ทำงาน:**
   - ตรวจสอบว่า deploy สำเร็จแล้ว
   - เปิด Analytics ใน Vercel Dashboard
   - รอ 5-10 นาทีให้ข้อมูลเริ่มเก็บ

3. **Custom Domain (ถ้าต้องการ):**
   - ไปที่ Project Settings → Domains
   - เพิ่ม domain ของคุณ (เช่น jakraphong.dev)

## 📧 Contact:
หากมีปัญหาติดต่อ: jantarupan@gmail.com

---
**สร้างเมื่อ:** December 3, 2025
**แก้ไขล่าสุด:** December 3, 2025

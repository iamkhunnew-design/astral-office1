# 🔮 Astral Office — ดูดวงพนักงาน

เว็บดูดวงพนักงานในที่ทำงาน ผสานราศีตะวันตก + ธาตุจีน ขับเคลื่อนด้วย Claude AI

---

## 🚀 วิธีรันในเครื่อง

### 1. ติดตั้ง dependencies
```bash
npm install
```

### 2. ตั้งค่า API Key
```bash
cp .env.example .env
```
แล้วแก้ไข `.env` ใส่ Anthropic API key จริง:
```
ANTHROPIC_API_KEY=sk-ant-your-key-here
```

### 3. รัน server
```bash
npm start
```
เปิด browser ที่ **http://localhost:3000**

---

## ☁️ Deploy บน Render (ฟรี)

1. สร้าง account ที่ [render.com](https://render.com)
2. กด **New → Web Service**
3. เชื่อม GitHub repo นี้
4. ตั้งค่า:
   - **Build Command:** `npm install`
   - **Start Command:** `npm start`
5. ไปที่ **Environment → Add Environment Variable**
   - Key: `ANTHROPIC_API_KEY`
   - Value: `sk-ant-your-key-here`
6. กด **Deploy** — ได้ URL ทันที ✅

---

## ☁️ Deploy บน Railway

```bash
npm install -g @railway/cli
railway login
railway init
railway up
railway variables set ANTHROPIC_API_KEY=sk-ant-your-key-here
```

---

## 📁 โครงสร้างโปรเจกต์

```
astral-office/
├── server.js          ← Express backend + Claude API proxy
├── package.json
├── .env.example       ← template สำหรับ API key
├── .gitignore
└── public/
    └── index.html     ← Frontend (HTML + CSS + JS)
```

---

## ✨ Features

- **ดวงของฉัน** — ทำนายดวงการทำงานตามราศีและธาตุจีน
- **ดวงคู่ผู้บริหาร** — วิเคราะห์ความเข้ากันของธาตุ + แนะนำสีเสื้อ + กลยุทธ์พรีเซน
- **AI สด** — คำทำนายไม่ซ้ำกันทุกครั้ง ขับเคลื่อนโดย Claude
- **Brand colors** — แดง, ฟ้า, กรมท่า, น้ำเงินเข้ม, ทอง, น้ำเงินเทา

# คู่มือการติดตั้งและใช้งาน LINE Bot - NB เครื่องมือช่าง

## 📖 สารบัญ
1. [เตรียมความพร้อม](#เตรียมความพร้อม)
2. [สร้าง LINE Official Account](#สร้าง-line-official-account)
3. [ติดตั้งโปรแกรม](#ติดตั้งโปรแกรม)
4. [ตั้งค่า Bot](#ตั้งค่า-bot)
5. [Deploy และทดสอบ](#deploy-และทดสอบ)
6. [การปรับแต่ง](#การปรับแต่ง)

---

## เตรียมความพร้อม

### สิ่งที่ต้องมี:
- ✅ บัญชี LINE (สำหรับสร้าง Official Account)
- ✅ คอมพิวเตอร์ที่ติดตั้ง Node.js แล้ว
- ✅ Text Editor (แนะนำ VS Code)
- ✅ Server หรือ Service สำหรับ Deploy (Heroku, Railway, Render ฯลฯ)

### ตรวจสอบ Node.js

เปิด Command Line/Terminal แล้วพิมพ์:

```bash
node --version
```

ควรแสดงเวอร์ชัน v14 ขึ้นไป ถ้าไม่มี ดาวน์โหลดได้ที่: https://nodejs.org/

---

## สร้าง LINE Official Account

### ขั้นตอนที่ 1: สมัครบัญชี LINE Developers

1. ไปที่ https://developers.line.biz/
2. คลิก "Log in" ด้วยบัญชี LINE ของคุณ
3. ยอมรับ Terms of Use

### ขั้นตอนที่ 2: สร้าง Provider

1. คลิก "Create" → "Create a new provider"
2. ใส่ชื่อ Provider (เช่น "NB Tools")
3. คลิก "Create"

### ขั้นตอนที่ 3: สร้าง Messaging API Channel

1. ใน Provider ที่สร้าง คลิก "Create a Messaging API channel"
2. กรอกข้อมูล:
   - **Channel name**: NB เครื่องมือช่าง Bot
   - **Channel description**: บอทสำหรับฝ่ายขายและช่วยเหลือลูกค้า
   - **Category**: Shopping
   - **Subcategory**: Hardware/Tools
   - **Email address**: อีเมลของคุณ
3. ยอมรับ Terms
4. คลิก "Create"

### ขั้นตอนที่ 4: ดึง Channel Secret และ Channel Access Token

1. ไปที่แท็บ **"Basic settings"**
2. เลื่อนลงไปหา **"Channel secret"** → คลิก "Show" แล้วคัดลอก
3. ไปที่แท็บ **"Messaging API"**
4. เลื่อนลงไปหา **"Channel access token"** → คลิก "Issue"
5. คัดลอก Token ที่ได้

**⚠️ สำคัญ: เก็บ Secret และ Token ไว้ให้ดี ห้ามแชร์ให้ใครเห็น**

---

## ติดตั้งโปรแกรม

### ขั้นตอนที่ 1: ดาวน์โหลดโค้ด

ถ้ามี Git:
```bash
git clone <repository-url>
cd "LINE Ai BOt"
```

หรือ ดาวน์โหลด ZIP แล้วแตกไฟล์

### ขั้นตอนที่ 2: ติดตั้ง Dependencies

เปิด Command Line/Terminal ในโฟลเดอร์โปรเจค:

```bash
npm install
```

รอจนติดตั้งเสร็จ (อาจใช้เวลา 1-2 นาที)

### ขั้นตอนที่ 3: สร้างไฟล์ .env

1. คัดลอกไฟล์ `env.example` และเปลี่ยนชื่อเป็น `.env`
2. เปิดไฟล์ `.env` ด้วย Text Editor
3. แก้ไขข้อมูลตามนี้:

```env
# ใส่ Channel Access Token ที่คัดลอกมา
CHANNEL_ACCESS_TOKEN=YOUR_CHANNEL_ACCESS_TOKEN_HERE

# ใส่ Channel Secret ที่คัดลอกมา
CHANNEL_SECRET=YOUR_CHANNEL_SECRET_HERE

# Port (ถ้าไม่แน่ใจให้ใช้ 3000)
PORT=3000

# ข้อมูลร้าน (แก้ไขตามของจริง)
BOT_NAME=NB เครื่องมือช่าง Bot
STORE_NAME=NB เครื่องมือช่าง
STORE_PHONE=02-XXX-XXXX
STORE_LINE_ID=@nb-tools
STORE_ADDRESS=123 ถนนXXX แขวงYYY เขตZZZ กรุงเทพฯ 10XXX
STORE_HOURS=จันทร์-เสาร์ 8:00-18:00
```

4. บันทึกไฟล์

---

## ตั้งค่า Bot

### ทดสอบรันบนเครื่อง

```bash
npm run dev
```

ควรเห็นข้อความ:
```
🤖 NB เครื่องมือช่าง Bot is running on port 3000
📍 Webhook URL: http://localhost:3000/webhook
```

กด Ctrl+C เพื่อหยุด

---

## Deploy และทดสอบ

### วิธีที่ 1: Deploy ไปยัง Render (ฟรี)

1. ไปที่ https://render.com/ และสมัครบัญชี
2. คลิก "New +" → "Web Service"
3. เชื่อมต่อ GitHub repository ของโปรเจคนี้
4. ตั้งค่า:
   - **Name**: nb-tools-bot
   - **Environment**: Node
   - **Build Command**: `npm install`
   - **Start Command**: `npm start`
5. เพิ่ม Environment Variables (คลิก "Add Environment Variable"):
   - `CHANNEL_ACCESS_TOKEN`
   - `CHANNEL_SECRET`
   - `STORE_PHONE`, `STORE_ADDRESS` ฯลฯ
6. คลิก "Create Web Service"
7. รอจนสถานะเป็น "Live" (อาจใช้เวลา 5-10 นาที)
8. คัดลอก URL ที่ได้ (เช่น https://nb-tools-bot.onrender.com)

### วิธีที่ 2: Deploy ไปยัง Railway (ฟรี)

1. ไปที่ https://railway.app/ และสมัครบัญชี
2. คลิก "New Project" → "Deploy from GitHub repo"
3. เลือก repository
4. เพิ่ม Environment Variables ใน Settings
5. คลิก "Generate Domain" เพื่อได้ URL

### ตั้งค่า Webhook URL ใน LINE

1. กลับไปที่ LINE Developers Console
2. ไปที่ Channel ที่สร้างไว้
3. เลือกแท็บ "Messaging API"
4. หาส่วน **"Webhook settings"**
5. คลิก "Edit" และใส่ URL:
   ```
   https://your-domain.com/webhook
   ```
   (แทนที่ `your-domain.com` ด้วย URL จาก Render/Railway)
6. คลิก "Update"
7. เปิด "Use webhook" (สีเขียว)
8. คลิก "Verify" เพื่อทดสอบ (ควรขึ้น "Success")

### ตั้งค่าเพิ่มเติม

ในส่วน **"LINE Official Account features"**:
1. ปิด "Auto-reply messages"
2. ปิด "Greeting messages" (ถ้าไม่ต้องการ)

---

## ทดสอบ Bot

### เพิ่มเพื่อนกับ Bot

1. ใน LINE Developers Console → แท็บ "Messaging API"
2. สแกน QR Code ในส่วน "Add friend"
3. เปิดแชทกับ Bot

### ทดสอบคำสั่ง

ส่งข้อความเหล่านี้:

- `สวัสดี` → ควรได้ข้อความต้อนรับ
- `เมนู` → ควรได้เมนูหลัก
- `ดูสินค้า` → ควรได้แคตตาล็อก
- `โปรโมชั่น` → ควรได้โปรโมชั่น
- `FAQ` → ควรได้คำถามที่พบบ่อย

---

## การปรับแต่ง

### เพิ่มสินค้าใหม่

1. เปิดไฟล์ `src/data/products.js`
2. เพิ่มสินค้าใน array `this.products`:

```javascript
{
  id: 'new-product-001',
  categoryId: 'power-tools', // หมวดหมู่
  name: 'ชื่อสินค้าใหม่',
  description: 'รายละเอียดสินค้า',
  price: 2500,
  sku: 'SKU-001',
  inStock: true,
  image: 'https://example.com/image.jpg' // URL รูปภาพ
}
```

3. บันทึกไฟล์
4. Deploy ใหม่

### เพิ่มโปรโมชั่น

แก้ไขไฟล์ `src/data/promotions.js`:

```javascript
{
  id: 'promo-new',
  title: 'โปรโมชั่นใหม่',
  description: 'รายละเอียด',
  startDate: '2025-10-01',
  endDate: '2025-10-31',
  active: true,
  image: 'https://example.com/promo.jpg'
}
```

### เพิ่ม FAQ

แก้ไขไฟล์ `src/data/faq.js`:

```javascript
{
  id: 'faq-new',
  category: 'general',
  question: 'คำถามใหม่?',
  shortAnswer: 'คำตอบสั้น',
  answer: 'คำตอบแบบเต็ม'
}
```

### เปลี่ยนรูปภาพ

เตรียมรูปภาพ:
1. ขนาดแนะนำ: 800x400 pixels
2. Format: JPG หรือ PNG
3. อัพโหลดไปยัง image hosting (เช่น Imgur, Cloudinary)
4. นำ URL มาใส่ในส่วน `image` ของสินค้า/โปรโมชั่น

**หมายเหตุ:** URL ต้องเป็น HTTPS เท่านั้น

---

## 🔍 Troubleshooting

### Bot ไม่ตอบ

**ตรวจสอบ:**
1. Webhook URL ถูกต้องและ Verify ผ่าน ✅
2. Bot รันอยู่ (ดูใน Dashboard ของ Render/Railway)
3. Channel Access Token ถูกต้อง
4. ปิด Auto-reply แล้ว

### ข้อความผิดพลาด "Invalid signature"

- ตรวจสอบ `CHANNEL_SECRET` ถูกต้อง

### รูปภาพไม่แสดง

- ตรวจสอบ URL เป็น HTTPS
- ลอง copy URL ไปเปิดในเบราว์เซอร์ดู

### Deploy ล้มเหลว

- ตรวจสอบ Build Log
- ตรวจสอบ `package.json` ครบถ้วน
- ลอง `npm install` บนเครื่องก่อน

---

## 📞 ติดต่อสอบถาม

หากมีปัญหาหรือคำถาม สามารถติดต่อได้ที่:
- Email: support@nb-tools.com
- LINE: @nb-tools

---

## ✅ Checklist การติดตั้ง

- [ ] ติดตั้ง Node.js แล้ว
- [ ] สร้าง LINE Official Account แล้ว
- [ ] ได้ Channel Secret และ Access Token แล้ว
- [ ] ติดตั้ง npm packages แล้ว (`npm install`)
- [ ] สร้างไฟล์ `.env` และกรอกข้อมูลแล้ว
- [ ] Deploy ไปยัง Server แล้ว
- [ ] ตั้งค่า Webhook URL ใน LINE แล้ว
- [ ] Verify Webhook สำเร็จ ✅
- [ ] ปิด Auto-reply แล้ว
- [ ] ทดสอบส่งข้อความหา Bot และได้รับตอบกลับ

**เสร็จสิ้น! 🎉**

---

**สร้างโดย:** NB Tools Development Team  
**อัพเดทล่าสุด:** October 2025



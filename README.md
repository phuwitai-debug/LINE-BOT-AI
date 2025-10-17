# NB เครื่องมือช่าง - LINE Chat Bot

LINE Chat Bot สำหรับฝ่ายขายและช่วยเหลือลูกค้าของ "NB เครื่องมือช่าง"

## 📋 คุณสมบัติหลัก

### ฝ่ายขาย (Sales)
- 🛒 **แคตตาล็อกสินค้า** - ดูรายการสินค้าแยกตามหมวดหมู่
- 💰 **สอบถามราคา** - เช็คราคาสินค้าแบบเรียลไทม์
- 🎁 **โปรโมชั่น** - ดูโปรโมชั่นและข้อเสนอพิเศษ
- 📞 **ติดต่อฝ่ายขาย** - ติดต่อเจ้าหน้าที่ขายโดยตรง

### ฝ่ายบริการลูกค้า (Customer Support)
- ❓ **FAQ** - คำถามที่พบบ่อย พร้อมคำตอบ
- 🎧 **ติดต่อฝ่ายบริการ** - รับเรื่องร้องเรียนและให้ความช่วยเหลือ
- 📝 **Support Ticket** - ระบบจัดการเรื่องร้องเรียนพร้อมเลขอ้างอิง
- 🏪 **ข้อมูลร้าน** - ที่อยู่ เบอร์โทร เวลาทำการ

## 🚀 การติดตั้ง

### ข้อกำหนดเบื้องต้น
- Node.js v14 ขึ้นไป
- npm หรือ yarn
- LINE Messaging API Account

### ขั้นตอนการติดตั้ง

1. **Clone โปรเจค**
```bash
git clone <repository-url>
cd "LINE Ai BOt"
```

2. **ติดตั้ง Dependencies**
```bash
npm install
```

3. **ตั้งค่า Environment Variables**
   
สร้างไฟล์ `.env` จากไฟล์ตัวอย่าง:
```bash
cp env.example .env
```

แก้ไขไฟล์ `.env`:
```env
# LINE Messaging API Configuration
CHANNEL_ACCESS_TOKEN=your_channel_access_token_here
CHANNEL_SECRET=your_channel_secret_here

# Server Configuration
PORT=3000

# Bot Configuration
BOT_NAME=NB เครื่องมือช่าง Bot
STORE_NAME=NB เครื่องมือช่าง

# Contact Information
STORE_PHONE=02-XXX-XXXX
STORE_LINE_ID=@nb-tools
STORE_ADDRESS=ที่อยู่ร้าน NB เครื่องมือช่าง
STORE_HOURS=จันทร์-เสาร์ 8:00-18:00

# Admin Configuration (optional)
ADMIN_USER_IDS=U1234567890abcdef,U0987654321fedcba
```

4. **เริ่มต้นใช้งาน**

Development mode:
```bash
npm run dev
```

Production mode:
```bash
npm start
```

## 🔧 การตั้งค่า LINE Messaging API

### 1. สร้าง LINE Official Account

1. ไปที่ [LINE Developers Console](https://developers.line.biz/console/)
2. สร้าง Provider ใหม่ (ถ้ายังไม่มี)
3. สร้าง Channel ประเภท "Messaging API"
4. กรอกข้อมูลตามต้องการ

### 2. ตั้งค่า Channel

1. ไปที่แท็บ "Messaging API"
2. คัดลอก **Channel Secret** ไปใส่ใน `.env`
3. สร้าง **Channel Access Token** และคัดลอกไปใส่ใน `.env`
4. ตั้งค่า **Webhook URL**: `https://your-domain.com/webhook`
5. เปิดใช้งาน **Use webhook**
6. ปิด **Auto-reply messages** (ถ้าไม่ต้องการ)
7. ปิด **Greeting messages** (ถ้าไม่ต้องการ)

### 3. ทดสอบ Webhook

```bash
curl -X POST https://your-domain.com/webhook \
  -H "Content-Type: application/json" \
  -d '{
    "events": [],
    "destination": "xxxxxxxxxx"
  }'
```

## 📁 โครงสร้างโปรเจค

```
LINE Ai BOt/
├── src/
│   ├── config/
│   │   └── config.js              # การตั้งค่าหลัก
│   ├── handlers/
│   │   ├── messageHandler.js      # จัดการข้อความหลัก
│   │   ├── salesHandler.js        # จัดการฝ่ายขาย
│   │   └── supportHandler.js      # จัดการฝ่ายบริการ
│   ├── services/
│   │   └── intentRecognizer.js    # ระบบจำแนกความตั้งใจ
│   ├── templates/
│   │   └── messages.js            # Template ข้อความ
│   ├── data/
│   │   ├── products.js            # ฐานข้อมูลสินค้า
│   │   ├── promotions.js          # ฐานข้อมูลโปรโมชั่น
│   │   └── faq.js                 # ฐานข้อมูล FAQ
│   └── index.js                   # Entry point
├── .env                           # ตัวแปร environment
├── .gitignore
├── package.json
└── README.md
```

## 💬 การใช้งาน Bot

### คำสั่งหลัก

Bot จะตอบสนองต่อข้อความดังนี้:

#### ทักทาย
- "สวัสดี", "hello", "hi"
- Bot จะแสดงข้อความต้อนรับและเมนูหลัก

#### ดูสินค้า
- "ดูสินค้า", "catalog", "แคตตาล็อก"
- "มีสินค้าอะไรบ้าง"
- Bot จะแสดงหมวดหมู่สินค้า

#### สอบถามราคา
- "ราคา", "เท่าไหร่"
- Bot จะแสดงตัวเลือกดูราคาและติดต่อฝ่ายขาย

#### โปรโมชั่น
- "โปรโมชั่น", "โปร", "ส่วนลด"
- Bot จะแสดงโปรโมชั่นที่มีอยู่

#### ช่วยเหลือ
- "help", "ช่วย", "สอบถาม"
- "FAQ", "คำถาม"
- Bot จะแสดงคำถามที่พบบ่อย

#### ข้อมูลร้าน
- "ที่อยู่", "เบอร์", "โทร"
- "ร้านอยู่ที่ไหน"
- Bot จะแสดงข้อมูลร้าน

#### เมนู
- "menu", "เมนู"
- Bot จะแสดงเมนูหลัก

## 🎨 ปรับแต่งเนื้อหา

### เพิ่ม/แก้ไขสินค้า

แก้ไขไฟล์ `src/data/products.js`:

```javascript
{
  id: 'product-id',
  categoryId: 'category-id',
  name: 'ชื่อสินค้า',
  description: 'รายละเอียดสินค้า',
  price: 1000,
  sku: 'SKU-CODE',
  inStock: true,
  image: 'https://image-url.com/image.jpg'
}
```

### เพิ่ม/แก้ไขโปรโมชั่น

แก้ไขไฟล์ `src/data/promotions.js`:

```javascript
{
  id: 'promo-id',
  title: 'ชื่อโปรโมชั่น',
  description: 'รายละเอียด',
  startDate: '2025-01-01',
  endDate: '2025-12-31',
  active: true,
  image: 'https://image-url.com/promo.jpg'
}
```

### เพิ่ม/แก้ไข FAQ

แก้ไขไฟล์ `src/data/faq.js`:

```javascript
{
  id: 'faq-id',
  category: 'หมวดหมู่',
  question: 'คำถาม?',
  shortAnswer: 'คำตอบสั้นๆ',
  answer: 'คำตอบแบบเต็ม'
}
```

## 🔐 ความปลอดภัย

- อย่าแชร์ `CHANNEL_ACCESS_TOKEN` และ `CHANNEL_SECRET`
- เพิ่มไฟล์ `.env` เข้า `.gitignore`
- ใช้ HTTPS สำหรับ Webhook URL
- ตรวจสอบ signature จาก LINE (อยู่ใน middleware แล้ว)

## 📊 Monitoring & Logging

Bot จะ log ข้อมูลสำคัญออกมา console:

```bash
🤖 NB เครื่องมือช่าง Bot is running on port 3000
📍 Webhook URL: http://localhost:3000/webhook
```

สามารถเพิ่ม logging service เช่น:
- Winston
- Morgan
- Sentry (สำหรับ error tracking)

## 🚀 Deploy

### Deploy ไปยัง Heroku

1. สร้าง Heroku app:
```bash
heroku create your-app-name
```

2. ตั้งค่า environment variables:
```bash
heroku config:set CHANNEL_ACCESS_TOKEN=your_token
heroku config:set CHANNEL_SECRET=your_secret
```

3. Deploy:
```bash
git push heroku main
```

### Deploy ไปยัง VPS

1. Upload โปรเจคไปยัง server
2. ติดตั้ง dependencies: `npm install`
3. ใช้ PM2 สำหรับรัน:
```bash
npm install -g pm2
pm2 start src/index.js --name nb-tools-bot
pm2 save
pm2 startup
```

4. ตั้งค่า Nginx เป็น reverse proxy
5. ติดตั้ง SSL certificate (Let's Encrypt)

## 🧪 Testing

ทดสอบ endpoint:

```bash
# Health check
curl http://localhost:3000/health

# Root endpoint
curl http://localhost:3000/
```

## 🛠️ Troubleshooting

### Bot ไม่ตอบ
- ตรวจสอบ Webhook URL ถูกต้อง
- ตรวจสอบ Channel Access Token และ Secret
- ดู log ใน console

### ข้อความไม่ถูกจำแนก
- แก้ไข pattern ใน `src/services/intentRecognizer.js`
- เพิ่มคำสำคัญใหม่

### รูปภาพไม่แสดง
- ตรวจสอบ URL รูปภาพ (ต้องเป็น HTTPS)
- ใช้ placeholder หรืออัพโหลดไปยัง image hosting

## 📝 TODO / ฟีเจอร์ในอนาคต

- [ ] เชื่อมต่อกับฐานข้อมูล (MongoDB/PostgreSQL)
- [ ] ระบบจัดการ Order
- [ ] Payment Gateway Integration
- [ ] Admin Dashboard
- [ ] Rich Menu
- [ ] Carousel สำหรับสินค้ายอดนิยม
- [ ] ระบบแนะนำสินค้า (Recommendation)
- [ ] Multi-language support
- [ ] Analytics และ reporting
- [ ] ChatGPT Integration สำหรับการตอบคำถามที่ซับซ้อน

## 📄 License

ISC

## 👥 Support

หากมีคำถามหรือต้องการความช่วยเหลือ:
- Email: support@nb-tools.com
- LINE: @nb-tools
- โทร: 02-XXX-XXXX

## 🙏 Acknowledgments

- [LINE Messaging API SDK](https://github.com/line/line-bot-sdk-nodejs)
- [Express.js](https://expressjs.com/)
- [Node.js](https://nodejs.org/)

---

สร้างด้วย ❤️ สำหรับ NB เครื่องมือช่าง



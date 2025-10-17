# 🚀 Quick Start - ทดสอบ Bot ด้วย ngrok

## ขั้นตอนที่ 1: ติดตั้ง ngrok

### Windows:
1. ดาวน์โหลด ngrok จาก: https://ngrok.com/download
2. แตกไฟล์ ZIP 
3. วาง `ngrok.exe` ไว้ในโฟลเดอร์ที่สะดวก (หรือโฟลเดอร์โปรเจคนี้เลย)

### หรือใช้ npm:
```bash
npm install -g ngrok
```

## ขั้นตอนที่ 2: รัน Bot

เปิด Terminal หรือ Command Prompt:

```bash
npm run dev
```

ควรเห็น:
```
🤖 NB เครื่องมือช่าง Bot is running on port 3000
📍 Webhook URL: http://localhost:3000/webhook
```

**อย่าปิด Terminal นี้** - ให้รันต่อไว้

## ขั้นตอนที่ 3: เปิด Terminal ใหม่ แล้วรัน ngrok

เปิด Terminal/Command Prompt **อีกหน้าต่างใหม่** แล้วพิมพ์:

```bash
ngrok http 3000
```

จะเห็นหน้าจอแบบนี้:
```
Session Status                online
Account                       Free account
Forwarding                    https://xxxx-xx-xx-xxx-xxx.ngrok-free.app -> http://localhost:3000
```

**คัดลอก URL** ที่ขึ้นต้นด้วย `https://` (เช่น `https://1234-5678-9012.ngrok-free.app`)

**⚠️ สำคัญ:** อย่าปิด Terminal ที่รัน ngrok - ให้เปิดไว้ตลอด

## ขั้นตอนที่ 4: ตั้งค่า Webhook ใน LINE

1. ไปที่ https://developers.line.biz/console/
2. เลือก Channel ที่สร้างไว้
3. ไปที่แท็บ **"Messaging API"**
4. เลื่อนลงไปหาส่วน **"Webhook settings"**
5. คลิก **"Edit"**
6. ใส่ URL: `https://your-ngrok-url.ngrok-free.app/webhook`
   
   ตัวอย่าง: `https://1234-5678-9012.ngrok-free.app/webhook`
   
   ⚠️ **ห้ามลืม `/webhook` ข้างหลัง!**

7. คลิก **"Update"**
8. เปิด **"Use webhook"** ให้เป็นสีเขียว
9. คลิก **"Verify"** เพื่อทดสอบ - ควรขึ้น ✅ **Success**

## ขั้นตอนที่ 5: ตั้งค่าเพิ่มเติม

ในหน้าเดียวกัน เลื่อนลงมาหาส่วน **"LINE Official Account features"**:

1. คลิกที่ **"Edit"** ใน "Auto-reply messages"
2. ปิด (Disabled) **"Auto-reply messages"**
3. ปิด (Disabled) **"Greeting messages"** (ถ้าต้องการ)
4. บันทึก

## ขั้นตอนที่ 6: เพิ่มเพื่อน Bot

1. กลับไปที่แท็บ **"Messaging API"** 
2. เลื่อนขึ้นไปด้านบน
3. สแกน **QR Code** ในส่วน "Bot basic ID"
4. เพิ่มเป็นเพื่อน

## ขั้นตอนที่ 7: ทดสอบ!

ส่งข้อความหา Bot:
- `สวัสดี`
- `เมนู`
- `ดูสินค้า`

---

## 🎯 สรุป - ต้องเปิดอะไรบ้าง:

1. ✅ Terminal #1: รัน `npm run dev` (Bot)
2. ✅ Terminal #2: รัน `ngrok http 3000` (Tunnel)
3. ✅ ตั้งค่า Webhook URL ใน LINE (ครั้งเดียว)
4. ✅ ปิด Auto-reply (ครั้งเดียว)
5. ✅ เพิ่มเพื่อน Bot
6. ✅ ทดสอบส่งข้อความ!

---

## ⚠️ หมายเหตุ:

- **ngrok ฟรี:** URL จะเปลี่ยนทุกครั้งที่เปิด-ปิด → ต้องไปอัพเดท Webhook URL ใหม่
- **แก้ไข:** ไม่ต้องตั้งใหม่ ให้เปิด ngrok + Bot ค้างไว้ตอนพัฒนา
- **Deploy จริง:** ใช้ Render/Railway/Heroku (URL คงที่)

---

## 🐛 Troubleshooting

### Bot ไม่ตอบ:
- ตรวจสอบว่า Terminal ทั้ง 2 ยังรันอยู่
- ดู log ใน Terminal ที่รัน Bot
- ลอง Verify Webhook ใหม่

### Verify ไม่ผ่าน:
- ตรวจสอบ URL ลงท้ายด้วย `/webhook`
- ตรวจสอบ ngrok ยังรันอยู่
- ตรวจสอบ `CHANNEL_SECRET` ใน `.env` ถูกต้อง

### "ERR_NGROK_3200":
- เปิด URL ของ ngrok ในเบราว์เซอร์
- คลิก "Visit Site" เพื่อ bypass warning
- ลอง Verify Webhook อีกครั้ง

---

**สำเร็จแล้ว!** 🎉 Bot ของคุณพร้อมใช้งานบน LINE


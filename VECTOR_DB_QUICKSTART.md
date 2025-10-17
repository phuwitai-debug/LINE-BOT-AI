# 🚀 เริ่มต้นใช้งาน Vector Database ด่วน!

## ⚡ Quick Start (5 นาที)

### 1. ติดตั้ง Dependencies (เสร็จแล้ว ✅)

Dependencies ได้ถูกติดตั้งแล้ว:
- `@pinecone-database/pinecone` - Pinecone SDK
- `pdf-parse` - อ่านไฟล์ PDF
- `mammoth` - อ่านไฟล์ Word

### 2. ตั้งค่า Pinecone

#### A. สร้างบัญชี Pinecone (ฟรี!)
1. ไปที่: https://www.pinecone.io
2. คลิก "Sign Up" → ใช้ Google Account หรือ Email
3. เลือก **Free Starter Plan**

#### B. สร้าง Index
1. ใน Pinecone Dashboard คลิก **"Create Index"**
2. กรอกข้อมูล:
   ```
   Index Name: nb-tools-knowledge
   Dimensions: 768
   Metric: cosine
   ```
3. คลิก **Create**

#### C. รับ API Key
1. ไปที่เมนู **"API Keys"**
2. คัดลอก API Key
3. จดบันทึก Environment (เช่น `us-east-1-aws`)

### 3. อัปเดต .env

เพิ่มข้อมูลใน `.env` ของคุณ:

```env
# เดิม
GEMINI_API_KEY=AIzaSyCrPKvDPOU0tgtlf0ywwB1nbK_Cbynr6Rg

# เพิ่มใหม่
PINECONE_API_KEY=ใส่_api_key_ที่คัดลอกมา
PINECONE_ENVIRONMENT=us-east-1-aws
PINECONE_INDEX_NAME=nb-tools-knowledge
```

### 4. อัปโหลดเอกสาร

```bash
# ไฟล์ตัวอย่างมีอยู่แล้วใน document/sample-product-info.txt
npm run upload-docs
```

คุณจะเห็น:
```
🚀 Starting document upload process...
📚 Found 1 document(s) to upload:
  1. sample-product-info.txt
📤 Uploading: sample-product-info.txt
✅ Successfully upserted document: sample-product-info
```

### 5. ทดสอบ

รัน Chatbot:
```bash
npm run dev
```

ทดสอบถามคำถามใน LINE:
- "วิธีบำรุงรักษาเครื่องคอริ่งยังไง?"
- "เกรียงขัดมันมีกี่รุ่น?"
- "นโยบายการรับประกันเป็นยังไง?"

---

## 📁 เพิ่มเอกสารของคุณเอง

### วางไฟล์ในโฟลเดอร์ `document/`

```
document/
├── คู่มือสินค้า.pdf
├── FAQ.txt
├── นโยบายบริษัท.docx
└── ...
```

### อัปโหลด

```bash
npm run upload-docs
```

เท่านี้เอง! 🎉

---

## 🎯 คำสั่งที่ใช้บ่อย

| คำสั่ง | ทำอะไร |
|--------|--------|
| `npm run upload-docs` | อัปโหลดเอกสารใหม่/อัปเดต |
| `npm run clear-docs` | ลบเอกสารทั้งหมด |
| `npm run dev` | รัน Chatbot (Dev mode) |
| `npm start` | รัน Chatbot (Production) |

---

## 💡 Tips

### ✅ ควรทำ
- ใช้ไฟล์เล็กๆ หลายไฟล์ (แต่ละไฟล์ 1-2 หัวข้อ)
- ตั้งชื่อไฟล์ให้สื่อความหมาย
- อัปเดตเอกสารเป็นประจำ

### ❌ ไม่ควรทำ
- อย่าใช้ไฟล์ใหญ่เกินไป (> 10 MB)
- อย่าใช้ชื่อไฟล์ที่มีอักขระพิเศษแปลกๆ
- อย่าลืม upload หลังแก้ไขเอกสาร

---

## 🔍 ตรวจสอบว่าใช้งานได้

### ใน Console

เมื่อมีคนถามคำถามที่เกี่ยวข้องกับเอกสาร คุณจะเห็น:

```
📚 Using RAG context for response
```

### ใน Pinecone Dashboard

1. ไปที่ Pinecone Console
2. คลิกที่ Index `nb-tools-knowledge`
3. ดูจำนวน Vectors (ควรมีมากกว่า 0)

---

## ❓ เจอปัญหา?

อ่านคู่มือฉบับเต็ม: **PINECONE_SETUP.md**

หรือตรวจสอบ:
1. `.env` มีข้อมูลครบไหม?
2. Pinecone Index สร้างแล้วไหม?
3. มีไฟล์ในโฟลเดอร์ `document/` ไหม?

---

## 🎊 เสร็จแล้ว!

ตอนนี้ Chatbot ของคุณสามารถ:
- ✅ อ่านเอกสารและตอบคำถามได้
- ✅ อัปเดตความรู้ได้ง่ายๆ
- ✅ ให้ข้อมูลที่ถูกต้องจากเอกสารของคุณ

**Happy Coding! 🚀**





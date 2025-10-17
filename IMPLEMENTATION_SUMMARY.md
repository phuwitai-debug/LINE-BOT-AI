# 📋 สรุปการติดตั้ง Pinecone Vector Database

## ✅ สิ่งที่ได้ทำเสร็จแล้ว

### 1. ติดตั้ง Dependencies
- ✅ `@pinecone-database/pinecone` - สำหรับเชื่อมต่อกับ Pinecone
- ✅ `pdf-parse` - สำหรับอ่านไฟล์ PDF
- ✅ `mammoth` - สำหรับอ่านไฟล์ Word (.docx)

### 2. สร้างไฟล์ใหม่

#### `src/services/pineconeService.js`
บริการสำหรับจัดการ Pinecone Vector Database:
- สร้าง embeddings ด้วย Gemini (text-embedding-004)
- แบ่งเอกสารเป็น chunks (1000 ตัวอักษร, overlap 200)
- Upload เอกสารไปยัง Pinecone
- ค้นหาเอกสารที่เกี่ยวข้อง (semantic search)
- ลบเอกสาร
- ดูสถิติ index

#### `src/scripts/uploadDocuments.js`
สคริปต์สำหรับอัปโหลดเอกสาร:
- รองรับ `.txt`, `.pdf`, `.docx`
- อ่านไฟล์จากโฟลเดอร์ `document/`
- แสดงความคืบหน้าและสถิติ
- จัดการ error อย่างเหมาะสม

### 3. แก้ไขไฟล์เดิม

#### `src/services/geminiService.js`
เพิ่มฟีเจอร์ RAG (Retrieval Augmented Generation):
- Import `pineconeService`
- ฟังก์ชัน `getRelevantContext()` - ค้นหาข้อมูลที่เกี่ยวข้อง
- แก้ไข `getChatResponse()` - ใช้ข้อมูลจาก vector database ตอบคำถาม
- กรองเฉพาะ documents ที่มี score > 0.7

#### `package.json`
เพิ่ม npm scripts:
```json
"upload-docs": "node src/scripts/uploadDocuments.js upload",
"clear-docs": "node src/scripts/uploadDocuments.js clear"
```

#### `env.example`
เพิ่ม environment variables:
```env
PINECONE_API_KEY=your_pinecone_api_key_here
PINECONE_ENVIRONMENT=your_pinecone_environment_here
PINECONE_INDEX_NAME=nb-tools-knowledge
```

### 4. สร้างเอกสารคู่มือ

- ✅ `PINECONE_SETUP.md` - คู่มือฉบับเต็ม (รายละเอียดทุกอย่าง)
- ✅ `VECTOR_DB_QUICKSTART.md` - คู่มือเริ่มต้นด่วน (5 นาที)
- ✅ `document/sample-product-info.txt` - ตัวอย่างเอกสารสำหรับทดสอบ

---

## 🔧 วิธีการทำงาน

### การอัปโหลดเอกสาร

```
1. อ่านไฟล์จาก document/
        ↓
2. แปลงเป็นข้อความ (TXT/PDF/DOCX)
        ↓
3. แบ่งเป็น chunks (1000 ตัวอักษร)
        ↓
4. สร้าง embedding แต่ละ chunk ด้วย Gemini
        ↓
5. Upload ไปยัง Pinecone
```

### การตอบคำถาม (RAG)

```
ลูกค้าถาม: "วิธีบำรุงรักษาเครื่องคอริ่ง?"
        ↓
1. สร้าง embedding จากคำถาม
        ↓
2. ค้นหาใน Pinecone (Top 3, score > 0.7)
        ↓
3. รวมข้อมูลที่เกี่ยวข้อง
        ↓
4. ส่งให้ Gemini: Context + คำถาม
        ↓
5. Gemini สร้างคำตอบจากข้อมูลจริง
        ↓
ตอบลูกค้า ✅
```

---

## 📝 ขั้นตอนถัดไป (สำหรับผู้ใช้)

### 1. ตั้งค่า Pinecone

1. สร้างบัญชีที่ https://www.pinecone.io (ฟรี)
2. สร้าง Index:
   - Name: `nb-tools-knowledge`
   - Dimensions: `768`
   - Metric: `cosine`
3. Copy API Key และ Environment

### 2. อัปเดต .env

เพิ่มใน `.env`:
```env
PINECONE_API_KEY=your_actual_api_key
PINECONE_ENVIRONMENT=us-east-1-aws
PINECONE_INDEX_NAME=nb-tools-knowledge
```

### 3. อัปโหลดเอกสาร

```bash
npm run upload-docs
```

### 4. ทดสอบ

```bash
npm run dev
```

ถามคำถามใน LINE เพื่อทดสอบ!

---

## 🎯 คำสั่งที่ใช้งาน

| คำสั่ง | คำอธิบาย |
|--------|----------|
| `npm run upload-docs` | อัปโหลดเอกสารทั้งหมดจาก `document/` |
| `npm run clear-docs` | ลบข้อมูลทั้งหมดจาก Pinecone |
| `npm run dev` | รัน chatbot (development mode) |
| `npm start` | รัน chatbot (production mode) |

---

## 📁 โครงสร้างไฟล์ใหม่

```
LINE Ai BOt/
├── document/                          # 📁 โฟลเดอร์เก็บเอกสาร
│   └── sample-product-info.txt       # ตัวอย่างเอกสาร
├── src/
│   ├── services/
│   │   ├── geminiService.js          # ✏️ แก้ไข: เพิ่ม RAG
│   │   └── pineconeService.js        # ✨ ใหม่: บริการ Pinecone
│   └── scripts/
│       └── uploadDocuments.js        # ✨ ใหม่: สคริปต์ upload
├── env.example                        # ✏️ แก้ไข: เพิ่ม Pinecone config
├── package.json                       # ✏️ แก้ไข: เพิ่ม scripts
├── PINECONE_SETUP.md                 # ✨ ใหม่: คู่มือฉบับเต็ม
├── VECTOR_DB_QUICKSTART.md           # ✨ ใหม่: คู่มือเริ่มต้นด่วน
└── IMPLEMENTATION_SUMMARY.md         # ✨ ใหม่: สรุปการติดตั้ง (ไฟล์นี้)
```

---

## 🔍 จุดเด่นของระบบ

### ✨ RAG (Retrieval Augmented Generation)
- ตอบคำถามจากข้อมูลจริงในเอกสาร
- ไม่ hallucinate (แต่งคำตอบ)
- อัปเดตความรู้ได้ง่าย

### 🚀 ใช้งานง่าย
- รัน `npm run upload-docs` เท่านั้น
- รองรับหลายประเภทไฟล์
- แสดงความคืบหน้าและสถิติ

### 🧠 Semantic Search
- ค้นหาตามความหมาย ไม่ใช่ keyword
- กรอง score > 0.7 เพื่อความแม่นยำ
- รองรับภาษาไทยได้ดี

### 📚 รองรับหลายรูปแบบ
- `.txt` - ไฟล์ข้อความ
- `.pdf` - เอกสาร PDF
- `.docx` - Word documents

---

## ⚙️ การปรับแต่ง (Optional)

### เปลี่ยนขนาด Chunk

ใน `src/services/pineconeService.js`:
```javascript
// Default: 1000 ตัวอักษร, overlap 200
const chunks = this.chunkText(text, 1500, 300);
```

### เปลี่ยน Similarity Threshold

ใน `src/services/geminiService.js`:
```javascript
// Default: 0.7 (70%)
const highScoreDocs = relevantDocs.filter(doc => doc.score > 0.6);
```

### เปลี่ยนจำนวน Documents ที่ดึง

ใน `src/services/geminiService.js`:
```javascript
// Default: Top 3
const relevantDocs = await pineconeService.queryRelevantDocuments(userMessage, 5);
```

---

## 📊 ตัวอย่าง Use Cases

### 1. คู่มือผลิตภัณฑ์
วางคู่มือสินค้าทั้งหมดในโฟลเดอร์ `document/` → Chatbot สามารถตอบคำถามเกี่ยวกับสินค้าได้

### 2. FAQ
เตรียมไฟล์ FAQ → Chatbot ตอบคำถามที่พบบ่อยได้ถูกต้อง

### 3. นโยบายบริษัท
วางเอกสารนโยบาย การรับประกัน เงื่อนไข → Chatbot ให้ข้อมูลที่ถูกต้องแน่นอน

### 4. คู่มือการใช้งาน
วางคู่มือการใช้งาน troubleshooting → Chatbot ช่วยแก้ปัญหาได้

---

## 🎓 Best Practices

1. **แบ่งเอกสารตามหัวข้อ**
   - ✅ `product-warranty.txt`
   - ✅ `how-to-maintain.txt`
   - ❌ `everything.txt` (ใหญ่เกินไป)

2. **ใช้ชื่อไฟล์ที่สื่อความหมาย**
   - ✅ `บำรุงรักษาเครื่องคอริ่ง.txt`
   - ❌ `doc1.txt`

3. **อัปเดตเป็นประจำ**
   - แก้ไขเอกสาร → รัน `npm run upload-docs`

4. **ทดสอบหลัง Upload**
   - ถามคำถามเพื่อยืนยันว่าระบบทำงานถูกต้อง

---

## 🐛 Debug Mode

เปิด debug เพื่อดูข้อมูลที่ดึงมา:

ใน `src/services/geminiService.js` (บรรทัด 216):
```javascript
if (relevantContext) {
  console.log('📚 Using RAG context for response');
  console.log('Context:', relevantContext); // เพิ่มบรรทัดนี้
}
```

---

## 🎉 สรุป

ระบบ Pinecone Vector Database พร้อมใช้งานแล้ว! 

เพียงแค่:
1. ตั้งค่า Pinecone
2. อัปเดต `.env`
3. รัน `npm run upload-docs`
4. เริ่มใช้งาน!

**Chatbot ของคุณตอนนี้ฉลาดขึ้นแล้ว! 🚀**

---

## 📞 ข้อมูลเพิ่มเติม

- คู่มือฉบับเต็ม: `PINECONE_SETUP.md`
- เริ่มต้นด่วน: `VECTOR_DB_QUICKSTART.md`
- Pinecone Docs: https://docs.pinecone.io
- Gemini Docs: https://ai.google.dev/docs

**Happy Coding! 💻✨**





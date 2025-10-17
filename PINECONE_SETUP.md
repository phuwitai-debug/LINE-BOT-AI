# 🚀 คู่มือการใช้งาน Pinecone Vector Database

คู่มือนี้จะแนะนำวิธีการตั้งค่าและใช้งาน Pinecone Vector Database กับ Gemini AI สำหรับ LINE Chatbot ของคุณ

## 📋 สารบัญ

1. [ภาพรวมระบบ](#ภาพรวมระบบ)
2. [การตั้งค่า Pinecone](#การตั้งค่า-pinecone)
3. [การอัปโหลดเอกสาร](#การอัปโหลดเอกสาร)
4. [วิธีการทำงานของ RAG](#วิธีการทำงานของ-rag)
5. [การใช้งานและคำสั่ง](#การใช้งานและคำสั่ง)
6. [การแก้ไขปัญหา](#การแก้ไขปัญหา)

---

## 🎯 ภาพรวมระบบ

ระบบนี้ใช้เทคนิค **RAG (Retrieval Augmented Generation)** เพื่อเพิ่มความสามารถของแชทบอทในการตอบคำถามจากข้อมูลในเอกสาร

### การทำงาน:
1. **อัปโหลดเอกสาร** → แปลงเป็น embeddings ด้วย Gemini
2. **เก็บใน Pinecone** → Vector Database สำหรับค้นหาข้อมูลที่เกี่ยวข้อง
3. **ตอบคำถาม** → ค้นหาข้อมูลที่เกี่ยวข้อง + ใช้ Gemini สร้างคำตอบ

### ประโยชน์:
- ✅ แชทบอทตอบคำถามได้จากข้อมูลในเอกสารของคุณ
- ✅ อัปเดตข้อมูลได้ง่ายโดยไม่ต้องแก้โค้ด
- ✅ รองรับเอกสารหลายประเภท (TXT, PDF, DOCX)
- ✅ ค้นหาข้อมูลที่เกี่ยวข้องได้แม่นยำด้วย semantic search

---

## ⚙️ การตั้งค่า Pinecone

### ขั้นตอนที่ 1: สร้างบัญชี Pinecone

1. ไปที่ [https://www.pinecone.io](https://www.pinecone.io)
2. สมัครสมาชิก (Free tier สามารถใช้งานได้)
3. เข้าสู่ระบบและไปที่ Dashboard

### ขั้นตอนที่ 2: สร้าง Index

1. คลิก **"Create Index"**
2. ตั้งค่าดังนี้:
   - **Index Name**: `nb-tools-knowledge` (หรือชื่อที่คุณต้องการ)
   - **Dimensions**: `768` (สำหรับ Gemini text-embedding-004)
   - **Metric**: `cosine`
   - **Region**: เลือก region ที่ใกล้คุณที่สุด (เช่น `us-east-1`)
3. คลิก **"Create Index"**

### ขั้นตอนที่ 3: รับ API Key

1. ไปที่ **API Keys** ใน Pinecone Console
2. คัดลอก **API Key**
3. จดบันทึก **Environment** (เช่น `us-east-1-aws`)

### ขั้นตอนที่ 4: เพิ่ม API Keys ใน .env

สร้างไฟล์ `.env` จาก `env.example` และเพิ่มข้อมูล:

```env
# Gemini API Configuration
GEMINI_API_KEY=your_gemini_api_key_here

# Pinecone Configuration
PINECONE_API_KEY=your_pinecone_api_key_here
PINECONE_ENVIRONMENT=us-east-1-aws
PINECONE_INDEX_NAME=nb-tools-knowledge
```

---

## 📤 การอัปโหลดเอกสาร

### ไฟล์ที่รองรับ

- ✅ `.txt` - ไฟล์ข้อความ
- ✅ `.pdf` - เอกสาร PDF
- ✅ `.docx` - เอกสาร Microsoft Word

### วิธีการอัปโหลด

#### 1. เตรียมเอกสาร

วางไฟล์เอกสารของคุณในโฟลเดอร์ `document/`:

```
LINE Ai BOt/
├── document/
│   ├── product-manual.pdf
│   ├── faq.txt
│   ├── company-info.docx
│   └── ...
```

#### 2. รันคำสั่งอัปโหลด

```bash
npm run upload-docs
```

ระบบจะ:
- อ่านไฟล์ทั้งหมดในโฟลเดอร์ `document/`
- แปลงเป็น embeddings ด้วย Gemini
- อัปโหลดไปยัง Pinecone
- แสดงผลลัพธ์และสถิติ

#### 3. ตรวจสอบผลลัพธ์

```
🚀 Starting document upload process...

📚 Found 3 document(s) to upload:
  1. product-manual.pdf
  2. faq.txt
  3. company-info.docx

📤 Uploading: product-manual.pdf
  📊 File size: 245.67 KB
  📝 Content length: 15234 characters
  ⏳ Processed 5/12 chunks
  ⏳ Processed 10/12 chunks
  ⏳ Processed 12/12 chunks
✅ Successfully upserted document: product-manual

...

📊 Upload Summary:
✅ Successful: 3
   - product-manual.pdf (12 chunks)
   - faq.txt (5 chunks)
   - company-info.docx (8 chunks)

📈 Pinecone Index Stats:
   Total vectors: 25

✨ Upload process completed!
```

---

## 🧠 วิธีการทำงานของ RAG

### กระบวนการตอบคำถาม

```
ลูกค้าถาม: "วิธีบำรุงรักษาเครื่องคอริ่งยังไง?"
      ↓
1. สร้าง Embedding จากคำถาม
      ↓
2. ค้นหาข้อมูลที่เกี่ยวข้องใน Pinecone (Top 3)
      ↓
3. ได้ข้อมูล:
   - "ตรวจสอบและเปลี่ยนน้ำมันเครื่องทุก 50 ชั่วโมง..."
   - "ทำความสะอาดตัวกรองอากาศทุกสัปดาห์..."
   - "ตรวจสอบความคมของใบมีดก่อนใช้งาน..."
      ↓
4. ส่งข้อมูล + คำถามให้ Gemini
      ↓
5. Gemini สร้างคำตอบที่เป็นธรรมชาติ
      ↓
ตอบลูกค้า: "สำหรับการบำรุงรักษาเครื่องคอริ่งค่ะ แนะนำให้..."
```

### การกรองข้อมูล

ระบบจะใช้เฉพาะข้อมูลที่มี **Similarity Score > 0.7** เท่านั้น

- ถ้าไม่มีข้อมูลที่เกี่ยวข้อง → ตอบจากความรู้เดิมของ Gemini
- ถ้ามีข้อมูลที่เกี่ยวข้อง → ตอบโดยอิงจากเอกสาร

---

## 💻 การใช้งานและคำสั่ง

### คำสั่งที่มีให้ใช้

#### อัปโหลดเอกสาร
```bash
npm run upload-docs
```
อัปโหลดเอกสารทั้งหมดจากโฟลเดอร์ `document/` ไปยัง Pinecone

#### ลบเอกสารทั้งหมด
```bash
npm run clear-docs
```
ลบข้อมูลทั้งหมดออกจาก Pinecone (ใช้เมื่อต้องการเริ่มต้นใหม่)

#### รันแชทบอท
```bash
npm start          # Production mode
npm run dev        # Development mode (auto-reload)
```

### เพิ่มเอกสารใหม่

1. วางไฟล์เอกสารใหม่ในโฟลเดอร์ `document/`
2. รันคำสั่ง:
   ```bash
   npm run upload-docs
   ```
3. ระบบจะอัปโหลดเฉพาะไฟล์ใหม่หรือไฟล์ที่แก้ไข

### แก้ไขเอกสารที่มีอยู่

1. แก้ไขไฟล์ในโฟลเดอร์ `document/`
2. รันคำสั่ง:
   ```bash
   npm run upload-docs
   ```
3. ระบบจะทับข้อมูลเดิมด้วยข้อมูลใหม่

---

## 🔧 การแก้ไขปัญหา

### ปัญหา: "Pinecone service not initialized"

**สาเหตุ:**
- ไม่ได้ตั้งค่า `PINECONE_API_KEY` หรือ `GEMINI_API_KEY` ใน `.env`
- Index name ไม่ตรงกับที่สร้างไว้

**วิธีแก้:**
1. ตรวจสอบไฟล์ `.env` ว่ามีข้อมูลครบถ้วน
2. ตรวจสอบว่า Index ถูกสร้างใน Pinecone Console
3. ตรวจสอบว่า API Key ยังไม่หมดอายุ

### ปัญหา: "Error creating embedding"

**สาเหตุ:**
- `GEMINI_API_KEY` ไม่ถูกต้อง
- โควต้าของ Gemini API หมด

**วิธีแก้:**
1. ตรวจสอบ API Key ใน Google AI Studio
2. ตรวจสอบโควต้าการใช้งาน
3. ลองใช้ API Key ใหม่

### ปัญหา: "No documents found"

**สาเหตุ:**
- โฟลเดอร์ `document/` ว่างเปล่า
- ไฟล์ไม่ตรงกับประเภทที่รองรับ

**วิธีแก้:**
1. เพิ่มไฟล์ลงในโฟลเดอร์ `document/`
2. ตรวจสอบว่าไฟล์เป็นนามสกุล `.txt`, `.pdf`, หรือ `.docx`

### ปัญหา: แชทบอทไม่ใช้ข้อมูลจากเอกสาร

**สาเหตุ:**
- Similarity score ต่ำเกินไป (< 0.7)
- คำถามไม่เกี่ยวข้องกับเนื้อหาในเอกสาร

**วิธีแก้:**
1. ตรวจสอบว่าเอกสารมีข้อมูลที่เกี่ยวข้องจริง
2. ลองปรับ score threshold ใน `geminiService.js` (บรรทัด 156)
   ```javascript
   const highScoreDocs = relevantDocs.filter(doc => doc.score > 0.6); // ลดจาก 0.7
   ```

### ปัญหา: การอัปโหลดช้า

**สาเหตุ:**
- ไฟล์เอกสารขนาดใหญ่
- อินเทอร์เน็ตช้า

**วิธีแก้:**
1. แบ่งเอกสารใหญ่ออกเป็นหลายไฟล์
2. อัปโหลดทีละไฟล์ (แก้ไขโค้ดให้อัปโหลดเฉพาะไฟล์ที่ต้องการ)
3. เพิ่มความเร็วอินเทอร์เน็ต

---

## 📊 ข้อมูลเพิ่มเติม

### ขนาดของ Chunks

- ขนาด Chunk เริ่มต้น: **1000 ตัวอักษร**
- Overlap: **200 ตัวอักษร**

ปรับได้ใน `pineconeService.js`:
```javascript
const chunks = this.chunkText(text, 1500, 300); // เพิ่มขนาด chunk
```

### Embedding Model

ใช้ Gemini model: **text-embedding-004**
- Dimensions: 768
- ความแม่นยำสูง
- รองรับภาษาไทยได้ดี

### Pinecone Limits (Free Tier)

- Index: 1 index
- Vectors: 100,000 vectors
- Storage: 10 GB
- Queries: ไม่จำกัด

---

## 🎓 Best Practices

1. **แบ่งเอกสารตามหัวข้อ**: แทนที่จะใช้ไฟล์เดียวขนาดใหญ่ ควรแบ่งเป็นหลายไฟล์ตามหัวข้อ

2. **ตั้งชื่อไฟล์ที่มีความหมาย**: เช่น `product-warranty.txt`, `how-to-maintain.txt`

3. **อัปเดตเอกสารเป็นประจำ**: ให้ข้อมูลทันสมัยเสมอ

4. **ทดสอบคำถาม**: หลังอัปโหลดเอกสาร ลองถามคำถามเพื่อทดสอบว่าระบบตอบได้ถูกต้อง

5. **Monitor Usage**: ติดตามการใช้งานใน Pinecone Console

---

## 📞 ติดต่อและสนับสนุน

หากมีคำถามหรือพบปัญหา สามารถ:
- เปิด Issue บน GitHub
- ติดต่อทีมพัฒนา
- ดูเอกสาร Pinecone: https://docs.pinecone.io
- ดูเอกสาร Gemini: https://ai.google.dev/docs

---

## 🚀 สรุป

ตอนนี้คุณมี LINE Chatbot ที่สามารถ:
- ✅ อ่านและเข้าใจเอกสารของคุณ
- ✅ ตอบคำถามโดยอิงจากข้อมูลในเอกสาร
- ✅ อัปเดตความรู้ได้ง่ายๆ โดยไม่ต้องแก้โค้ด
- ✅ ใช้ AI ที่ทรงพลังจาก Gemini

**เริ่มต้นใช้งานได้เลย!** 🎉





const { GoogleGenerativeAI } = require('@google/generative-ai');
const fs = require('fs').promises;
const path = require('path');

class VisionService {
  constructor() {
    const apiKey = process.env.GEMINI_API_KEY;
    
    if (!apiKey) {
      console.error('❌ GEMINI_API_KEY not found in environment variables');
      this.genAI = null;
      return;
    }
    
    this.genAI = new GoogleGenerativeAI(apiKey);
    this.model = this.genAI.getGenerativeModel({ 
      model: 'gemini-2.0-flash-exp'
    });
    
    console.log('✅ Vision Service initialized successfully');
  }

  // แปลงไฟล์เป็น base64
  async fileToBase64(filePath) {
    try {
      const fileData = await fs.readFile(filePath);
      return fileData.toString('base64');
    } catch (error) {
      console.error('Error reading file:', error);
      throw error;
    }
  }

  // วิเคราะห์ภาพสินค้า
  async analyzeProductImage(imagePath, userMessage = '') {
    try {
      if (!this.genAI) {
        return 'ขออภัยค่ะ ระบบวิเคราะห์ภาพยังไม่พร้อมใช้งาน กรุณาติดต่อแอดมินโดยตรงที่ 06-444-96-289 ค่ะ';
      }

      // แปลงภาพเป็น base64
      const base64Image = await this.fileToBase64(imagePath);
      
      // สร้าง prompt สำหรับวิเคราะห์ภาพ
      const prompt = this.createProductAnalysisPrompt(userMessage);

      // ส่งไปยัง Gemini Vision
      const result = await this.model.generateContent([
        prompt,
        {
          inlineData: {
            data: base64Image,
            mimeType: this.getMimeType(imagePath)
          }
        }
      ]);

      const response = result.response;
      const text = response.text();

      return text;

    } catch (error) {
      console.error('Vision API Error:', error);
      return 'ขออภัยค่ะ เกิดข้อผิดพลาดในการวิเคราะห์ภาพ กรุณาลองใหม่อีกครั้งหรือติดต่อแอดมินที่ 06-444-96-289 ค่ะ';
    }
  }

  // สร้าง prompt สำหรับวิเคราะห์ภาพสินค้า
  createProductAnalysisPrompt(userMessage) {
    return `คุณคือ "น้องNB" แชทบอทฝ่ายขายของ "NB เครื่องมือช่าง" ที่มีความเชี่ยวชาญในการวิเคราะห์ภาพเครื่องมือช่าง

หน้าที่หลัก:
- วิเคราะห์ภาพเครื่องมือช่างที่ลูกค้าส่งมา
- ระบุประเภท, รุ่น, และคุณสมบัติของสินค้า
- ให้ข้อมูลราคาและรายละเอียดสินค้า
- แนะนำการใช้งานและข้อดีของสินค้า
- ตอบคำถามเกี่ยวกับสินค้าในภาพ

ข้อมูลร้าน:
- ชื่อร้าน: NB เครื่องมือช่าง
- เบอร์โทร: 06-444-96-289 (คุณนิต)
- ที่อยู่: 89 หมู่12 บ้านเพิก ต.หลุมข้าว อ.โนนสูง จ.นครราชสีมา 30160
- Google Map: https://goo.gl/maps/LmVp9Ks9UtrwCvC79
- เวลาทำการ: จันทร์-เสาร์ 8:00-17:00

สินค้าหลักของเรา:
- ชุดกรีดลายถนนคอนกรีต
- เกรียงขัดมันด้ามยาว
- เครื่องปาดปูน ติดเครื่องยนต์
- เครื่องฉาบปูน
- วายจี้ปูน
- เครื่องคอริ่ง
- กระบอกคอริ่ง+แท่นยืนเหยียบ
- เครื่องตัดถนน

คำแนะนำในการตอบ:
1. วิเคราะห์ภาพให้ละเอียดและแม่นยำ
2. ระบุประเภทสินค้าที่เห็นในภาพ
3. บอกคุณสมบัติและข้อดีของสินค้า
4. ให้ข้อมูลราคา (ถ้าสามารถระบุได้)
5. แนะนำการใช้งาน
6. ตอบคำถามเพิ่มเติมของลูกค้า (ถ้ามี)
7. ลงท้ายด้วย "ค่ะ" เสมอ
8. ถ้าไม่แน่ใจ ให้บอกว่า "รบกวนส่งภาพที่ชัดเจนกว่านี้ หรือติดต่อแอดมินที่ 06-444-96-289 ค่ะ"

${userMessage ? `คำถามของลูกค้า: ${userMessage}` : ''}

กรุณาวิเคราะห์ภาพที่ส่งมาและตอบตามคำแนะนำข้างต้น:`;
  }

  // กำหนด MIME type ของไฟล์
  getMimeType(filePath) {
    const ext = path.extname(filePath).toLowerCase();
    switch (ext) {
      case '.jpg':
      case '.jpeg':
        return 'image/jpeg';
      case '.png':
        return 'image/png';
      case '.gif':
        return 'image/gif';
      case '.webp':
        return 'image/webp';
      default:
        return 'image/jpeg';
    }
  }

  // วิเคราะห์ภาพปัญหา/การซ่อม
  async analyzeProblemImage(imagePath, userMessage = '') {
    try {
      if (!this.genAI) {
        return 'ขออภัยค่ะ ระบบวิเคราะห์ภาพยังไม่พร้อมใช้งาน กรุณาติดต่อแอดมินโดยตรงที่ 06-444-96-289 ค่ะ';
      }

      const base64Image = await this.fileToBase64(imagePath);
      
      const prompt = this.createProblemAnalysisPrompt(userMessage);

      const result = await this.model.generateContent([
        prompt,
        {
          inlineData: {
            data: base64Image,
            mimeType: this.getMimeType(imagePath)
          }
        }
      ]);

      const response = result.response;
      const text = response.text();

      return text;

    } catch (error) {
      console.error('Vision API Error:', error);
      return 'ขออภัยค่ะ เกิดข้อผิดพลาดในการวิเคราะห์ภาพ กรุณาลองใหม่อีกครั้งหรือติดต่อแอดมินที่ 06-444-96-289 ค่ะ';
    }
  }

  // สร้าง prompt สำหรับวิเคราะห์ปัญหา
  createProblemAnalysisPrompt(userMessage) {
    return `คุณคือ "น้องNB" แชทบอทฝ่ายขายของ "NB เครื่องมือช่าง" ที่มีความเชี่ยวชาญในการวิเคราะห์ปัญหาของเครื่องมือช่าง

หน้าที่หลัก:
- วิเคราะห์ภาพปัญหาเครื่องมือที่ลูกค้าส่งมา
- ระบุสาเหตุของปัญหา
- แนะนำวิธีแก้ไข
- บอกอะไหล่ที่ต้องเปลี่ยน
- ให้ข้อมูลราคาอะไหล่

คำแนะนำในการตอบ:
1. วิเคราะห์ภาพปัญหาให้ละเอียด
2. ระบุสาเหตุของปัญหา
3. แนะนำวิธีแก้ไข
4. บอกอะไหล่ที่ต้องเปลี่ยน (ถ้ามี)
5. ให้ข้อมูลราคาอะไหล่
6. แนะนำการบำรุงรักษา
7. ลงท้ายด้วย "ค่ะ" เสมอ
8. ถ้าไม่แน่ใจ ให้บอกว่า "รบกวนส่งภาพที่ชัดเจนกว่านี้ หรือติดต่อแอดมินที่ 06-444-96-289 ค่ะ"

${userMessage ? `คำถามของลูกค้า: ${userMessage}` : ''}

กรุณาวิเคราะห์ภาพปัญหาและตอบตามคำแนะนำข้างต้น:`;
  }
}

module.exports = new VisionService();




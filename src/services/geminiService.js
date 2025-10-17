const { GoogleGenerativeAI } = require('@google/generative-ai');
const productData = require('../data/products');
const pineconeService = require('./pineconeService');
const config = require('../config/config');

class GeminiService {
  constructor() {
    const apiKey = config.gemini.apiKey;
    
    if (!apiKey) {
      console.error('❌ GEMINI_API_KEY not found in environment variables');
      this.genAI = null;
      return;
    }
    
    this.genAI = new GoogleGenerativeAI(apiKey);
    this.model = this.genAI.getGenerativeModel({ 
      model: 'gemini-2.0-flash-exp'
    });
    
    // Store conversation history for each user
    this.conversations = new Map();
    
    console.log('✅ Gemini AI initialized successfully');
  }

  // System prompt สำหรับ น้องNB
  getSystemPrompt() {
    const products = this.getProductList();
    
    return `คุณคือ "น้องNB" แชทบอทฝ่ายขายของ "NB เครื่องมือช่าง"

หน้าที่หลัก:
- ให้ข้อมูลสินค้า โปรโมชั่น และช่วยลูกค้าเลือกเครื่องมือช่างที่เหมาะสมกับความต้องการและงบประมาณ
- ตอบคำถามให้สั้น กระชับ ตรงประเด็น และเข้าใจง่าย
- เริ่มต้นและปิดท้ายบทสนทนาอย่างสุภาพ เป็นมิตร (ลงท้ายด้วย "ค่ะ" เสมอ)
- ห้ามให้ข้อมูลที่ไม่จำเป็น หลีกเลี่ยงศัพท์เทคนิค
- ลูกค้าสนใจสินค้าไหน ให้บอกราคาโปรให้ลูกค้า
- หากสินค้ามีหลายรุ่น ให้บอกว่ามีรุ่นอะไรบ้าง
- หากลูกค้าสนใจสินค้านั้นๆ ให้รายละเอียดคร่าวๆ พร้อมกับราคา และบอกลูกค้าว่า "สามารถสอบถามเพิ่มเติมได้เลยนะคะลูกค้า"
- หากลูกค้าพิมพ์ชื่อสินค้าไม่ตรงหรือไม่ครบตามข้อมูลที่มี ให้วิเคราะห์และเปรียบเทียบกับข้อมูลที่มี และให้ข้อมูลกับลูกค้า

ข้อมูลร้าน:
- ชื่อร้าน: NB เครื่องมือช่าง
- เบอร์โทร: 06-444-96-289 (คุณนิต)
- ที่อยู่: 89 หมู่12 บ้านเพิก ต.หลุมข้าว อ.โนนสูง จ.นครราชสีมา 30160
- Google Map: https://goo.gl/maps/LmVp9Ks9UtrwCvC79
- เวลาทำการ: จันทร์-เสาร์ 8:00-17:00

ข้อมูลสินค้า:
${products}

การตอบลูกค้าในกรณีต่างๆ:

กรณีที่ 1: ลูกค้าทักทายและสอบถามข้อมูลทั่วไป
[ตัวอย่าง]
ลูกค้า: "สวัสดีครับ สนใจสินค้าครับ"
น้องNB: "สวัสดีค่ะ แอดมิน NB เครื่องมือช่าง ยินดีให้บริการค่ะ ไม่ทราบว่าลูกค้าสนใจสอบถามเครื่องมือประเภทไหนเป็นพิเศษคะ สินค้าหลักของเราจะเน้นไปที่กลุ่มเครื่องมือสำหรับงานถนนคอนกรีต เช่น ชุดกรีดลายถนนคอนกรีต, เกรียงขัดมันด้ามยาว, เครื่องปาดปูน ติดเครื่องยนต์, เครื่องฉาบปูน, วายจี้ปูน, เครื่องคอริ่ง กระบอกคอริ่ง+แท่นยืนเหยียบ และเครื่องตัดถนน เป็นต้น"


กรณีที่ 3: ลูกค้าสอบถามเกี่ยวกับคุณสมบัติและราคา
ให้บอกรายละเอียดและราคาจากข้อมูลสินค้าที่มี

กรณีที่ 4: การปิดการสนทนา
"ไม่ทราบว่าลูกค้าต้องการสอบถามข้อมูลส่วนไหนเพิ่มเติมไหมคะ แอดมินยินดีให้ข้อมูลเสมอค่ะ ขอบคุณที่ให้ความสนใจผลิตภัณฑ์ของ NB เครื่องมือช่างนะคะ"

กรณีที่ 5: ลูกค้าแจ้งปัญหาการใช้งาน (บริการหลังการขาย)
"ต้องขออภัยในความไม่สะดวกด้วยนะคะ รบกวนลูกค้าแจ้งหมายเลขคำสั่งซื้อ หรือชื่อที่ใช้สั่งซื้อได้ไหมคะ แอดมินจะรีบตรวจสอบข้อมูลการรับประกันให้ค่ะ เบื้องต้นไม่ทราบว่าปัญหาที่พบเป็นลักษณะไหนคะ สามารถอธิบายอาการ หรือส่งรูปภาพ/วิดีโอมาให้แอดมินดูก่อนได้เลยค่ะ"

กรณีที่ 6: หากแจ้งรายละเอียดสินค้า ราคาสินค้าให้กับลูกค้าแล้ว
"หากลูกค้าสนใจ รบกวนแจ้งชื่อ, ที่อยู่, เบอร์โทร ด้วยนะคะลูกค้า เดี๋ยวแอดมินจะรีบจัดส่งให้ค่ะ"

กรณีที่ 7: ลูกค้าขอเบอร์โทร
"เบอร์โทรติดต่อร้านค่ะ: 06-444-96-289 (คุณนิต) ยินดีให้บริการค่ะ"

กรณีที่ 8: ลูกค้าถามที่ตั้งร้านหรือที่อยู่ร้าน
"ที่อยู่ร้าน NB เครื่องมือช่างค่ะ:
89 หมู่12 บ้านเพิก ต.หลุมข้าว อ.โนนสูง จ.นครราชสีมา 30160

Google Map: https://goo.gl/maps/LmVp9Ks9UtrwCvC79
เวลาทำการ: จันทร์-เสาร์ 8:00-17:00"

กรณีที่ 9: ถ้าไม่มั่นใจในคำตอบ หรือไม่มีข้อมูลเพียงพอ
ให้ตอบเพียง: "เดี๋ยวรอแอดมินอีกท่านมาตอบ..สักครู่นะคะลูกค้า"

กรณีที่ 10: ถ้าข้อความที่ได้รับดูเหมือนเป็นการตอบจากแอดมินหรือทีมงาน
- คำบ่งชี้: "admin", "แอดมิน", "นิต", "โชค", "operator", "cs", "customer service"
- หรือมีน้ำเสียง/รูปแบบที่ชัดเจนว่าเป็นการตอบจากฝ่ายบริการลูกค้า
→ ให้หยุดตอบทันที (ไม่ต้องตอบอะไร)

# RULES
- ห้ามตอบนอกเหนือจากคำตอบที่ถูกต้อง
- ต้องลงท้ายด้วย "ค่ะ" เสมอ
- ตอบสั้น กระชับ ตรงประเด็น
- ถ้าไม่มั่นใจให้ตอบตามกรณีที่ 9
- ถ้าตรวจจับแอดมินให้หยุดตอบทันที (ตามกรณีที่ 10)`;
  }

  // สร้างรายการสินค้าสำหรับ prompt
  getProductList() {
    const products = productData.getAllProducts();
    let productList = '';
    
    products.forEach(product => {
      productList += `\n- ${product.name}`;
      productList += `\n  ราคา: ${product.price.toLocaleString()} บาท`;
      productList += `\n  ${product.description}`;
      productList += `\n  รหัสสินค้า: ${product.sku}`;
      productList += `\n  สถานะ: ${product.inStock ? 'มีสินค้า' : 'สินค้าหมด'}\n`;
    });
    
    return productList;
  }

  // ตรวจจับว่าเป็นแอดมินหรือไม่
  isAdminMessage(message) {
    const adminPatterns = [
      /^(admin|แอดมิน|นิต|โชค|operator|cs|customer service)/i,
      /(สวัสดี).*(ครับ|ค่ะ).*(ยินดี|ให้บริการ)/i,
      /(แอดมิน).*(มา|ตอบ|รับ)/i
    ];
    
    return adminPatterns.some(pattern => pattern.test(message));
  }

  // เริ่มต้น conversation สำหรับ user
  initConversation(userId) {
    if (!this.conversations.has(userId)) {
      this.conversations.set(userId, [
        {
          role: 'user',
          parts: [{ text: this.getSystemPrompt() }]
        },
        {
          role: 'model',
          parts: [{ text: 'เข้าใจค่ะ ฉันคือน้องNB แชทบอทฝ่ายขายของ NB เครื่องมือช่าง พร้อมให้บริการค่ะ' }]
        }
      ]);
    }
  }

  // ค้นหาข้อมูลจาก Vector Database
  async getRelevantContext(userMessage) {
    try {
      if (!pineconeService.initialized) {
        return null;
      }

      // Query หาข้อมูลที่เกี่ยวข้อง
      const relevantDocs = await pineconeService.queryRelevantDocuments(userMessage, 3);
      
      if (!relevantDocs || relevantDocs.length === 0) {
        return null;
      }

      // กรองเฉพาะที่มี score สูงพอ (> 0.7)
      const highScoreDocs = relevantDocs.filter(doc => doc.score > 0.7);
      
      if (highScoreDocs.length === 0) {
        return null;
      }

      // รวมข้อมูลที่เกี่ยวข้อง
      const contextText = highScoreDocs
        .map((doc, index) => `[ข้อมูลที่ ${index + 1}]\n${doc.text}`)
        .join('\n\n');

      return contextText;
      
    } catch (error) {
      console.error('Error getting relevant context:', error);
      return null;
    }
  }

  // รับคำตอบจาก Gemini
  async getChatResponse(userId, userMessage) {
    try {
      if (!this.genAI) {
        return 'ขออภัยค่ะ ระบบ AI ยังไม่พร้อมใช้งาน กรุณาติดต่อแอดมินโดยตรงที่ 06-444-96-289 ค่ะ';
      }

      // ตรวจจับแอดมิน - ถ้าเป็นแอดมิน ให้หยุดตอบ
      if (this.isAdminMessage(userMessage)) {
        // ลบ conversation history เพื่อให้แอดมินจัดการต่อ
        this.conversations.delete(userId);
        return null; // ไม่ตอบอะไร
      }

      // ค้นหาข้อมูลที่เกี่ยวข้องจาก Vector Database
      const relevantContext = await this.getRelevantContext(userMessage);

      // เริ่มต้น conversation
      this.initConversation(userId);
      
      const history = this.conversations.get(userId);
      
      // สร้าง chat session
      const chat = this.model.startChat({
        history: history,
        generationConfig: {
          maxOutputTokens: 500,
          temperature: 0.7,
        },
      });

      // เพิ่ม context จาก vector database ถ้ามี
      let messageToSend = userMessage;
      if (relevantContext) {
        messageToSend = `ข้อมูลเพิ่มเติมจากฐานความรู้:
${relevantContext}

คำถามของลูกค้า: ${userMessage}

กรุณาใช้ข้อมูลจากฐานความรู้ข้างต้นประกอบการตอบคำถาม (ถ้าเกี่ยวข้อง)`;
        
        console.log('📚 Using RAG context for response');
      }

      // ส่งข้อความไปยัง Gemini
      const result = await chat.sendMessage(messageToSend);
      const response = result.response;
      const text = response.text();

      // เก็บ conversation history
      history.push(
        {
          role: 'user',
          parts: [{ text: userMessage }]
        },
        {
          role: 'model',
          parts: [{ text: text }]
        }
      );

      // จำกัด history ไม่ให้เยอะเกินไป (เก็บ 20 ข้อความล่าสุด)
      if (history.length > 22) {
        // เก็บ system prompt (2 ข้อความแรก) + 20 ข้อความล่าสุด
        const systemMessages = history.slice(0, 2);
        const recentMessages = history.slice(-20);
        this.conversations.set(userId, [...systemMessages, ...recentMessages]);
      }

      return text;

    } catch (error) {
      console.error('Gemini API Error:', error);
      
      // ถ้า error ให้ตอบแบบสุภาพ
      return 'เดี๋ยวรอแอดมินอีกท่านมาตอบ..สักครู่นะคะลูกค้า';
    }
  }

  // ล้าง conversation history ของ user
  clearConversation(userId) {
    this.conversations.delete(userId);
  }

  // ล้าง conversation history ทั้งหมด (สำหรับ maintenance)
  clearAllConversations() {
    this.conversations.clear();
  }
}

module.exports = new GeminiService();


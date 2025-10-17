class IntentRecognizer {
  constructor() {
    // Define intent patterns for น้องNB
    this.patterns = {
      // กรณีที่ 1: ทักทาย
      greeting: [
        /^(สวัสดี|หวัดดี|hello|hi|ดีจ้า|ดีครับ|ดีค่ะ|ดีค่ะ|ดี|ดีคับ)/i,
        /^(สนใจสินค้า|สนใจ)/i
      ],
      
      // กรณีที่ 2 & 3: สอบถามสินค้าและราคา
      product_inquiry: [
        /(มี|มี|ขาย).*(รุ่น|สินค้า|อุปกรณ์|เครื่องมือ)/i,
        /(เครื่อง|เกรียง|กระบอก|แท่น).*(คอริ่ง|ขัดมัน|ปาดปูน)/i,
        /(bull float|bf-st|bf-al)/i,
        /(ราคา|เท่าไหร่|เท่าไร|ขาย)/i,
        /(ต่างกัน|แตกต่าง)/i
      ],
      
      // กรณีที่ 5: ปัญหาการใช้งาน/บริการหลังการขาย
      problem_report: [
        /(ปัญหา|เสีย|ชำรุด|ใช้ไม่ได้|เสียหาย)/i,
        /(ร้องเรียน|บ่น|แจ้ง.*ปัญหา)/i,
        /(รับประกัน|warranty|ซ่อม)/i
      ],
      
      // กรณีที่ 6: พร้อมสั่งซื้อ
      order_intent: [
        /(สั่ง|สั่งซื้อ|ซื้อ|จอง|สนใจ)/i,
        /(สั่ง).*(ได้|ต้องการ)/i
      ],
      
      // กรณีที่ 9: ขอเบอร์โทร
      phone_request: [
        /(เบอร์|เบอร์โทร|โทร|phone|ติดต่อ|คุณนิต)/i
      ],
      
      // กรณีที่ 10: ขอที่อยู่
      address_request: [
        /(ที่อยู่|address|ที่ตั้ง|location|ร้านอยู่|แผนที่|map)/i,
        /(ร้าน).*(อยู่|ที่ไหน)/i
      ],
      
      // กรณีที่ 11.2: ตรวจจับแอดมิน
      admin_detected: [
        /^(admin|แอดมิน|นิต|โชค|operator|cs|customer service)/i,
        /(สวัสดี).*(ครับ|ค่ะ).*(ยินดี|ให้บริการ)/i
      ],
      
      // อื่นๆ
      menu: [
        /^(menu|เมนู|ตัวเลือก)/i
      ]
    };
  }

  recognizeIntent(message) {
    const lowerMessage = message.toLowerCase();

    // Check each pattern
    for (const [intentType, patterns] of Object.entries(this.patterns)) {
      for (const pattern of patterns) {
        if (pattern.test(message)) {
          return {
            type: intentType,
            confidence: 0.8
          };
        }
      }
    }

    // Default intent
    return {
      type: 'unknown',
      confidence: 0.5
    };
  }

  extractKeywords(message) {
    // Extract product names, brands, or other keywords
    const keywords = [];
    
    // Common tool categories
    const categories = ['สว่าน', 'เลื่อย', 'ค้อน', 'ไขควง', 'ประแจ', 'คีม', 'ตลับเมตร'];
    
    for (const category of categories) {
      if (message.includes(category)) {
        keywords.push(category);
      }
    }

    return keywords;
  }
}

module.exports = new IntentRecognizer();



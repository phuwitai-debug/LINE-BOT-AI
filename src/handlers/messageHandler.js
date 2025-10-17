const geminiService = require('../services/geminiService');
const visionService = require('../services/visionService');
const userTracker = require('../services/userTracker');
const greetingTemplates = require('../templates/greetings');
const fs = require('fs').promises;
const path = require('path');

class MessageHandler {
  async handleMessage(event, client) {
    // Handle text messages
    if (event.type === 'message' && event.message.type === 'text') {
      const userMessage = event.message.text.trim();
      const userId = event.source.userId;
      
      try {
        // บันทึกการแชทของผู้ใช้
        const userInfo = await userTracker.recordChat(userId);
        
        // ตรวจสอบว่าต้องส่งข้อความทักทายหรือไม่
        if (userInfo.isFirstTime || userInfo.isNewDay) {
          const greeting = greetingTemplates.getGreetingBySituation(userInfo);
          
          // ส่งข้อความทักทายก่อน
          await client.replyMessage(event.replyToken, {
            type: 'text',
            text: greeting
          });
          
          // ถ้าเป็นผู้ใช้ใหม่หรือวันใหม่ ให้หยุดตอบข้อความเดิม
          if (userInfo.isFirstTime) {
            console.log(`👋 First time user: ${userId}`);
            return null; // หยุดตอบข้อความเดิม
          }
        }
        
        // ส่งข้อความไปยัง Gemini AI
        const aiResponse = await geminiService.getChatResponse(userId, userMessage);
        
        // ถ้า Gemini return null (กรณีตรวจจับแอดมิน) ให้หยุดตอบ
        if (aiResponse === null) {
          return null;
        }
        
        // ตอบกลับด้วยข้อความจาก Gemini
        return {
          type: 'text',
          text: aiResponse
        };
        
      } catch (error) {
        console.error('Error handling message:', error);
        
        // ถ้า error ให้ตอบแบบสุภาพ
        return {
          type: 'text',
          text: 'เดี๋ยวรอแอดมินอีกท่านมาตอบ..สักครู่นะคะลูกค้า'
        };
      }
    }

    // Handle image messages
    if (event.type === 'message' && event.message.type === 'image') {
      const userId = event.source.userId;
      
      try {
        // ดาวน์โหลดภาพจาก LINE
        const imageBuffer = await client.getMessageContent(event.message.id);
        
        // สร้างชื่อไฟล์
        const timestamp = Date.now();
        const filename = `image_${userId}_${timestamp}.jpg`;
        const imagePath = path.join(__dirname, '../../temp', filename);
        
        // สร้างโฟลเดอร์ temp ถ้าไม่มี
        const tempDir = path.dirname(imagePath);
        try {
          await fs.mkdir(tempDir, { recursive: true });
        } catch (error) {
          // โฟลเดอร์มีอยู่แล้ว
        }
        
        // บันทึกไฟล์ภาพ
        await fs.writeFile(imagePath, imageBuffer);
        
        console.log(`📸 Received image from user ${userId}: ${filename}`);
        
        // วิเคราะห์ภาพด้วย Vision Service
        const visionResponse = await visionService.analyzeProductImage(imagePath);
        
        // ลบไฟล์ภาพชั่วคราว
        try {
          await fs.unlink(imagePath);
        } catch (error) {
          console.error('Error deleting temp image:', error);
        }
        
        // ตอบกลับด้วยผลการวิเคราะห์
        return {
          type: 'text',
          text: visionResponse
        };
        
      } catch (error) {
        console.error('Error handling image:', error);
        
        // ถ้า error ให้ตอบแบบสุภาพ
        return {
          type: 'text',
          text: 'ขออภัยค่ะ เกิดข้อผิดพลาดในการวิเคราะห์ภาพ กรุณาลองใหม่อีกครั้งหรือติดต่อแอดมินที่ 06-444-96-289 ค่ะ'
        };
      }
    }

    return null;
  }
}

module.exports = new MessageHandler();



const fs = require('fs').promises;
const path = require('path');

class UserTracker {
  constructor() {
    this.usersFile = path.join(__dirname, '../../data/users.json');
    this.users = new Map();
    this.loadUsers();
  }

  // โหลดข้อมูลผู้ใช้จากไฟล์
  async loadUsers() {
    try {
      const data = await fs.readFile(this.usersFile, 'utf-8');
      const usersData = JSON.parse(data);
      
      // แปลงเป็น Map
      this.users = new Map(Object.entries(usersData));
      
      console.log(`✅ Loaded ${this.users.size} users from file`);
    } catch (error) {
      // ถ้าไฟล์ไม่มี ให้สร้างใหม่
      console.log('📝 Creating new users file');
      await this.saveUsers();
    }
  }

  // บันทึกข้อมูลผู้ใช้ลงไฟล์
  async saveUsers() {
    try {
      // สร้างโฟลเดอร์ data ถ้าไม่มี
      const dataDir = path.dirname(this.usersFile);
      await fs.mkdir(dataDir, { recursive: true });
      
      // แปลง Map เป็น Object
      const usersData = Object.fromEntries(this.users);
      
      await fs.writeFile(this.usersFile, JSON.stringify(usersData, null, 2));
    } catch (error) {
      console.error('Error saving users:', error);
    }
  }

  // ตรวจสอบว่าผู้ใช้เป็นครั้งแรกหรือไม่
  isFirstTimeUser(userId) {
    return !this.users.has(userId);
  }

  // ตรวจสอบว่าผู้ใช้เริ่มแชทในวันใหม่หรือไม่
  isNewDay(userId) {
    const user = this.users.get(userId);
    if (!user) return true;
    
    const today = new Date().toDateString();
    const lastChatDate = new Date(user.lastChatDate).toDateString();
    
    return today !== lastChatDate;
  }

  // บันทึกการแชทของผู้ใช้
  async recordChat(userId, userName = '') {
    const now = new Date();
    const today = now.toDateString();
    
    const user = this.users.get(userId);
    
    if (!user) {
      // ผู้ใช้ใหม่
      this.users.set(userId, {
        userId: userId,
        userName: userName,
        firstChatDate: now.toISOString(),
        lastChatDate: now.toISOString(),
        totalChats: 1,
        isFirstTime: true
      });
    } else {
      // ผู้ใช้เก่า
      user.lastChatDate = now.toISOString();
      user.totalChats = (user.totalChats || 0) + 1;
      user.isFirstTime = false;
    }
    
    // บันทึกลงไฟล์
    await this.saveUsers();
    
    return {
      isFirstTime: this.isFirstTimeUser(userId),
      isNewDay: this.isNewDay(userId),
      user: this.users.get(userId)
    };
  }

  // รับข้อมูลผู้ใช้
  getUser(userId) {
    return this.users.get(userId);
  }

  // รับจำนวนผู้ใช้ทั้งหมด
  getTotalUsers() {
    return this.users.size;
  }

  // รับสถิติการใช้งาน
  getStats() {
    const now = new Date();
    const today = now.toDateString();
    
    let todayUsers = 0;
    let newUsers = 0;
    
    for (const user of this.users.values()) {
      const userLastChat = new Date(user.lastChatDate).toDateString();
      if (userLastChat === today) {
        todayUsers++;
      }
      if (user.isFirstTime) {
        newUsers++;
      }
    }
    
    return {
      totalUsers: this.users.size,
      todayUsers: todayUsers,
      newUsers: newUsers
    };
  }
}

module.exports = new UserTracker();




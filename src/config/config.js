require('dotenv').config();

module.exports = {
  line: {
    channelAccessToken: process.env.CHANNEL_ACCESS_TOKEN,
    channelSecret: process.env.CHANNEL_SECRET
  },
  gemini: {
    apiKey: process.env.GEMINI_API_KEY
  },
  pinecone: {
    apiKey: process.env.PINECONE_API_KEY,
    environment: process.env.PINECONE_ENVIRONMENT,
    indexName: process.env.PINECONE_INDEX_NAME
  },
  server: {
    port: process.env.PORT || 3000
  },
  bot: {
    name: 'น้องNB',
    storeName: 'NB เครื่องมือช่าง',
    description: 'แชทบอทฝ่ายขายของ NB เครื่องมือช่าง'
  },
  contact: {
    phone: '06-444-96-289',
    contactPerson: 'คุณนิต',
    lineId: '@nb-tools',
    address: '89 หมู่12 บ้านเพิก ต.หลุมข้าว อ.โนนสูง จ.นครราชสีมา 30160',
    googleMap: 'https://goo.gl/maps/LmVp9Ks9UtrwCvC79',
    hours: 'จันทร์-เสาร์ 8:00-17:00'
  },
  admin: {
    userIds: process.env.ADMIN_USER_IDS ? process.env.ADMIN_USER_IDS.split(',') : []
  }
};



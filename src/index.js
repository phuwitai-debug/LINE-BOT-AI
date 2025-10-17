const express = require('express');
const line = require('@line/bot-sdk');
const config = require('./config/config');
const messageHandler = require('./handlers/messageHandler');

// Create Express app
const app = express();

// Create LINE SDK config
const lineConfig = {
  channelAccessToken: config.line.channelAccessToken,
  channelSecret: config.line.channelSecret
};

// Create LINE SDK client
const client = new line.Client(lineConfig);

// Webhook endpoint
app.post('/webhook', line.middleware(lineConfig), (req, res) => {
  Promise
    .all(req.body.events.map(handleEvent))
    .then((result) => res.json(result))
    .catch((err) => {
      console.error('Error handling events:', err);
      res.status(500).end();
    });
});

// Event handler
async function handleEvent(event) {
  if (event.type !== 'message' && event.type !== 'postback') {
    return Promise.resolve(null);
  }

  try {
    const response = await messageHandler.handleMessage(event, client);
    if (response) {
      return client.replyMessage(event.replyToken, response);
    }
  } catch (err) {
    console.error('Error in handleEvent:', err);
    return client.replyMessage(event.replyToken, {
      type: 'text',
      text: 'ขอโทษค่ะ เกิดข้อผิดพลาด กรุณาลองใหม่อีกครั้ง'
    });
  }
}

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({ status: 'OK', message: 'NB Tools LINE Bot is running' });
});

// Root endpoint
app.get('/', (req, res) => {
  res.json({ 
    name: config.bot.name,
    status: 'active',
    description: 'LINE Chat Bot for Sales and Customer Support'
  });
});

// Start server
const PORT = config.server.port;
app.listen(PORT, () => {
  console.log(`🤖 ${config.bot.name} is running on port ${PORT}`);
  console.log(`📍 Webhook URL: http://localhost:${PORT}/webhook`);
});

module.exports = app;



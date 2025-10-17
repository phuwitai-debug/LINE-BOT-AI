const config = require('../config/config');

class MessageTemplates {
  greeting() {
    return {
      type: 'flex',
      altText: `ยินดีต้อนรับสู่ ${config.bot.storeName}`,
      contents: {
        type: 'bubble',
        hero: {
          type: 'box',
          layout: 'vertical',
          contents: [
            {
              type: 'text',
              text: '👋 สวัสดีค่ะ',
              size: 'xxl',
              weight: 'bold',
              color: '#ffffff'
            },
            {
              type: 'text',
              text: `ยินดีต้อนรับสู่ ${config.bot.storeName}`,
              size: 'md',
              color: '#ffffff',
              margin: 'md'
            }
          ],
          paddingAll: '20px',
          backgroundColor: '#0066CC'
        },
        body: {
          type: 'box',
          layout: 'vertical',
          contents: [
            {
              type: 'text',
              text: 'ฉันสามารถช่วยคุณได้ในเรื่อง:',
              weight: 'bold',
              size: 'md'
            },
            {
              type: 'text',
              text: '🛒 ดูสินค้าและราคา\n💰 โปรโมชั่นพิเศษ\n📞 ติดต่อฝ่ายขาย\n❓ คำถามที่พบบ่อย\n🏪 ข้อมูลร้าน',
              margin: 'md',
              size: 'sm',
              color: '#666666',
              wrap: true
            }
          ]
        },
        footer: {
          type: 'box',
          layout: 'vertical',
          contents: [
            {
              type: 'button',
              action: {
                type: 'postback',
                label: 'เริ่มต้นใช้งาน',
                data: 'action=main_menu'
              },
              style: 'primary'
            }
          ]
        }
      }
    };
  }

  mainMenu() {
    return {
      type: 'flex',
      altText: 'เมนูหลัก',
      contents: {
        type: 'bubble',
        body: {
          type: 'box',
          layout: 'vertical',
          contents: [
            {
              type: 'text',
              text: '📋 เมนูหลัก',
              weight: 'bold',
              size: 'xl'
            },
            {
              type: 'text',
              text: 'เลือกบริการที่คุณต้องการ',
              size: 'sm',
              color: '#999999',
              margin: 'md'
            }
          ]
        },
        footer: {
          type: 'box',
          layout: 'vertical',
          spacing: 'sm',
          contents: [
            {
              type: 'button',
              action: {
                type: 'postback',
                label: '🛒 ดูสินค้า',
                data: 'action=view_catalog'
              },
              style: 'primary'
            },
            {
              type: 'button',
              action: {
                type: 'postback',
                label: '💰 โปรโมชั่น',
                data: 'action=view_promotions'
              },
              style: 'primary'
            },
            {
              type: 'button',
              action: {
                type: 'postback',
                label: '📞 ติดต่อฝ่ายขาย',
                data: 'action=contact_sales'
              },
              style: 'link'
            },
            {
              type: 'button',
              action: {
                type: 'postback',
                label: '❓ FAQ',
                data: 'action=faq'
              },
              style: 'link'
            },
            {
              type: 'button',
              action: {
                type: 'postback',
                label: '🏪 ข้อมูลร้าน',
                data: 'action=store_info'
              },
              style: 'link'
            }
          ]
        }
      }
    };
  }

  storeInfo() {
    const contact = config.contact;
    
    return {
      type: 'flex',
      altText: 'ข้อมูลร้าน',
      contents: {
        type: 'bubble',
        body: {
          type: 'box',
          layout: 'vertical',
          contents: [
            {
              type: 'text',
              text: config.bot.storeName,
              weight: 'bold',
              size: 'xl'
            },
            {
              type: 'box',
              layout: 'vertical',
              margin: 'lg',
              spacing: 'sm',
              contents: [
                {
                  type: 'box',
                  layout: 'baseline',
                  spacing: 'sm',
                  contents: [
                    {
                      type: 'text',
                      text: '📍',
                      size: 'sm',
                      flex: 0
                    },
                    {
                      type: 'text',
                      text: contact.address,
                      wrap: true,
                      color: '#666666',
                      size: 'sm',
                      flex: 1,
                      margin: 'sm'
                    }
                  ]
                },
                {
                  type: 'box',
                  layout: 'baseline',
                  spacing: 'sm',
                  contents: [
                    {
                      type: 'text',
                      text: '📞',
                      size: 'sm',
                      flex: 0
                    },
                    {
                      type: 'text',
                      text: contact.phone,
                      wrap: true,
                      color: '#666666',
                      size: 'sm',
                      flex: 1,
                      margin: 'sm'
                    }
                  ]
                },
                {
                  type: 'box',
                  layout: 'baseline',
                  spacing: 'sm',
                  contents: [
                    {
                      type: 'text',
                      text: '💬',
                      size: 'sm',
                      flex: 0
                    },
                    {
                      type: 'text',
                      text: contact.lineId,
                      wrap: true,
                      color: '#666666',
                      size: 'sm',
                      flex: 1,
                      margin: 'sm'
                    }
                  ]
                },
                {
                  type: 'box',
                  layout: 'baseline',
                  spacing: 'sm',
                  contents: [
                    {
                      type: 'text',
                      text: '🕒',
                      size: 'sm',
                      flex: 0
                    },
                    {
                      type: 'text',
                      text: contact.hours,
                      wrap: true,
                      color: '#666666',
                      size: 'sm',
                      flex: 1,
                      margin: 'sm'
                    }
                  ]
                }
              ]
            }
          ]
        },
        footer: {
          type: 'box',
          layout: 'vertical',
          spacing: 'sm',
          contents: [
            {
              type: 'button',
              action: {
                type: 'uri',
                label: 'โทรเลย',
                uri: 'tel:' + contact.phone.replace(/[^0-9]/g, '')
              },
              style: 'primary'
            },
            {
              type: 'button',
              action: {
                type: 'postback',
                label: 'กลับเมนูหลัก',
                data: 'action=main_menu'
              },
              style: 'link'
            }
          ]
        }
      }
    };
  }

  defaultResponse(message) {
    return {
      type: 'flex',
      altText: 'ไม่เข้าใจคำสั่ง',
      contents: {
        type: 'bubble',
        body: {
          type: 'box',
          layout: 'vertical',
          contents: [
            {
              type: 'text',
              text: '🤔 ขอโทษค่ะ',
              weight: 'bold',
              size: 'lg'
            },
            {
              type: 'text',
              text: 'ฉันยังไม่เข้าใจคำถามนี้ค่ะ ลองดูตัวเลือกด้านล่างนะคะ',
              margin: 'md',
              size: 'sm',
              color: '#666666',
              wrap: true
            }
          ]
        },
        footer: {
          type: 'box',
          layout: 'vertical',
          spacing: 'sm',
          contents: [
            {
              type: 'button',
              action: {
                type: 'postback',
                label: 'ดูเมนูหลัก',
                data: 'action=main_menu'
              },
              style: 'primary'
            },
            {
              type: 'button',
              action: {
                type: 'postback',
                label: 'ติดต่อเจ้าหน้าที่',
                data: 'action=contact_support'
              },
              style: 'link'
            }
          ]
        }
      }
    };
  }
}

module.exports = new MessageTemplates();



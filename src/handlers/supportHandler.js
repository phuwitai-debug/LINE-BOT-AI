const faqData = require('../data/faq');
const config = require('../config/config');

class SupportHandler {
  showFAQ() {
    const faqs = faqData.getAllFAQs();
    
    const bubbles = faqs.map(faq => ({
      type: 'bubble',
      body: {
        type: 'box',
        layout: 'vertical',
        contents: [
          {
            type: 'text',
            text: faq.question,
            weight: 'bold',
            size: 'md',
            wrap: true
          },
          {
            type: 'text',
            text: faq.shortAnswer,
            size: 'sm',
            color: '#999999',
            margin: 'md',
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
              label: 'อ่านเพิ่มเติม',
              data: `action=faq_detail&faq_id=${faq.id}`
            },
            style: 'link'
          }
        ]
      }
    }));

    return [
      {
        type: 'text',
        text: '❓ คำถามที่พบบ่อย (FAQ)'
      },
      {
        type: 'flex',
        altText: 'คำถามที่พบบ่อย',
        contents: {
          type: 'carousel',
          contents: bubbles
        }
      }
    ];
  }

  showFAQDetail(faqId) {
    const faq = faqData.getFAQById(faqId);

    if (!faq) {
      return {
        type: 'text',
        text: 'ขอโทษค่ะ ไม่พบข้อมูล'
      };
    }

    return {
      type: 'flex',
      altText: faq.question,
      contents: {
        type: 'bubble',
        body: {
          type: 'box',
          layout: 'vertical',
          contents: [
            {
              type: 'text',
              text: '❓ ' + faq.question,
              weight: 'bold',
              size: 'lg',
              wrap: true
            },
            {
              type: 'separator',
              margin: 'md'
            },
            {
              type: 'text',
              text: faq.answer,
              size: 'sm',
              color: '#666666',
              margin: 'md',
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
                label: 'ดู FAQ อื่นๆ',
                data: 'action=faq'
              },
              style: 'link'
            },
            {
              type: 'button',
              action: {
                type: 'postback',
                label: 'ติดต่อฝ่ายบริการ',
                data: 'action=contact_support'
              },
              style: 'link'
            }
          ]
        }
      }
    };
  }

  handleComplaint(message, userId) {
    return {
      type: 'flex',
      altText: 'แจ้งปัญหา/ร้องเรียน',
      contents: {
        type: 'bubble',
        body: {
          type: 'box',
          layout: 'vertical',
          contents: [
            {
              type: 'text',
              text: '📝 แจ้งปัญหา/ร้องเรียน',
              weight: 'bold',
              size: 'xl'
            },
            {
              type: 'text',
              text: 'ขอบคุณที่แจ้งให้เราทราบค่ะ ทีมงานจะติดต่อกลับโดยเร็วที่สุด',
              margin: 'md',
              size: 'sm',
              color: '#666666',
              wrap: true
            },
            {
              type: 'separator',
              margin: 'lg'
            },
            {
              type: 'text',
              text: 'ข้อความของคุณ:',
              margin: 'lg',
              size: 'sm',
              color: '#aaaaaa'
            },
            {
              type: 'text',
              text: message,
              margin: 'sm',
              size: 'sm',
              wrap: true
            },
            {
              type: 'text',
              text: 'เลขที่อ้างอิง: ' + this.generateTicketId(userId),
              margin: 'lg',
              size: 'xs',
              color: '#999999'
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
                label: 'ติดต่อฝ่ายบริการ',
                data: 'action=contact_support'
              },
              style: 'primary'
            }
          ]
        }
      }
    };
  }

  contactSupport() {
    const contact = config.contact;
    
    return {
      type: 'flex',
      altText: 'ติดต่อฝ่ายบริการ',
      contents: {
        type: 'bubble',
        body: {
          type: 'box',
          layout: 'vertical',
          contents: [
            {
              type: 'text',
              text: '🎧 ติดต่อฝ่ายบริการลูกค้า',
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
                      text: 'โทร',
                      color: '#aaaaaa',
                      size: 'sm',
                      flex: 1
                    },
                    {
                      type: 'text',
                      text: contact.phone,
                      wrap: true,
                      color: '#666666',
                      size: 'sm',
                      flex: 3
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
                      text: 'LINE',
                      color: '#aaaaaa',
                      size: 'sm',
                      flex: 1
                    },
                    {
                      type: 'text',
                      text: contact.lineId,
                      wrap: true,
                      color: '#666666',
                      size: 'sm',
                      flex: 3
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
                      text: 'เวลาบริการ',
                      color: '#aaaaaa',
                      size: 'sm',
                      flex: 1
                    },
                    {
                      type: 'text',
                      text: contact.hours,
                      wrap: true,
                      color: '#666666',
                      size: 'sm',
                      flex: 3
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
                label: 'ดู FAQ',
                data: 'action=faq'
              },
              style: 'link',
              margin: 'sm'
            }
          ]
        }
      }
    };
  }

  generateTicketId(userId) {
    const timestamp = Date.now();
    const shortUserId = userId.substring(0, 8);
    return `TK${timestamp}${shortUserId}`.toUpperCase();
  }
}

module.exports = new SupportHandler();



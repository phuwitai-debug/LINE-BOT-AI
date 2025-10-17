const productData = require('../data/products');
const promotionData = require('../data/promotions');
const config = require('../config/config');

class SalesHandler {
  showCatalog() {
    const categories = productData.getCategories();
    
    const bubbles = categories.map(category => ({
      type: 'bubble',
      hero: {
        type: 'image',
        url: category.image || 'https://via.placeholder.com/800x400?text=' + encodeURIComponent(category.name),
        size: 'full',
        aspectRatio: '20:13',
        aspectMode: 'cover'
      },
      body: {
        type: 'box',
        layout: 'vertical',
        contents: [
          {
            type: 'text',
            text: category.name,
            weight: 'bold',
            size: 'xl'
          },
          {
            type: 'text',
            text: category.description,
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
              label: 'ดูสินค้า',
              data: `action=view_category&category=${category.id}`
            },
            style: 'primary'
          }
        ]
      }
    }));

    return {
      type: 'flex',
      altText: 'หมวดหมู่สินค้า',
      contents: {
        type: 'carousel',
        contents: bubbles
      }
    };
  }

  showCategory(categoryId) {
    const products = productData.getProductsByCategory(categoryId);
    const category = productData.getCategoryById(categoryId);

    if (!category || products.length === 0) {
      return {
        type: 'text',
        text: 'ขอโทษค่ะ ไม่พบสินค้าในหมวดหมู่นี้'
      };
    }

    const bubbles = products.slice(0, 10).map(product => ({
      type: 'bubble',
      hero: {
        type: 'image',
        url: product.image || 'https://via.placeholder.com/800x400?text=' + encodeURIComponent(product.name),
        size: 'full',
        aspectRatio: '20:13',
        aspectMode: 'cover'
      },
      body: {
        type: 'box',
        layout: 'vertical',
        contents: [
          {
            type: 'text',
            text: product.name,
            weight: 'bold',
            size: 'lg',
            wrap: true
          },
          {
            type: 'box',
            layout: 'baseline',
            margin: 'md',
            contents: [
              {
                type: 'text',
                text: '฿' + product.price.toLocaleString(),
                size: 'xl',
                color: '#FF5551',
                weight: 'bold',
                flex: 0
              }
            ]
          },
          {
            type: 'text',
            text: product.description,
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
              label: 'รายละเอียด',
              data: `action=product_detail&product_id=${product.id}`
            },
            style: 'primary'
          }
        ]
      }
    }));

    return {
      type: 'flex',
      altText: category.name,
      contents: {
        type: 'carousel',
        contents: bubbles
      }
    };
  }

  showProductDetail(productId) {
    const product = productData.getProductById(productId);

    if (!product) {
      return {
        type: 'text',
        text: 'ขอโทษค่ะ ไม่พบข้อมูลสินค้า'
      };
    }

    return {
      type: 'flex',
      altText: product.name,
      contents: {
        type: 'bubble',
        hero: {
          type: 'image',
          url: product.image || 'https://via.placeholder.com/800x400?text=' + encodeURIComponent(product.name),
          size: 'full',
          aspectRatio: '20:13',
          aspectMode: 'cover'
        },
        body: {
          type: 'box',
          layout: 'vertical',
          contents: [
            {
              type: 'text',
              text: product.name,
              weight: 'bold',
              size: 'xl',
              wrap: true
            },
            {
              type: 'box',
              layout: 'baseline',
              margin: 'md',
              contents: [
                {
                  type: 'text',
                  text: '฿' + product.price.toLocaleString(),
                  size: 'xxl',
                  color: '#FF5551',
                  weight: 'bold'
                }
              ]
            },
            {
              type: 'text',
              text: product.description,
              size: 'sm',
              color: '#999999',
              margin: 'lg',
              wrap: true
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
                      text: 'รหัสสินค้า',
                      color: '#aaaaaa',
                      size: 'sm',
                      flex: 2
                    },
                    {
                      type: 'text',
                      text: product.sku,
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
                      text: 'สถานะ',
                      color: '#aaaaaa',
                      size: 'sm',
                      flex: 2
                    },
                    {
                      type: 'text',
                      text: product.inStock ? 'มีสินค้า' : 'สินค้าหมด',
                      wrap: true,
                      color: product.inStock ? '#00AA00' : '#FF0000',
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
                type: 'postback',
                label: 'ติดต่อสอบถาม',
                data: 'action=contact_sales'
              },
              style: 'primary'
            },
            {
              type: 'button',
              action: {
                type: 'postback',
                label: 'กลับไปหมวดหมู่',
                data: 'action=view_catalog'
              },
              style: 'link'
            }
          ]
        }
      }
    };
  }

  showPromotions() {
    const promotions = promotionData.getActivePromotions();

    if (promotions.length === 0) {
      return {
        type: 'text',
        text: 'ขณะนี้ยังไม่มีโปรโมชั่น กรุณาติดตามอีกครั้งในภายหลัง'
      };
    }

    const bubbles = promotions.map(promo => ({
      type: 'bubble',
      hero: {
        type: 'image',
        url: promo.image || 'https://via.placeholder.com/800x400?text=' + encodeURIComponent(promo.title),
        size: 'full',
        aspectRatio: '20:13',
        aspectMode: 'cover'
      },
      body: {
        type: 'box',
        layout: 'vertical',
        contents: [
          {
            type: 'text',
            text: promo.title,
            weight: 'bold',
            size: 'xl',
            wrap: true
          },
          {
            type: 'text',
            text: promo.description,
            size: 'sm',
            color: '#999999',
            margin: 'md',
            wrap: true
          },
          {
            type: 'box',
            layout: 'baseline',
            margin: 'md',
            contents: [
              {
                type: 'text',
                text: `ถึง ${promo.endDate}`,
                size: 'xs',
                color: '#FF5551'
              }
            ]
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
              label: 'ติดต่อสอบถาม',
              data: 'action=contact_sales'
            },
            style: 'primary'
          }
        ]
      }
    }));

    return {
      type: 'flex',
      altText: 'โปรโมชั่น',
      contents: {
        type: 'carousel',
        contents: bubbles
      }
    };
  }

  handleProductInquiry(message) {
    return {
      type: 'flex',
      altText: 'สอบถามสินค้า',
      contents: {
        type: 'bubble',
        body: {
          type: 'box',
          layout: 'vertical',
          contents: [
            {
              type: 'text',
              text: '🔍 สอบถามสินค้า',
              weight: 'bold',
              size: 'xl'
            },
            {
              type: 'text',
              text: 'คุณสามารถ:',
              margin: 'md',
              size: 'sm'
            },
            {
              type: 'text',
              text: '• ดูแคตตาล็อกสินค้าทั้งหมด\n• ติดต่อฝ่ายขายโดยตรง\n• แจ้งสินค้าที่ต้องการ',
              margin: 'sm',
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
                label: 'ดูแคตตาล็อก',
                data: 'action=view_catalog'
              },
              style: 'primary'
            },
            {
              type: 'button',
              action: {
                type: 'postback',
                label: 'ติดต่อฝ่ายขาย',
                data: 'action=contact_sales'
              },
              style: 'link'
            }
          ]
        }
      }
    };
  }

  handlePriceInquiry(message) {
    return [
      {
        type: 'text',
        text: '💰 สอบถามราคาสินค้า\n\nคุณสามารถดูราคาได้จากแคตตาล็อกสินค้า หรือติดต่อฝ่ายขายเพื่อสอบถามราคาพิเศษหรือสินค้าปริมาณมาก'
      },
      {
        type: 'flex',
        altText: 'ตัวเลือก',
        contents: {
          type: 'bubble',
          body: {
            type: 'box',
            layout: 'vertical',
            contents: [
              {
                type: 'button',
                action: {
                  type: 'postback',
                  label: 'ดูแคตตาล็อก',
                  data: 'action=view_catalog'
                },
                style: 'primary'
              },
              {
                type: 'button',
                action: {
                  type: 'postback',
                  label: 'ติดต่อฝ่ายขาย',
                  data: 'action=contact_sales'
                },
                style: 'link',
                margin: 'sm'
              }
            ]
          }
        }
      }
    ];
  }

  contactSales() {
    const contact = config.contact;
    
    return {
      type: 'flex',
      altText: 'ติดต่อฝ่ายขาย',
      contents: {
        type: 'bubble',
        body: {
          type: 'box',
          layout: 'vertical',
          contents: [
            {
              type: 'text',
              text: '📞 ติดต่อฝ่ายขาย',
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
                      text: 'เวลาทำการ',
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
          contents: [
            {
              type: 'button',
              action: {
                type: 'uri',
                label: 'โทรเลย',
                uri: 'tel:' + contact.phone.replace(/[^0-9]/g, '')
              },
              style: 'primary'
            }
          ]
        }
      }
    };
  }
}

module.exports = new SalesHandler();



import { CartItem, CheckoutForm, CustomBouquet } from '../types'

// ⚠️ DEMO PLACEHOLDER — Replace with the real WhatsApp Business number before going live.
// Format: country code + number, no plus sign, no spaces. Example: 919876543210
export const WHATSAPP_NUMBER = '8073907458'

export function buildOrderMessage(form: CheckoutForm, cart: CartItem[]): string {
  const orderLines = cart.map((item, i) => {
    const colorNote = item.selectedColor ? `\n   Color: ${item.selectedColor}` : ''
    const msgNote = item.customMessage ? `\n   Note: ${item.customMessage}` : ''
    return `${i + 1}. ${item.product.name}${colorNote}${msgNote}\n   Qty: ${item.quantity}  |  ₹${item.product.price} each  |  Subtotal: ₹${item.product.price * item.quantity}`
  }).join('\n\n')

  const total = cart.reduce((sum, i) => sum + i.product.price * i.quantity, 0)

  const message = `🌸 SAHANA FLOWERS – NEW ORDER 🌸

👤 Customer: ${form.fullName}
📱 WhatsApp: ${form.whatsappNumber}
📧 Email: ${form.email || 'Not provided'}

📦 ORDER DETAILS:
${orderLines}

💰 TOTAL AMOUNT: ₹${total.toLocaleString('en-IN')}

🚚 Delivery Details:
Address: ${form.address}
City: ${form.city}
PIN: ${form.pinCode}
Preferred Date: ${form.deliveryDate || 'Flexible'}

📝 Special Instructions:
${form.specialInstructions || 'None'}

✨ Thank you for choosing Sahana Flowers!
Please confirm my order. 🌺`

  return message
}

export function buildCustomBouquetMessage(bouquet: CustomBouquet, name: string, phone: string): string {
  const extras: string[] = []
  if (bouquet.greetingCard) extras.push('Greeting Card')
  if (bouquet.decorativeAccessories) extras.push('Decorative Accessories')
  if (bouquet.personalizedMessage) extras.push(`Personalized Message: "${bouquet.personalizedMessage}"`)

  const message = `🌸 SAHANA FLOWERS – CUSTOM BOUQUET REQUEST 🌸

👤 Name: ${name}
📱 WhatsApp: ${phone}

🌺 CUSTOMIZATION DETAILS:
Flower Type: ${bouquet.flowerType}
Flower Color: ${bouquet.flowerColor}
Bouquet Size: ${bouquet.size}
Wrapping Style: ${bouquet.wrapping}
Ribbon Style: ${bouquet.ribbon}

🎁 Add-ons: ${extras.length ? extras.join(', ') : 'None'}

📝 Special Instructions:
${bouquet.specialInstructions || 'None'}

✨ Please confirm pricing and availability for my custom bouquet. Thank you! 🌺`

  return message
}

export function openWhatsApp(message: string): void {
  if (WHATSAPP_NUMBER === '8073907458') {
    alert('⚠️ Demo Mode: WhatsApp number not configured yet.\n\nMessage that would be sent:\n\n' + message)
    return
  }
  const encoded = encodeURIComponent(message)
  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encoded}`, '_blank', 'noopener')
}

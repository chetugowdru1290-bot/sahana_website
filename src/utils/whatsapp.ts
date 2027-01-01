import { CartItem, CheckoutForm, CustomBouquet } from '../types'

// ── Real business contact details ─────────────────────────────────────────
// WhatsApp: 8073 907 458  (India +91)
export const WHATSAPP_NUMBER = '918073907458'   // country code + number, no spaces
export const WHATSAPP_DISPLAY = '8073 907 458'
export const INSTAGRAM_URL    = 'https://www.instagram.com/just_fluffora'
export const BUSINESS_EMAIL   = 'sahana8020@gmail.com'
export const BUSINESS_NAME    = 'Sahana Flowers'

// ── Build cart / checkout order message ───────────────────────────────────
export function buildOrderMessage(form: CheckoutForm, cart: CartItem[]): string {
  const orderLines = cart.map((item, i) => {
    const colorNote = item.selectedColor ? `\n   Color : ${item.selectedColor}` : ''
    const msgNote   = item.customMessage  ? `\n   Note  : ${item.customMessage}`  : ''
    const type      = item.product.categoryType === 'keychain' ? '🔑' : '🌸'
    return (
      `${i + 1}. ${type} ${item.product.name}` +
      colorNote + msgNote +
      `\n   Qty: ${item.quantity}  ×  ₹${item.product.price}  =  ₹${item.product.price * item.quantity}`
    )
  }).join('\n\n')

  const total = cart.reduce((sum, i) => sum + i.product.price * i.quantity, 0)

  return `🌸 *SAHANA FLOWERS — NEW ORDER* 🌸

👤 *Customer Details*
Name    : ${form.fullName}
WhatsApp: ${form.whatsappNumber}
Email   : ${form.email || 'Not provided'}

📦 *Order Items*
${orderLines}

💰 *Total Amount: ₹${total.toLocaleString('en-IN')}*
_(Delivery charges will be confirmed separately)_

🚚 *Delivery Address*
${form.address}
${form.city} – ${form.pinCode}
Preferred Date: ${form.deliveryDate || 'Flexible'}

📝 *Special Instructions*
${form.specialInstructions || 'None'}

✨ Thank you for choosing Sahana Flowers!
Please confirm my order. 🌺`
}

// ── Build custom bouquet request message ──────────────────────────────────
export function buildCustomBouquetMessage(
  bouquet: CustomBouquet,
  name: string,
  phone: string,
): string {
  const extras: string[] = []
  if (bouquet.greetingCard)           extras.push('Greeting Card')
  if (bouquet.decorativeAccessories)  extras.push('Decorative Accessories')
  if (bouquet.personalizedMessage)    extras.push(`Message on card: "${bouquet.personalizedMessage}"`)

  return `🌸 *SAHANA FLOWERS — CUSTOM BOUQUET REQUEST* 🌸

👤 *Customer*
Name    : ${name}
WhatsApp: ${phone}

🌺 *Customization Details*
Flower Type : ${bouquet.flowerType  || 'Not selected'}
Color       : ${bouquet.flowerColor || 'Not selected'}
Size        : ${bouquet.size        || 'Not selected'}
Wrapping    : ${bouquet.wrapping    || 'Not selected'}
Ribbon      : ${bouquet.ribbon      || 'Not selected'}

🎁 *Add-ons*
${extras.length ? extras.join('\n') : 'None'}

📝 *Special Instructions*
${bouquet.specialInstructions || 'None'}

✨ Please confirm pricing and availability. Thank you! 🌺`
}

// ── Build product enquiry message (Buy Now on product page) ───────────────
export function buildProductMessage(
  productName: string,
  price: number,
  qty: number,
  color: string,
  customMessage: string,
  specialNotes: string,
  categoryType: string,
): string {
  const icon = categoryType === 'keychain' ? '🔑' : '🌸'
  return `${icon} *SAHANA FLOWERS — ORDER ENQUIRY* ${icon}

Product : ${productName}
Color   : ${color}
Qty     : ${qty}
Price   : ₹${price} × ${qty} = ₹${price * qty}${customMessage ? `\nMessage : ${customMessage}` : ''}${specialNotes ? `\nNotes   : ${specialNotes}` : ''}

Please help me place this order. Thank you! 🌺`
}

// ── Open WhatsApp in new tab ───────────────────────────────────────────────
export function openWhatsApp(message: string): void {
  const encoded = encodeURIComponent(message)
  window.open(
    `https://wa.me/${WHATSAPP_NUMBER}?text=${encoded}`,
    '_blank',
    'noopener,noreferrer',
  )
}

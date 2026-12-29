export interface Product {
  id: number
  name: string
  price: number
  category: string
  categoryType: 'bouquet' | 'keychain'
  description: string
  image: string
  galleryImages?: string[]
  colors: string[]
  badge?: 'New Arrival' | 'Best Seller'
  rating?: number
  reviews?: number
  inStock?: boolean
}

export interface CartItem {
  product: Product
  quantity: number
  selectedColor: string
  customMessage?: string
}

export interface CustomBouquet {
  flowerType: string
  flowerColor: string
  size: string
  wrapping: string
  ribbon: string
  greetingCard: boolean
  personalizedMessage: string
  decorativeAccessories: boolean
  specialInstructions: string
}

export interface CheckoutForm {
  fullName: string
  whatsappNumber: string
  email: string
  address: string
  city: string
  pinCode: string
  deliveryDate: string
  specialInstructions: string
}

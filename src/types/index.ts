export interface Product {
  id: string
  slug: string
  name: string
  tagline: string
  description: string
  price: number // in cents
  images: string[]
  category: 'classic' | 'seasonal' | 'limited'
  flavors: string[]
  inStock: boolean
  featured: boolean
}

export interface CartItem {
  product: Product
  quantity: number
}

export interface CartStore {
  items: CartItem[]
  isOpen: boolean
  addItem: (product: Product) => void
  removeItem: (productId: string) => void
  updateQuantity: (productId: string, quantity: number) => void
  clearCart: () => void
  openCart: () => void
  closeCart: () => void
  totalItems: () => number
  totalPrice: () => number
}

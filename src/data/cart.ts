import type { Product } from './products'

export interface CartItem {
  key: string
  product: Product
  colourIndex: number
  optionIndex: number
  colourHex: string
  image: string
  unitPrice: number
  quantity: number
}

export const cartCount = (items: CartItem[]): number => items.reduce((sum, item) => sum + item.quantity, 0)

export const cartTotal = (items: CartItem[]): number =>
  items.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0)

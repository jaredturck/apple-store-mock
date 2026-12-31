export type ProductArt = 'iphone' | 'macbook' | 'ipad' | 'watch' | 'airpods' | 'homepod'

export interface ProductOption {
  priceDelta: number
}

export interface ProductColour {
  hex: string
  image: string
}

export interface Product {
  id: string
  name: string
  category: string
  price: number
  colours: ProductColour[]
  options: ProductOption[]
  gradient: [string, string]
  art: ProductArt
  badge?: string
}

export const products: Product[] = [
  {
    id: 'iphone-17-pro',
    name: 'iPhone 17 Pro',
    category: 'iPhone',
    price: 1099,
    colours: [
      { hex: '#e08a4c', image: '/images/iphone-17-pro.webp' },
      { hex: '#3a4a63', image: '/images/iphone-17-pro-deep-blue.webp' },
      { hex: '#e3e4e6', image: '/images/iphone-17-pro-silver.webp' },
    ],
    options: [{ priceDelta: 0 }, { priceDelta: 200 }, { priceDelta: 400 }],
    gradient: ['#f7c59f', '#e08a4c'],
    art: 'iphone',
  },
  {
    id: 'iphone-17',
    name: 'iPhone 17',
    category: 'iPhone',
    price: 799,
    colours: [
      { hex: '#cfc3e8', image: '/images/iphone-17.webp' },
      { hex: '#b7c4ad', image: '/images/iphone-17-sage.webp' },
      { hex: '#a7bedd', image: '/images/iphone-17-mist-blue.webp' },
      { hex: '#f2f2f2', image: '/images/iphone-17-white.webp' },
      { hex: '#3c3c3d', image: '/images/iphone-17-black.webp' },
    ],
    options: [{ priceDelta: 0 }, { priceDelta: 200 }],
    gradient: ['#dcd2f5', '#a68fd6'],
    art: 'iphone',
  },
  {
    id: 'iphone-duo',
    name: 'iPhone Duo',
    category: 'iPhone',
    price: 1999,
    colours: [
      { hex: '#262a33', image: '/images/iphone-duo.webp' },
      { hex: '#f2f2f0', image: '/images/iphone-duo-star-white.webp' },
    ],
    options: [{ priceDelta: 0 }, { priceDelta: 200 }, { priceDelta: 600 }, { priceDelta: 1200 }],
    gradient: ['#4a5160', '#23272e'],
    art: 'iphone',
    badge: 'New',
  },
  {
    id: 'macbook-pro-14',
    name: 'MacBook Pro 14-inch',
    category: 'Mac',
    price: 1999,
    colours: [
      { hex: '#2e2c2e', image: '/images/macbook-pro-14.webp' },
      { hex: '#e3e4e6', image: '/images/macbook-pro-14-silver.webp' },
    ],
    options: [{ priceDelta: 0 }, { priceDelta: 200 }, { priceDelta: 2050 }],
    gradient: ['#8e8e93', '#2e2c2e'],
    art: 'macbook',
    badge: 'Pro',
  },
  {
    id: 'macbook-air-13',
    name: 'MacBook Air 13-inch',
    category: 'Mac',
    price: 1299,
    colours: [
      { hex: '#a7c1d9', image: '/images/macbook-air-13.webp' },
      { hex: '#2e3641', image: '/images/macbook-air-13-midnight.webp' },
      { hex: '#f0e4d3', image: '/images/macbook-air-13-starlight.webp' },
      { hex: '#e3e4e6', image: '/images/macbook-air-13-silver.webp' },
    ],
    options: [{ priceDelta: 0 }, { priceDelta: 300 }, { priceDelta: 500 }],
    gradient: ['#cfdff0', '#7ea6cc'],
    art: 'macbook',
  },
  {
    id: 'ipad-pro',
    name: 'iPad Pro',
    category: 'iPad',
    price: 1199,
    colours: [
      { hex: '#2e2c2e', image: '/images/ipad-pro.webp' },
      { hex: '#e3e4e6', image: '/images/ipad-pro-silver.webp' },
    ],
    options: [{ priceDelta: 0 }, { priceDelta: 200 }, { priceDelta: 600 }],
    gradient: ['#b8b8bd', '#434345'],
    art: 'ipad',
  },
  {
    id: 'apple-watch-11',
    name: 'Apple Watch Series 11',
    category: 'Watch',
    price: 369,
    colours: [
      { hex: '#1d1d1f', image: '/images/apple-watch-11-jet-black.webp' },
      { hex: '#e8c4b8', image: '/images/apple-watch-11.webp' },
      { hex: '#e3e4e6', image: '/images/apple-watch-11-silver.webp' },
      { hex: '#74747a', image: '/images/apple-watch-11-space-gray.webp' },
    ],
    options: [{ priceDelta: 0 }, { priceDelta: 30 }, { priceDelta: 100 }],
    gradient: ['#f5d0c5', '#d98d7a'],
    art: 'watch',
  },
  {
    id: 'airpods-pro-3',
    name: 'AirPods Pro 3',
    category: 'AirPods',
    price: 219,
    colours: [{ hex: '#f2f2f2', image: '/images/airpods-pro-3.webp' }],
    options: [{ priceDelta: 0 }],
    gradient: ['#ffffff', '#c9c9ce'],
    art: 'airpods',
  },
  {
    id: 'homepod-mini',
    name: 'HomePod mini 2',
    category: 'Home',
    price: 149,
    colours: [
      { hex: '#f2c4ce', image: '/images/homepod-mini-pink.webp' },
      { hex: '#aebd9f', image: '/images/homepod-mini-green.webp' },
      { hex: '#3f5f8a', image: '/images/homepod-mini-blue.webp' },
      { hex: '#f2f2f2', image: '/images/homepod-mini-white.webp' },
      { hex: '#2e2c2e', image: '/images/homepod-mini-midnight.webp' },
    ],
    options: [{ priceDelta: 0 }],
    gradient: ['#f6d3dd', '#dd8fa8'],
    art: 'homepod',
    badge: 'New',
  },
]

export const formatPrice = (value: number): string =>
  new Intl.NumberFormat('en-GB', {
    style: 'currency',
    currency: 'GBP',
    minimumFractionDigits: value % 1 === 0 ? 0 : 2,
  }).format(value)

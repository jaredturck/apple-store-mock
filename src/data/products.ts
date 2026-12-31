export type ProductArt = 'iphone' | 'macbook' | 'ipad' | 'watch' | 'airpods' | 'homepod'

export interface ProductOption {
  label: string
  priceDelta: number
}

export interface ProductColour {
  name: string
  hex: string
  image: string
}

export interface ProductSpec {
  label: string
  value: string
}

export interface Product {
  id: string
  name: string
  category: string
  tagline: string
  price: number
  description: string
  highlights: string[]
  specs: ProductSpec[]
  colours: ProductColour[]
  options: ProductOption[]
  optionLabel: string
  gradient: [string, string]
  art: ProductArt
  badge?: string
}

export const products: Product[] = [
  {
    id: 'iphone-17-pro',
    name: 'iPhone 17 Pro',
    category: 'iPhone',
    tagline: 'The most powerful iPhone ever.',
    price: 1099,
    description:
      'Built around an aluminium unibody design with Ceramic Shield 2 on the front and Ceramic Shield on the back, iPhone 17 Pro runs the A19 Pro chip with a vapour chamber for sustained performance. Its 48MP Pro Fusion camera system adds a dedicated Fusion Telephoto with 4x and 8x optical-quality zoom, plus ProRAW, ProRes and Apple Log 2 for pro workflows.',
    highlights: [
      'A19 Pro chip',
      '6.3-inch Super Retina XDR display with ProMotion up to 120Hz',
      '48MP Pro Fusion camera system',
      'Up to 31 hours video playback',
      'Aluminium unibody with Ceramic Shield 2',
    ],
    specs: [
      { label: 'Chip', value: 'A19 Pro — 6-core CPU, 6-core GPU with Neural Accelerators, 16-core Neural Engine' },
      { label: 'Display', value: '6.3-inch Super Retina XDR OLED, 2622×1206 at 460 ppi, ProMotion up to 120Hz, Always-On, Dynamic Island' },
      { label: 'Rear cameras', value: '48MP Pro Fusion system — 48MP Fusion Main (24mm), 48MP Fusion Ultra Wide (13mm), 48MP Fusion Telephoto (100mm, 4x) with 8x optical-quality zoom' },
      { label: 'Front camera', value: '18MP Center Stage camera, ƒ/1.9, autofocus' },
      { label: 'Battery', value: 'Up to 31 hours video playback; fast charge up to 50% in 20 minutes with a 40W adapter or higher' },
      { label: 'Storage', value: '256GB, 512GB or 1TB' },
      { label: 'Materials', value: 'Aluminium unibody design, Ceramic Shield 2 front, Ceramic Shield back' },
      { label: 'Water resistance', value: 'IP68 (maximum depth of 6 metres for up to 30 minutes)' },
      { label: 'Weight', value: '204 grams' },
      { label: 'Connector', value: 'USB-C (USB 3 up to 10Gb/s); MagSafe and Qi2 wireless charging up to 25W' },
    ],
    colours: [
      { name: 'Cosmic Orange', hex: '#e08a4c', image: '/images/iphone-17-pro.webp' },
      { name: 'Deep Blue', hex: '#3a4a63', image: '/images/iphone-17-pro-deep-blue.webp' },
      { name: 'Silver', hex: '#e3e4e6', image: '/images/iphone-17-pro-silver.webp' },
    ],
    options: [
      { label: '256GB', priceDelta: 0 },
      { label: '512GB', priceDelta: 200 },
      { label: '1TB', priceDelta: 400 },
    ],
    optionLabel: 'Storage',
    gradient: ['#f7c59f', '#e08a4c'],
    art: 'iphone',
  },
  {
    id: 'iphone-17',
    name: 'iPhone 17',
    category: 'iPhone',
    tagline: 'Even more delightful. Even more durable.',
    price: 799,
    description:
      'iPhone 17 brings features that used to be Pro-only to the standard model: a 6.3-inch Super Retina XDR display with ProMotion and Always-On, the A19 chip and a 48MP Dual Fusion camera system, plus the new 18MP Center Stage front camera. It starts with double the storage of iPhone 16 and lasts up to 30 hours of video playback.',
    highlights: [
      'A19 chip',
      '6.3-inch Super Retina XDR display with ProMotion up to 120Hz',
      '48MP Dual Fusion camera system',
      '18MP Center Stage front camera',
      'Up to 30 hours video playback',
    ],
    specs: [
      { label: 'Chip', value: 'A19 — 6-core CPU, 5-core GPU with Neural Accelerators, 16-core Neural Engine' },
      { label: 'Display', value: '6.3-inch Super Retina XDR OLED, 2622×1206 at 460 ppi, ProMotion up to 120Hz, Always-On, Dynamic Island' },
      { label: 'Rear cameras', value: '48MP Dual Fusion system — 48MP Fusion Main (26mm), 48MP Fusion Ultra Wide (13mm), 2x optical-quality Telephoto' },
      { label: 'Front camera', value: '18MP Center Stage camera, ƒ/1.9, autofocus' },
      { label: 'Battery', value: 'Up to 30 hours video playback; fast charge up to 50% in 20 minutes with a 40W adapter or higher' },
      { label: 'Storage', value: '256GB or 512GB' },
      { label: 'Materials', value: 'Aluminium design, Ceramic Shield 2 front, colour-infused glass back' },
      { label: 'Water resistance', value: 'IP68 (maximum depth of 6 metres for up to 30 minutes)' },
      { label: 'Weight', value: '177 grams' },
      { label: 'Connector', value: 'USB-C (USB 2 up to 480Mb/s); MagSafe and Qi2 wireless charging up to 25W' },
    ],
    colours: [
      { name: 'Lavender', hex: '#cfc3e8', image: '/images/iphone-17.webp' },
      { name: 'Sage', hex: '#b7c4ad', image: '/images/iphone-17-sage.webp' },
      { name: 'Mist Blue', hex: '#a7bedd', image: '/images/iphone-17-mist-blue.webp' },
      { name: 'White', hex: '#f2f2f2', image: '/images/iphone-17-white.webp' },
      { name: 'Black', hex: '#3c3c3d', image: '/images/iphone-17-black.webp' },
    ],
    options: [
      { label: '256GB', priceDelta: 0 },
      { label: '512GB', priceDelta: 200 },
    ],
    optionLabel: 'Storage',
    gradient: ['#dcd2f5', '#a68fd6'],
    art: 'iphone',
  },
  {
    id: 'iphone-duo',
    name: 'iPhone Duo',
    category: 'iPhone',
    tagline: 'The largest display of any iPhone. Foldable. Poseable. And durable.',
    price: 1999,
    description:
      'iPhone Duo is the first foldable iPhone. Opened, it is the thinnest iPhone ever, with a 7.6-inch inner display — the largest display of any iPhone — for viewing content, gaming and multitasking. Closed, the 5.4-inch outer display keeps it compact and pocketable, and the grade 5 titanium body with a precision-engineered hinge is built to last.',
    highlights: [
      'A20 Pro chip',
      '7.6-inch foldable inner display — the largest of any iPhone',
      '48MP Dual Fusion camera system',
      'Dual-battery architecture — up to 44 hours video playback on the outer display',
      'Grade 5 titanium body with precision-engineered hinge',
    ],
    specs: [
      { label: 'Chip', value: 'A20 Pro — 6-core CPU, 7-core GPU with Neural Accelerators, dual 16-core Neural Engine' },
      { label: 'Form factor', value: 'Book-style foldable; thinnest iPhone ever when open' },
      { label: 'Inner display', value: '7.6-inch Super Retina XDR OLED folding display, 1878×2670 at 430 ppi, ProMotion up to 120Hz, Always-On, Dynamic Island' },
      { label: 'Outer display', value: '5.4-inch Super Retina XDR OLED, 1398×2034 at 460 ppi, ProMotion up to 120Hz, Always-On' },
      { label: 'Rear cameras', value: '48MP Dual Fusion system — 48MP Fusion Main (26mm), 48MP Fusion Ultra Wide (13mm), 2x optical-quality Telephoto' },
      { label: 'Front cameras', value: '12MP Center Stage camera (outer); under-display FaceTime camera (inner)' },
      { label: 'Battery', value: 'Dual-battery architecture — up to 31 hours video playback on the inner display, up to 44 hours on the outer display; fast charge up to 50% in around 20 minutes' },
      { label: 'Storage', value: '256GB, 512GB, 1TB or 2TB' },
      { label: 'Materials', value: 'Grade 5 titanium, mirror-polished; Ceramic Shield 2 front, Ceramic Shield back; IP68' },
      { label: 'Weight', value: '254 grams' },
      { label: 'Security', value: 'Touch ID fingerprint sensor built into the side button' },
      { label: 'Connector', value: 'USB-C (USB 3 up to 10Gb/s); dual eSIM only; MagSafe and Qi2 up to 25W' },
    ],
    colours: [
      { name: 'Night Sky', hex: '#262a33', image: '/images/iphone-duo.webp' },
      { name: 'Star White', hex: '#f2f2f0', image: '/images/iphone-duo-star-white.webp' },
    ],
    options: [
      { label: '256GB', priceDelta: 0 },
      { label: '512GB', priceDelta: 200 },
      { label: '1TB', priceDelta: 600 },
      { label: '2TB', priceDelta: 1200 },
    ],
    optionLabel: 'Storage',
    gradient: ['#4a5160', '#23272e'],
    art: 'iphone',
    badge: 'New',
  },
  {
    id: 'macbook-pro-14',
    name: 'MacBook Pro 14-inch',
    category: 'Mac',
    tagline: 'A powerful laptop for every kind of pro.',
    price: 1999,
    description:
      'Supercharged by the Apple M6 chip, the 14-inch MacBook Pro brings extraordinary performance and powerful on-device AI capabilities, with up to 24 hours of battery life. It pairs the stunning Liquid Retina XDR display with a 12MP Center Stage camera, a high-fidelity six-speaker sound system and a wide array of ports.',
    highlights: [
      'Apple M6 chip',
      '14.2-inch Liquid Retina XDR display',
      'Up to 24 hours battery life',
      '12MP Center Stage camera',
      'Six-speaker sound system',
    ],
    specs: [
      { label: 'Chip', value: 'Apple M6 — 12-core CPU, 12-core GPU, dual 16-core Neural Engine' },
      { label: 'Memory', value: '16GB unified memory, configurable to 24GB or 32GB' },
      { label: 'Storage', value: '1TB SSD, configurable to 2TB or 4TB' },
      { label: 'Display', value: '14.2-inch Liquid Retina XDR, 3024×1964 at 254 ppi, up to 1,600 nits peak (HDR), ProMotion up to 120Hz' },
      { label: 'Battery', value: '72.4Wh — up to 24 hours video streaming, up to 16 hours wireless web' },
      { label: 'Ports', value: '3× Thunderbolt 4 (USB-C), HDMI, SDXC card slot, MagSafe 3, 3.5mm headphone jack' },
      { label: 'Camera', value: '12MP Center Stage camera with support for Desk View' },
      { label: 'Speakers', value: 'High-fidelity six-speaker sound system with force-cancelling woofers' },
      { label: 'Wireless', value: 'Wi-Fi 7, Bluetooth 6 and Thread (Apple N1 chip)' },
      { label: 'Weight', value: '1.55 kg' },
    ],
    colours: [
      { name: 'Space Black', hex: '#2e2c2e', image: '/images/macbook-pro-14.webp' },
      { name: 'Silver', hex: '#e3e4e6', image: '/images/macbook-pro-14-silver.webp' },
    ],
    options: [
      { label: '16GB memory, 1TB storage', priceDelta: 0 },
      { label: '24GB memory, 1TB storage', priceDelta: 200 },
      { label: '32GB memory, 4TB storage', priceDelta: 2050 },
    ],
    optionLabel: 'Configuration',
    gradient: ['#8e8e93', '#2e2c2e'],
    art: 'macbook',
    badge: 'Pro',
  },
  {
    id: 'macbook-air-13',
    name: 'MacBook Air 13-inch',
    category: 'Mac',
    tagline: 'Strikingly thin and fast.',
    price: 1299,
    description:
      'MacBook Air with M5 brings exceptional performance and expanded AI capabilities to the world\'s most popular laptop, with a faster CPU and a next-generation GPU with a Neural Accelerator in each core. It doubles the starting storage to 512GB, adds Wi-Fi 7 via Apple\'s N1 chip, and still delivers up to 18 hours of battery life in a thin, light, fanless design.',
    highlights: [
      'Apple M5 chip',
      '13.6-inch Liquid Retina display',
      'Up to 18 hours battery life',
      '12MP Center Stage camera',
      'Just 1.23 kg',
    ],
    specs: [
      { label: 'Chip', value: 'Apple M5 — 10-core CPU, 8-core or 10-core GPU, 16-core Neural Engine' },
      { label: 'Memory', value: '16GB unified memory, configurable to 24GB or 32GB' },
      { label: 'Storage', value: '512GB SSD, configurable to 1TB, 2TB or 4TB' },
      { label: 'Display', value: '13.6-inch Liquid Retina, 2560×1664 at 224 ppi, 500 nits, support for 1 billion colours' },
      { label: 'Battery', value: '53.8Wh — up to 18 hours video streaming, up to 15 hours wireless web' },
      { label: 'Ports', value: '2× Thunderbolt 4 (USB-C), MagSafe 3 charging port, 3.5mm headphone jack' },
      { label: 'Camera', value: '12MP Center Stage camera with support for Desk View' },
      { label: 'Speakers', value: 'Four-speaker sound system' },
      { label: 'Wireless', value: 'Wi-Fi 7, Bluetooth 6 and Thread (Apple N1 chip)' },
      { label: 'Weight', value: '1.23 kg' },
    ],
    colours: [
      { name: 'Sky Blue', hex: '#a7c1d9', image: '/images/macbook-air-13.webp' },
      { name: 'Midnight', hex: '#2e3641', image: '/images/macbook-air-13-midnight.webp' },
      { name: 'Starlight', hex: '#f0e4d3', image: '/images/macbook-air-13-starlight.webp' },
      { name: 'Silver', hex: '#e3e4e6', image: '/images/macbook-air-13-silver.webp' },
    ],
    options: [
      { label: '16GB memory, 512GB storage', priceDelta: 0 },
      { label: '16GB memory, 1TB storage, 10-core GPU', priceDelta: 300 },
      { label: '24GB memory, 1TB storage, 10-core GPU', priceDelta: 500 },
    ],
    optionLabel: 'Configuration',
    gradient: ['#cfdff0', '#7ea6cc'],
    art: 'macbook',
  },
  {
    id: 'ipad-pro',
    name: 'iPad Pro',
    category: 'iPad',
    tagline: 'Impossibly thin. Impossibly powerful.',
    price: 1199,
    description:
      'iPad Pro with M5 is the ultimate iPad experience. The 11-inch model pairs an Ultra Retina XDR tandem OLED display with a body just 5.3mm thin and 444 grams light, and it supports Apple Pencil Pro for creative and productivity workflows.',
    highlights: [
      'Apple M5 chip',
      'Ultra Retina XDR tandem OLED display',
      'Just 5.3 mm thin',
      'Supports Apple Pencil Pro',
      'Fast charge — up to 50% in around 30 minutes',
    ],
    specs: [
      { label: 'Chip', value: 'Apple M5 — up to 10-core CPU, 10-core GPU, 16-core Neural Engine' },
      { label: 'Display', value: '11-inch Ultra Retina XDR, Tandem OLED, 2420×1668 at 264 ppi, ProMotion 10Hz to 120Hz' },
      { label: 'Storage', value: '256GB, 512GB, 1TB or 2TB' },
      { label: 'Rear camera', value: '12MP Wide camera, ƒ/1.8, Smart HDR 4, 4K video up to 60 fps' },
      { label: 'Front camera', value: 'Landscape 12MP Center Stage camera' },
      { label: 'Battery', value: 'Up to 10 hours surfing the web on Wi-Fi or watching video' },
      { label: 'Thickness', value: '5.3 mm' },
      { label: 'Weight', value: '444 grams (Wi-Fi)' },
      { label: 'Connector', value: 'Thunderbolt / USB 4 port (up to 40Gb/s)' },
      { label: 'Pencil support', value: 'Apple Pencil Pro and Apple Pencil (USB-C), with Apple Pencil hover' },
    ],
    colours: [
      { name: 'Space Black', hex: '#2e2c2e', image: '/images/ipad-pro.webp' },
      { name: 'Silver', hex: '#e3e4e6', image: '/images/ipad-pro-silver.webp' },
    ],
    options: [
      { label: '256GB', priceDelta: 0 },
      { label: '512GB', priceDelta: 200 },
      { label: '1TB', priceDelta: 600 },
    ],
    optionLabel: 'Storage',
    gradient: ['#b8b8bd', '#434345'],
    art: 'ipad',
  },
  {
    id: 'apple-watch-11',
    name: 'Apple Watch Series 11',
    category: 'Watch',
    tagline: 'A bigger picture of your health.',
    price: 369,
    description:
      'Apple Watch Series 11 provides a bigger picture of your health, with hypertension notifications, a sleep score and sleep apnoea notifications. It runs the S10 chip behind an Always-On Retina display of up to 2,000 nits, and delivers up to 24 hours of battery life in Apple\'s thinnest watch design at just 9.7mm.',
    highlights: [
      'Hypertension notifications',
      'Sleep score and sleep apnoea notifications',
      'Up to 24 hours battery life',
      'Always-On Retina display — up to 2,000 nits',
      'S10 chip',
    ],
    specs: [
      { label: 'Case sizes', value: '42mm or 46mm, 9.7mm thin' },
      { label: 'Display', value: 'Always-On Retina display with wide-angle OLEDs and LTPO3, up to 2,000 nits peak brightness' },
      { label: 'Chip', value: 'S10 chip with 64-bit dual-core processor, 4-core Neural Engine, 64GB capacity' },
      { label: 'Battery', value: 'Up to 24 hours normal use; up to 38 hours in Low Power Mode; fast charge to 80% in about 30 minutes' },
      { label: 'Health sensors', value: 'ECG app, blood oxygen sensor, electrical and optical heart sensors, temperature sensor, hypertension notifications, sleep apnoea notifications' },
      { label: 'Water resistance', value: '50m (swimproof); IP6X dust resistance' },
      { label: 'Materials', value: 'Aluminium case with Ion-X front glass (2x scratch resistance)' },
      { label: 'Weight', value: 'From 30.3 grams (42mm aluminium, GPS)' },
      { label: 'Connectivity', value: 'GPS, Wi-Fi, Bluetooth 5.3, second-generation Ultra Wideband; 5G and LTE on cellular models' },
    ],
    colours: [
      { name: 'Jet Black', hex: '#1d1d1f', image: '/images/apple-watch-11-jet-black.webp' },
      { name: 'Rose Gold', hex: '#e8c4b8', image: '/images/apple-watch-11.webp' },
      { name: 'Silver', hex: '#e3e4e6', image: '/images/apple-watch-11-silver.webp' },
      { name: 'Space Gray', hex: '#74747a', image: '/images/apple-watch-11-space-gray.webp' },
    ],
    options: [
      { label: '42mm, GPS', priceDelta: 0 },
      { label: '46mm, GPS', priceDelta: 30 },
      { label: '46mm, GPS + Cellular', priceDelta: 100 },
    ],
    optionLabel: 'Case size',
    gradient: ['#f5d0c5', '#d98d7a'],
    art: 'watch',
  },
  {
    id: 'airpods-pro-3',
    name: 'AirPods Pro 3',
    category: 'AirPods',
    tagline: 'The world\'s best in-ear noise cancelling.',
    price: 219,
    description:
      'AirPods Pro 3 deliver the world\'s best in-ear Active Noise Cancellation, removing up to twice the unwanted noise of AirPods Pro 2, with heart rate sensing during workouts and a full hearing health experience — Hearing Test, Hearing Aid and Hearing Protection. Up to 8 hours of listening on a single charge, and up to 24 hours with the charging case.',
    highlights: [
      'Up to 2x more ANC than AirPods Pro 2',
      'Heart rate sensing during workouts',
      'Up to 8 hours listening time, 24 hours with the case',
      'Hearing Test, Hearing Aid and Hearing Protection',
      'IP57 dust, sweat and water resistant',
    ],
    specs: [
      { label: 'Chip', value: 'Apple H2 headphone chip; second-generation Ultra Wideband chip in the charging case' },
      { label: 'Audio', value: 'Custom high-excursion Apple driver and custom high dynamic range amplifier' },
      { label: 'Battery', value: 'Up to 8 hours with ANC on a single charge; up to 24 hours total with the MagSafe Charging Case (USB-C)' },
      { label: 'Connectivity', value: 'Bluetooth 5.3' },
      { label: 'Resistance', value: 'Dust, sweat and water resistant (IP57) — earbuds and case' },
      { label: 'Ear tips', value: 'Silicone ear tips in five sizes: XXS, XS, S, M, L' },
      { label: 'Weight', value: '5.55 grams per earbud; charging case 43.99 grams' },
    ],
    colours: [{ name: 'White', hex: '#f2f2f2', image: '/images/airpods-pro-3.webp' }],
    options: [{ label: 'USB-C Charging Case', priceDelta: 0 }],
    optionLabel: 'Case',
    gradient: ['#ffffff', '#c9c9ce'],
    art: 'airpods',
  },
  {
    id: 'homepod-mini',
    name: 'HomePod mini 2',
    category: 'Home',
    tagline: 'Room-filling sound on its own.',
    price: 149,
    description:
      'HomePod mini 2 fills a room with sound on its own, with a full-range driver and dual passive radiators for deep bass and crisp high frequencies in a 360-degree sound field. It runs an entirely new Siri powered by Apple Intelligence, works as a home hub with Thread networking built in, and senses temperature and humidity.',
    highlights: [
      'Apple S10 chip',
      'Siri AI powered by Apple Intelligence',
      '360-degree audio',
      'Home hub with Thread networking built in',
      'Temperature and humidity sensor',
    ],
    specs: [
      { label: 'Chip', value: 'Apple S10' },
      { label: 'Audio', value: 'Full-range driver and dual passive radiators; custom acoustic waveguide for a 360º sound field; computational audio for real-time tuning' },
      { label: 'Microphones', value: 'Three-microphone design for far-field Siri' },
      { label: 'Sensors', value: 'Temperature and humidity sensing; Sound Recognition for smoke and carbon monoxide alarm sounds' },
      { label: 'Wireless', value: 'Wi-Fi 6E, Bluetooth 6, Thread networking technology, Ultra Wideband chip for device proximity' },
      { label: 'Size', value: '84.3 mm high × 97.9 mm wide' },
      { label: 'Weight', value: '335 grams' },
      { label: 'In the box', value: 'HomePod mini 2, 20W power adapter, documentation' },
    ],
    colours: [
      { name: 'Pink', hex: '#f2c4ce', image: '/images/homepod-mini-pink.webp' },
      { name: 'Green', hex: '#aebd9f', image: '/images/homepod-mini-green.webp' },
      { name: 'Blue', hex: '#3f5f8a', image: '/images/homepod-mini-blue.webp' },
      { name: 'White', hex: '#f2f2f2', image: '/images/homepod-mini-white.webp' },
      { name: 'Midnight', hex: '#2e2c2e', image: '/images/homepod-mini-midnight.webp' },
    ],
    options: [{ label: 'Single', priceDelta: 0 }],
    optionLabel: 'Pack',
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

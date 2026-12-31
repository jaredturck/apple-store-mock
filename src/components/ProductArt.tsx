import type { Product } from '../data/products'

interface Props {
  product: Product
  colourHex: string
  image?: string
  large?: boolean
}

/** Stylised SVG illustration of a product, tinted with the chosen colour. */
export default function ProductArt({ product, colourHex, image, large = false }: Props) {
  const stroke = 'rgba(0,0,0,0.18)'
  const screen = 'rgba(255,255,255,0.35)'

  const art = () => {
    switch (product.art) {
      case 'iphone':
        return (
          <g>
            <rect x="70" y="15" width="60" height="120" rx="14" fill={colourHex} stroke={stroke} strokeWidth="2" />
            <rect x="76" y="24" width="48" height="102" rx="9" fill={screen} />
            <rect x="90" y="19" width="20" height="4" rx="2" fill="rgba(0,0,0,0.25)" />
          </g>
        )
      case 'ipad':
        return (
          <g>
            <rect x="45" y="20" width="110" height="110" rx="12" fill={colourHex} stroke={stroke} strokeWidth="2" />
            <rect x="52" y="27" width="96" height="96" rx="7" fill={screen} />
            <circle cx="100" cy="23.5" r="1.8" fill="rgba(0,0,0,0.3)" />
          </g>
        )
      case 'macbook':
        return (
          <g>
            <rect x="40" y="30" width="120" height="82" rx="7" fill={colourHex} stroke={stroke} strokeWidth="2" />
            <rect x="46" y="36" width="108" height="70" rx="4" fill={screen} />
            <path d="M30 118 L170 118 L180 132 L20 132 Z" fill={colourHex} stroke={stroke} strokeWidth="2" />
            <rect x="88" y="121" width="24" height="4" rx="2" fill="rgba(0,0,0,0.2)" />
          </g>
        )
      case 'watch':
        return (
          <g>
            <rect x="82" y="8" width="36" height="34" rx="8" fill={colourHex} stroke={stroke} strokeWidth="2" />
            <rect x="74" y="38" width="52" height="64" rx="15" fill={colourHex} stroke={stroke} strokeWidth="2" />
            <rect x="80" y="44" width="40" height="52" rx="11" fill={screen} />
            <rect x="82" y="108" width="36" height="34" rx="8" fill={colourHex} stroke={stroke} strokeWidth="2" />
            <rect x="126" y="58" width="5" height="12" rx="2.5" fill="rgba(0,0,0,0.3)" />
          </g>
        )
      case 'airpods':
        return (
          <g fill={colourHex} stroke={stroke} strokeWidth="2">
            <path d="M78 40 a17 17 0 1 1 -12 29 l4 34 a7 7 0 0 0 14 0 l-2 -40 a17 17 0 0 1 -4 -23 Z" />
            <path d="M122 40 a17 17 0 1 0 12 29 l-4 34 a7 7 0 0 1 -14 0 l2 -40 a17 17 0 0 0 4 -23 Z" />
          </g>
        )
      case 'homepod':
        return (
          <g>
            <ellipse cx="100" cy="82" rx="48" ry="46" fill={colourHex} stroke={stroke} strokeWidth="2" />
            <path d="M56 66 a52 40 0 0 1 88 0" fill="none" stroke="rgba(0,0,0,0.12)" strokeWidth="2" />
            <path d="M53 84 a54 40 0 0 1 94 0" fill="none" stroke="rgba(0,0,0,0.12)" strokeWidth="2" />
            <ellipse cx="100" cy="40" rx="17" ry="6" fill="rgba(255,255,255,0.45)" />
          </g>
        )
    }
  }

  if (image) {
    return (
      <img
        src={import.meta.env.BASE_URL + image.replace(/^\//, '')}
        alt={product.name}
        className="w-full h-full object-cover"
      />
    )
  }

  return (
    <div
      className="flex items-center justify-center w-full h-full"
      style={{ background: `linear-gradient(150deg, ${product.gradient[0]}, ${product.gradient[1]})` }}
    >
      <svg viewBox="0 0 200 150" className={large ? 'w-72 h-56' : 'w-48 h-36'} role="img" aria-label={product.name}>
        {art()}
      </svg>
    </div>
  )
}

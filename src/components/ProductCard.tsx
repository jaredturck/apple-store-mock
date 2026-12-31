import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import type { Product } from '../data/products'
import { formatPrice } from '../data/products'
import { productText } from '../data/productText'
import ProductArt from './ProductArt'

interface Props {
  product: Product
  onSelect: (product: Product) => void
}

export default function ProductCard({ product, onSelect }: Props) {
  const { t, i18n } = useTranslation()
  const text = productText(i18n.resolvedLanguage, product.id)
  const [colourIndex, setColourIndex] = useState(0)
  const colour = product.colours[colourIndex]

  return (
    <article className="group text-left bg-white rounded-3xl overflow-hidden shadow-sm flex flex-col">
      <div
        className="relative aspect-[4/3] w-full overflow-hidden"
        style={{ background: `linear-gradient(135deg, ${product.gradient[0]}, ${product.gradient[1]})` }}
      >
        <div className="h-full w-full transition-transform duration-500 ease-out group-hover:scale-105">
          <ProductArt product={product} colourHex={colour.hex} image={colour.image} />
        </div>
        {product.badge && (
          <span className="absolute top-3 right-3 text-[11px] font-semibold uppercase tracking-wide text-[#b64400] bg-white/90 backdrop-blur rounded-full px-2.5 py-1 shadow-sm">
            {product.badge === 'New' ? t('common.new') : product.badge}
          </span>
        )}
        <div className="absolute bottom-3 left-3 flex items-center gap-2.5">
          {product.colours.map((c, i) => (
            <button
              key={c.hex}
              type="button"
              title={text.colours[i]}
              aria-label={t('card.showIn', { name: product.name, colour: text.colours[i] })}
              onClick={() => setColourIndex(i)}
              className={`w-5 h-5 rounded-full border border-black/10 cursor-pointer ${i === colourIndex ? 'ring-2 ring-offset-2 ring-[#0066cc]' : ''}`}
              style={{ backgroundColor: c.hex }}
            />
          ))}
        </div>
      </div>
      <div className="p-5 flex flex-col gap-1.5 grow w-full">
        <div className="flex items-start justify-between gap-2">
          <h3 className="text-[17px] font-semibold text-[#1d1d1f] leading-snug">
            <button type="button" onClick={() => onSelect(product)} className="text-left cursor-pointer">
              {product.name}
            </button>
          </h3>
        </div>
        <p className="text-sm text-[#6e6e73]">{text.tagline}</p>
        <p className="text-[15px] font-medium text-[#1d1d1f]">{t('card.from', { price: formatPrice(product.price) })}</p>
      </div>
    </article>
  )
}

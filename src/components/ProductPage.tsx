import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { formatPrice, type Product } from '../data/products'
import { productText } from '../data/productText'
import ProductArt from './ProductArt'

interface Props {
  product: Product
  onBack: () => void
  onAdd: (product: Product, colourIndex: number, optionIndex: number, unitPrice: number) => void
}

export default function ProductPage({ product, onBack, onAdd }: Props) {
  const { t, i18n } = useTranslation()
  const text = productText(i18n.resolvedLanguage, product.id)
  const [colourIndex, setColourIndex] = useState(0)
  const [optionIndex, setOptionIndex] = useState(0)
  const [added, setAdded] = useState(false)
  const colour = product.colours[colourIndex]
  const price = product.price + product.options[optionIndex].priceDelta

  const handleAdd = () => {
    onAdd(product, colourIndex, optionIndex, price)
    setAdded(true)
    window.setTimeout(() => setAdded(false), 1600)
  }

  return (
    <main className="mx-auto max-w-6xl px-4 pb-24">
      <button onClick={onBack} className="mt-6 text-sm text-[#0066cc] hover:underline">
        {t('product.back')}
      </button>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 mt-6">
        <div className="rounded-3xl overflow-hidden h-96 md:h-[28rem] shadow-sm">
          <ProductArt product={product} colourHex={colour.hex} image={colour.image} large />
        </div>

        <div>
          {product.badge && (
            <p className="text-[#b64400] text-sm font-medium">{product.badge === 'New' ? t('common.new') : product.badge}</p>
          )}
          <h1 className="text-4xl font-semibold tracking-tight mt-1">{product.name}</h1>
          <p className="text-xl text-[#6e6e73] mt-1">{text.tagline}</p>
          <p className="mt-4 leading-relaxed">{text.description}</p>

          <ul className="mt-5 space-y-1.5 text-sm">
            {text.highlights.map((highlight) => (
              <li key={highlight} className="flex gap-2">
                <span className="text-[#0071e3]">&#10003;</span> {highlight}
              </li>
            ))}
          </ul>

          <div className="mt-7">
            <p className="text-sm font-semibold mb-2">
              {t('product.finish')}: <span className="font-normal text-[#6e6e73]">{text.colours[colourIndex]}</span>
            </p>
            <div className="flex gap-2.5">
              {product.colours.map((c, i) => (
                <button
                  key={c.hex}
                  title={text.colours[i]}
                  onClick={() => setColourIndex(i)}
                  className={`w-8 h-8 rounded-full border ${
                    i === colourIndex ? 'ring-2 ring-[#0071e3] ring-offset-2' : 'border-black/15'
                  }`}
                  style={{ backgroundColor: c.hex }}
                />
              ))}
            </div>
          </div>

          <div className="mt-6">
            <p className="text-sm font-semibold mb-2">{text.optionLabel}</p>
            <div className="space-y-2">
              {product.options.map((o, i) => (
                <button
                  key={i}
                  onClick={() => setOptionIndex(i)}
                  className={`w-full flex justify-between items-center rounded-xl border px-4 py-3 text-sm bg-white ${
                    i === optionIndex ? 'border-[#0071e3] ring-1 ring-[#0071e3]' : 'border-[#d2d2d7]'
                  }`}
                >
                  <span>{text.options[i]}</span>
                  <span className="text-[#6e6e73]">
                    {o.priceDelta === 0 ? formatPrice(product.price) : `+ ${formatPrice(o.priceDelta)}`}
                  </span>
                </button>
              ))}
            </div>
          </div>

          <div className="mt-8 flex items-center gap-5">
            <p className="text-2xl font-semibold">{formatPrice(price)}</p>
            <button
              onClick={handleAdd}
              className={`rounded-full px-7 py-2.5 text-sm text-white transition-colors ${
                added ? 'bg-[#34a853]' : 'bg-[#0071e3] hover:bg-[#0077ed]'
              }`}
            >
              {added ? t('product.added') : t('product.addToBasket')}
            </button>
          </div>
          <p className="mt-3 text-xs text-[#6e6e73]">{t('product.deliveryNote')}</p>
        </div>
      </div>

      <section className="mt-14 max-w-3xl">
        <h2 className="text-2xl font-semibold tracking-tight">{t('product.techSpecs')}</h2>
        <dl className="mt-4">
          {text.specs.map((s) => (
            <div key={s.label} className="flex gap-6 py-3 border-b border-[#e8e8ed]">
              <dt className="w-36 shrink-0 text-sm font-semibold">{s.label}</dt>
              <dd className="text-sm text-[#333336] leading-relaxed">{s.value}</dd>
            </div>
          ))}
        </dl>
      </section>
    </main>
  )
}

import { useState } from 'react'
import { formatPrice, type Product } from '../data/products'
import ProductArt from './ProductArt'

interface Props {
  product: Product
  onBack: () => void
  onAdd: (product: Product, colourName: string, colourHex: string, image: string, optionLabel: string, unitPrice: number) => void
}

export default function ProductPage({ product, onBack, onAdd }: Props) {
  const [colour, setColour] = useState(product.colours[0])
  const [option, setOption] = useState(product.options[0])
  const [added, setAdded] = useState(false)
  const price = product.price + option.priceDelta

  const handleAdd = () => {
    onAdd(product, colour.name, colour.hex, colour.image, option.label, price)
    setAdded(true)
    window.setTimeout(() => setAdded(false), 1600)
  }

  return (
    <main className="mx-auto max-w-6xl px-4 pb-24">
      <button onClick={onBack} className="mt-6 text-sm text-[#0066cc] hover:underline">
        &larr; Back to all products
      </button>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 mt-6">
        <div className="rounded-3xl overflow-hidden h-96 md:h-[28rem] shadow-sm">
          <ProductArt product={product} colourHex={colour.hex} image={colour.image} large />
        </div>

        <div>
          {product.badge && <p className="text-[#b64400] text-sm font-medium">{product.badge}</p>}
          <h1 className="text-4xl font-semibold tracking-tight mt-1">{product.name}</h1>
          <p className="text-xl text-[#6e6e73] mt-1">{product.tagline}</p>
          <p className="mt-4 leading-relaxed">{product.description}</p>

          <ul className="mt-5 space-y-1.5 text-sm">
            {product.highlights.map((highlight) => (
              <li key={highlight} className="flex gap-2">
                <span className="text-[#0071e3]">&#10003;</span> {highlight}
              </li>
            ))}
          </ul>

          <div className="mt-7">
            <p className="text-sm font-semibold mb-2">
              Finish: <span className="font-normal text-[#6e6e73]">{colour.name}</span>
            </p>
            <div className="flex gap-2.5">
              {product.colours.map((c) => (
                <button
                  key={c.name}
                  title={c.name}
                  onClick={() => setColour(c)}
                  className={`w-8 h-8 rounded-full border ${
                    colour.name === c.name ? 'ring-2 ring-[#0071e3] ring-offset-2' : 'border-black/15'
                  }`}
                  style={{ backgroundColor: c.hex }}
                />
              ))}
            </div>
          </div>

          <div className="mt-6">
            <p className="text-sm font-semibold mb-2">{product.optionLabel}</p>
            <div className="space-y-2">
              {product.options.map((o) => (
                <button
                  key={o.label}
                  onClick={() => setOption(o)}
                  className={`w-full flex justify-between items-center rounded-xl border px-4 py-3 text-sm bg-white ${
                    option.label === o.label ? 'border-[#0071e3] ring-1 ring-[#0071e3]' : 'border-[#d2d2d7]'
                  }`}
                >
                  <span>{o.label}</span>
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
              {added ? 'Added to Basket' : 'Add to Basket'}
            </button>
          </div>
          <p className="mt-3 text-xs text-[#6e6e73]">Free delivery. This is a mock store — no real orders are placed.</p>
        </div>
      </div>

      <section className="mt-14 max-w-3xl">
        <h2 className="text-2xl font-semibold tracking-tight">Tech Specs</h2>
        <dl className="mt-4">
          {product.specs.map((s) => (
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

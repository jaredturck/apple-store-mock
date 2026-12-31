import { useEffect, useRef, useState, type CSSProperties } from 'react'
import { useTranslation } from 'react-i18next'
import { products, formatPrice, type Product } from '../data/products'
import { productText } from '../data/productText'
import ProductArt from './ProductArt'
import ProductCard from './ProductCard'

interface Props {
  category: string | null
  onCategory: (category: string | null) => void
  onSelect: (product: Product) => void
}

const filters = ['All', 'iPhone', 'Mac', 'iPad', 'Watch', 'AirPods', 'Home']

const byId = (id: string) => products.find((product) => product.id === id)!

function ColourDots({
  product,
  colourIndex,
  onPick,
  dark = false,
}: {
  product: Product
  colourIndex: number
  onPick: (index: number) => void
  dark?: boolean
}) {
  const { t, i18n } = useTranslation()
  const text = productText(i18n.resolvedLanguage, product.id)
  return (
    <div className="flex items-center gap-2.5">
      {product.colours.map((c, i) => (
        <button
          key={c.hex}
          type="button"
          title={text.colours[i]}
          aria-label={t('card.showIn', { name: product.name, colour: text.colours[i] })}
          onClick={() => onPick(i)}
          className={`w-5 h-5 rounded-full cursor-pointer ${
            dark ? 'border border-white/40' : 'border border-black/10'
          } ${i === colourIndex ? (dark ? 'ring-2 ring-offset-2 ring-white' : 'ring-2 ring-offset-2 ring-[#0066cc]') : ''}`}
          style={{ backgroundColor: c.hex }}
        />
      ))}
    </div>
  )
}

function Badge({ product, className }: { product: Product; className: string }) {
  const { t } = useTranslation()
  if (!product.badge) return null
  return (
    <span
      className={`absolute text-[11px] font-semibold uppercase tracking-wide text-[#b64400] bg-white/90 backdrop-blur rounded-full px-2.5 py-1 shadow-sm ${className}`}
    >
      {product.badge === 'New' ? t('common.new') : product.badge}
    </span>
  )
}

function DuoFeature({ product, onSelect }: { product: Product; onSelect: (product: Product) => void }) {
  const { t, i18n } = useTranslation()
  const text = productText(i18n.resolvedLanguage, product.id)
  const [colourIndex, setColourIndex] = useState(0)
  const colour = product.colours[colourIndex]

  return (
    <section className="group relative mt-14 w-full overflow-hidden">
      <div className="absolute inset-0 transition-transform duration-700 ease-out group-hover:scale-105">
        <ProductArt product={product} colourHex={colour.hex} image={colour.image} />
      </div>
      <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/35 to-transparent" />
      <div className="relative mx-auto flex min-h-[520px] max-w-6xl flex-col justify-end px-4 pb-12 md:min-h-[600px]">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-white/70">{t('home.featured')}</p>
        <h2 className="mt-2 text-5xl font-semibold tracking-tight text-white md:text-6xl">
          <button type="button" onClick={() => onSelect(product)} className="text-left cursor-pointer">
            {product.name}
          </button>
        </h2>
        <p className="mt-3 text-xl text-white/90">{text.tagline}</p>
        <p className="mt-2 max-w-xl text-[15px] leading-relaxed text-white/75 line-clamp-2">{text.description}</p>
        <p className="mt-4 text-lg font-medium text-white">{t('card.from', { price: formatPrice(product.price) })}</p>
        <div className="mt-5 flex flex-wrap items-center gap-5">
          <button
            type="button"
            onClick={() => onSelect(product)}
            className="rounded-full bg-[#0071e3] px-5 py-2.5 text-[15px] text-white transition-colors hover:bg-[#0077ed] cursor-pointer"
          >
            {t('home.learnMore')}
          </button>
          <ColourDots product={product} colourIndex={colourIndex} onPick={setColourIndex} dark />
        </div>
      </div>
    </section>
  )
}

function DeckCard({
  product,
  onSelect,
  style,
  isFront,
  onAdvance,
}: {
  product: Product
  onSelect: (product: Product) => void
  style: CSSProperties
  isFront: boolean
  onAdvance: () => void
}) {
  const { t, i18n } = useTranslation()
  const text = productText(i18n.resolvedLanguage, product.id)
  const [colourIndex, setColourIndex] = useState(0)
  const colour = product.colours[colourIndex]

  return (
    <article style={style} onClick={!isFront ? onAdvance : undefined} className={`absolute inset-0 ${!isFront ? 'cursor-pointer' : ''}`}>
      <div
        className={`grid h-full overflow-hidden rounded-[2rem] bg-white shadow-xl md:grid-cols-2 ${!isFront ? 'pointer-events-none select-none' : ''}`}
      >
        <div
          className="group relative h-60 overflow-hidden md:h-full"
          style={{ background: `linear-gradient(135deg, ${product.gradient[0]}, ${product.gradient[1]})` }}
        >
          <div className="absolute inset-0 transition-transform duration-500 ease-out group-hover:scale-105">
            <ProductArt product={product} colourHex={colour.hex} image={colour.image} />
          </div>
          <Badge product={product} className="top-4 right-4" />
          <div className="absolute bottom-4 left-4">
            <ColourDots product={product} colourIndex={colourIndex} onPick={setColourIndex} />
          </div>
        </div>
        <div key={isFront ? 'front' : 'back'} className={`flex flex-col justify-center gap-3 p-8 md:p-12 ${isFront ? 'animate-[fade-in_0.5s_ease-out]' : ''}`}>
          <h3 className="text-4xl font-semibold tracking-tight text-[#1d1d1f] md:text-5xl">
            <button type="button" onClick={() => onSelect(product)} className="text-left cursor-pointer">
              {product.name}
            </button>
          </h3>
          <p className="text-xl text-[#424245]">{text.tagline}</p>
          <p className="text-[15px] leading-relaxed text-[#6e6e73] line-clamp-3">{text.description}</p>
          <p className="text-lg font-medium text-[#1d1d1f]">{t('card.from', { price: formatPrice(product.price) })}</p>
          <div className="mt-2">
            <button
              type="button"
              onClick={() => onSelect(product)}
              className="rounded-full bg-[#0071e3] px-5 py-2.5 text-[15px] text-white transition-colors hover:bg-[#0077ed] cursor-pointer"
            >
              {t('home.learnMore')}
            </button>
          </div>
        </div>
      </div>
    </article>
  )
}

type DeckPhase = 'idle' | 'shrink' | 'slide' | 'swap'

const deckSlow = 'transform 0.45s cubic-bezier(0.22, 1, 0.36, 1)'
const deckQuick = 'transform 0.3s ease-out'

function deckTransform(x: number | string, y: number, rotate: number, scale: number): string {
  const tx = typeof x === 'number' ? `${x}px` : x
  return `translateX(${tx}) translateY(${y}px) rotate(${rotate}deg) scale(${scale})`
}

function IPhoneDeck({ onSelect }: { onSelect: (product: Product) => void }) {
  const items = [byId('iphone-17-pro'), byId('iphone-17')]
  const [order, setOrder] = useState<number[]>([0, 1])
  const [phase, setPhase] = useState<DeckPhase>('idle')
  const [direction, setDirection] = useState<1 | -1>(1)
  const [paused, setPaused] = useState(false)
  const busy = useRef(false)

  const advance = (dir: 1 | -1) => {
    if (busy.current) return
    busy.current = true
    setDirection(dir)
    setPhase('shrink')
    window.setTimeout(() => setPhase('slide'), 330)
    window.setTimeout(() => setPhase('swap'), 800)
    window.setTimeout(() => {
      setOrder(([first, second]) => [second, first])
      setPhase('idle')
      busy.current = false
    }, 1270)
  }

  useEffect(() => {
    if (paused) return
    const id = window.setInterval(() => advance(1), 6000)
    return () => window.clearInterval(id)
  })

  const styleFor = (itemIndex: number): CSSProperties => {
    const isLeaving = order[0] === itemIndex
    switch (phase) {
      case 'shrink':
        return isLeaving
          ? { transform: deckTransform(0, 0, 0, 0.86), zIndex: 2, transition: deckQuick }
          : { transform: deckTransform(0, 26, 2.5, 0.82), zIndex: 1, transition: deckQuick }
      case 'slide':
        return isLeaving
          ? { transform: deckTransform(`${58 * direction}%`, 0, 0, 0.86), zIndex: 2, transition: deckSlow }
          : { transform: deckTransform(0, 26, 2.5, 0.82), zIndex: 1, transition: deckSlow }
      case 'swap':
        return isLeaving
          ? { transform: deckTransform(0, 26, 2.5, 0.95), zIndex: 1, transition: deckSlow }
          : { transform: deckTransform(0, 0, 0, 1), zIndex: 3, transition: deckSlow }
      default:
        return isLeaving
          ? { transform: deckTransform(0, 0, 0, 1), zIndex: 2, transition: deckSlow }
          : { transform: deckTransform(0, 26, 2.5, 0.95), zIndex: 1, transition: deckSlow }
    }
  }

  return (
    <div
      className="relative h-[680px] sm:h-[600px] md:h-[520px]"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {items.map((product, i) => (
        <DeckCard key={product.id} product={product} onSelect={onSelect} style={styleFor(i)} isFront={phase === 'idle' && order[0] === i} onAdvance={() => advance(1)} />
      ))}
      <button
        type="button"
        aria-label="Next"
        onClick={() => advance(1)}
        className="absolute -right-2 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-white text-xl text-[#1d1d1f] shadow-lg transition-transform hover:scale-110 md:-right-5"
      >
        ›
      </button>
      <button
        type="button"
        aria-label="Previous"
        onClick={() => advance(-1)}
        className="absolute -left-2 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-white text-xl text-[#1d1d1f] shadow-lg transition-transform hover:scale-110 md:-left-5"
      >
        ‹
      </button>
    </div>
  )
}

function SplitPanel({
  product,
  onSelect,
  expanded,
  onEnter,
}: {
  product: Product
  onSelect: (product: Product) => void
  expanded: boolean
  onEnter: () => void
}) {
  const { t, i18n } = useTranslation()
  const text = productText(i18n.resolvedLanguage, product.id)
  const [colourIndex, setColourIndex] = useState(0)
  const colour = product.colours[colourIndex]

  return (
    <article
      onMouseEnter={onEnter}
      onClick={onEnter}
      style={{ flexGrow: expanded ? 2.7 : 1, flexBasis: 0 }}
      className={`group relative overflow-hidden rounded-[2rem] transition-all duration-700 ease-out ${
        expanded ? 'min-h-[430px] md:min-h-0' : 'min-h-[240px] md:min-h-0'
      }`}
    >
      <div
        className="absolute inset-0"
        style={{ background: `linear-gradient(135deg, ${product.gradient[0]}, ${product.gradient[1]})` }}
      />
      <div className={`absolute inset-0 transition-transform duration-700 ease-out ${expanded ? 'scale-105' : ''}`}>
        <ProductArt product={product} colourHex={colour.hex} image={colour.image} />
      </div>
      <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/10 to-transparent" />
      <Badge product={product} className="top-4 right-4" />
      <div className="absolute inset-x-0 bottom-0 p-7 text-white">
        <h3 className="text-2xl font-semibold tracking-tight md:text-3xl">
          <button type="button" onClick={() => onSelect(product)} className="text-left cursor-pointer">
            {product.name}
          </button>
        </h3>
        <p className="mt-1 text-white/80">{text.tagline}</p>
        {expanded && (
          <div className="animate-[fade-in_0.45s_ease-out]">
            <p className="mt-3 max-w-md text-[15px] leading-relaxed text-white/75 line-clamp-2">{text.description}</p>
            <p className="mt-3 text-lg font-medium">{t('card.from', { price: formatPrice(product.price) })}</p>
            <div className="mt-4 flex flex-wrap items-center gap-5">
              <button
                type="button"
                onClick={() => onSelect(product)}
                className="rounded-full bg-white px-5 py-2.5 text-[15px] font-medium text-[#1d1d1f] transition-transform hover:scale-105 cursor-pointer"
              >
                {t('home.learnMore')}
              </button>
              <ColourDots product={product} colourIndex={colourIndex} onPick={setColourIndex} dark />
            </div>
          </div>
        )}
      </div>
    </article>
  )
}

function MacSplit({ onSelect }: { onSelect: (product: Product) => void }) {
  const macs = [byId('macbook-pro-14'), byId('macbook-air-13')]
  const [active, setActive] = useState(0)

  return (
    <div className="flex flex-col gap-3 md:h-[500px] md:flex-row" onMouseLeave={() => setActive(0)}>
      {macs.map((product, i) => (
        <SplitPanel key={product.id} product={product} onSelect={onSelect} expanded={active === i} onEnter={() => setActive(i)} />
      ))}
    </div>
  )
}

function FeatureRow({
  product,
  onSelect,
  flip = false,
}: {
  product: Product
  onSelect: (product: Product) => void
  flip?: boolean
}) {
  const { t, i18n } = useTranslation()
  const text = productText(i18n.resolvedLanguage, product.id)
  const [colourIndex, setColourIndex] = useState(0)
  const colour = product.colours[colourIndex]

  return (
    <article className="group grid overflow-hidden rounded-[2rem] bg-white shadow-sm md:grid-cols-2">
      <div
        className={`relative min-h-[280px] overflow-hidden ${flip ? 'md:order-2' : ''}`}
        style={{ background: `linear-gradient(135deg, ${product.gradient[0]}, ${product.gradient[1]})` }}
      >
        <div className="absolute inset-0 transition-transform duration-500 ease-out group-hover:scale-105">
          <ProductArt product={product} colourHex={colour.hex} image={colour.image} />
        </div>
        <Badge product={product} className="top-4 right-4" />
        <div className="absolute bottom-4 left-4">
          <ColourDots product={product} colourIndex={colourIndex} onPick={setColourIndex} />
        </div>
      </div>
      <div className="flex flex-col justify-center gap-3 p-8 md:p-12">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#6e6e73]">{t(`categories.${product.category}`)}</p>
        <h3 className="text-3xl font-semibold tracking-tight text-[#1d1d1f] md:text-4xl">
          <button type="button" onClick={() => onSelect(product)} className="text-left cursor-pointer">
            {product.name}
          </button>
        </h3>
        <p className="text-lg text-[#424245]">{text.tagline}</p>
        <p className="text-[15px] leading-relaxed text-[#6e6e73] line-clamp-3">{text.description}</p>
        <p className="text-lg font-medium text-[#1d1d1f]">{t('card.from', { price: formatPrice(product.price) })}</p>
        <div className="mt-2">
          <button
            type="button"
            onClick={() => onSelect(product)}
            className="rounded-full bg-[#0071e3] px-5 py-2.5 text-[15px] text-white transition-colors hover:bg-[#0077ed] cursor-pointer"
          >
            {t('home.learnMore')}
          </button>
        </div>
      </div>
    </article>
  )
}

function AccessoryPanel({ product, onSelect }: { product: Product; onSelect: (product: Product) => void }) {
  const { t, i18n } = useTranslation()
  const text = productText(i18n.resolvedLanguage, product.id)
  const [colourIndex, setColourIndex] = useState(0)
  const colour = product.colours[colourIndex]

  return (
    <article className="group flex flex-col overflow-hidden rounded-[2rem] bg-[#1d1d1f]">
      <div
        className="relative aspect-[4/3] w-full overflow-hidden"
        style={{ background: `linear-gradient(135deg, ${product.gradient[0]}, ${product.gradient[1]})` }}
      >
        <div className="h-full w-full transition-transform duration-500 ease-out group-hover:scale-105">
          <ProductArt product={product} colourHex={colour.hex} image={colour.image} />
        </div>
        <Badge product={product} className="top-4 right-4" />
        <div className="absolute bottom-4 left-4">
          <ColourDots product={product} colourIndex={colourIndex} onPick={setColourIndex} />
        </div>
      </div>
      <div className="flex grow flex-col gap-1.5 p-6">
        <h3 className="text-xl font-semibold text-white">
          <button type="button" onClick={() => onSelect(product)} className="text-left cursor-pointer">
            {product.name}
          </button>
        </h3>
        <p className="text-sm text-white/60">{text.tagline}</p>
        <p className="text-[15px] font-medium text-white">{t('card.from', { price: formatPrice(product.price) })}</p>
      </div>
    </article>
  )
}

function ChapterHeadline({ children }: { children: string }) {
  return <h2 className="mb-8 text-4xl font-semibold tracking-tight text-[#1d1d1f] md:text-5xl">{children}</h2>
}

export default function HomePage({ category, onCategory, onSelect }: Props) {
  const { t } = useTranslation()
  const [query, setQuery] = useState('')
  const browsing = !category && query.trim() === ''
  const visible = products.filter((product) => {
    const matchesCategory = !category || product.category === category
    const matchesQuery = product.name.toLowerCase().includes(query.toLowerCase())
    return matchesCategory && matchesQuery
  })

  return (
    <main className="pb-24">
      <section className="relative w-full overflow-hidden">
        <img
          src={`${import.meta.env.BASE_URL}images/hero.webp`}
          alt=""
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-white/80 via-white/40 to-transparent" />
        <div className="relative mx-auto flex h-[420px] max-w-6xl flex-col justify-center px-4 md:h-[520px]">
          <h1 className="text-4xl font-semibold tracking-tight md:text-6xl">{t('hero.titleLine1')}</h1>
          <h1 className="text-4xl font-semibold tracking-tight text-[#6e6e73] md:text-6xl">{t('hero.titleLine2')}</h1>
          <p className="mt-4 max-w-md text-[#424245]">{t('hero.subtitle')}</p>
        </div>
      </section>

      <div className="relative z-10 mx-auto -mt-7 max-w-6xl px-4">
        <div className="relative mx-auto max-w-2xl">
          <svg
            className="pointer-events-none absolute left-5 top-1/2 h-5 w-5 -translate-y-1/2 text-[#86868b]"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <circle cx="11" cy="11" r="7" />
            <line x1="21" y1="21" x2="16.5" y2="16.5" />
          </svg>
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder={t('search.placeholder')}
            className="w-full rounded-full border border-[#d2d2d7] bg-white py-3.5 pl-12 pr-5 text-base shadow-lg outline-none focus:border-[#0071e3]"
          />
        </div>
      </div>

      <div className="mx-auto max-w-6xl px-4">
        <div className="flex flex-wrap gap-2 justify-center mb-8 mt-10">
          {filters.map((filter) => {
            const active = (filter === 'All' && !category) || filter === category
            return (
              <button
                key={filter}
                onClick={() => onCategory(filter === 'All' ? null : filter)}
                className={`px-4 py-1.5 rounded-full text-sm transition-colors ${
                  active ? 'bg-[#1d1d1f] text-white' : 'bg-white text-[#1d1d1f] border border-[#d2d2d7] hover:border-[#86868b]'
                }`}
              >
                {t(`categories.${filter}`)}
              </button>
            )
          })}
        </div>
      </div>

      {browsing ? (
        <>
          <DuoFeature product={byId('iphone-duo')} onSelect={onSelect} />

          <section className="mx-auto max-w-6xl px-4 mt-24">
            <ChapterHeadline>{`${t('categories.iPhone')}.`}</ChapterHeadline>
            <IPhoneDeck onSelect={onSelect} />
          </section>

          <section className="mx-auto max-w-6xl px-4 mt-24">
            <ChapterHeadline>{`${t('categories.Mac')}.`}</ChapterHeadline>
            <MacSplit onSelect={onSelect} />
          </section>

          <section className="mx-auto max-w-6xl px-4 mt-24">
            <ChapterHeadline>{`${t('categories.iPad')}.`}</ChapterHeadline>
            <FeatureRow product={byId('ipad-pro')} onSelect={onSelect} />
          </section>

          <section className="mt-24 bg-[#161617] py-16">
            <div className="mx-auto max-w-6xl px-4">
              <h2 className="mb-10 text-4xl font-semibold tracking-tight text-white md:text-5xl">{`${t('home.accessories')}.`}</h2>
              <div className="grid gap-6 md:grid-cols-3">
                <AccessoryPanel product={byId('apple-watch-11')} onSelect={onSelect} />
                <AccessoryPanel product={byId('airpods-pro-3')} onSelect={onSelect} />
                <AccessoryPanel product={byId('homepod-mini')} onSelect={onSelect} />
              </div>
            </div>
          </section>
        </>
      ) : (
        <div className="mx-auto max-w-6xl px-4">
          {visible.length === 0 ? (
            <p className="text-center text-[#6e6e73] py-16">{t('home.noResults')}</p>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {visible.map((product) => (
                <ProductCard key={product.id} product={product} onSelect={onSelect} />
              ))}
            </div>
          )}
        </div>
      )}
    </main>
  )
}

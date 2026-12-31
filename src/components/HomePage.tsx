import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { products, type Product } from '../data/products'
import ProductCard from './ProductCard'

interface Props {
  category: string | null
  onCategory: (category: string | null) => void
  onSelect: (product: Product) => void
}

const filters = ['All', 'iPhone', 'Mac', 'iPad', 'Watch', 'AirPods', 'Home']

export default function HomePage({ category, onCategory, onSelect }: Props) {
  const { t } = useTranslation()
  const [query, setQuery] = useState('')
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
    </main>
  )
}

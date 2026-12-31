import { useState } from 'react'
import { products, type Product } from '../data/products'
import ProductCard from './ProductCard'

interface Props {
  category: string | null
  onCategory: (category: string | null) => void
  onSelect: (product: Product) => void
}

const filters = ['All', 'iPhone', 'Mac', 'iPad', 'Watch', 'AirPods', 'Home']

export default function HomePage({ category, onCategory, onSelect }: Props) {
  const [query, setQuery] = useState('')
  const visible = products.filter((product) => {
    const matchesCategory = !category || product.category === category
    const matchesQuery = product.name.toLowerCase().includes(query.toLowerCase())
    return matchesCategory && matchesQuery
  })

  return (
    <main className="mx-auto max-w-6xl px-4 pb-24">
      <section className="text-center pt-14 pb-10">
        <h1 className="text-5xl font-semibold tracking-tight">Store. The best way to buy the</h1>
        <h1 className="text-5xl font-semibold tracking-tight text-[#6e6e73]">products you love.</h1>
        <p className="mt-4 text-[#6e6e73]">A mock storefront built with React, Tailwind and TypeScript. Nothing here is really for sale.</p>
        <input
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search products"
          className="mt-6 w-full max-w-md rounded-full border border-[#d2d2d7] bg-white px-5 py-2.5 text-sm outline-none focus:border-[#0071e3]"
        />
      </section>

      <div className="flex flex-wrap gap-2 justify-center mb-8">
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
              {filter}
            </button>
          )
        })}
      </div>

      {visible.length === 0 ? (
        <p className="text-center text-[#6e6e73] py-16">No products match your search.</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {visible.map((product) => (
            <ProductCard key={product.id} product={product} onSelect={onSelect} />
          ))}
        </div>
      )}
    </main>
  )
}

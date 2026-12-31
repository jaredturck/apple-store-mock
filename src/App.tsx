import { useMemo, useState } from 'react'
import Header from './components/Header'
import HomePage from './components/HomePage'
import ProductPage from './components/ProductPage'
import BasketDrawer from './components/BasketDrawer'
import Footer from './components/Footer'
import type { Product } from './data/products'
import { cartCount, type CartItem } from './data/cart'

export default function App() {
  const [selected, setSelected] = useState<Product | null>(null)
  const [category, setCategory] = useState<string | null>(null)
  const [basket, setBasket] = useState<CartItem[]>([])
  const [basketOpen, setBasketOpen] = useState(false)

  const count = useMemo(() => cartCount(basket), [basket])

  const goHome = (nextCategory: string | null) => {
    setSelected(null)
    setCategory(nextCategory)
    window.scrollTo({ top: 0 })
  }

  const addToBasket = (product: Product, colourIndex: number, optionIndex: number, unitPrice: number) => {
    const key = `${product.id}|${colourIndex}|${optionIndex}`
    const colour = product.colours[colourIndex]
    setBasket((items) => {
      const existing = items.find((item) => item.key === key)
      if (existing) {
        return items.map((item) => (item.key === key ? { ...item, quantity: item.quantity + 1 } : item))
      }
      return [...items, { key, product, colourIndex, optionIndex, colourHex: colour.hex, image: colour.image, unitPrice, quantity: 1 }]
    })
  }

  const setQuantity = (key: string, quantity: number) => {
    setBasket((items) =>
      quantity <= 0 ? items.filter((item) => item.key !== key) : items.map((item) => (item.key === key ? { ...item, quantity } : item)),
    )
  }

  const removeItem = (key: string) => setBasket((items) => items.filter((item) => item.key !== key))

  return (
    <div className="min-h-screen flex flex-col">
      <Header
        basketCount={count}
        onHome={() => goHome(null)}
        onBasket={() => setBasketOpen(true)}
        onCategory={(c) => goHome(c)}
      />
      <div className="flex-1">
        {selected ? (
          <ProductPage product={selected} onBack={() => setSelected(null)} onAdd={addToBasket} />
        ) : (
          <HomePage category={category} onCategory={setCategory} onSelect={setSelected} />
        )}
      </div>
      <Footer onCategory={(c) => goHome(c)} />
      <BasketDrawer
        open={basketOpen}
        items={basket}
        onClose={() => setBasketOpen(false)}
        onQuantity={setQuantity}
        onRemove={removeItem}
        onClear={() => setBasket([])}
      />
    </div>
  )
}

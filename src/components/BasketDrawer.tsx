import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { formatPrice } from '../data/products'
import { cartTotal, type CartItem } from '../data/cart'
import { productText } from '../data/productText'
import ProductArt from './ProductArt'

interface Props {
  open: boolean
  items: CartItem[]
  onClose: () => void
  onQuantity: (key: string, quantity: number) => void
  onRemove: (key: string) => void
  onClear: () => void
}

export default function BasketDrawer({ open, items, onClose, onQuantity, onRemove, onClear }: Props) {
  const { t, i18n } = useTranslation()
  const [ordered, setOrdered] = useState(false)
  if (!open) return null

  const handleCheckout = () => {
    setOrdered(true)
    window.setTimeout(() => {
      onClear()
      setOrdered(false)
      onClose()
    }, 1800)
  }

  return (
    <div className="fixed inset-0 z-50">
      <div className="absolute inset-0 bg-black/40" onClick={onClose} />
      <aside className="absolute right-0 top-0 h-full w-full max-w-md bg-white shadow-2xl flex flex-col">
        <div className="flex items-center justify-between px-6 py-4 border-b border-[#d2d2d7]">
          <h2 className="text-xl font-semibold">{t('basket.title')}</h2>
          <button onClick={onClose} className="text-2xl leading-none text-[#6e6e73] hover:text-black" aria-label={t('basket.close')}>
            &times;
          </button>
        </div>

        {ordered ? (
          <div className="flex-1 flex flex-col items-center justify-center px-8 text-center">
            <p className="text-4xl mb-3">&#10003;</p>
            <p className="text-lg font-semibold">{t('basket.orderPlaced')}</p>
            <p className="text-sm text-[#6e6e73] mt-1">{t('basket.orderPlacedNote')}</p>
          </div>
        ) : items.length === 0 ? (
          <div className="flex-1 flex flex-col items-center justify-center px-8 text-center">
            <p className="text-lg font-semibold">{t('basket.empty')}</p>
            <p className="text-sm text-[#6e6e73] mt-1">{t('basket.emptyNote')}</p>
          </div>
        ) : (
          <>
            <div className="flex-1 overflow-y-auto px-6 py-4 space-y-4">
              {items.map((item) => {
                const text = productText(i18n.resolvedLanguage, item.product.id)
                return (
                  <div key={item.key} className="flex gap-4">
                    <div className="w-20 h-16 rounded-xl overflow-hidden shrink-0">
                      <ProductArt product={item.product} colourHex={item.colourHex} image={item.image} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-sm">{item.product.name}</p>
                      <p className="text-xs text-[#6e6e73]">
                        {text.colours[item.colourIndex]} · {text.options[item.optionIndex]}
                      </p>
                      <div className="flex items-center gap-3 mt-1.5">
                        <div className="flex items-center border border-[#d2d2d7] rounded-full text-sm">
                          <button className="px-2.5 py-0.5" onClick={() => onQuantity(item.key, item.quantity - 1)} aria-label={t('basket.decrease')}>
                            −
                          </button>
                          <span className="w-6 text-center">{item.quantity}</span>
                          <button className="px-2.5 py-0.5" onClick={() => onQuantity(item.key, item.quantity + 1)} aria-label={t('basket.increase')}>
                            +
                          </button>
                        </div>
                        <button onClick={() => onRemove(item.key)} className="text-xs text-[#0066cc] hover:underline">
                          {t('basket.remove')}
                        </button>
                      </div>
                    </div>
                    <p className="text-sm font-medium">{formatPrice(item.unitPrice * item.quantity)}</p>
                  </div>
                )
              })}
            </div>
            <div className="border-t border-[#d2d2d7] px-6 py-5">
              <div className="flex justify-between text-base mb-1">
                <span>{t('basket.subtotal')}</span>
                <span className="font-semibold">{formatPrice(cartTotal(items))}</span>
              </div>
              <p className="text-xs text-[#6e6e73] mb-4">{t('basket.deliveryFree')}</p>
              <button onClick={handleCheckout} className="w-full bg-[#0071e3] hover:bg-[#0077ed] text-white rounded-full py-3 text-sm font-medium">
                {t('basket.checkout')}
              </button>
            </div>
          </>
        )}
      </aside>
    </div>
  )
}

import { useTranslation } from 'react-i18next'

interface Props {
  basketCount: number
  onHome: () => void
  onBasket: () => void
  onCategory: (category: string) => void
}

const categories = ['iPhone', 'Mac', 'iPad', 'Watch', 'AirPods', 'Home']

export default function Header({ basketCount, onHome, onBasket, onCategory }: Props) {
  const { t } = useTranslation()

  return (
    <header className="sticky top-0 z-40 bg-[#161617]/90 backdrop-blur-md text-[#f5f5f7]">
      <div className="mx-auto max-w-6xl px-4 h-12 flex items-center justify-between text-xs">
        <button onClick={onHome} className="text-base font-semibold tracking-tight hover:text-white" aria-label="Home">
          {t('header.store')}
        </button>
        <nav className="hidden md:flex items-center gap-7 text-[#e8e8ed]">
          {categories.map((category) => (
            <button key={category} onClick={() => onCategory(category)} className="hover:text-white">
              {t(`categories.${category}`)}
            </button>
          ))}
        </nav>
        <button onClick={onBasket} className="relative hover:text-white" aria-label={t('header.openBasket')}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
            <path d="M6 7h15l-1.5 9h-12z" />
            <path d="M6 7L5 3H2" />
            <circle cx="9" cy="20" r="1.4" />
            <circle cx="17" cy="20" r="1.4" />
          </svg>
          {basketCount > 0 && (
            <span className="absolute -top-2 -right-2 bg-[#0071e3] text-white text-[10px] leading-none rounded-full px-1.5 py-0.5">
              {basketCount}
            </span>
          )}
        </button>
      </div>
    </header>
  )
}

import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import LanguageModal from './LanguageModal'

interface Props {
  onCategory: (category: string | null) => void
}

const shopLinks = ['iPhone', 'Mac', 'iPad', 'Watch', 'AirPods', 'Home']

export default function Footer({ onCategory }: Props) {
  const { t } = useTranslation()
  const [languageOpen, setLanguageOpen] = useState(false)

  return (
    <footer className="border-t border-[#d2d2d7] bg-[#f5f5f7] text-xs text-[#6e6e73]">
      <div className="mx-auto max-w-6xl px-4">
        <div className="space-y-2 border-b border-[#d2d2d7] py-4">
          <p>{t('footer.pricesNote')}</p>
          <p>{t('footer.specsNote')}</p>
        </div>

        <div className="grid grid-cols-2 gap-6 py-6 md:grid-cols-4">
          <div>
            <h3 className="mb-2 font-semibold text-[#1d1d1f]">{t('footer.shop')}</h3>
            <ul className="space-y-1.5">
              {shopLinks.map((link) => (
                <li key={link}>
                  <button onClick={() => onCategory(link)} className="hover:underline">
                    {t(`categories.${link}`)}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-2 font-semibold text-[#1d1d1f]">{t('footer.project')}</h3>
            <ul className="space-y-1.5">
              <li>
                <a href="https://jaredturck.github.io/apple-store-mock/" target="_blank" rel="noreferrer" className="hover:underline">
                  {t('footer.liveSite')}
                </a>
              </li>
              <li>
                <a href="https://github.com/jaredturck/apple-store-mock" target="_blank" rel="noreferrer" className="hover:underline">
                  {t('footer.source')}
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="mb-2 font-semibold text-[#1d1d1f]">{t('footer.builtWith')}</h3>
            <ul className="space-y-1.5">
              <li>React</li>
              <li>TypeScript</li>
              <li>Tailwind CSS</li>
              <li>Vite</li>
            </ul>
          </div>

          <div>
            <h3 className="mb-2 font-semibold text-[#1d1d1f]">{t('footer.goodToKnow')}</h3>
            <ul className="space-y-1.5">
              <li>{t('footer.noCheckout')}</li>
              <li>{t('footer.aiPhotos')}</li>
              <li>{t('footer.madeBy')}</li>
            </ul>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#d2d2d7] py-4">
          <p>{t('footer.copyright')}</p>
          <button onClick={() => setLanguageOpen(true)} className="hover:underline">
            {t('footer.country')}
          </button>
        </div>
      </div>
      <LanguageModal open={languageOpen} onClose={() => setLanguageOpen(false)} />
    </footer>
  )
}

import { useTranslation } from 'react-i18next'

interface Props {
  open: boolean
  onClose: () => void
}

const languages = [
  { code: 'en', label: 'English', flag: '🇬🇧' },
  { code: 'fr', label: 'Français', flag: '🇫🇷' },
  { code: 'de', label: 'Deutsch', flag: '🇩🇪' },
  { code: 'es', label: 'Español', flag: '🇪🇸' },
]

export default function LanguageModal({ open, onClose }: Props) {
  const { t, i18n } = useTranslation()
  if (!open) return null

  const choose = (code: string) => {
    i18n.changeLanguage(code)
    onClose()
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 px-4" onClick={onClose}>
      <div className="w-full max-w-lg rounded-3xl bg-white p-6 shadow-2xl" onClick={(event) => event.stopPropagation()}>
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-semibold text-[#1d1d1f]">{t('language.select')}</h2>
          <button onClick={onClose} className="text-2xl leading-none text-[#6e6e73] hover:text-black" aria-label={t('language.close')}>
            &times;
          </button>
        </div>
        <div className="mt-5 flex flex-wrap gap-2">
          {languages.map((language) => {
            const active = i18n.resolvedLanguage === language.code
            return (
              <button
                key={language.code}
                onClick={() => choose(language.code)}
                className={`flex items-center gap-2 rounded-full px-4 py-2 text-sm transition-colors ${
                  active ? 'bg-[#1d1d1f] text-white' : 'bg-white text-[#1d1d1f] border border-[#d2d2d7] hover:border-[#86868b]'
                }`}
              >
                <span aria-hidden="true">{language.flag}</span>
                {language.label}
              </button>
            )
          })}
        </div>
      </div>
    </div>
  )
}

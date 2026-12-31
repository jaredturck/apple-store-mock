import en from '../locales/en'
import fr from '../locales/fr'
import de from '../locales/de'
import es from '../locales/es'

export type ProductText = (typeof en.products)[keyof typeof en.products]

const dictionaries: Record<string, typeof en> = {
  en,
  fr: fr as unknown as typeof en,
  de: de as unknown as typeof en,
  es: es as unknown as typeof en,
}

export function productText(language: string | undefined, productId: string): ProductText {
  const dictionary = dictionaries[language ?? 'en'] ?? en
  const all = dictionary.products as Record<string, ProductText>
  return all[productId]
}

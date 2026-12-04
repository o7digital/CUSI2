'use client'

import Image from 'next/image'
import { useState } from 'react'
import type { ChristmasProduct } from '../lib/christmas'
import type { SiteContent } from '../lib/studio'

const copy = {
  es: {
    eyebrow: 'Colección de Navidad', heading: 'La Navidad florece en casa.',
    intro: 'El rojo de las nochebuenas, el encanto de celebrar juntos. Un detalle CUSI para vestir tus fiestas.',
    deliveryLabel: 'ENTREGAMOS', deliveryDates: 'Del 25 nov al 9 de dic.', deliverySlogan: 'Después se acaban.',
    size: 'Elige tu tamaño', singleSize: 'Tamaño', height: 'alto', diameter: 'diámetro', selected: 'Tu selección',
    order: 'Pedir por WhatsApp', note: 'Confirma disponibilidad y entrega por WhatsApp.',
    unavailable: 'Consulta nuestra colección de Navidad por WhatsApp.',
    descriptions: {} as Record<string, string>,
    names: { 'E Gde': 'Extra grande', Gde: 'Grande', Med: 'Mediano', Ch: 'Chico' },
    message: 'Hola CUSI FLORES, quiero pedir',
  },
  en: {
    eyebrow: 'Christmas collection', heading: 'Let Christmas bloom at home.',
    intro: 'Red poinsettias and the joy of celebrating together. A CUSI touch for the festive season.',
    deliveryLabel: 'WE DELIVER', deliveryDates: 'Nov 25 – Dec 9', deliverySlogan: 'After that, they’re gone.',
    size: 'Choose your size', singleSize: 'Size', height: 'height', diameter: 'diameter', selected: 'Your selection',
    order: 'Order on WhatsApp', note: 'Confirm availability and delivery on WhatsApp.',
    unavailable: 'Ask about our Christmas collection on WhatsApp.',
    descriptions: {
      'canasto-con-nochebuenas-premium': 'Red poinsettias in a basket with a red bow and gold details. Available in four sizes for Christmas.',
      'maceta-de-barro-con-nochebuena-premium': 'Premium red poinsettia in a terracotta pot for Christmas.',
      'corona-de-dos-pinos': 'Christmas wreath with two types of pine foliage, pinecones and decorative leaves. 50 cm in diameter.',
      'corona-ocote': 'Christmas wreath with long ocote pine needles and a ring of green leaves. 50 cm in diameter.',
      'corona-de-oyamel-sencilla': 'Natural oyamel fir wreath for Christmas. Available in 40 cm and 50 cm diameters.',
    } as Record<string, string>,
    names: { 'E Gde': 'Extra large', Gde: 'Large', Med: 'Medium', Ch: 'Small' },
    message: 'Hello CUSI FLORES, I would like to order',
  },
  fr: {
    eyebrow: 'Collection de Noël', heading: 'Faites fleurir votre Noël.',
    intro: 'Le rouge des poinsettias, le plaisir de se retrouver. Une touche CUSI pour habiller vos fêtes.',
    deliveryLabel: 'LIVRAISONS', deliveryDates: 'Du 25 nov. au 9 déc.', deliverySlogan: 'Après, il n’y en aura plus.',
    size: 'Choisissez votre taille', singleSize: 'Taille', height: 'hauteur', diameter: 'diamètre', selected: 'Votre sélection',
    order: 'Commander sur WhatsApp', note: 'Disponibilité et livraison à confirmer sur WhatsApp.',
    unavailable: 'Découvrez notre collection de Noël sur WhatsApp.',
    descriptions: {
      'canasto-con-nochebuenas-premium': 'Poinsettias rouges en panier, avec un nœud rouge aux détails dorés. Quatre tailles pour célébrer Noël.',
      'maceta-de-barro-con-nochebuena-premium': 'Poinsettia rouge premium en pot de terre cuite pour célébrer Noël.',
      'corona-de-dos-pinos': 'Couronne de Noël composée de deux types de feuillage de pin, de pommes de pin et de feuilles décoratives. Diamètre de 50 cm.',
      'corona-ocote': 'Couronne de Noël aux longues aiguilles de pin ocote, ornée d’un cercle de feuilles vertes. Diamètre de 50 cm.',
      'corona-de-oyamel-sencilla': 'Couronne naturelle de sapin oyamel pour Noël. Disponible en diamètres de 40 cm et 50 cm.',
    } as Record<string, string>,
    names: { 'E Gde': 'Très grand', Gde: 'Grand', Med: 'Moyen', Ch: 'Petit' },
    message: 'Bonjour CUSI FLORES, je souhaite commander',
  },
  it: {
    eyebrow: 'Collezione di Natale', heading: 'Il Natale fiorisce in casa.',
    intro: 'Il rosso delle stelle di Natale, la gioia di stare insieme. Un tocco CUSI per le tue feste.',
    deliveryLabel: 'CONSEGNIAMO', deliveryDates: 'Dal 25 nov al 9 dic.', deliverySlogan: 'Poi finiscono.',
    size: 'Scegli la misura', singleSize: 'Misura', height: 'altezza', diameter: 'diametro', selected: 'La tua scelta',
    order: 'Ordina su WhatsApp', note: 'Conferma disponibilità e consegna su WhatsApp.',
    unavailable: 'Scopri la nostra collezione di Natale su WhatsApp.',
    descriptions: {
      'canasto-con-nochebuenas-premium': 'Stelle di Natale rosse in un cesto con fiocco rosso e dettagli dorati. Disponibile in quattro misure per Natale.',
      'maceta-de-barro-con-nochebuena-premium': 'Stella di Natale rossa premium in un vaso di terracotta per celebrare il Natale.',
      'corona-de-dos-pinos': 'Ghirlanda di Natale con due tipi di fogliame di pino, pigne e foglie decorative. Diametro di 50 cm.',
      'corona-ocote': 'Ghirlanda di Natale con lunghi aghi di pino ocote e un cerchio di foglie verdi. Diametro di 50 cm.',
      'corona-de-oyamel-sencilla': 'Ghirlanda naturale di abete oyamel per Natale. Disponibile nei diametri di 40 cm e 50 cm.',
    } as Record<string, string>,
    names: { 'E Gde': 'Extra grande', Gde: 'Grande', Med: 'Medio', Ch: 'Piccolo' },
    message: 'Ciao CUSI FLORES, vorrei ordinare',
  },
}

type Locale = keyof typeof copy

function ChristmasProductCard({ product, locale }: { product: ChristmasProduct; locale: Locale }) {
  const text = copy[locale]
  const [selectedCode, setSelectedCode] = useState('Ch')
  const selected = product.sizes.find((size) => size.code === selectedCode) || product.sizes[0]
  const price = (amount: number) => `${new Intl.NumberFormat('es-MX', { maximumFractionDigits: 2 }).format(amount)} MXN`
  const dimensions = (size: ChristmasProduct['sizes'][number]) => `${size.height === undefined ? '' : `${size.height} cm ${text.height} × `}${size.diameter} cm ${text.diameter}`
  const message = `${text.message} ${product.title}, ${selected.code} (${dimensions(selected)}), ${price(selected.price)}.`

  return (
    <article id={product.slug} className="christmas-product grid scroll-mt-28 overflow-hidden rounded-[2rem] bg-white text-[#193b2f] lg:grid-cols-[1fr_1.05fr]">
      <div className="relative flex items-center justify-center border-b border-[#e4eae6] bg-white p-6 md:p-10 lg:border-b-0 lg:border-r">
        <Image src={product.image} alt={product.imageAlt} width={product.imageWidth} height={product.imageHeight} sizes="(min-width: 1024px) 45vw, 92vw" className="max-h-[650px] w-full object-contain" />
      </div>
      <div className="flex flex-col justify-center p-6 md:p-10 lg:p-12">
        <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[#a32c36]">CUSI · Navidad</p>
        <h3 className="mt-3 font-[var(--font-display)] text-3xl leading-tight md:text-4xl">{product.title}</h3>
        <p className="mt-4 text-base leading-7 text-[#52645b]">{text.descriptions[product.slug] || product.description}</p>

        <fieldset className="mt-7">
          <legend className="mb-3 text-base font-semibold">{product.sizes.length > 1 ? text.size : text.singleSize}</legend>
          <div className="grid gap-3 sm:grid-cols-2">
            {product.sizes.map((size) => (
              <label key={size.code} className="relative cursor-pointer">
                <input type="radio" name={`christmas-size-${product.id}-${locale}`} value={size.code} checked={selected.code === size.code} onChange={() => setSelectedCode(size.code)} className="peer sr-only" />
                <span className="flex h-full flex-col rounded-xl border border-[#d6dfd9] p-4 transition hover:border-[#123d30] peer-checked:border-[#123d30] peer-checked:bg-[#edf4ef] peer-checked:shadow-[inset_0_0_0_1px_#123d30] peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-4 peer-focus-visible:outline-[#123d30]">
                  <span className="flex items-center justify-between gap-2 text-base font-semibold">
                    <span>{text.names[size.code as keyof typeof text.names] || size.code}</span>
                    {text.names[size.code as keyof typeof text.names] && <span className="text-sm text-[#68786e]">{size.code}</span>}
                  </span>
                  <span className="mt-1 text-sm leading-6 text-[#52645b]">{dimensions(size)}</span>
                  <span className="mt-2 text-base font-semibold">{price(size.price)}</span>
                </span>
              </label>
            ))}
          </div>
        </fieldset>

        <div aria-live="polite" aria-atomic="true" className="mt-7 flex flex-wrap items-end justify-between gap-2 border-t border-[#dce4de] pt-5">
          <span className="text-sm text-[#52645b]">{text.selected} · {selected.code}</span>
          <p className="font-[var(--font-display)] text-3xl font-semibold">{price(selected.price)}</p>
        </div>
        <a href={`https://wa.me/525521092665?text=${encodeURIComponent(message)}`} target="_blank" rel="noreferrer" className="mt-5 inline-flex min-h-12 items-center justify-center rounded-full bg-[#a52b37] px-6 py-3 text-base font-semibold text-white transition hover:bg-[#84202b] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#a52b37]">{text.order}</a>
        <p className="mt-3 text-center text-sm leading-6 text-[#52645b]">{text.note}</p>
      </div>
    </article>
  )
}

export default function ChristmasCollection({ products, locale = 'es', content }: { products: ChristmasProduct[]; locale?: Locale; content?: SiteContent }) {
  const text = copy[locale]
  const editorial = content?.copy.find(row => row.locale === locale && row.section === 'christmas_collection')
  const field = (key: string) => editorial ? { 'data-cusi-copy': editorial.id, 'data-cusi-field': key } : {}
  return (
    <section id="navidad" aria-labelledby="christmas-heading" className="christmas-collection scroll-mt-28 py-14 text-white md:py-20">
      <div className="mx-auto w-[92%] max-w-7xl">
        <div className="mb-9 max-w-3xl md:mb-12">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#ebd39d]">{text.eyebrow}</p>
          <h2 id="christmas-heading" className="mt-4 font-[var(--font-display)] text-4xl leading-tight md:text-6xl" {...field('heading')}>{editorial?.heading || text.heading}</h2>
          <div {...field('body')} data-cusi-rich="true" className="studio-rich mt-4 max-w-2xl text-base leading-7 text-white/80 md:text-lg" dangerouslySetInnerHTML={{ __html: editorial?.body || `<p>${text.intro}</p>` }} />
        </div>
        <aside id="christmas-delivery" aria-label={text.deliveryLabel} className="mb-8 flex flex-col gap-3 rounded-3xl border border-[#ebd39d]/40 bg-[#8b2330] p-6 md:mb-12 md:flex-row md:items-center md:justify-between md:gap-6 md:px-8">
          <div>
            <p className="text-sm font-semibold tracking-[0.18em] text-[#ebd39d]">{text.deliveryLabel}</p>
            <p className="mt-2 text-2xl font-semibold leading-tight text-white md:text-3xl" {...field('delivery')}>{editorial?.delivery || text.deliveryDates}</p>
          </div>
          <p className="text-lg font-medium text-[#ebd39d] md:text-xl" {...field('slogan')}>{editorial?.slogan || text.deliverySlogan}</p>
        </aside>
        {products.length ? (
          <div className="space-y-8 md:space-y-12">
            {products.map((product) => <ChristmasProductCard key={product.id} product={product} locale={locale} />)}
          </div>
        ) : (
          <a href={`https://wa.me/525521092665?text=${encodeURIComponent(`${text.message} flores de Navidad.`)}`} target="_blank" rel="noreferrer" className="inline-flex rounded-full bg-white px-6 py-3 text-base font-semibold text-[#123d30]">{text.unavailable}</a>
        )}
      </div>
    </section>
  )
}

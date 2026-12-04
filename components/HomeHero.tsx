'use client'

import Image from 'next/image'
import { useEffect, useRef, useState } from 'react'
import type { ChristmasProduct } from '../lib/christmas'
import type { SiteContent, SiteCopy } from '../lib/studio'

const defaults = {
  es: { eyebrow: 'CUSI · Navidad', heading: 'Esta Navidad, regala vida.', body: '<p>Nochebuenas premium para llenar de color tu casa y celebrar con quienes más quieres.</p>', cta: 'Elegir mis Nochebuenas', delivery: 'Entregas del 25 nov. al 9 dic.', slogan: 'Después se acaban.', collection: 'Ver todos los arreglos', from: 'Desde', previous: 'Foto anterior', next: 'Siguiente foto', pause: 'Pausar fotos', play: 'Reproducir fotos' },
  en: { eyebrow: 'CUSI · Christmas', heading: 'A little life. A lot of Christmas.', body: '<p>Premium poinsettias to fill your home with colour and celebrate the people you love.</p>', cta: 'Choose my poinsettias', delivery: 'Delivery Nov 25 – Dec 9', slogan: 'After that, they’re gone.', collection: 'Explore all arrangements', from: 'From', previous: 'Previous photo', next: 'Next photo', pause: 'Pause photos', play: 'Play photos' },
  fr: { eyebrow: 'CUSI · Noël', heading: 'À Noël, offrez la vie.', body: '<p>Des poinsettias premium pour faire fleurir votre maison et célébrer ceux que vous aimez.</p>', cta: 'Choisir mes poinsettias', delivery: 'Livraisons du 25 nov. au 9 déc.', slogan: 'Après, il n’y en aura plus.', collection: 'Voir tous les arrangements', from: 'Dès', previous: 'Photo précédente', next: 'Photo suivante', pause: 'Pause des photos', play: 'Lire les photos' },
  it: { eyebrow: 'CUSI · Natale', heading: 'A Natale, regala la vita.', body: '<p>Stelle di Natale premium per colorare la tua casa e celebrare le persone che ami.</p>', cta: 'Scegli le mie stelle di Natale', delivery: 'Consegne dal 25 nov. al 9 dic.', slogan: 'Poi finiscono.', collection: 'Scopri tutte le composizioni', from: 'Da', previous: 'Foto precedente', next: 'Foto successiva', pause: 'Pausa foto', play: 'Riproduci foto' },
}

const wreathCta = { es: 'Elegir mi corona', en: 'Choose my wreath', fr: 'Choisir ma couronne', it: 'Scegli la mia ghirlanda' }

export default function HomeHero({ products, content, locale = 'es' }: { products: ChristmasProduct[]; content: SiteContent; locale?: keyof typeof defaults }) {
  const text = defaults[locale]
  const seasonal = products.map(product => ({ id: `wp-${product.id}`, image: product.image, alt: product.imageAlt, kind: 'christmas' as const, product_slug: product.slug }))
  const configured = content.slides.length ? content.slides : ['/orquidea.png', '/2.png', '/3.png', '/4.png'].map((image, i) => ({ id: `flowers-${i}`, image, alt: 'Arreglo floral CUSI', kind: 'flowers' as const, product_slug: '' }))
  const additions = seasonal.filter(product => !configured.some(slide => slide.id === product.id || slide.product_slug === product.product_slug))
  const firstFlowers = configured.findIndex(slide => slide.kind === 'flowers')
  const insertion = firstFlowers < 0 ? configured.length : firstFlowers
  const slides = [...configured.slice(0, insertion), ...additions, ...configured.slice(insertion)]
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  const [hovered, setHovered] = useState(false)
  const thumbnails = useRef<HTMLDivElement>(null)
  const activeIndex = index % slides.length
  const slide = slides[activeIndex]
  const section = slide.kind === 'christmas' ? 'christmas_hero' : 'flowers_hero'
  const copy = content.copy.find(row => row.locale === locale && row.section === section)
  const christmasCopy = content.copy.find(row => row.locale === locale && row.section === 'christmas_hero')
  const product = products.find(row => row.slug === slide.product_slug)
  const isWreath = product?.slug.startsWith('corona-')
  const price = product ? Math.min(...product.sizes.map(size => size.price)) : null
  const field = (key: keyof SiteCopy) => copy ? { 'data-cusi-copy': copy.id, 'data-cusi-field': key } : {}
  const christmasField = (key: keyof SiteCopy) => christmasCopy ? { 'data-cusi-copy': christmasCopy.id, 'data-cusi-field': key } : {}
  const move = (delta: number) => { setPaused(true); setIndex(value => (value + delta + slides.length) % slides.length) }

  useEffect(() => {
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)')
    const respectPreference = () => { if (preference.matches) setPaused(true) }
    respectPreference()
    preference.addEventListener('change', respectPreference)
    return () => preference.removeEventListener('change', respectPreference)
  }, [])

  useEffect(() => {
    if (paused || hovered) return
    const timer = window.setInterval(() => {
      if (!document.hidden) setIndex(value => (value + 1) % slides.length)
    }, 6500)
    return () => window.clearInterval(timer)
  }, [paused, hovered, slides.length])

  useEffect(() => {
    const rail = thumbnails.current
    const selected = rail?.querySelector<HTMLButtonElement>('[aria-pressed="true"]')
    if (rail && selected && (selected.offsetLeft < rail.scrollLeft || selected.offsetLeft + selected.offsetWidth > rail.scrollLeft + rail.clientWidth)) {
      rail.scrollLeft = selected.offsetLeft - (rail.clientWidth - selected.offsetWidth) / 2
    }
  }, [activeIndex])

  return (
    <section aria-label={text.eyebrow} aria-roledescription="carousel" className="christmas-hero"
      onPointerEnter={event => { if (event.pointerType === 'mouse') setHovered(true) }} onPointerLeave={() => setHovered(false)}
      onFocusCapture={() => setPaused(true)}
      onKeyDown={event => {
        if (event.target instanceof HTMLElement && (event.target.isContentEditable || event.target.matches('input, textarea, select'))) return
        if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') { event.preventDefault(); move(event.key === 'ArrowLeft' ? -1 : 1) }
      }}>
      <div className="christmas-hero-layout">
        <div className="christmas-hero-copy" data-kind={slide.kind}>
          <div className="christmas-eyebrow"><span aria-hidden="true">✦</span><p {...field('eyebrow')}>{copy?.eyebrow || text.eyebrow}</p></div>
          <h1 {...field('heading')}>{copy?.heading || text.heading}</h1>
          <div {...field('body')} data-cusi-rich="true" className="studio-rich christmas-hero-body" dangerouslySetInnerHTML={{ __html: copy?.body || text.body }} />
          <div className="christmas-hero-actions">
            <a {...(isWreath ? {} : field('cta'))} href={slide.kind === 'christmas' ? `#${product?.slug || 'navidad'}` : '#coleccion'} className="christmas-primary">{isWreath ? wreathCta[locale] : copy?.cta || text.cta}</a>
            <a href="#coleccion" className="christmas-secondary">{text.collection}</a>
          </div>
        </div>
        <div className="christmas-gallery">
          <div className="christmas-photo-arch">
            <span className="christmas-photo-star" aria-hidden="true">✦</span>
            <div className="christmas-photo-stage">
              {/* Preserve the full product; hidden slides keep using small thumbnails. */}
              {slides.map((item, i) => <Image key={item.id} data-cusi-slide={item.id} data-active={i === activeIndex} src={item.image} alt={item.alt} aria-hidden={i !== activeIndex} fill priority={i === 0}
                sizes={i === activeIndex ? '(min-width: 1440px) 600px, (min-width: 768px) 46vw, 92vw' : '56px'}
                className="christmas-slide" />)}
            </div>
          </div>
          <div aria-live={paused ? 'polite' : 'off'} aria-atomic="true" className="christmas-photo-caption">
            <div><p>{product?.title || slide.alt}</p>{price !== null && <span>{text.from} {new Intl.NumberFormat('es-MX').format(price)} MXN</span>}</div>
            <span className="christmas-photo-count">{String(activeIndex + 1).padStart(2, '0')} <span>/ {String(slides.length).padStart(2, '0')}</span></span>
          </div>
        </div>
        <div className="christmas-controls">
          <button type="button" onClick={() => move(-1)} aria-label={text.previous} className="christmas-control"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m14 6-6 6 6 6" /></svg></button>
          <div ref={thumbnails} className="christmas-thumbnails">{slides.map((item, i) => <button type="button" key={item.id} data-cusi-slide-button={item.id} onClick={() => { setPaused(true); setIndex(i) }} aria-label={`${i + 1}: ${item.alt}`} aria-pressed={activeIndex === i} className="christmas-thumbnail"><Image src={item.image} alt="" width={56} height={56} /></button>)}</div>
          <button type="button" onClick={() => move(1)} aria-label={text.next} className="christmas-control"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m10 6 6 6-6 6" /></svg></button>
          <button type="button" onClick={() => setPaused(value => !value)} aria-label={paused ? text.play : text.pause} className="christmas-control christmas-play">{paused ? <svg viewBox="0 0 24 24" aria-hidden="true"><path className="christmas-play-icon" d="m9 6 9 6-9 6Z" /></svg> : <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6v12M15 6v12" /></svg>}</button>
        </div>
      </div>
      <div className="christmas-delivery-ribbon">
        <div><span aria-hidden="true">✦</span><p {...christmasField('delivery')}>{christmasCopy?.delivery || text.delivery}</p><p {...christmasField('slogan')} className="christmas-ribbon-slogan">{christmasCopy?.slogan || text.slogan}</p><span aria-hidden="true">✦</span></div>
      </div>
    </section>
  )
}

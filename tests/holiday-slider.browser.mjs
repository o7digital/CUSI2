// Exercise the seasonal carousel in Firefox without submitting an order or message.
import { firefox } from '@playwright/test'
import assert from 'node:assert/strict'
import { readFile, mkdir } from 'node:fs/promises'

const site = process.env.CUSI_SITE_URL || 'http://127.0.0.1:3001'
const baseline = process.env.CUSI_COPY_BASELINE ? JSON.parse(await readFile(process.env.CUSI_COPY_BASELINE, 'utf8')) : null
const slides = ['wp-76', 'wp-78', 'wp-91', 'wp-93', 'wp-95', 'flowers-0', 'flowers-1', 'flowers-2', 'flowers-3']
const playback = { es: ['Reproducir fotos', 'Pausar fotos'], en: ['Play photos', 'Pause photos'], fr: ['Lire les photos', 'Pause des photos'], it: ['Riproduci foto', 'Pausa foto'] }
const browser = await firefox.launch()
await mkdir('test-results', { recursive: true })
try {
  const page = await browser.newPage({ viewport: { width: 1440, height: 1000 }, reducedMotion: 'reduce' })
  const errors = []
  page.on('pageerror', error => errors.push(error.message))
  const active = () => page.locator('[data-cusi-slide][data-active="true"]').getAttribute('data-cusi-slide')
  const select = async id => {
    await page.locator(`[data-cusi-slide-button="${id}"]`).click()
    await page.waitForFunction(value => {
      const image = document.querySelector(`[data-cusi-slide="${value}"]`)
      return image?.dataset.active === 'true' && image.complete && image.naturalWidth > 0
    }, id)
    assert.equal(await active(), id)
  }
  for (const locale of ['es', 'en', 'fr', 'it']) {
    await page.goto(site + (locale === 'es' ? '/' : '/' + locale))
    await page.getByRole('button', { name: playback[locale][0], exact: true }).waitFor()
    assert.deepEqual(await page.locator('[data-cusi-slide]').evaluateAll(images => images.map(image => image.dataset.cusiSlide)), slides)
    assert.equal(await page.locator('.christmas-play').getAttribute('aria-label'), playback[locale][0], 'Reduced motion starts the carousel paused')
    const heroCopy = section => baseline?.copy.find(row => row.locale === locale && row.section === section)
    const christmas = heroCopy('christmas_hero')
    const flowers = heroCopy('flowers_hero')
    if (christmas) {
      assert.equal(await page.locator('h1').textContent(), christmas.heading)
      assert.equal(await page.locator('.christmas-primary').textContent(), christmas.cta)
      assert.equal(await page.locator('.christmas-ribbon-slogan').textContent(), christmas.slogan)
      assert.equal(await page.locator('.christmas-delivery-ribbon [data-cusi-field="delivery"]').textContent(), christmas.delivery)
    }
    await select('flowers-0')
    if (flowers) {
      assert.equal(await page.locator('h1').textContent(), flowers.heading)
      assert.equal(await page.locator('.christmas-primary').textContent(), flowers.cta)
    }
    if (christmas) assert.equal(await page.locator('.christmas-ribbon-slogan').textContent(), christmas.slogan, 'Christmas slogan remains visible with the original bouquets')
    await select('wp-95')
    assert.equal(await page.locator('.christmas-primary').getAttribute('href'), '#corona-de-oyamel-sencilla')
    await page.locator('[data-cusi-slide-button="wp-95"]').press('ArrowRight')
    assert.equal(await active(), 'flowers-0')
    if (locale === 'es') {
      for (const id of slides) await select(id)
      await page.locator('[data-cusi-slide-button="flowers-3"]').press('ArrowRight')
      assert.equal(await active(), 'wp-76', 'Keyboard navigation wraps to the first photo')
      await page.locator('.christmas-play').click()
      await page.locator('#navidad').hover()
      await page.waitForFunction(() => document.querySelector('[data-cusi-slide][data-active="true"]')?.getAttribute('data-cusi-slide') !== 'wp-76', undefined, { timeout: 12000 })
      await page.locator('.christmas-play').click()
      assert.equal(await page.locator('.christmas-play').getAttribute('aria-label'), playback.es[0])
    }
    await select('wp-76')
    await page.evaluate(() => { document.activeElement?.blur(); window.scrollTo({ top: 0, behavior: 'instant' }) })
    await page.waitForFunction(() => scrollY === 0)
    await page.screenshot({ path: `test-results/cusi-navidad-${locale}-desktop.png`, animations: 'disabled' })
    assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth))
    console.log(`PASS ${locale}: nine photos, both original hero messages, permanent delivery slogan, correct product link and keyboard controls`)
  }
  for (const width of [320, 390, 768]) {
    await page.setViewportSize({ width, height: 844 })
    await page.goto(site + '/')
    await select('wp-95')
    assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth))
    await select('wp-76')
    await page.evaluate(() => { document.activeElement?.blur(); window.scrollTo({ top: 0, behavior: 'instant' }) })
    await page.waitForFunction(() => scrollY === 0)
    await page.screenshot({ path: `test-results/cusi-navidad-mobile-${width}.png`, animations: 'disabled' })
  }
  assert.deepEqual(errors, [])
  console.log('PASS Firefox: responsive carousel at 320/390/768/1440px, all original photos and slogans, playback, pause and reduced motion. No order or message sent.')
} finally { await browser.close() }

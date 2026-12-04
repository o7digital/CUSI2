// Firefox QA: inspect products and order links without sending a message or placing an order.
import { firefox } from '@playwright/test'
import assert from 'node:assert/strict'
import { mkdir, readFile } from 'node:fs/promises'

const site = process.env.CUSI_SITE_URL || 'http://127.0.0.1:3001'
const products = [
  ['corona-de-dos-pinos', 'Corona de Dos Pinos', 1500],
  ['corona-ocote', 'Corona Ocote', 1200],
  ['corona-de-oyamel-sencilla', 'Corona de Oyamel Sencilla', 500],
]
const browser = await firefox.launch()
await mkdir('test-results', { recursive: true })
try {
  const page = await browser.newPage({ viewport: { width: 1440, height: 1000 }, reducedMotion: 'reduce' })
  page.setDefaultTimeout(30000)
  const errors = []
  page.on('pageerror', error => errors.push(error.message))
  await page.route('**/formspree.io/**', route => route.abort())
  const catalog = await (await page.request.get(site + '/api/products')).json()
  assert.equal(catalog.products.length, 22)
  if (process.env.CUSI_BASELINE_PRODUCTS) {
    const baseline = JSON.parse(await readFile(process.env.CUSI_BASELINE_PRODUCTS, 'utf8'))
    const commerce = ({ title, desc, price, priceAmount, currency, taxIncluded, buyUrl }) => ({ title, desc, price, priceAmount, currency, taxIncluded, buyUrl })
    assert.deepEqual(catalog.products.map(commerce), baseline.products.map(commerce), 'Original WooCommerce products, prices and purchase links stay intact')
  }
  for (const locale of ['es', 'en', 'fr', 'it']) {
    await page.goto(site + (locale === 'es' ? '/' : '/' + locale))
    assert.equal(await page.locator('#navidad article').count(), 5)
    assert.equal(await page.locator('[data-cusi-slide]').count(), 6)
    for (let index = 0; index < 4; index++) assert.equal(await page.locator(`[data-cusi-slide="flowers-${index}"]`).count(), 1)
    for (const [slug, title, amount] of products) {
      const card = page.locator('#' + slug)
      await card.getByRole('heading', { name: title, exact: true }).waitFor()
      await card.scrollIntoViewIfNeeded()
      await page.waitForFunction(id => {
        const image = document.querySelector('#' + id + ' img')
        return image?.complete && image.naturalWidth > 0
      }, slug)
      assert(await card.locator('img').evaluate(image => image.complete && image.naturalWidth > 0))
      assert.doesNotMatch(await card.textContent(), /undefined|NaN|null/)
      const url = new URL(await card.locator('a').getAttribute('href'))
      assert.equal(url.origin + url.pathname, 'https://wa.me/525521092665')
      assert(url.searchParams.get('text').includes(title))
      assert(url.searchParams.get('text').includes(new Intl.NumberFormat('es-MX').format(amount) + ' MXN'))
    }
    const oyamel = page.locator('#corona-de-oyamel-sencilla')
    assert.equal(await oyamel.locator('input[type="radio"]').count(), 2)
    await oyamel.locator('label:has(input[value="50 cm"])').click()
    let message = new URL(await oyamel.locator('a').getAttribute('href')).searchParams.get('text')
    assert.match(message, /50 cm/)
    assert.match(message, /600 MXN/)
    await oyamel.locator('label:has(input[value="40 cm"])').click()
    message = new URL(await oyamel.locator('a').getAttribute('href')).searchParams.get('text')
    assert.match(message, /40 cm/)
    assert.match(message, /500 MXN/)
    const basket = page.locator('#canasto-con-nochebuenas-premium')
    await basket.locator('label:has(input[value="Gde"])').click()
    message = new URL(await basket.locator('a').getAttribute('href')).searchParams.get('text')
    assert.match(message, /65 cm/)
    assert.match(message, /2,500 MXN/)
    assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth))
    console.log(`PASS ${locale}: five seasonal products, three wreath images, diameter and price selections, original hero and basket`)
  }
  await page.goto(site + '/#corona-de-dos-pinos')
  await page.locator('#corona-de-dos-pinos').scrollIntoViewIfNeeded()
  await page.screenshot({ path: 'test-results/cusi-wreath-desktop.png' })
  await page.setViewportSize({ width: 390, height: 844 })
  for (const [slug] of products) {
    await page.locator('#' + slug).scrollIntoViewIfNeeded()
    assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth))
  }
  await page.screenshot({ path: 'test-results/cusi-wreath-mobile.png' })
  assert.deepEqual(errors, [])
  console.log('PASS Firefox: desktop/mobile, unchanged 22 WooCommerce products and purchase links, no browser errors. No order or message submitted.')
} finally {
  await browser.close()
}

import test from 'node:test'
import assert from 'node:assert/strict'
import { getChristmasProducts } from '../lib/christmas.ts'

const product = (id, sizes) => ({
  id, slug: `seasonal-${id}`, title: { rendered: 'Corona de Navidad' },
  content: { rendered: '<p>Follaje natural.</p>' }, meta: { cusi_sizes: sizes },
  _embedded: { 'wp:featuredmedia': [{ source_url: 'https://wp-cusi.o7digitalgroup.com/dev/corona.webp' }] },
})

test('seasonal catalog keeps existing arrangements and accepts diameter-only wreaths', async (t) => {
  const previous = process.env.CHRISTMAS_WORDPRESS_BASE_URL
  process.env.CHRISTMAS_WORDPRESS_BASE_URL = 'https://wp-cusi.o7digitalgroup.com/dev'
  t.after(() => {
    if (previous === undefined) delete process.env.CHRISTMAS_WORDPRESS_BASE_URL
    else process.env.CHRISTMAS_WORDPRESS_BASE_URL = previous
  })
  const basket = [{ code: 'Ch', height: 45, diameter: 45, price: 1530 }]
  const wreath = [{ code: '40 cm', diameter: 40, price: 500 }, { code: '50 cm', diameter: 50, price: 600 }]
  t.mock.method(globalThis, 'fetch', async () => Response.json([
    product(76, basket), product(80, wreath),
    product(81, [{ code: '50 cm', diameter: 50, price: 0 }]),
    product(82, [{ code: '50 cm', height: 0, diameter: 50, price: 1200 }]),
    product(83, [{ code: '50 cm', height: null, diameter: 50, price: 1200 }]),
    product(84, [{ code: '50 cm', price: 1200 }]),
  ]))
  t.mock.method(console, 'error', () => {})
  const catalog = await getChristmasProducts()
  assert.deepEqual(catalog.map(row => row.id), [76, 80])
  assert.deepEqual(catalog[0].sizes, basket)
  assert.deepEqual(catalog[1].sizes, wreath)
})

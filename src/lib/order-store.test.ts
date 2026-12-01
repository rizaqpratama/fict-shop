import { mkdtempSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { describe, expect, it } from 'vitest'
import { createOrderStore } from './order-store'
import type { Order } from '../types'

const order: Order = {
  id: 'SR-1001',
  name: 'Ada Merrow',
  email: 'ada@portmerrow.test',
  address: '12 Harbor Lane',
  city: 'Port Merrow',
  postalCode: '01920',
  items: [{ slug: 'ridge-bowl', name: 'Ridge bowl', price: 42, quantity: 1 }],
  promo: null,
  subtotal: 42,
  discount: 0,
  shipping: 8,
  total: 50,
}

describe('order store', () => {
  it('saves, lists, loads, and clears orders', () => {
    const dir = mkdtempSync(join(tmpdir(), 'stillroom-'))
    const store = createOrderStore(join(dir, 'orders.json'))
    expect(store.get('SR-1001')).toBeNull()
    store.save(order)
    expect(store.get('SR-1001')).toEqual(order)
    expect(store.list()).toEqual([order])
    expect(store.clear()).toBe(1)
    expect(store.list()).toEqual([])
  })
})

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname } from 'node:path'
import type { Order } from '../types'

export type OrderStore = {
  list: () => Order[]
  get: (id: string) => Order | null
  save: (order: Order) => void
  clear: () => number
}

function readOrders(file: string): Order[] {
  try {
    const parsed: unknown = JSON.parse(readFileSync(file, 'utf8'))
    return Array.isArray(parsed) ? (parsed as Order[]) : []
  } catch {
    return []
  }
}

function writeOrders(file: string, orders: Order[]) {
  mkdirSync(dirname(file), { recursive: true })
  writeFileSync(file, JSON.stringify(orders, null, 2))
}

export function createOrderStore(file: string): OrderStore {
  return {
    list() {
      return readOrders(file)
    },
    get(id) {
      return readOrders(file).find((order) => order.id === id) ?? null
    },
    save(order) {
      const orders = readOrders(file).filter((current) => current.id !== order.id)
      orders.push(order)
      writeOrders(file, orders)
    },
    clear() {
      const count = readOrders(file).length
      writeOrders(file, [])
      return count
    },
  }
}

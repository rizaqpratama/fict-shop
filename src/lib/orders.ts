import type { Order } from '../types.ts'

const ORDER_KEY = 'stillroom.orders'

function loadOrders(): Record<string, Order> {
  try {
    const raw = localStorage.getItem(ORDER_KEY)
    if (!raw) return {}
    const parsed: unknown = JSON.parse(raw)
    if (!parsed || typeof parsed !== 'object') return {}
    return parsed as Record<string, Order>
  } catch {
    return {}
  }
}

export function createOrderId(existing: Record<string, Order> = loadOrders()): string {
  for (let attempt = 0; attempt < 20; attempt += 1) {
    const id = `SR-${Math.floor(1000 + Math.random() * 9000)}`
    if (!existing[id]) return id
  }
  return `SR-${Date.now().toString().slice(-6)}`
}

export function saveOrder(order: Order): void {
  const orders = loadOrders()
  orders[order.id] = order
  localStorage.setItem(ORDER_KEY, JSON.stringify(orders))
}

export function loadOrder(id: string): Order | null {
  return loadOrders()[id] ?? null
}

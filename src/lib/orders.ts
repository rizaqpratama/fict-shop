import path from 'node:path'
import { createOrderStore } from './order-store'

export const orders = createOrderStore(path.join(process.cwd(), 'data', 'orders.json'))

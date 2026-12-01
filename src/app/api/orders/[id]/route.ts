import { apiJson, apiOptions } from '../../../../lib/api'
import { orders } from '../../../../lib/orders'

type Context = { params: Promise<{ id: string }> }

export function OPTIONS() {
  return apiOptions()
}

export async function GET(_request: Request, context: Context) {
  const { id } = await context.params
  const order = orders.get(id)
  if (!order) return apiJson({ error: 'Not found' }, 404)
  return apiJson(order)
}

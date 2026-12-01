import { getProduct } from '../../../../data/products'
import { apiJson, apiOptions } from '../../../../lib/api'

type Context = { params: Promise<{ slug: string }> }

export function OPTIONS() {
  return apiOptions()
}

export async function GET(_request: Request, context: Context) {
  const { slug } = await context.params
  const product = getProduct(slug)
  if (!product) return apiJson({ error: 'Not found' }, 404)
  return apiJson(product)
}

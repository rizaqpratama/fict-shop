import { products } from '../../../data/products'
import { apiJson, apiOptions } from '../../../lib/api'

export function OPTIONS() {
  return apiOptions()
}

export function GET() {
  return apiJson({ products })
}

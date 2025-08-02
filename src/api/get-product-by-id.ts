import { api } from '@/lib/axios'
import type { SellerProduct } from './get-seller-products'

export interface GetProductByIdResponse {
  product: SellerProduct
}

export interface GetProductByIdParams {
  id: string
}

export async function getProductById({ id }: GetProductByIdParams) {
  const response = await api.get<GetProductByIdResponse>(`/products/${id}`)

  return response.data
}

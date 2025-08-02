import { api } from '@/lib/axios'

export interface GetNumberOfProductsAvailableIn30DaysResponse {
  amount: number
}

export async function GetNumberOfProductsAvailableIn30Days() {
  const response = await api.get<GetNumberOfProductsAvailableIn30DaysResponse>(
    '/sellers/metrics/products/available'
  )

  return response.data
}

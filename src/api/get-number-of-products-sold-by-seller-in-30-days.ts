import { api } from '@/lib/axios'

export interface GetNumberOfProductsSoldBySellerIn30DaysResponse {
  amount: number
}

export async function GetNumberOfProductsSoldBySellerIn30Days() {
  const response =
    await api.get<GetNumberOfProductsSoldBySellerIn30DaysResponse>(
      '/sellers/metrics/products/sold'
    )

  return response.data
}

import { api } from '@/lib/axios'

export interface GetNumberOfViewsReceivedIn30DaysResponse {
  amount: number
}

export async function GetNumberOfViewsReceivedIn30Days() {
  const response = await api.get<GetNumberOfViewsReceivedIn30DaysResponse>(
    '/sellers/metrics/views'
  )

  return response.data
}

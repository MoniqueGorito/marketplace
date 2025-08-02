import { Calendar04FreeIcons } from '@hugeicons/core-free-icons'
import { HugeiconsIcon } from '@hugeicons/react'
import { useQuery } from '@tanstack/react-query'
import dayjs from 'dayjs'
import { getViewsPerDayBySellerIn30Days } from '@/api/get-views-per-day-by-seller-in-30-days'
import 'dayjs/locale/pt-br'
import { CardAvailableProducts } from './card-available-products'
import { CardSoldProducts } from './card-sold-products'
import { CardVisitors } from './card-visitors'
import { VisitorsChart } from './visitors-chart'

export function Dashboard() {
  dayjs.locale('pt-br')

  const { data: viewsPerDay } = useQuery({
    queryKey: ['metrics', 'visitors'],
    queryFn: getViewsPerDayBySellerIn30Days,
  })

  const dateInitial = dayjs(viewsPerDay?.viewsPerDay[0]?.date).format(
    'DD [de] MMMM'
  )
  const dateFinal = dayjs(
    viewsPerDay?.viewsPerDay[viewsPerDay?.viewsPerDay.length - 1]?.date
  ).format('DD [de] MMMM')

  const formattedViewsPerDay = `${dateInitial} - ${dateFinal}`

  return (
    <div className="flex h-[85dvh] justify-center pt-16">
      <div className="flex w-full max-w-[1230px] flex-col gap-10">
        <section>
          <h1 className="title-md pb-2 text-grayscale-500">Últimos 30 dias</h1>
          <p className="body-sm">
            Confira as estatísticas da sua loja no último mês
          </p>
        </section>
        <section className="flex w-full gap-6">
          <div className="flex flex-col gap-3.5">
            <CardSoldProducts />
            <CardAvailableProducts />
            <CardVisitors />
          </div>
          <div className="flex flex-1 flex-col gap-7 rounded-[20px] bg-white p-6">
            <div className="flex items-center justify-between">
              <h2 className="title-sm text-grayscale-500">Visitantes</h2>
              <div className="flex items-end gap-2">
                <HugeiconsIcon
                  className="size-4 text-blue-dark"
                  icon={Calendar04FreeIcons}
                />
                <p className="label-sm">{formattedViewsPerDay}</p>
              </div>
            </div>
            <VisitorsChart />
          </div>
        </section>
      </div>
    </div>
  )
}

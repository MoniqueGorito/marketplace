import { UserMultiple02FreeIcons } from '@hugeicons/core-free-icons'
import { useQuery } from '@tanstack/react-query'
import dayjs from 'dayjs'
import {
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import type {
  NameType,
  ValueType,
} from 'recharts/types/component/DefaultTooltipContent'
import { getViewsPerDayBySellerIn30Days } from '@/api/get-views-per-day-by-seller-in-30-days'
import Icon from '@/components/ui/icon'

function CustomTooltip({
  active,
  payload,
}: {
  active?: boolean
  payload?: { name: NameType; value: ValueType; payload: { date: string } }[]
}) {
  if (active && payload && payload.length) {
    return (
      <div className="flex flex-col gap-2 rounded-lg bg-white p-3 drop-shadow-xl">
        <p className="label-sm font-body text-grayscale-400">
          {dayjs(payload[0]?.payload?.date).format('DD [de] MMMM')}
        </p>
        <div className="body-xs flex items-center gap-2 font-body text-grayscale-300">
          <Icon className="h-4 w-4" name={UserMultiple02FreeIcons} />{' '}
          {payload[0]?.value} visitantes
        </div>
      </div>
    )
  }

  return null
}

export function VisitorsChart() {
  const { data } = useQuery({
    queryKey: ['metrics', 'visitors'],
    queryFn: async () => {
      const response = await getViewsPerDayBySellerIn30Days()

      // Normaliza e ordena as datas
      const normalizedViews = response.viewsPerDay
        .map((item: { date: Date | null; amount: number }) => ({
          ...item,
          date: dayjs(item.date).format('YYYY-MM-DD'),
          amount: Math.round(item.amount),
        }))
        .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())

      return { viewsPerDay: normalizedViews }
    },
  })

  if (!data) {
    return null
  }

  return (
    <ResponsiveContainer height={266} width="100%">
      <LineChart data={data.viewsPerDay} style={{ fontSize: 12 }}>
        <XAxis
          axisLine={false}
          className="label-sm font-body text-grayscale-200"
          dataKey="date"
          dy={16}
          tickFormatter={(date) => dayjs(date).date().toString()}
          tickLine={false} // mostra apenas o número do dia
        />
        <YAxis
          axisLine={false}
          className="label-xs font-body text-grayscale-200"
          dataKey="amount"
          domain={[0, 'auto']}
          tickCount={5}
          tickFormatter={(value) =>
            Number.isInteger(value) ? value.toString() : ''
          }
          tickLine={false}
          width={24}
        />
        <CartesianGrid strokeDasharray="8 8" vertical={false} />
        <Line
          dataKey="amount"
          dot={false}
          stroke="#5EC5FD"
          strokeWidth={2}
          type="monotone"
        />
        <Tooltip content={<CustomTooltip />} />
      </LineChart>
    </ResponsiveContainer>
  )
}

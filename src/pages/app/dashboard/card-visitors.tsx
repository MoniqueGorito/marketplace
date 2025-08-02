import { UserMultiple02FreeIcons } from '@hugeicons/core-free-icons'
import { HugeiconsIcon } from '@hugeicons/react'
import { useQuery } from '@tanstack/react-query'
import { GetNumberOfViewsReceivedIn30Days } from '@/api/get-number-of-views-received-in-30-days'

export function CardVisitors() {
  const { data: numberOfViews } = useQuery({
    queryKey: ['metrics', 'views-in-30-days'],
    queryFn: GetNumberOfViewsReceivedIn30Days,
  })

  return (
    <div className="flex h-28 w-60 items-center gap-4 rounded-[20px] bg-white p-3">
      <div className="flex h-20 w-20 items-center justify-center rounded-xl bg-blue-light">
        <HugeiconsIcon className="size-10" icon={UserMultiple02FreeIcons} />
      </div>
      <div>
        <h3 className="title-lg text-grayscale-400">
          {numberOfViews?.amount ?? 0}
        </h3>
        <p className="body-xs w-4/5">Pessoas visitantes</p>
      </div>
    </div>
  )
}
